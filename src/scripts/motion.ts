/*
 * Motion layer fallback (Schritt 11). Browsers with native scroll-driven
 * animations (animation-timeline: view()) are handled purely by motion.css
 * and this script does nothing there. Everywhere else it switches the page to
 * the IntersectionObserver path. With prefers-reduced-motion: reduce it does
 * nothing at all. All numbers come from tokens.css (read as CSS variables).
 */

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const native = CSS.supports("animation-timeline: view()");

function token(name: string): string {
  return getComputedStyle(root).getPropertyValue(name).trim();
}

function start(): void {
  root.dataset.motion = "io";

  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal]"),
  );
  const seen = new Map<Element | null, number>();

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Skipped past (anchor jump, scroll to bottom): reveal as well.
        const above = entry.boundingClientRect.top < 0;
        if (!entry.isIntersecting && !above) continue;
        (entry.target as HTMLElement).dataset.revealState = "done";
        observer.unobserve(entry.target);
      }
    },
    {
      threshold: Number.parseFloat(token("--motion-io-threshold")),
      rootMargin: token("--motion-io-margin"),
    },
  );

  for (const el of items) {
    // Stagger index among data-reveal siblings of the same parent.
    const index = seen.get(el.parentElement) ?? 0;
    seen.set(el.parentElement, index + 1);
    el.style.setProperty("--motion-index", String(index));
    // Elements already in view at load stay as they are (no flash).
    if (el.getBoundingClientRect().top < window.innerHeight) continue;
    el.dataset.revealState = "pending";
    observer.observe(el);
  }

  // Keyboard focus reveals the element (and its reveal ancestors) at once.
  document.addEventListener("focusin", (event) => {
    let el = (event.target as Element).closest<HTMLElement>("[data-reveal]");
    while (el) {
      el.dataset.revealState = "done";
      observer.unobserve(el);
      el = el.parentElement?.closest<HTMLElement>("[data-reveal]") ?? null;
    }
  });

  const hero = document.querySelector<HTMLElement>("[data-hero]");
  let ticking = false;

  function update(): void {
    ticking = false;
    const y = window.scrollY;
    const max = root.scrollHeight - window.innerHeight;
    root.style.setProperty(
      "--motion-progress",
      String(max > 0 ? Math.min(1, y / max) : 0),
    );
    // IntersectionObserver only reports transitions, so elements skipped by an
    // anchor/scroll jump (or stuck in the bottom margin at the page end) are
    // revealed here.
    for (const el of items) {
      if (el.dataset.revealState !== "pending") continue;
      const top = el.getBoundingClientRect().top;
      if (top < 0 || (y >= max && top < window.innerHeight)) {
        el.dataset.revealState = "done";
        observer.unobserve(el);
      }
    }
    if (hero) {
      const span = hero.offsetTop + hero.offsetHeight;
      root.style.setProperty(
        "--motion-hero-progress",
        String(span > 0 ? Math.min(1, y / span) : 0),
      );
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
