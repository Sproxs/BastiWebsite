/*
 * Travel gallery state (TravelGallery.astro, docs/TASKS.md Schritt 25).
 * For every gallery: which photo sits in the fixed viewfinder?
 * - data-gallery-state="locked" on the wrapper while that photo's centre is
 *   within --gallery-lock-tolerance (a share of its width) of the frame
 *   centre, otherwise "between"; data-current="<index>" names the photo
 *   nearest to the frame centre, which also carries data-in-frame.
 * - The readout line shows "PLACE · n/N" (only "n/N" while the place is a
 *   placeholder) and is revealed by removing its hidden attribute.
 * motion.css turns the state into the closed frame and the dimmed
 * neighbours, only under prefers-reduced-motion: no-preference. The script
 * itself runs with reduced motion as well: a changing number is not motion.
 *
 * Positions are measured with getBoundingClientRect (the frame against each
 * photo), so the same code keeps working when the photos are moved by a
 * transform instead of by scrolling: in the ride from 40rem on (Schritt
 * 26), the row does not scroll, the page does, and the row's translateX
 * follows it. Hence a page scroll schedules a measurement as well as a
 * scroll of the row. Once per frame (rAF), all reads first,
 * then all writes, and an attribute or text is only written when it
 * changes.
 *
 * The lock window is read from the wrapper, so CSS decides it per mode:
 * the swipe row snaps and uses the narrow --gallery-lock-tolerance; the
 * ride does not snap, and motion.css hands over its wide window there
 * (--gallery-ride-lock-tolerance plus a hysteresis, user decision
 * 2026-11-02). Re-read when the mode can change: resize, reduced motion.
 */

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function readShare(element: HTMLElement, property: string): number {
  const value = Number.parseFloat(
    getComputedStyle(element).getPropertyValue(property),
  );
  return Number.isFinite(value) ? value : 0;
}

function track(gallery: HTMLElement): void {
  const frame = gallery.querySelector<HTMLElement>("[data-gallery-frame]");
  const row = gallery.querySelector<HTMLElement>("[data-gallery-track]");
  const readout = gallery.querySelector<HTMLElement>("[data-gallery-readout]");
  const items = Array.from(
    gallery.querySelectorAll<HTMLElement>("[data-gallery-item]"),
  );
  if (!frame || !row || items.length === 0) return;

  const total = items.length;
  let current = -1;
  let locked = -1;
  let ticking = false;
  let tolerance = 0;
  let hysteresis = 0;
  let windowStale = true;

  function update(): void {
    ticking = false;

    // Read
    if (windowStale) {
      windowStale = false;
      tolerance = readShare(gallery, "--gallery-lock-tolerance");
      hysteresis = readShare(gallery, "--gallery-lock-hysteresis");
    }
    const box = frame!.getBoundingClientRect();
    const centre = box.left + box.width / 2;
    let nearest = 0;
    let distance = Number.POSITIVE_INFINITY;
    let width = 0;
    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const offset = Math.abs(rect.left + rect.width / 2 - centre);
      if (offset < distance) {
        distance = offset;
        nearest = index;
        width = rect.width;
      }
    });
    // A locked photo is let go only past tolerance + hysteresis.
    const reach = nearest === locked ? tolerance + hysteresis : tolerance;
    locked = distance <= reach * width ? nearest : -1;
    const state = locked >= 0 ? "locked" : "between";

    // Write
    if (gallery.dataset.galleryState !== state) {
      gallery.dataset.galleryState = state;
    }
    if (nearest === current) return;
    if (current >= 0) delete items[current].dataset.inFrame;
    items[nearest].dataset.inFrame = "";
    current = nearest;
    gallery.dataset.current = String(nearest);
    if (readout) {
      const place = items[nearest].dataset.place;
      const count = `${nearest + 1}/${total}`;
      readout.textContent = place ? `${place} · ${count}` : count;
      readout.hidden = false;
    }
  }

  const schedule = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  const restyle = (): void => {
    windowStale = true;
    schedule();
  };

  row.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", restyle, { passive: true });
  reducedMotion.addEventListener("change", restyle);
  update();
}

for (const gallery of document.querySelectorAll<HTMLElement>(
  "[data-gallery]",
)) {
  track(gallery);
}
