import type { CompareRow } from "./types";

export type CompareRowTriple = {
  criterion: string;
  incumbent: string;
  aegis: string;
};

/** Bilingual comparison row for CompareOutcomeTable. */
export function compareRow(fr: CompareRowTriple, en: CompareRowTriple): CompareRow {
  return {
    criterion: { fr: fr.criterion, en: en.criterion },
    incumbent: { fr: fr.incumbent, en: en.incumbent },
    aegis: { fr: fr.aegis, en: en.aegis },
  };
}