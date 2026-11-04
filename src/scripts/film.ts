/*
 * Film strip and its large view, the "Monitor" (docs/TASKS.md Schritt 31;
 * markup and styles in FilmStrip.astro and PhotoMonitor.astro).
 *
 * - A click on a frame of the strip (or Enter on a focused one) opens the
 *   monitor instead of the image file. Modified clicks (new tab, ...) are
 *   left to the browser. Without JS the link simply opens the file.
 * - Inside: the left / right half of the photo, the mini film, the arrow keys
 *   and a sideways swipe on a touch screen step back and forth, wrapping
 *   round at both ends. A swipe counts once it is long enough or fast enough
 *   (tokens.css, --monitor-swipe-*).
 * - Opening adds a history entry, so the browser's / phone's back closes the
 *   monitor instead of leaving the page. Esc and "Schließen" go back through
 *   that entry (history.back()); popstate then closes the dialog without a
 *   further step. Focus goes to "Schließen" on opening and back to the
 *   strip's frame of the photo shown last on closing.
 * - The large photo is the href of the strip's link: loaded when shown, the
 *   two neighbours are fetched right after.
 * - The readout line under the strip shows the number (and the place, once
 *   real) of the frame under the mouse or with focus, else the count.
 * No motion here (Schritt 32).
 */

const film = document.querySelector<HTMLElement>(".film");
const dialog = film?.querySelector<HTMLDialogElement>("[data-monitor]");

if (film && dialog) setUp(film, dialog);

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
  const thumbsScroller = thumbs[0]?.closest<HTMLElement>(".monitor__film");
  const number = film.querySelector<HTMLElement>("[data-film-number]");
  const numberPlace = film.querySelector<HTMLElement>("[data-film-place]");
  if (!count || !stage || !closeButton || links.length === 0) return;

  // The large photo, created here without a source, so nothing large loads
  // before the first click (PhotoMonitor.astro). Behind the viewfinder marks
  // and the halves.
  const photo = document.createElement("img");
  photo.className = "monitor__photo";
  photo.decoding = "async";
  photo.alt = "";
  stage.prepend(photo);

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

  let current = 0;
  // Each opening marks its history entry with a fresh token; the dialog is
  // open exactly while that entry is the current one.
  const STATE_KEY = "filmMonitor";
  let openToken = 0;
  let restoration: ScrollRestoration = history.scrollRestoration;
  const entryToken = (): unknown =>
    (history.state as Record<string, unknown> | null)?.[STATE_KEY];
  const ownEntry = (): boolean => openToken !== 0 && entryToken() === openToken;

  // A reload while a monitor entry was current: the dialog is closed, so the
  // entry must not claim otherwise.
  if (entryToken() !== undefined) history.replaceState(null, "");

  // ---------- Showing a photo ----------
  const preload = (index: number): void => {
    const image = new Image();
    image.src = links[index].href;
  };

  function show(index: number): void {
    current = wrap(index);
    const source = imageOf(current);
    photo.src = links[current].href;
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

  // Once the photo shown has loaded, its two neighbours follow.
  photo.addEventListener("load", () => {
    if (!dialog.open || total < 2) return;
    preload(wrap(current + 1));
    preload(wrap(current - 1));
  });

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

  // ---------- Opening and closing ----------
  function open(index: number): void {
    if (dialog.open) {
      show(index);
      return;
    }
    // The photo first, so the dialog never shows (or fetches) another one.
    show(index);
    dialog.showModal();
    revealThumb(thumbs[current]);
    openToken = Date.now();
    // The page does not scroll while the monitor is open, so going back must
    // not restore an older scroll position of the entry below (Chromium keeps
    // the one from before the last same-page navigation). "manual" is copied
    // to the new entry; closing hands the page entry back its own mode.
    restoration = history.scrollRestoration;
    history.scrollRestoration = "manual";
    history.pushState({ [STATE_KEY]: openToken }, "");
    closeButton!.focus();
  }

  // Every way out takes the same single history step: Esc and "Schließen"
  // go back through the monitor's entry, popstate then closes the dialog.
  // The browser may also close a modal dialog on its own (Chromium closes it
  // while going back, and on a repeated Esc); so the clean-up runs on the
  // dialog's close event, whoever closed it, and drops the entry if it is
  // still current. `leaving` keeps that from taking a second step while the
  // first is under way.
  let leaving = false;
  function close(): void {
    if (!dialog.open) return;
    if (ownEntry() && !leaving) {
      leaving = true;
      history.back();
    } else if (!ownEntry()) {
      dialog.close();
    }
  }

  window.addEventListener("popstate", () => {
    leaving = false;
    if (!ownEntry() && dialog.open) dialog.close();
  });

  dialog.addEventListener("close", () => {
    history.scrollRestoration = restoration;
    if (ownEntry() && !leaving) {
      leaving = true;
      history.back();
    }
    openToken = 0;
    links[current].focus();
  });

  dialog.addEventListener("cancel", (event) => {
    event.preventDefault();
    close();
  });

  closeButton.addEventListener("click", close);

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
      open(index);
    });
  });

  // ---------- Stepping ----------
  thumbs.forEach((thumb, index) => {
    thumb.addEventListener("click", () => show(index));
  });

  // A swipe ends in a click on the half it started on: ignore that one.
  let swiped = false;
  for (const zone of dialog.querySelectorAll<HTMLElement>(
    "[data-monitor-step]",
  )) {
    const step = Number(zone.dataset.monitorStep);
    zone.addEventListener("click", () => {
      if (swiped) {
        swiped = false;
        return;
      }
      show(current + step);
    });
  }

  // Tab stays inside: a modal dialog alone would let it leave for the
  // browser's own controls after the last button.
  const focusables = [closeButton, ...thumbs];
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
      show(current + (event.key === "ArrowRight" ? 1 : -1));
      if (thumbs.includes(document.activeElement as HTMLButtonElement)) {
        thumbs[current].focus();
      }
    }
  });

  // Swipe: touch and pen only (a mouse has the halves). Sideways movement is
  // left to the script (touch-action: pan-y pinch-zoom on the stage).
  let start: { id: number; x: number; y: number; time: number } | null = null;
  stage.addEventListener("pointerdown", (event) => {
    swiped = false;
    if (event.pointerType === "mouse" || !event.isPrimary) return;
    start = {
      id: event.pointerId,
      x: event.clientX,
      y: event.clientY,
      time: event.timeStamp,
    };
  });
  stage.addEventListener("pointerup", (event) => {
    if (!start || event.pointerId !== start.id) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    const time = Math.max(1, event.timeStamp - start.time);
    start = null;
    const distance = Math.abs(dx);
    if (distance <= Math.abs(dy)) return;
    const long = distance >= swipeDistance;
    const fast = distance >= swipeMin && distance / time >= swipeVelocity;
    if (!long && !fast) return;
    swiped = true;
    show(current + (dx < 0 ? 1 : -1));
  });
  stage.addEventListener("pointercancel", () => {
    start = null;
  });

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
