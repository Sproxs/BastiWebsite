/*
 * Resolves once every stylesheet linked in the document has loaded (or
 * failed to). Chromium and Firefox run module scripts only after the
 * stylesheets in front of them; WebKit (Safari) does not: there a module
 * script can run before any stylesheet applies, and every design token read
 * through getComputedStyle comes back empty (Schritt 39: the theme shutter
 * threw, the timecode and the section spy read nothing). Scripts that read
 * tokens while they start await this first.
 */
export function styled(): Promise<void> {
  const pending = Array.from(
    document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]'),
  ).filter((link) => link.sheet === null);
  if (pending.length === 0 || document.readyState === "complete") {
    return Promise.resolve();
  }
  return new Promise((resolve) => {
    let left = pending.length;
    const done = (): void => {
      left -= 1;
      if (left === 0) resolve();
    };
    for (const link of pending) {
      link.addEventListener("load", done, { once: true });
      link.addEventListener("error", done, { once: true });
    }
    // A stylesheet that failed before this ran reports nothing more; the
    // page's load event comes after every stylesheet either way.
    window.addEventListener("load", () => resolve(), { once: true });
  });
}
