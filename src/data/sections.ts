// Sections of the start page that the header's jump navigation leads to.
// One source for both the section heading and its navigation label, so the
// two can never drift apart. `id` is the anchor (`#id`) on the <section>.
// The hero is not listed: it is the top of the page.

export interface PageSection {
  /** Anchor id of the <section> element. */
  id: string;
  /** Visible section heading (h2) and navigation label. */
  label: string;
}

export const sections = {
  about: { id: "about", label: "Über mich" },
  works: { id: "works", label: "Werkschau" },
  cv: { id: "cv", label: "Lebenslauf" },
  contact: { id: "contact", label: "Kontakt" },
} satisfies Record<string, PageSection>;

/** Order of the jump navigation = order on the page. */
export const sectionNav: PageSection[] = [
  sections.about,
  sections.works,
  sections.cv,
  sections.contact,
];
