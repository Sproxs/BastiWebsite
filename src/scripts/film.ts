/*
 * Film strip and its large view, the "Monitor" (docs/TASKS.md Schritt 31;
 * markup and styles in FilmStrip.astro and PhotoMonitor.astro).
 *
 * - A click on a frame of the strip (or Enter on a focused one) opens the
 *   monitor instead of the image file. Modified clicks (new tab, ...) are
 *   left to the browser. Without JS the link simply opens the file.
 * - Inside: the buttons beside the photo (Schritt 34), the left / right half
 *   of the photo, the mini film, the arrow keys
 *   and a sideways swipe on a touch screen step back and forth, wrapping
 *   round at both ends. A swipe counts once it is long enough or fast enough
 *   (tokens.css, --monitor-swipe-*).
 * - Opening adds a history entry, so the browser's / phone's back closes the
 *   monitor instead of leaving the page. Esc and "Schließen" go back through
 *   that entry (history.back()); popstate then closes the dialog without a
 *   further step. A forward onto that entry again, or a reload while it is
 *   current, opens the monitor again on the photo shown last (Schritt 38),
 *   so no stale entry is left. Focus goes to "Schließen" on opening and back
 *   to the strip's frame of the photo shown last on closing, also after a
 *   click during the view transition (Schritt 38).
 * - The large photo is the href of the strip's link: loaded when shown, the
 *   two neighbours are fetched right after. Until it has loaded the monitor
 *   shows the strip's own (already loaded) image of it, so it is never
 *   empty.
 * - The readout line under the strip shows the number (and the place, where
 *   known) of the frame under the mouse or with focus, else the count.
 *
 * Motion (Schritt 32), all of it off with prefers-reduced-motion: reduce
 * (checked at every use, so a change applies at once):
 * - Opening and closing by pointer (and closing by the browser's back; by
 *   key it happens at once) is a view transition with the photo as the shared
 *   element ("film-photo", motion.css): it grows out of its frame in the
 *   strip, and goes back into the frame of the photo shown last. Every
 *   transition clears the name everywhere first and a newer one makes an
 *   older one stale, so fast repeats never leave two elements with the name
 *   (or a second dialog). Without view transitions motion.css fades the
 *   dialog.
 * - Stepping to a neighbour by click (halves, mini film) or swipe is film
 *   transport (Schritt 33): the photo shown runs out to one side and the
 *   next runs in from the other, side by side like frames on a film
 *   (--duration-monitor-step); after a swipe from where the finger left
 *   it and at least at the finger's speed. A jump further along the mini
 *   film dissolves the photo into the next with a light blur
 *   (--duration-fast). By arrow key or a keyboard press on the mini film at
 *   once.
 * - Swipe: the photo follows the finger (transform on the photo itself, not
 *   an inherited custom property) and springs back with --ease-out when the
 *   swipe does not count; a new touch picks it up where it is, also in the
 *   middle of a transport.
 */

import { styled } from "./styled";

const film = document.querySelector<HTMLElement>(".film");
const dialog = film?.querySelector<HTMLDialogElement>("[data-monitor]");

// setUp reads tokens (styled.ts).
if (film && dialog) {
  await styled();
  setUp(film, dialog);
}

