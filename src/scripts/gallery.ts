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
 *
 * Hunting (Schritt 28): while the row itself scrolls (the swipe row, never
 * the ride), data-gallery-motion="moving" on the wrapper; it goes again at
 * rest, i.e. on the row's scrollend (after the snap), or where scrollend is
 * missing after a quiet spell of --gallery-hunt-rest. motion.css opens the
 * corner marks while moving and locks them, with the frame, at rest.
 * Not after keyboard input (Schritt 29): a row scrolled by arrows, page
 * keys, space or home/end never reports "moving", so the marks neither
 * open nor overshoot; the frame just changes state (no animation on
 * keyboard actions, as for the settle in Schritt 27).
 *
 * Settle (Schritt 27, settleRide below): in the ride, once the page comes
 * to rest with a photo locked but still short of the centre, the page
 * scrolls on in the user's direction until that photo sits exactly in the
 * fixed frame. The frame stays put, the photo moves.
 */

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function readShare(element: HTMLElement, property: string): number {
  const value = Number.parseFloat(
    getComputedStyle(element).getPropertyValue(property),
  );
  return Number.isFinite(value) ? value : 0;
}

// A duration token in milliseconds. Unit-aware: the build minifier writes
// 200ms as .2s (progress.md, Schritt 19).
function readMs(element: HTMLElement, property: string): number {
  const raw = getComputedStyle(element).getPropertyValue(property).trim();
  const value = Number.parseFloat(raw);
  if (!Number.isFinite(value)) return 0;
  if (raw.endsWith("ms")) return value;
  return raw.endsWith("s") ? value * 1000 : 0;
}

// The CSS timing function cubic-bezier(x1, y1, x2, y2) as a function of
// time 0..1, so the glide uses exactly the curve of the token. Null when
// the token is not a cubic-bezier (then the page does not settle at all).
function cubicBezier(raw: string): ((x: number) => number) | null {
  const match = /cubic-bezier\(([^)]*)\)/.exec(raw);
  if (!match) return null;
  const points = match[1].split(",").map((part) => Number.parseFloat(part));
  if (points.length !== 4 || !points.every(Number.isFinite)) return null;
  const [x1, y1, x2, y2] = points;
  const curve = (a: number, b: number, t: number): number =>
    3 * a * (1 - t) * (1 - t) * t + 3 * b * (1 - t) * t * t + t * t * t;
  const slope = (a: number, b: number, t: number): number =>
    3 * a * (1 - t) * (1 - t) + 6 * (b - a) * (1 - t) * t + 3 * (1 - b) * t * t;
  return (x: number): number => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    // Newton first, bisection where Newton stalls or leaves 0..1.
    let t = x;
    for (let i = 0; i < 8; i += 1) {
      const error = curve(x1, x2, t) - x;
      if (Math.abs(error) < 1e-6) return curve(y1, y2, t);
      const d = slope(x1, x2, t);
      if (Math.abs(d) < 1e-6) break;
      t -= error / d;
      if (t < 0 || t > 1) break;
    }
    let low = 0;
    let high = 1;
    t = x;
    for (let i = 0; i < 40; i += 1) {
      const value = curve(x1, x2, t);
      if (Math.abs(value - x) < 1e-6) break;
      if (value < x) low = t;
      else high = t;
      t = (low + high) / 2;
    }
    return curve(y1, y2, t);
  };
}

