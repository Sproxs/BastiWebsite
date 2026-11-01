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
 * transform instead of by scrolling. Once per frame (rAF), all reads first,
 * then all writes, and an attribute or text is only written when it
 * changes.
 */

const tolerance = Number.parseFloat(
  getComputedStyle(document.documentElement).getPropertyValue(
    "--gallery-lock-tolerance",
  ),
);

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
  let ticking = false;

  function update(): void {
    ticking = false;

    // Read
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
    const state = distance <= tolerance * width ? "locked" : "between";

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

  row.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule, { passive: true });
  update();
}

for (const gallery of document.querySelectorAll<HTMLElement>(
  "[data-gallery]",
)) {
  track(gallery);
}
