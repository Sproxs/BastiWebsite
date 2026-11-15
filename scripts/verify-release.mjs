// Release-Wächter (docs/TASKS.md Schritt 42, docs/deploy.md "Go-live-Checkliste").
//
// Baut die Seite und prüft dann dist/ auf alles, was nicht live gehen darf:
//   1. Build-Warnungen
//   2. TODO(content)-Platzhalter in ausgelieferten Textdateien
//   3. die Ersatz-Domain example.invalid
//   4. tote interne Links/Quellen und fehlende Anker, Platzhalter in mailto:
//   5. fehlendes/falsches OG-Bild und Favicon (inkl. der generischen
//      Platzhalterdateien aus public/)
//   6. Ressourcen, die vor jeder Interaktion von fremden Hosts laden würden
//      (DSGVO-Regel in CLAUDE.md)
//   7. Video-URLs außerhalb der Host-Allowlist (src/data/videoHosts.json)
//   8. Sitemap und robots.txt zeigen nur auf existierende eigene Seiten
//   9. TODO(content)-Werte in String-Literalen der Quelldaten (src/data/*.ts,
//      *.json), auch wenn sie im Build nicht erscheinen; Kommentare zählen nicht
//
// Reines Node (keine Abhängigkeit). Aufruf: npm run verify:release
// Option --no-build prüft ein vorhandenes dist/, ohne neu zu bauen.
// Exit-Code 0 = keine Befunde, 1 = Befunde (oder Build fehlgeschlagen).

import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DIST = join(ROOT, "dist");
const PROJECTS_FILE = join(ROOT, "src", "data", "projects.ts");
const VIDEO_HOSTS_FILE = join(ROOT, "src", "data", "videoHosts.json");

// Die früheren generischen Platzhalterdateien aus public/ (Stand 2026-10-31),
// erkannt am SHA-256 des Inhalts. Seit Schritt 48 liegen dort die endgültigen
// Dateien; die alten Hashes bleiben hier, damit ein versehentliches
// Zurücksetzen auf die Platzhalter auffällt (die neuen Dateien stehen bewusst
// nicht in dieser Liste). Textdateien
// werden mit LF-Zeilenenden gehasht: ein Windows-Checkout (core.autocrlf)
// schreibt das SVG sonst mit CRLF und es würde nicht mehr erkannt.
const PLACEHOLDER_FILES = new Map([
  [
    "16aed3c940189d6bf6c468b104a7e114872c44a9c3892c7d41667abbdc39e95b",
    "generische Platzhalter-OG-Bild",
  ],
  [
    "6f797dd539595eb5df21c91b2faa87374b34dac1a43ddcae31ffa49c2b624802",
    "generische Platzhalter-Favicon",
  ],
]);

// Pflichtmaße des OG-Bildes (Meta-Angabe og:image:width/height der Seite).
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;

// Dateien in dist/, die als Text durchsucht werden.
const TEXT_EXTENSIONS = new Set([
  ".html",
  ".xml",
  ".txt",
  ".json",
  ".js",
  ".mjs",
  ".css",
  ".svg",
  ".webmanifest",
]);
const TEXT_NAMES = new Set(["_headers", "_redirects"]);

// <link rel>-Werte, bei denen der Browser ohne Klick eine Anfrage stellt.
const LOADING_LINK_RELS = new Set([
  "stylesheet",
  "preload",
  "modulepreload",
  "preconnect",
  "dns-prefetch",
  "prefetch",
  "prerender",
  "icon",
  "apple-touch-icon",
  "mask-icon",
  "manifest",
]);

// Elemente, deren src/srcset/poster/data der Browser sofort lädt.
const LOADING_SRC_TAGS = new Set([
  "script",
  "img",
  "iframe",
  "frame",
  "embed",
  "source",
  "audio",
  "video",
  "track",
  "input",
]);

// Meta-Angaben, deren content eine URL der eigenen Seite sein muss.
const URL_META = new Set([
  "og:image",
  "og:image:url",
  "og:image:secure_url",
  "og:url",
  "twitter:image",
]);

// ---------------------------------------------------------------- Befunde

/** @type {Map<string, string[]>} */
const findings = new Map();

function report(category, message) {
  if (!findings.has(category)) findings.set(category, []);
  findings.get(category).push(message);
}

// ---------------------------------------------------------------- Helfer

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(full));
    else out.push(full);
  }
  return out;
}