/*
 * Settle (Schritt 27). Only where motion.css switches it on
 * (--gallery-settle: 1, the ride: from 40rem, native scroll timelines, no
 * reduced motion); the swipe row snaps by itself, the IO path and reduced
 * motion never move the page.
 *
 * When: the page has come to rest. That is scrollend followed by a quiet
 * spell (--gallery-settle-delay) without another scroll or input; without
 * scrollend, the quiet spell after the last scroll. The spell keeps the
 * glide from starting in the pause between two wheel notches, where the
 * next notch would cut it off again (a visible twitch). Then only if the
 * stage is docked (the page stands within the ride), the gallery reports
 * "locked", and the photo is more than --gallery-settle-threshold off the
 * frame centre. "between" leaves everything where it is.
 *
 * Only forwards (Schritt 27, Umfang 6, user decision): the glide may only
 * carry on in the direction of the user's last own scroll. A photo still
 * running towards the centre is pulled in; one that has already passed it
 * stays where it is (the frame closes all the same, as in Schritt 26). The
 * page is never moved against the user's direction, so slow wheel notches
 * and single key presses always get on. After scrolling by keyboard there
 * is no glide at all (no animation on keyboard actions), until the next
 * scroll by other means (wheel, touch, scrollbar).
 *
 * Where to: the photo centred. The scroll distance comes from the geometry
 * of the ride, not from a 1:1 assumption: the row moves one shift (centre
 * to centre of two photos, measured) over one step of page scroll (the
 * ride's spacer divided by the photos after the first, measured), so an
 * offset d needs d * step / shift of scroll. Clamped to the ride, so the
 * glide never scrolls past its first or last photo.
 *
 * How: its own rAF scroll (native smooth scrolling cannot be timed or
 * cut off cleanly) along --ease-out, read from the token: it sets off with
 * momentum, picking up from the user's own scrolling, and brakes softly.
 * --duration-gallery-settle for a tiny offset, growing with the distance
 * up to --duration-gallery-settle-max at the edge of the lock window.
 *
 * The user always wins: wheel, touchstart, pointerdown and keydown stop
 * the glide at once, where it is, with no way back. While a pointer or a
 * finger is down (e.g. dragging the scrollbar) the page does not settle,
 * only after release and the next rest. The glide's own scroll events do
 * not count as a rest, so it never sets off another glide. Jumps (an
 * in-page link, a hash change, back/forward, the scroll position restored
 * on load) never settle: the page stays where the jump put it until the
 * user scrolls again.
 */
