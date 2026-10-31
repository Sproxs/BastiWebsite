/*
 * Motion layer fallback. Browsers with native scroll-driven animations
 * (animation-timeline: view()) are handled purely by motion.css and this
 * script does nothing there. Everywhere else it switches the page to the
 * IntersectionObserver path. With prefers-reduced-motion: reduce it does
 * nothing at all. All numbers come from tokens.css (read as CSS variables).
 *
 * Layout reads and style writes are kept apart, both at start and on every
 * scroll frame: first every measurement (getBoundingClientRect, offsetTop,
 * scroll position), then every write. Interleaving them would force a layout
 * per element. Scroll-bound values are written straight onto the element
 * that moves (style.transform / style.opacity), never as a custom property
 * on <html>, which would restyle every descendant on every frame.
 */

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const native = CSS.supports("animation-timeline: view()");

function start(): void {
  // ---------- Read phase ----------
  const styles = getComputedStyle(root);
  const token = (name: string): string => styles.getPropertyValue(name).trim();
  const threshold = Number.parseFloat(token("--motion-io-threshold"));
  const focusThreshold = Number.parseFloat(
    token("--motion-io-focus-threshold"),
  );
  const rootMargin = token("--motion-io-margin");

  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  const frames = Array.from(
    document.querySelectorAll<HTMLElement>('[data-viewfinder="focus"]'),
  );
  const scrubbed = Array.from(
    document.querySelectorAll<HTMLElement>("[data-scrub]"),
  );
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const progress = document.querySelector<HTMLElement>(".scroll-progress");

  const viewportHeight = window.innerHeight;
  // Elements already in view at load stay as they are (no flash).
  const inViewAtLoad = items.map(
    (el) => el.getBoundingClientRect().top < viewportHeight,
  );

  // ---------- Write phase ----------
  root.dataset.motion = "io";

  const pending = new Set<HTMLElement>();

  const reveal = (el: HTMLElement): void => {
    el.dataset.revealState = "done";
    pending.delete(el);
    observer.unobserve(el);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Skipped past (anchor jump, scroll to bottom): reveal as well.
        const above = entry.boundingClientRect.top < 0;
        if (!entry.isIntersecting && !above) continue;
        reveal(entry.target as HTMLElement);
      }
    },
    { threshold, rootMargin },
  );

  const seen = new Map<Element | null, number>();
  items.forEach((el, i) => {
    // Stagger index among data-reveal siblings of the same parent.
    const index = seen.get(el.parentElement) ?? 0;
    seen.set(el.parentElement, index + 1);
    el.style.setProperty("--motion-index", String(index));
    if (inViewAtLoad[i]) return;
    el.dataset.revealState = "pending";
    pending.add(el);
    observer.observe(el);
  });

  // The authored moment: the viewfinder marks close while the poster is
  // (almost) fully in view and open again when it is not. Toggled both ways;
  // motion.css uses transitions, so a quick scroll back retargets smoothly.
  const focusObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const inFocus =
          entry.isIntersecting && entry.intersectionRatio >= focusThreshold;
        (entry.target as HTMLElement).dataset.focus = inFocus ? "in" : "out";
      }
    },
    { threshold: [0, focusThreshold] },
  );
  for (const frame of frames) focusObserver.observe(frame);

  // Keyboard focus reveals the element (and its reveal ancestors) at once.
  document.addEventListener("focusin", (event) => {
    let el = (event.target as Element).closest<HTMLElement>("[data-reveal]");
    while (el) {
      reveal(el);
      el = el.parentElement?.closest<HTMLElement>("[data-reveal]") ?? null;
    }
  });

  let ticking = false;

  function update(): void {
    ticking = false;

    // Read
    const y = window.scrollY;
    const height = window.innerHeight;
    const max = root.scrollHeight - height;
    const waiting = Array.from(pending);
    const tops = waiting.map((el) => el.getBoundingClientRect().top);
    const heroEnd = hero ? hero.offsetTop + hero.offsetHeight : 0;

    // Write
    if (progress) {
      const share = max > 0 ? Math.min(1, y / max) : 0;
      progress.style.transform = `scaleX(${share})`;
    }
    // IntersectionObserver only reports transitions, so elements skipped by
    // an anchor/scroll jump (or stuck in the bottom margin at the page end)
    // are revealed here.
    waiting.forEach((el, i) => {
      const top = tops[i];
      if (top < 0 || (y >= max && top < height)) reveal(el);
    });
    if (heroEnd > 0) {
      const p = Math.min(1, y / heroEnd);
      for (const el of scrubbed) {
        el.style.opacity = `calc(1 - (1 - var(--motion-opacity-from)) * ${p})`;
        el.style.transform = `translateY(calc(-1 * var(--motion-distance-hero) * ${p}))`;
      }
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    },
    { passive: true },
  );
  update();
}

if (!reduce && !native) start();
