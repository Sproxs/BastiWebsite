// TODO(content): siehe CLAUDE.md "Platzhalter-Register", Bereich "Über mich".

export interface About {
  /** Biografietext für die Sektion "Über mich". */
  bio: string;
  /** Optionales Profilbild; bleibt null, bis ein echtes Foto vorliegt. */
  portrait: string | null;
}

export const about: About = {
  bio: "TODO(content): Biografietext für die Sektion „Über mich“",
  // TODO(content): optionales Profilbild — Pfad eintragen, sobald ein echtes Foto vorliegt.
  portrait: null,
};