function rel(file) {
  return relative(DIST, file).split(sep).join("/");
}

function snippet(text, index, length) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + length + 50);
  return text.slice(start, end).replace(/\s+/g, " ").trim();
}

const ENTITIES = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

function decodeEntities(value) {
  return value.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (match, code) => {
    if (code[0] === "#") {
      const n =
        code[1].toLowerCase() === "x"
          ? parseInt(code.slice(2), 16)
          : parseInt(code.slice(1), 10);
      return Number.isFinite(n) ? String.fromCodePoint(n) : match;
    }
    return ENTITIES[code.toLowerCase()] ?? match;
  });
}

const TAG_RE =
  /<([a-zA-Z][\w:-]*)((?:\s+[^\s"'>/=]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'=<>`]+))?)*)\s*\/?>/g;
const ATTR_RE =
  /([^\s"'>/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;

/**
 * Zerlegt HTML in Start-Tags mit Attributen. Kommentare sowie die Inhalte
 * von <script> und <style> werden vorher entfernt (ihre Start-Tags bleiben),
 * damit Text darin nicht als Markup gelesen wird.
 */
function parseTags(html) {
  const markup = html
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/(<script\b[^>]*>)[\s\S]*?<\/script>/gi, "$1")
    .replace(/(<style\b[^>]*>)[\s\S]*?<\/style>/gi, "$1");
  const tags = [];
  for (const match of markup.matchAll(TAG_RE)) {
    const attrs = new Map();
    for (const attr of (match[2] ?? "").matchAll(ATTR_RE)) {
      const value = attr[2] ?? attr[3] ?? attr[4] ?? "";
      attrs.set(attr[1].toLowerCase(), decodeEntities(value));
    }
    tags.push({ name: match[1].toLowerCase(), attrs });
  }
  return tags;
}

function srcsetUrls(value) {
  return value
    .split(/,\s+/)
    .map((candidate) => candidate.trim().split(/\s+/)[0])
    .filter(Boolean);
}

function cssUrls(css) {
  const urls = [];
  for (const m of css.matchAll(
    /url\(\s*(?:"([^"]*)"|'([^']*)'|([^)\s]*))\s*\)/g,
  )) {
    urls.push(m[1] ?? m[2] ?? m[3]);
  }
  for (const m of css.matchAll(/@import\s+(?:"([^"]*)"|'([^']*)')/g)) {
    urls.push(m[1] ?? m[2]);
  }
  return urls.filter((u) => u && !u.startsWith("data:") && !u.startsWith("#"));
}

function sha256(file) {
  const bytes = readFileSync(file);
  const content = TEXT_EXTENSIONS.has(extname(file).toLowerCase())
    ? bytes.toString("utf8").replace(/\r\n/g, "\n")
    : bytes;
  return createHash("sha256").update(content).digest("hex");
}

/** Breite/Höhe aus dem IHDR-Kopf einer PNG-Datei, sonst null. */
function pngSize(file) {
  const buf = readFileSync(file);
  const signature = "89504e470d0a1a0a";
  if (buf.length < 24 || buf.subarray(0, 8).toString("hex") !== signature) {
    return null;
  }
  if (buf.subarray(12, 16).toString("ascii") !== "IHDR") return null;
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// ---------------------------------------------------------------- Build

function build() {
  console.log("Baue die Seite (npm run build) …");
  const result = spawnSync("npm", ["run", "build"], {
    cwd: ROOT,
    encoding: "utf8",
    shell: process.platform === "win32",
    maxBuffer: 64 * 1024 * 1024,
  });
  const ansi = /\u001b\[[0-9;]*m/g;
  const output = `${result.stdout ?? ""}\n${result.stderr ?? ""}`.replace(
    ansi,
    "",
  );
  if (result.status !== 0) {
    console.log(output);
    report(
      "Build",
      `npm run build ist fehlgeschlagen (Exit-Code ${result.status}).`,
    );
    return false;
  }
  for (const line of output.split(/\r?\n/)) {
    if (/\[warn\]|\(!\)|\bwarning\b/i.test(line)) {
      report("Build", `Warnung im Build: ${line.trim()}`);
    }
  }
  return true;
}

// ---------------------------------------------------------------- Prüfung

function checkDist() {
  const files = walk(DIST);
  const htmlFiles = files.filter((f) => extname(f) === ".html");
  const textFiles = files.filter(
    (f) =>
      TEXT_EXTENSIONS.has(extname(f).toLowerCase()) ||
      TEXT_NAMES.has(f.split(sep).pop()),
  );

  // Eigene Adresse: canonical der Startseite (entsteht aus site.domain).
  const indexFile = join(DIST, "index.html");
  if (!existsSync(indexFile)) {
    report("Struktur", "dist/index.html fehlt.");
    return;
  }
  const canonical = parseTags(readFileSync(indexFile, "utf8")).find(
    (t) =>
      t.name === "link" &&
      (t.attrs.get("rel") ?? "")
        .toLowerCase()
        .split(/\s+/)
        .includes("canonical"),
  );
  let ownOrigin;
  try {
    ownOrigin = new URL(canonical?.attrs.get("href") ?? "").origin;
  } catch {
    report(
      "Struktur",
      'index.html hat keinen gültigen <link rel="canonical">.',
    );
    return;
  }

  // 1./2. Platzhalter und Ersatz-Domain in allen Textdateien.
  const texts = new Map();
  for (const file of textFiles) {
    const text = readFileSync(file, "utf8");
    texts.set(file, text);
    for (const [needle, category] of [
      ["TODO(content)", "Platzhalter TODO(content)"],
      ["example.invalid", "Ersatz-Domain example.invalid"],
    ]) {
      const counts = new Map();
      let index = text.indexOf(needle);
      while (index !== -1) {
        const s = snippet(text, index, needle.length);
        counts.set(s, (counts.get(s) ?? 0) + 1);
        index = text.indexOf(needle, index + needle.length);
      }
      for (const [s, n] of counts) {
        report(category, `${rel(file)}: „${s}“${n > 1 ? ` (${n}×)` : ""}`);
      }
    }
  }

  // Seiten parsen: Tags und vorhandene Anker je Datei.
  const pages = new Map();
  for (const file of htmlFiles) {
    const html = texts.get(file) ?? readFileSync(file, "utf8");
    const tags = parseTags(html);
    const ids = new Set();
    for (const t of tags) {
      if (t.attrs.has("id")) ids.add(t.attrs.get("id"));
      if (t.name === "a" && t.attrs.has("name")) ids.add(t.attrs.get("name"));
    }
    const styles = [
      ...html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi),
    ].map((m) => m[1]);
    pages.set(file, { html, tags, ids, styles });
  }

  /** URL der Datei auf der eigenen Seite (dist/x/index.html → /x/). */
  function pageUrl(file) {
    let path = "/" + rel(file);
    if (path.endsWith("/index.html"))
      path = path.slice(0, -"index.html".length);
    return new URL(path, ownOrigin);
  }

  /** Eigene URL → Datei in dist/ (oder null, wenn sie nicht existiert). */
  function resolveOwn(url) {
    let path;
    try {
      path = decodeURIComponent(url.pathname);
    } catch {
      return null;
    }
    const target = resolve(DIST, "." + path);
    if (target !== DIST && !target.startsWith(DIST + sep)) return null;
    const candidates = path.endsWith("/")
      ? [join(target, "index.html")]
      : [target, join(target, "index.html"), target + ".html"];
    return (
      candidates.find((c) => existsSync(c) && statSync(c).isFile()) ?? null
    );
  }

  /**
   * Prüft einen Verweis. Eigene Ziele müssen existieren (inkl. Anker),
   * fremde Hosts werden gemeldet, wenn der Browser sie ohne Klick lädt.
   * Gibt die Zieldatei zurück (bei eigenen, existierenden Zielen).
   */
  function checkRef(file, raw, { what, loads }) {
    const value = raw.trim();
    if (value === "" || value.startsWith("data:")) return null;
    const base = pageUrl(file);
    let url;
    try {
      url = new URL(value, base);
    } catch {
      report(
        "Toter Link",
        `${rel(file)}: ${what} „${value}“ ist keine gültige URL.`,
      );
      return null;
    }
    if (url.protocol === "mailto:") {
      const address = decodeURIComponent(url.pathname);
      if (
        /TODO|example\.invalid/i.test(address) ||
        !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(address)
      ) {
        report("Platzhalter in mailto:", `${rel(file)}: „${value}“`);
      }
      return null;
    }
    if (url.protocol === "tel:") return null;
    if (url.protocol !== "https:" && url.protocol !== "http:") {
      report(
        "Toter Link",
        `${rel(file)}: ${what} „${value}“ hat ein unerwartetes Schema.`,
      );
      return null;
    }
    if (url.origin !== ownOrigin) {
      if (loads) {
        report(
          "Externe Ressource vor Interaktion",
          `${rel(file)}: ${what} lädt „${value}“ von ${url.host}.`,
        );
      }
      return null;
    }
    const target = resolveOwn(url);
    if (!target) {
      report(
        "Toter Link",
        `${rel(file)}: ${what} „${value}“ → ${url.pathname} fehlt in dist/.`,
      );
      return null;
    }
    const fragment = decodeURIComponent(url.hash.slice(1));
    if (fragment !== "" && fragment !== "top" && extname(target) === ".html") {
      const page = pages.get(target);
      if (page && !page.ids.has(fragment)) {
        report(
          "Toter Link",
          `${rel(file)}: ${what} „${value}“ → Anker #${fragment} fehlt in ${rel(target)}.`,
        );
      }
    }
    return target;
  }

  // 3.–5. Verweise, Ressourcen, OG-Bild, Favicon je Seite.
  for (const [file, page] of pages) {
    let ogImage = null;
    let icon = null;
    let ogWidth = null;
    let ogHeight = null;

    for (const t of page.tags) {
      const a = t.attrs;
      const rels = (a.get("rel") ?? "")
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
      const isLoadingLink =
        t.name === "link" && rels.some((r) => LOADING_LINK_RELS.has(r));

      if (a.has("href") && t.name !== "base") {
        const target = checkRef(file, a.get("href"), {
          what: `<${t.name} href>`,
          loads: isLoadingLink,
        });
        if (t.name === "link" && rels.includes("icon")) {
          icon = { value: a.get("href"), target };
        }
      }
      for (const attr of ["src", "poster", "data"]) {
        if (!a.has(attr)) continue;
        if (attr === "data" && t.name !== "object") continue;
        checkRef(file, a.get(attr), {
          what: `<${t.name} ${attr}>`,
          loads: LOADING_SRC_TAGS.has(t.name) || t.name === "object",
        });
      }
      for (const attr of ["srcset", "imagesrcset"]) {
        if (!a.has(attr)) continue;
        for (const u of srcsetUrls(a.get(attr))) {
          checkRef(file, u, {
            what: `<${t.name} ${attr}>`,
            loads: LOADING_SRC_TAGS.has(t.name) || isLoadingLink,
          });
        }
      }
      if (a.has("style")) {
        for (const u of cssUrls(a.get("style"))) {
          checkRef(file, u, {
            what: `style-Attribut an <${t.name}>`,
            loads: true,
          });
        }
      }
      if (t.name === "meta") {
        const key = (a.get("property") ?? a.get("name") ?? "").toLowerCase();
        if (URL_META.has(key)) {
          const value = a.get("content") ?? "";
          const target = checkRef(file, value, {
            what: `<meta ${key}>`,
            loads: false,
          });
          if (value && !value.startsWith("data:")) {
            try {
              if (new URL(value, pageUrl(file)).origin !== ownOrigin) {
                report(
                  "OG-Bild/Favicon",
                  `${rel(file)}: <meta ${key}> zeigt nicht auf die eigene Domain (${value}).`,
                );
              }
            } catch {
              // bereits als ungültige URL gemeldet
            }
          }
          if (key === "og:image") ogImage = { value, target };
        }
        if (key === "og:image:width") ogWidth = Number(a.get("content"));
        if (key === "og:image:height") ogHeight = Number(a.get("content"));
      }
    }

    for (const css of page.styles) {
      for (const u of cssUrls(css)) {
        checkRef(file, u, { what: "<style>-Block", loads: true });
      }
    }

    if (!ogImage) {
      report(
        "OG-Bild/Favicon",
        `${rel(file)}: <meta property="og:image"> fehlt.`,
      );
    } else if (ogImage.target) {
      const size = pngSize(ogImage.target);
      if (size && (size.width !== OG_WIDTH || size.height !== OG_HEIGHT)) {
        report(
          "OG-Bild/Favicon",
          `${rel(file)}: OG-Bild ${rel(ogImage.target)} ist ${size.width}×${size.height} statt ${OG_WIDTH}×${OG_HEIGHT}.`,
        );
      }
      if (size && ogWidth !== null && ogHeight !== null) {
        if (size.width !== ogWidth || size.height !== ogHeight) {
          report(
            "OG-Bild/Favicon",
            `${rel(file)}: og:image:width/height (${ogWidth}×${ogHeight}) passt nicht zur Datei (${size.width}×${size.height}).`,
          );
        }
      }
    }
    if (!icon) {
      report("OG-Bild/Favicon", `${rel(file)}: <link rel="icon"> fehlt.`);
    }
  }

  // Generische Platzhalterdateien (OG-Bild, Favicon) im Build.
  for (const file of files) {
    const label = PLACEHOLDER_FILES.get(sha256(file));
    if (label) {
      report(
        "OG-Bild/Favicon",
        `${rel(file)} ist noch das ${label} aus public/.`,
      );
    }
  }

  // Fremde Hosts in ausgelieferten CSS-Dateien.
  for (const file of textFiles.filter((f) => extname(f) === ".css")) {
    for (const u of cssUrls(texts.get(file))) {
      let url;
      try {
        url = new URL(u, pageUrl(file));
      } catch {
        continue;
      }
      if (url.origin !== ownOrigin) {
        report(
          "Externe Ressource vor Interaktion",
          `${rel(file)}: CSS lädt „${u}“ von ${url.host}.`,
        );
      } else if (!resolveOwn(url)) {
        report(
          "Toter Link",
          `${rel(file)}: CSS verweist auf „${u}“, fehlt in dist/.`,
        );
      }
    }
  }

  // 6. Video-URLs gegen die Host-Allowlist (dieselbe Quelle wie VideoEmbed).
  const hosts = JSON.parse(readFileSync(VIDEO_HOSTS_FILE, "utf8"));
  const embeddable = (value) => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" && hosts.includes(url.hostname);
    } catch {
      return false;
    }
  };
  const source = readFileSync(PROJECTS_FILE, "utf8");
  const sourceUrls = [
    ...source.matchAll(/videoUrl:\s*(?:"([^"]*)"|'([^']*)'|`([^`]*)`)/g),
  ].map((m) => m[1] ?? m[2] ?? m[3]);
  for (const value of sourceUrls) {
    if (!embeddable(value)) {
      report(
        "Video-URL außerhalb der Allowlist",
        `src/data/projects.ts: „${value}“ (erlaubt: https auf ${hosts.join(", ")}).`,
      );
    }
  }
  for (const [file, page] of pages) {
    for (const t of page.tags) {
      if (!t.attrs.has("data-video-url")) continue;
      const value = t.attrs.get("data-video-url");
      if (!embeddable(value)) {
        report(
          "Video-URL außerhalb der Allowlist",
          `${rel(file)}: data-video-url „${value}“.`,
        );
      }
    }
  }

  // 7. Sitemap und robots.txt.
  const sitemaps = files.filter((f) => /sitemap.*\.xml$/.test(rel(f)));
  if (sitemaps.length === 0) report("Sitemap", "Keine Sitemap in dist/.");
  for (const file of sitemaps) {
    for (const m of texts.get(file).matchAll(/<loc>([^<]*)<\/loc>/g)) {
      const loc = decodeEntities(m[1].trim());
      let url;
      try {
        url = new URL(loc);
      } catch {
        report("Sitemap", `${rel(file)}: „${loc}“ ist keine gültige URL.`);
        continue;
      }
      if (url.origin !== ownOrigin) {
        report(
          "Sitemap",
          `${rel(file)}: „${loc}“ liegt nicht auf ${ownOrigin}.`,
        );
      } else if (!resolveOwn(url)) {
        report("Sitemap", `${rel(file)}: „${loc}“ fehlt in dist/.`);
      } else if (/\/404(\.html|\/)?$/.test(url.pathname)) {
        report(
          "Sitemap",
          `${rel(file)}: Fehlerseite „${loc}“ steht in der Sitemap.`,
        );
      }
    }
  }
  const robots = join(DIST, "robots.txt");
  if (existsSync(robots)) {
    for (const m of readFileSync(robots, "utf8").matchAll(
      /^sitemap:\s*(\S+)/gim,
    )) {
      let url;
      try {
        url = new URL(m[1]);
      } catch {
        report("Sitemap", `robots.txt: „${m[1]}“ ist keine gültige URL.`);
        continue;
      }
      if (url.origin !== ownOrigin || !resolveOwn(url)) {
        report(
          "Sitemap",
          `robots.txt: Sitemap „${m[1]}“ fehlt auf ${ownOrigin}.`,
        );
      }
    }
  }
}

// ---------------------------------------------------------------- Quelldaten

// Methodenaufrufe, deren Argument der Marker selbst ist (Prüfung auf einen
// Platzhalter, kein Platzhalterwert), z. B. value.startsWith("TODO(content)").
const MARKER_CHECK_RE = /\.(?:startsWith|endsWith|includes|indexOf)\(\s*$/;

/**
 * Liefert alle String-Literale einer TS-/JSON-Datei mit Zeilennummer. Kleiner
 * Lexer statt Regex über Zeilen, damit Kommentare (// … und /* … *\/, auch
 * JSDoc mit Beispielwerten in Anführungszeichen) nie als Wert zählen.
 * Erkannt werden "…", '…' und `…` (Template-Literal als Ganzes, ohne
 * Auswertung von ${…}); Escapes werden übersprungen. Regex-Literale kennt der
 * Lexer nicht: src/data/ enthält keine (bei Bedarf hier ergänzen).
 */
function stringLiterals(source) {
  const out = [];
  let line = 1;
  let i = 0;
  while (i < source.length) {
    const c = source[i];
    const next = source[i + 1];
    if (c === "\n") {
      line++;
      i++;
    } else if (c === "/" && next === "/") {
      while (i < source.length && source[i] !== "\n") i++;
    } else if (c === "/" && next === "*") {
      const end = source.indexOf("*/", i + 2);
      const stop = end === -1 ? source.length : end + 2;
      for (let k = i; k < stop; k++) if (source[k] === "\n") line++;
      i = stop;
    } else if (c === '"' || c === "'" || c === "`") {
      const startLine = line;
      const start = i;
      let value = "";
      i++;
      while (i < source.length && source[i] !== c) {
        if (source[i] === "\\") {
          value += source[i + 1] ?? "";
          if (source[i + 1] === "\n") line++;
          i += 2;
          continue;
        }
        if (source[i] === "\n") line++;
        value += source[i];
        i++;
      }
      i++;
      out.push({
        value,
        line: startLine,
        before: source.slice(Math.max(0, start - 40), start),
      });
    } else {
      i++;
    }
  }
  return out;
}

/**
 * Platzhalter in den Quelldaten (src/data/*.ts, *.json): jedes String-Literal,
 * dessen Wert mit TODO(content) beginnt. Fängt auch Werte, die im Build nicht
 * erscheinen (z. B. ein Feld, das eine Komponente als Platzhalter gar nicht
 * rendert). Kommentare sind Verweise aufs Register, kein Befund.
 * Gerenderte Platzhalter erscheinen zusätzlich unter "Platzhalter
 * TODO(content)" (dist/); beide Kategorien zählen also teils dasselbe.
 */
function checkSourceData() {
  const dataDir = join(ROOT, "src", "data");
  if (!existsSync(dataDir)) return;
  const files = walk(dataDir).filter((f) =>
    [".ts", ".json"].includes(extname(f).toLowerCase()),
  );
  for (const file of files.sort()) {
    const source = readFileSync(file, "utf8");
    const name = relative(ROOT, file).split(sep).join("/");
    for (const literal of stringLiterals(source)) {
      if (!literal.value.startsWith("TODO(content)")) continue;
      if (MARKER_CHECK_RE.test(literal.before)) continue;
      const shown = literal.value.replace(/\s+/g, " ").trim();
      report(
        "Platzhalter in Quelldaten (src/data, gerendert oder nicht)",
        `${name}:${literal.line}: „${shown}“`,
      );
    }
  }
}

// ---------------------------------------------------------------- Ablauf

const noBuild = process.argv.includes("--no-build");
const built = noBuild ? true : build();

checkSourceData();

if (built) {
  if (!existsSync(DIST)) {
    report(
      "Struktur",
      "dist/ existiert nicht (erst bauen oder ohne --no-build aufrufen).",
    );
  } else {
    checkDist();
  }
}

const total = [...findings.values()].reduce((n, list) => n + list.length, 0);
if (total === 0) {
  console.log("\nRelease-Prüfung: keine Befunde. dist/ ist versandfertig.");
  process.exit(0);
}
console.log(`\nRelease-Prüfung: ${total} Befund${total === 1 ? "" : "e"}.\n`);
for (const [category, list] of findings) {
  console.log(`${category} (${list.length}):`);
  for (const message of list) console.log(`  - ${message}`);
  console.log("");
}
console.log("Nicht versandfertig. Befunde beheben und erneut prüfen.");
process.exit(1);
