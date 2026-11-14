/*
 * Motion layer script. Two jobs:
 * - Fallback: browsers with native scroll-driven animations
 *   (animation-timeline: view()) are handled purely by motion.css. Everywhere
 *   else start() switches the page to the IntersectionObserver path.
 * - Rec indicators (both paths): the rec dot next to the mail contact pulses
 *   only while it is in view, and faster while the mail is hovered with a
 *   fine pointer (recIndicators()).
 * With prefers-reduced-motion: reduce it does nothing at all. All numbers
 * come from tokens.css (read as CSS variables).
 *
 * Layout reads and style writes are kept apart, both at start and on every
 * scroll frame: first every measurement (getBoundingClientRect, offsetTop,
 * scroll position), then every write. Interleaving them would force a layout
 * per element. Scroll-bound values are written straight onto the element
 * that moves (style.transform / style.opacity), never as a custom property
 * on <html>, which would restyle every descendant on every frame.
 */

import { styled } from "./styled";

const root = document.documentElement;
const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const native = CSS.supports("animation-timeline: view()");

const readToken = (name: string): string =>
  getComputedStyle(root).getPropertyValue(name).trim();

function recIndicators(): void {
  // ---------- Read phase ----------
  const rate = Number.parseFloat(readToken("--motion-rec-hover-rate"));
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
  const dots = Array.from(document.querySelectorAll<HTMLElement>("[data-rec]"));

  // Change the speed of the running pulse, not its duration:
  // updatePlaybackRate keeps the current position, so there is no jump.
  const setRate = (dot: HTMLElement, value: number): void => {
    for (const animation of dot.getAnimations()) {
      if (
        animation instanceof CSSAnimation &&
        animation.animationName === "motion-rec-blink"
      ) {
        animation.updatePlaybackRate(value);
      }
    }
  };

  // ---------- Write phase ----------
  // Loops pause outside the viewport (motion.css runs the pulse only with
  // data-rec-state="live").
  const visibility = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      (entry.target as HTMLElement).dataset.recState = entry.isIntersecting
        ? "live"
        : "idle";
    }
  });

  for (const dot of dots) {
    visibility.observe(dot);
    // The mail (link or placeholder text) follows the dot in the same line.
    const mail = dot.nextElementSibling;
    if (!mail) continue;
    mail.addEventListener("pointerenter", () => {
      if (finePointer.matches) setRate(dot, rate);
    });
    mail.addEventListener("pointerleave", () => setRate(dot, 1));
  }
}

function start(): void {
  // ---------- Read phase ----------
  const styles = getComputedStyle(root);
  const token = (name: string): string => styles.getPropertyValue(name).trim();
  const threshold = Number.parseFloat(token("--motion-io-threshold"));
  const focusThreshold = Number.parseFloat(
    token("--motion-io-focus-threshold"),
  );
  const rootMargin = token("--motion-io-margin");

  // Reveals and section headings (data-sharpen: blurred while pending).
  const items = Array.from(
    document.querySelectorAll<HTMLElement>("[data-reveal], [data-sharpen]"),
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

  // Jumps are not animated: after an anchor jump (click or Enter on an
  // in-page link, a hash in the URL at load, back/forward between hashes)
  // the skipped and the target elements stand in their final state at once.
  // data-instant on <html> turns the reveal transitions off (motion.css);
  // like the header navigation, the next user input hands back to the
  // animated, scroll-driven reveals. Transitions a jump catches already
  // running (history traversal may scroll before its events arrive) are
  // finished on the spot.
  const jump = (): void => {
    root.dataset.instant = "";
    for (const el of items) {
      for (const animation of el.getAnimations({ subtree: true })) {
        if (animation instanceof CSSTransition) animation.finish();
      }
    }
  };
  if (window.location.hash) jump();
  document.addEventListener(
    "click",
    (event) => {
      const link = (event.target as Element).closest<HTMLAnchorElement>(
        "a[href]",
      );
      if (
        link &&
        link.hash &&
        link.origin === window.location.origin &&
        link.pathname === window.location.pathname
      ) {
        jump();
      }
    },
    { capture: true },
  );
  window.addEventListener("hashchange", jump);
  window.addEventListener("popstate", jump);
  const settle = (): void => {
    delete root.dataset.instant;
  };
  for (const type of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(type, settle, { passive: true, capture: true });
  }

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
    // After a jump, everything now in view is final in the first frame
    // (the observer reports only after that frame is painted).
    const jumping = "instant" in root.dataset;
    waiting.forEach((el, i) => {
      const top = tops[i];
      if (top < 0 || ((jumping || y >= max) && top < height)) reveal(el);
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

// Both read tokens as they start (styled.ts).
await styled();
if (!reduce) recIndicators();
if (!reduce && !native) start();
