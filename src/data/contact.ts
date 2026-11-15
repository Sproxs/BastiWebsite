// Kontakt (CLAUDE.md "Platzhalter-Register", Bereich "Kontakt"). Kontakt
// besteht laut docs/TASKS.md (Schritt 09) ausschließlich aus Links — kein
// Formular, kein externer Formular-Dienst. Profil-Links gibt es nicht
// (Nutzerentscheidung 2026-11-15, Schritt 48): einziger Weg ist die E-Mail.

export interface Contact {
  email: string;
}

export const contact: Contact = {
  // Geliefert von Basti am 2026-11-15; kleines „r“ auf Nutzerwunsch.
  email: "rothbas16@gmail.com",
};
