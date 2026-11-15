// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Kontakt".
// Kontakt besteht laut docs/TASKS.md (Schritt 09) ausschließlich aus Links — kein
// Formular, kein externer Formular-Dienst.

export interface ContactLink {
  label: string;
  url: string;
}

export interface Contact {
  email: string;
  links: ContactLink[];
}

export const contact: Contact = {
  // Geliefert von Basti am 2026-11-15, Schreibweise wie geliefert.
  email: "Rothbas16@gmail.com",
  links: [
    {
      label: "TODO(content): Plattform, z. B. Vimeo",
      url: "TODO(content): Profil-Link",
    },
    {
      label: "TODO(content): Plattform, z. B. Instagram",
      url: "TODO(content): Profil-Link",
    },
  ],
};