function settleRide(
  gallery: HTMLElement,
  frame: HTMLElement,
  items: HTMLElement[],
  ride: HTMLElement,
  stage: HTMLElement,
): () => void {
  const scrollEnd = "onscrollend" in window;
  let stale = true;
  let enabled = false;
  let delay = 0;
  let threshold = 0;
  let reach = 0;
  let shortest = 0;
  let longest = 0;
  let ease: ((x: number) => number) | null = null;

  let timer = 0;
  let frameId = 0;
  let gliding = false;
  // Where the last glide put the page: its trailing scroll events are not
  // a rest of the user.
  let ownY = Number.NaN;
  let pressed = false;
  let touching = false;
  let movedWhileDown = false;
  let jumped = true;
  // The user's last own scroll: its direction (+1 down, -1 up, 0 unknown)
  // and whether the keyboard caused it. lastY follows every scroll.
  let lastY = window.scrollY;
  let direction = 0;
  let byKeyboard = false;
  let lastInput: "key" | "other" = "other";

  function readParams(): void {
    if (!stale) return;
    stale = false;
    enabled =
      readShare(gallery, "--gallery-settle") === 1 && !reducedMotion.matches;
    delay = readMs(gallery, "--gallery-settle-delay");
    threshold = readShare(gallery, "--gallery-settle-threshold");
    reach =
      readShare(gallery, "--gallery-lock-tolerance") +
      readShare(gallery, "--gallery-lock-hysteresis");
    shortest = readMs(gallery, "--duration-gallery-settle");
    longest = Math.max(
      shortest,
      readMs(gallery, "--duration-gallery-settle-max"),
    );
    ease = cubicBezier(
      getComputedStyle(gallery).getPropertyValue("--ease-out"),
    );
  }

  function stop(): void {
    window.clearTimeout(timer);
    if (gliding) {
      cancelAnimationFrame(frameId);
      gliding = false;
    }
  }

  function glide(from: number, to: number, duration: number): void {
    const curve = ease!;
    const start = performance.now();
    gliding = true;
    ownY = from;
    const tick = (now: number): void => {
      if (!gliding) return;
      // Something else has scrolled the page since the last frame (a
      // script, find in page): that wins too, the glide lets go.
      if (Math.abs(window.scrollY - ownY) > threshold) {
        gliding = false;
        ownY = Number.NaN;
        return;
      }
      const progress =
        duration > 0 ? Math.min(1, Math.max(0, (now - start) / duration)) : 1;
      window.scrollTo({
        top: from + (to - from) * curve(progress),
        behavior: "instant",
      });
      ownY = window.scrollY;
      if (progress < 1) frameId = requestAnimationFrame(tick);
      else gliding = false;
    };
    frameId = requestAnimationFrame(tick);
  }

  function begin(): void {
    readParams();
    if (!enabled || !ease || jumped || pressed || touching || gliding) return;
    if (byKeyboard || direction === 0) return;
    if (gallery.dataset.galleryState !== "locked" || items.length < 2) return;

    // Read
    const y = window.scrollY;
    const box = frame.getBoundingClientRect();
    const centre = box.left + box.width / 2;
    const rects = items.map((item) => item.getBoundingClientRect());
    let offset = Number.POSITIVE_INFINITY;
    let width = 0;
    for (const rect of rects) {
      const distance = rect.left + rect.width / 2 - centre;
      if (Math.abs(distance) < Math.abs(offset)) {
        offset = distance;
        width = rect.width;
      }
    }
    const shift =
      rects[1].left + rects[1].width / 2 - (rects[0].left + rects[0].width / 2);
    const rideBox = ride.getBoundingClientRect();
    const travel = rideBox.height - stage.getBoundingClientRect().height;
    const top = Number.parseFloat(getComputedStyle(stage).top);
    if (
      Math.abs(offset) <= threshold ||
      shift <= 0 ||
      travel <= 0 ||
      !Number.isFinite(top)
    ) {
      return;
    }
    // Docked: the stage sticks, i.e. the page stands within the ride.
    const first = y + rideBox.top - top;
    const last = first + travel;
    if (y < first - threshold || y > last + threshold) return;
    const step = travel / (items.length - 1);
    const target = Math.min(last, Math.max(first, y + (offset * step) / shift));
    // Only forwards: never against the user's last own scroll.
    if ((target - y) * direction <= threshold) return;
    const share =
      reach > 0 ? Math.min(1, Math.abs(offset) / (reach * width)) : 1;

    // Write
    glide(y, target, shortest + (longest - shortest) * share);
  }

  // The page may be coming to rest: (re)start the quiet spell.
  function rest(): void {
    window.clearTimeout(timer);
    timer = window.setTimeout(begin, delay);
  }

  window.addEventListener(
    "scroll",
    () => {
      readParams();
      const y = window.scrollY;
      const delta = y - lastY;
      lastY = y;
      if (gliding || Math.abs(y - ownY) <= threshold) return;
      ownY = Number.NaN;
      if (delta !== 0) direction = Math.sign(delta);
      byKeyboard = lastInput === "key";
      window.clearTimeout(timer);
      if (pressed || touching) movedWhileDown = true;
      else if (!scrollEnd) rest();
    },
    { passive: true },
  );
  if (scrollEnd) {
    window.addEventListener("scrollend", () => {
      if (gliding || pressed || touching) return;
      if (Math.abs(window.scrollY - ownY) <= threshold) return;
      rest();
    });
  }

  // Any input: stop at once, where the page is (no jump back). ownY stays:
  // the stopped glide's trailing scroll and scrollend still belong to it
  // and must not count as a new rest; the user's own next scroll moves the
  // page away from ownY and clears it.
  // lastInput tells the next own scroll whether the keyboard caused it
  // (any key: arrows, page keys, space, home/end, tab moving the focus).
  const interrupt = (source: "key" | "other"): void => {
    stop();
    jumped = false;
    lastInput = source;
  };
  const options = { passive: true, capture: true };
  window.addEventListener("wheel", () => interrupt("other"), options);
  window.addEventListener("keydown", () => interrupt("key"), options);
  window.addEventListener(
    "pointerdown",
    () => {
      interrupt("other");
      pressed = true;
    },
    options,
  );
  window.addEventListener(
    "touchstart",
    () => {
      interrupt("other");
      touching = true;
    },
    options,
  );
  // Released after moving the page (scrollbar drag, a swipe without
  // momentum): that may be the rest. A plain click is not.
  const release = (): void => {
    if (pressed || touching || !movedWhileDown) return;
    movedWhileDown = false;
    rest();
  };
  const lift = (): void => {
    pressed = false;
    release();
  };
  window.addEventListener("pointerup", lift, options);
  window.addEventListener("pointercancel", lift, options);
  const untouch = (event: TouchEvent): void => {
    touching = event.touches.length > 0;
    release();
  };
  window.addEventListener("touchend", untouch, options);
  window.addEventListener("touchcancel", untouch, options);

  // Jumps land where they land.
  const jump = (): void => {
    stop();
    jumped = true;
  };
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

  // The mode can change with the viewport or the motion preference.
  return (): void => {
    stop();
    stale = true;
  };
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
  let restDelay = 0;
  let windowStale = true;
  // Movement of the row itself (Schritt 28): rowMoved is noted by the
  // scroll handler and written as data-gallery-motion in the next frame;
  // rest (scrollend, or a quiet spell without it) clears both.
  let rowMoved = false;
  let moving = false;
  let restTimer = 0;
  // What caused the row's next scroll (Schritt 29, pattern of Schritt 27).
  let lastInput: "key" | "other" = "other";

  function setMoving(next: boolean): void {
    if (moving === next) return;
    moving = next;
    if (next) gallery.dataset.galleryMotion = "moving";
    else delete gallery.dataset.galleryMotion;
  }

  function update(): void {
    ticking = false;

    // Read
    if (windowStale) {
      windowStale = false;
      tolerance = readShare(gallery, "--gallery-lock-tolerance");
      hysteresis = readShare(gallery, "--gallery-lock-hysteresis");
      restDelay = readMs(gallery, "--gallery-hunt-rest");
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
    if (rowMoved) {
      rowMoved = false;
      setMoving(true);
    }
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

  const ride = gallery.querySelector<HTMLElement>("[data-gallery-ride]");
  const stage = gallery.querySelector<HTMLElement>("[data-gallery-stage]");
  const resettle =
    ride && stage ? settleRide(gallery, frame, items, ride, stage) : null;

  const restyle = (): void => {
    windowStale = true;
    resettle?.();
    schedule();
  };

  // The row at rest: the marks may lock. Also clears a movement noted but
  // not yet written, so a late frame cannot reopen them.
  const rest = (): void => {
    window.clearTimeout(restTimer);
    rowMoved = false;
    setMoving(false);
  };
  const rowScrollEnd = "onscrollend" in window;

  const inputOptions = { passive: true, capture: true };
  window.addEventListener("keydown", () => (lastInput = "key"), inputOptions);
  for (const type of ["wheel", "pointerdown", "touchstart"]) {
    window.addEventListener(type, () => (lastInput = "other"), inputOptions);
  }

  row.addEventListener(
    "scroll",
    () => {
      if (lastInput !== "key") rowMoved = true;
      if (!rowScrollEnd) {
        window.clearTimeout(restTimer);
        restTimer = window.setTimeout(rest, restDelay);
      }
      schedule();
    },
    { passive: true },
  );
  if (rowScrollEnd) row.addEventListener("scrollend", rest);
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