function setUp(film: HTMLElement, dialog: HTMLDialogElement): void {
  const links = Array.from(
    film.querySelectorAll<HTMLAnchorElement>(".film__frame"),
  );
  const thumbs = Array.from(
    dialog.querySelectorAll<HTMLButtonElement>("[data-monitor-thumb]"),
  );
  const count = dialog.querySelector<HTMLElement>("[data-monitor-count]");
  const place = dialog.querySelector<HTMLElement>("[data-monitor-place]");
  const stage = dialog.querySelector<HTMLElement>("[data-monitor-stage]");
  const closeButton = dialog.querySelector<HTMLButtonElement>(
    "[data-monitor-close]",
  );
  const stepButtons = Array.from(
    dialog.querySelectorAll<HTMLButtonElement>("[data-monitor-button]"),
  );
  const thumbsScroller = thumbs[0]?.closest<HTMLElement>(".monitor__film");
  const number = film.querySelector<HTMLElement>("[data-film-number]");
  const numberPlace = film.querySelector<HTMLElement>("[data-film-place]");
  if (!count || !stage || !closeButton || links.length === 0) return;

  // The large photo, created here without a source, so nothing large loads
  // before the first click (PhotoMonitor.astro). In a clipping window behind
  // the viewfinder marks and the halves, with the ghost (the photo shown
  // before, while it dissolves) above it.
  const view = document.createElement("span");
  view.className = "monitor__window";
  const photo = document.createElement("img");
  photo.className = "monitor__photo";
  photo.decoding = "async";
  photo.alt = "";
  const ghost = document.createElement("img");
  ghost.className = "monitor__photo monitor__ghost";
  ghost.alt = "";
  view.append(photo, ghost);
  stage.prepend(view);

  const total = links.length;
  const pad = (value: number): string => String(value).padStart(2, "0");
  const wrap = (index: number): number => (index + total) % total;
  const placeOf = (index: number): string => links[index].dataset.place ?? "";
  const imageOf = (index: number): HTMLImageElement | null =>
    links[index].querySelector("img");

  // ---------- Tokens ----------
  const styles = getComputedStyle(document.documentElement);
  const token = (name: string): string => styles.getPropertyValue(name).trim();
  const rootFont = Number.parseFloat(styles.fontSize);
  // Lengths are rem or px tokens (the build may rewrite either form).
  const toPx = (value: string): number =>
    value.endsWith("rem")
      ? Number.parseFloat(value) * rootFont
      : Number.parseFloat(value);
  const swipeDistance = toPx(token("--monitor-swipe-distance"));
  const swipeMin = toPx(token("--monitor-swipe-min"));
  const swipeVelocity = Number.parseFloat(token("--monitor-swipe-velocity"));
  // Durations are ms or s tokens (the build rewrites 200ms as .2s).
  const toMs = (value: string): number =>
    value.endsWith("ms")
      ? Number.parseFloat(value)
      : Number.parseFloat(value) * 1000;
  const fastTime = toMs(token("--duration-fast"));
  const stepTime = toMs(token("--duration-monitor-step"));
  const stepTimeMin = toMs(token("--duration-monitor-step-min"));
  const openTime = toMs(token("--duration-monitor-open"));
  const easeOut = token("--ease-out");
  const blur = `blur(${token("--motion-blur-photo")})`;

  // ---------- Motion ----------
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
  const moving = (): boolean => !reduce.matches;
  const morphs = (): boolean =>
    moving() && typeof document.startViewTransition === "function";
  const root = document.documentElement;
  const NAME = "film-photo";

  let current = 0;
  // Each opening marks its history entry with a fresh token (and the photo
  // shown); the dialog is open exactly while that entry is the current one.
  // Arriving on such an entry with the dialog closed (forward after closing
  // by back, or a reload with the monitor open) opens it again on that photo
  // (see adopt below), so no entry is left that a back would leave without
  // any visible effect.
  const STATE_KEY = "filmMonitor";
  const INDEX_KEY = "filmPhoto";
  let openToken = 0;
  let restoration: ScrollRestoration = history.scrollRestoration;
  const entry = (): Record<string, unknown> | null =>
    history.state as Record<string, unknown> | null;
  const entryToken = (): unknown => entry()?.[STATE_KEY];
  const ownEntry = (): boolean => openToken !== 0 && entryToken() === openToken;
  // The entry remembers the photo shown: written as the page goes (a
  // reload; pagehide is too late for that in Chromium), not on every step
  // (a held arrow key would make the browser throttle history writes); a
  // forward within the page takes it from memory (closedToken, see adopt).
  // Listened to only while the monitor is open, so the page's back/forward
  // cache stays untouched otherwise.
  let closedToken: unknown;
  const keep = (): void => {
    if (ownEntry()) {
      history.replaceState({ ...entry(), [INDEX_KEY]: current }, "");
    }
  };

  // ---------- Showing a photo ----------
  // Large versions by href: asked for, and loaded. Once the one shown has
  // loaded it replaces the strip's image, and its two neighbours follow.
  const requested = new Set<string>();
  const loaded = new Set<string>();

  function fetchLarge(index: number): void {
    const href = links[index].href;
    if (requested.has(href)) return;
    requested.add(href);
    const image = new Image();
    image.addEventListener("load", () => {
      loaded.add(href);
      if (links[current].href === href && (dialog.open || opening)) {
        showLarge();
      }
    });
    image.src = href;
  }

  function showLarge(): void {
    const href = links[current].href;
    if (photo.getAttribute("src") !== href) photo.src = href;
    if (total < 2) return;
    fetchLarge(wrap(current + 1));
    fetchLarge(wrap(current - 1));
  }

  function show(index: number): void {
    current = wrap(index);
    const source = imageOf(current);
    const href = links[current].href;
    const small = source?.currentSrc ?? "";
    if (loaded.has(href)) {
      showLarge();
    } else {
      photo.src = small || href;
      fetchLarge(current);
    }
    photo.alt = source?.alt ?? "";
    photo.style.objectPosition = source?.style.objectPosition ?? "";
    count!.textContent = `${pad(current + 1)} / ${pad(total)}`;
    if (place) place.textContent = placeOf(current);
    thumbs.forEach((thumb, i) => {
      if (i === current) thumb.setAttribute("aria-current", "true");
      else thumb.removeAttribute("aria-current");
    });
    revealThumb(thumbs[current]);
  }

  // Keep the current mini frame in view inside the mini film. Not
  // scrollIntoView: that could also scroll the page behind the dialog.
  function revealThumb(thumb: HTMLElement | undefined): void {
    if (!thumb || !thumbsScroller) return;
    const box = thumbsScroller.getBoundingClientRect();
    const item = thumb.getBoundingClientRect();
    if (item.left < box.left) {
      thumbsScroller.scrollLeft -= box.left - item.left;
    } else if (item.right > box.right) {
      thumbsScroller.scrollLeft += item.right - box.right;
    }
  }

  // ---------- Stepping ----------
  // The ghost takes the image of the photo shown (and where a finger left
  // it). Transport: ghost and photo move as one piece of film by one window
  // width, the ghost out, the next photo in from the other side. Dissolve:
  // the ghost fades out with a light blur above the next one, which
  // sharpens. A new step first finishes the last one (settle).
  function settle(): void {
    for (const animation of [
      ...ghost.getAnimations(),
      ...photo.getAnimations(),
    ]) {
      animation.cancel();
    }
    photo.style.transform = "";
  }

  // The direction of a step from the mini film: to a neighbour (also round
  // the end) 1 or -1, anything further 0 (dissolve).
  function directionTo(index: number): number {
    const forward = wrap(index - current);
    if (total > 1 && forward === 1) return 1;
    if (total > 2 && forward === total - 1) return -1;
    return 0;
  }

  // `animate`: by pointer (false: by key, at once). `dir`: 1 / -1 transport
  // in that direction, 0 dissolve. `speed`: the finger's speed in px per ms
  // after a swipe (0 otherwise).
  function step(index: number, animate: boolean, dir = 0, speed = 0): void {
    const before = photo.currentSrc;
    const position = photo.style.objectPosition;
    const moved = photo.getAnimations().length > 0 || photo.style.transform;
    const shift = moved ? shiftOf() : 0;
    const shifted = moved ? `translateX(${shift}px)` : "";
    settle();
    show(index);
    if (!animate || !moving() || !before) return;
    ghost.src = before;
    ghost.style.objectPosition = position;
    if (dir !== 0) {
      const width = view.clientWidth;
      const remaining = Math.max(0, width - Math.abs(shift));
      const duration =
        speed > 0
          ? Math.min(stepTime, Math.max(stepTimeMin, remaining / speed))
          : stepTime;
      const timing = { duration, easing: easeOut };
      ghost.animate(
        [
          { opacity: 1, transform: `translateX(${shift}px)` },
          { opacity: 1, transform: `translateX(${-dir * width}px)` },
        ],
        timing,
      );
      photo.animate(
        [
          { transform: `translateX(${shift + dir * width}px)` },
          { transform: "none" },
        ],
        timing,
      );
      return;
    }
    const timing = { duration: fastTime, easing: easeOut };
    ghost.animate(
      [
        { opacity: 1, filter: "none", transform: shifted || "none" },
        { opacity: 0, filter: blur, transform: shifted || "none" },
      ],
      timing,
    );
    photo.animate([{ filter: blur }, { filter: "none" }], timing);
  }

  // ---------- Opening and closing ----------
  // One view transition at a time: each clears the shared name everywhere,
  // gives it to the photo it starts from, and in its update to the photo it
  // ends on. A newer one makes an older one stale (`run`): the older one's
  // update still runs, but names nothing.
  // The name comes with data-film-name (motion.css), not as an inline style:
  // Chromium writes an inline style back into the attribute late, so one
  // set and cleared again leaves an empty style="" behind.
  let run = 0;
  const name = (element: HTMLElement): void => {
    element.dataset.filmName = "";
  };
  const unname = (element: HTMLElement): void => {
    delete element.dataset.filmName;
  };
  const clearNames = (): void => {
    for (const element of document.querySelectorAll<HTMLElement>(
      "[data-film-name]",
    )) {
      unname(element);
    }
  };

  // The browser moves a view transition's groups by animating width and
  // height (and blends old and new by animating mix-blend-mode). Here the
  // moves become transform alone: a group that changes its box keeps one
  // fixed size (the larger of its two boxes, motion.css via
  // html[data-film-morph]) and is scaled from the first box to the last, on
  // the browser's own timing; a group that keeps its box stands still, and
  // the blend is set without an animation (motion.css). Returns the move, to
  // be cancelled once the transition is over (it holds its last frame).
  const px = (value: unknown): number => Number.parseFloat(String(value));
  const matrix = (value: unknown): DOMMatrix =>
    new DOMMatrix(
      typeof value === "string" && value !== "none" ? value : undefined,
    );
  let morphSheet: CSSStyleSheet | null = null;
  function onlyTransform(): Animation | null {
    let move: Animation | null = null;
    for (const animation of document.getAnimations()) {
      const effect = animation.effect as KeyframeEffect | null;
      const pseudo = effect?.pseudoElement ?? "";
      if (!effect || !pseudo.startsWith("::view-transition")) continue;
      const frames = effect.getKeyframes();
      const animated = new Set(
        frames.flatMap((frame) =>
          Object.keys(frame).filter(
            (key) =>
              !["offset", "computedOffset", "easing", "composite"].includes(
                key,
              ),
          ),
        ),
      );
      if (animated.size === 1 && animated.has("mixBlendMode")) {
        animation.cancel();
        continue;
      }
      if (!pseudo.startsWith("::view-transition-group(")) continue;
      const first = frames[0];
      const last = frames[frames.length - 1];
      const box = (frame: ComputedKeyframe) => ({
        width: px(frame.width),
        height: px(frame.height),
        transform: String(frame.transform ?? "none"),
      });
      const from = box(first);
      const to = box(last);
      const sizes = [from.width, from.height, to.width, to.height];
      if (!sizes.every((value) => Number.isFinite(value) && value > 0)) {
        continue;
      }
      if (
        from.width === to.width &&
        from.height === to.height &&
        matrix(from.transform).toString() === matrix(to.transform).toString()
      ) {
        animation.cancel();
        continue;
      }
      if (pseudo !== `::view-transition-group(${NAME})`) continue;
      animation.cancel();
      const size = from.width * from.height >= to.width * to.height ? from : to;
      // The fixed size lives in a sheet of its own, not in an inline style
      // on <html> (which would leave style="" behind, see clearNames).
      if (!morphSheet) {
        morphSheet = new CSSStyleSheet();
        document.adoptedStyleSheets = [
          ...document.adoptedStyleSheets,
          morphSheet,
        ];
      }
      morphSheet.replaceSync(
        `:root { --film-morph-width: ${size.width}px; --film-morph-height: ${size.height}px; }`,
      );
      root.dataset.filmMorph = "";
      // The browser's matrix places a box of its own size about its centre;
      // here the fixed box is scaled down to that size from its corner.
      const place = (frame: typeof from): string =>
        new DOMMatrix()
          .translate(frame.width / 2, frame.height / 2)
          .multiply(matrix(frame.transform))
          .translate(-frame.width / 2, -frame.height / 2)
          .scale(frame.width / size.width, frame.height / size.height)
          .toString();
      const easing = first.easing ?? easeOut;
      move = document.documentElement.animate(
        [{ transform: place(from), easing }, { transform: place(to) }],
        {
          duration: effect.getTiming().duration,
          fill: "both",
          pseudoElement: pseudo,
        },
      );
    }
    return move;
  }
  const dropMorph = (): void => {
    delete root.dataset.filmMorph;
    morphSheet?.replaceSync("");
  };

  function morph(
    kind: "open" | "close",
    from: HTMLElement | null,
    update: () => HTMLElement | null,
  ): void {
    const id = ++run;
    clearNames();
    dropMorph();
    if (from) name(from);
    root.dataset.filmTransition = kind;
    const transition = document.startViewTransition(async () => {
      const to = update();
      if (id !== run) return;
      if (from) unname(from);
      if (!to) return;
      name(to);
      // The new state is captured once this resolves: wait until the photo
      // can be painted, at most as long as the move itself.
      if (to === photo) {
        await Promise.race([
          photo.decode().catch(() => undefined),
          new Promise((resolve) => setTimeout(resolve, openTime)),
        ]);
      }
    });
    // Skipped by a newer one (or not possible): no animation, the state is
    // applied all the same.
    let move: Animation | null = null;
    transition.ready
      .then(() => {
        if (id === run) move = onlyTransform();
      })
      .catch(() => undefined);
    void transition.finished
      .catch(() => undefined)
      .then(() => {
        move?.cancel();
        if (id !== run) return;
        clearNames();
        dropMorph();
        delete root.dataset.filmTransition;
        // A click during the transition lands on the page behind it and
        // takes the focus to body: give it back where the update put it.
        const lost =
          document.activeElement === null ||
          document.activeElement === document.body;
        if (
          kind === "open" &&
          dialog.open &&
          !dialog.contains(document.activeElement)
        ) {
          closeButton!.focus();
        } else if (kind === "close" && !dialog.open && lost) {
          links[current].focus({ preventScroll: true });
        }
      });
  }

  // By key (Enter on a frame, Esc, a key press on "Schließen") the monitor
  // opens and closes at once, like every keyboard action here; by pointer,
  // and by the browser's back, it moves.
  let opening = false;
  function open(index: number, byKey = false): void {
    if (opening) return;
    if (dialog.open) {
      step(index, false);
      return;
    }
    openToken = Date.now();
    // The page does not scroll while the monitor is open, so going back must
    // not restore an older scroll position of the entry below (Chromium keeps
    // the one from before the last same-page navigation). "manual" is copied
    // to the new entry; closing hands the page entry back its own mode.
    restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    history.pushState({ [STATE_KEY]: openToken, [INDEX_KEY]: wrap(index) }, "");
    const enter = (): HTMLElement | null => {
      opening = false;
      // Gone back before it showed: stay closed.
      if (!ownEntry()) {
        history.scrollRestoration = restoration;
        openToken = 0;
        return null;
      }
      // The photo first, so the dialog never shows (or fetches) another one.
      settle();
      show(index);
      dialog.showModal();
      window.addEventListener("beforeunload", keep);
      revealThumb(thumbs[current]);
      closeButton!.focus();
      return photo;
    };
    if (byKey || !morphs()) {
      enter();
      return;
    }
    opening = true;
    morph("open", imageOf(wrap(index)), enter);
  }

  // Closes the dialog itself (every way out ends here or in the browser
  // closing it, see below); flies back into the strip's frame of the photo
  // shown last. That frame gets the focus inside the update, so a scroll to
  // it happens before the end state is captured.
  function hide(byKey = false): void {
    if (!dialog.open) return;
    settle();
    if (byKey || !morphs()) {
      dialog.close();
      return;
    }
    morph("close", photo, () => {
      if (dialog.open) dialog.close();
      links[current].focus();
      return imageOf(current);
    });
  }

  // Every way out takes the same single history step: Esc and "Schließen"
  // go back through the monitor's entry, popstate then closes the dialog.
  // The browser may also close a modal dialog on its own (Chromium closes it
  // while going back, and on a repeated Esc); so the clean-up runs on the
  // dialog's close event, whoever closed it, and drops the entry if it is
  // still current. `leaving` keeps that from taking a second step while the
  // first is under way.
  // `closingByKey` carries how it was closed over the history step.
  let leaving = false;
  let closingByKey = false;
  function close(byKey: boolean): void {
    if (!dialog.open) return;
    if (ownEntry() && !leaving) {
      leaving = true;
      closingByKey = byKey;
      history.back();
    } else if (!ownEntry()) {
      hide(byKey);
    }
  }

  // Back on an entry of an earlier opening while the dialog is closed (a
  // forward after closing by back, or a reload with the monitor open): open
  // it again, at once, on the photo that entry remembers, and make the entry
  // its own. Its page entry below keeps its scroll mode ("auto"; this entry
  // was "manual" already).
  function adopt(): void {
    const token = entryToken();
    if (typeof token !== "number" || dialog.open || opening) return;
    const saved =
      token === closedToken ? current : Number(entry()?.[INDEX_KEY]);
    openToken = token;
    restoration = "auto";
    settle();
    show(Number.isInteger(saved) ? saved : 0);
    dialog.showModal();
    window.addEventListener("beforeunload", keep);
    revealThumb(thumbs[current]);
    closeButton!.focus();
  }

  window.addEventListener("popstate", () => {
    leaving = false;
    const byKey = closingByKey;
    closingByKey = false;
    if (!ownEntry() && dialog.open) hide(byKey);
    else if (!dialog.open) adopt();
  });

  dialog.addEventListener("close", () => {
    history.scrollRestoration = restoration;
    if (ownEntry() && !leaving) {
      leaving = true;
      history.back();
    }
    window.removeEventListener("beforeunload", keep);
    closedToken = openToken;
    openToken = 0;
    links[current].focus();
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close(true);
  });

  // A click without a pointer (detail 0) came from a key.
  closeButton.addEventListener("click", (event) => close(event.detail === 0));

  links.forEach((link, index) => {
    link.addEventListener("click", (event) => {
      if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      event.preventDefault();
      open(index, event.detail === 0);
    });
  });

  // ---------- Stepping controls ----------
  // A press on the mini film by key (Enter / Space: click without a pointer,
  // detail 0) changes at once, like the arrow keys.
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", (event) =>
      step(index, event.detail > 0, directionTo(index)),
    );
  });

  // The buttons beside the photo: by pointer film transport in their
  // direction, by key (click without a pointer, detail 0) at once.
  for (const button of stepButtons) {
    const offset = Number(button.dataset.monitorButton);
    button.addEventListener("click", (event) =>
      step(current + offset, event.detail > 0, offset),
    );
  }

  // A swipe ends in a click on the half it started on: ignore that one.
  let swiped = false;
  for (const zone of dialog.querySelectorAll<HTMLElement>(
    "[data-monitor-step]",
  )) {
    const offset = Number(zone.dataset.monitorStep);
    zone.addEventListener("click", () => {
      if (swiped) {
        swiped = false;
        return;
      }
      step(current + offset, true, offset);
    });
  }

  // Tab stays inside: a modal dialog alone would let it leave for the
  // browser's own controls after the last button.
  const focusables = [closeButton, ...stepButtons, ...thumbs];
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "Tab") {
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !dialog.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
      return;
    }
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      // Also keeps the mini film from scrolling on its own.
      event.preventDefault();
      step(current + (event.key === "ArrowRight" ? 1 : -1), false);
      if (thumbs.includes(document.activeElement as HTMLButtonElement)) {
        thumbs[current].focus();
      }
    }
  });

  // Swipe: touch and pen only (a mouse has the halves). Sideways movement is
  // left to the script (touch-action: pan-y pinch-zoom on the stage); a
  // vertical one the browser takes over (pointercancel). Touch pointers stay
  // with the element they started on, so no capture is needed. While the
  // finger moves sideways the photo follows it 1:1; if the swipe does not
  // count it springs back. A new touch during that picks the photo up where
  // it is (`base`), so it never jumps.
  let start: {
    id: number;
    x: number;
    y: number;
    time: number;
    base: number;
  } | null = null;

  const shiftOf = (): number =>
    new DOMMatrixReadOnly(getComputedStyle(photo).transform).m41;

  function springBack(): void {
    const from = photo.style.transform;
    photo.style.transform = "";
    if (!from || !moving()) return;
    photo.animate([{ transform: from }, { transform: "none" }], {
      duration: fastTime,
      easing: easeOut,
    });
  }

  stage.addEventListener("pointerdown", (event) => {
    swiped = false;
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    const base = photo.getAnimations().length > 0 ? shiftOf() : 0;
    settle();
    if (base) photo.style.transform = `translateX(${base}px)`;
    start = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
      base,
    };
  });
  stage.addEventListener("pointermove", (event) => {
    if (!start || event.pointerId !== start.id || !moving()) return;
    const dx = event.clientX - start.x;
    if (Math.abs(dx) < Math.abs(event.clientY - start.y)) return;
    photo.style.transform = `translateX(${start.base + dx}px)`;
  });
  stage.addEventListener("pointerup", (event) => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const time = Math.max(1, event.timeStamp - start.time);
    start = null;
    const distance = Math.abs(dx);
    const long = distance >= swipeDistance;
    const quick = distance >= swipeMin && distance / time >= swipeVelocity;
    if (distance <= Math.abs(dy) || (!long && !quick)) {
      springBack();
      return;
    }
    swiped = true;
    const dir = dx < 0 ? 1 : -1;
    step(current + dir, true, dir, distance / time);
  });
  stage.addEventListener("pointercancel", () => {
    start = null;
    springBack();
  });

  adopt();

  // ---------- Readout line under the strip ----------
  if (number && numberPlace) {
    const countText = number.textContent ?? "";
    let hovered: number | null = null;
    let focused: number | null = null;
    const render = (): void => {
      const index = hovered ?? focused;
      if (index === null) {
        number.textContent = countText;
        numberPlace.textContent = "";
        return;
      }
      number.textContent = pad(index + 1);
      const name = placeOf(index);
      numberPlace.textContent = name ? `· ${name}` : "";
    };
    links.forEach((link, index) => {
      link.addEventListener("pointerenter", (event) => {
        if (event.pointerType !== "mouse") return;
        hovered = index;
        render();
      });
      link.addEventListener("pointerleave", () => {
        hovered = null;
        render();
      });
      link.addEventListener("focus", () => {
        focused = index;
        render();
      });
      link.addEventListener("blur", () => {
        focused = null;
        render();
      });
    });
  }
}

export {};
