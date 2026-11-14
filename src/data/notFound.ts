// Texts of the 404 page (src/pages/404.astro). Interface copy, not content
// from Basti: nothing here describes him or his work.

export interface NotFoundPage {
  /** Document title prefix and h1. */
  title: string;
  /** Short hint below the heading. */
  hint: string;
  /** Label of the link back to the start page. */
  homeLabel: string;
}

export const notFound: NotFoundPage = {
  title: "Seite nicht gefunden",
  hint: "Unter dieser Adresse gibt es nichts. Vielleicht ist der Link veraltet oder vertippt.",
  homeLabel: "Zur Startseite",
};
