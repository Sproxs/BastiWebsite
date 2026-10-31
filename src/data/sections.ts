// Sections of the start page that the header's jump navigation leads to.
// One source for both the section heading and its navigation label, so the
// two can never drift apart. `id` is the anchor (`#id`) on the <section>:
// German and ASCII-only, because it shows in the address bar (docs/TASKS.md
// Schritt 18). The section's h2 carries the id `${id}-heading`.
// The hero is not listed: it is the top of the page.

export interface PageSection {
  /** Anchor id of the <section> element. */
  id: string;
  /** Visible section heading (h2) and navigation label. */
  label: string;
}

export const sections = {
  about: { id: "ueber-mich", label: "Über mich" },
  works: { id: "werkschau", label: "Werkschau" },
  cv: { id: "lebenslauf", label: "Lebenslauf" },
  contact: { id: "kontakt", label: "Kontakt" },
} satisfies Record<string, PageSection>;

/** Order of the jump navigation = order on the page. */
export const sectionNav: PageSection[] = [
  sections.about,
  sections.works,
  sections.cv,
  sections.contact,
];
