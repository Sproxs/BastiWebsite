// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Rechtliches".
// Impressumsangaben nach § 5 TMG — nichts hier wird geraten, auch keine
// "realistisch klingenden" Platzhalter (siehe CLAUDE.md "Nicht tun").

export interface Impressum {
  name: string;
  address: string;
  /** Kontaktangabe nach § 5 TMG, z. B. E-Mail und/oder Telefon. */
  contact: string;
}

export interface Legal {
  impressum: Impressum;
  datenschutzText: string;
}

export const legal: Legal = {
  impressum: {
    name: "TODO(content): Name (§ 5 TMG)",
    address: "TODO(content): Anschrift (§ 5 TMG)",
    contact: "TODO(content): Kontakt nach § 5 TMG (E-Mail und/oder Telefon)",
  },
  datenschutzText: "TODO(content): Datenschutzerklärungstext",
};
