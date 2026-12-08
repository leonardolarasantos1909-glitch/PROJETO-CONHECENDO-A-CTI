import { describe, expect, it } from "vitest";
import { normalizeSearch } from "../../search";
import catalog from "../knowledge/diluicoes.json";
import { specialtyReferenceNumbers } from "../specialties/SpecialtyMarkdown";
import {
  cardioMedicationLinks,
  cardioReferences,
  cardioRhythmNotes,
  cardioSections,
} from "./cardio-content";

describe("Catálogo do CTI Cardio", () => {
  it("oferece as 18 rotas e vincula os números citados às referências originais", () => {
    expect(cardioSections).toHaveLength(18);
    expect(new Set(cardioSections.map(({ href }) => href)).size).toBe(18);
    const ids = cardioReferences.map(({ id }) => id);
    expect(ids).toEqual(
      Array.from({ length: 15 }, (_, index) => String(index + 1)),
    );
    for (const section of cardioSections) {
      for (const id of specialtyReferenceNumbers(section.markdown))
        expect(ids).toContain(id);
    }
    expect(
      cardioReferences.flatMap(
        ({ markdown }) => markdown.match(/https:\/\/\S+/g) ?? [],
      ),
    ).toHaveLength(17);
  });

  it("usa os alertas de ritmos da fonte e abre apenas buscas com registros na Diluição", () => {
    expect(Object.keys(cardioRhythmNotes)).toHaveLength(16);
    expect(cardioRhythmNotes.AESP.alerts).toContain(
      "apenas por desenho de ECG",
    );
    const names = catalog.records.map(({ name }) => normalizeSearch(name));
    for (const [, query] of cardioMedicationLinks) {
      const words = normalizeSearch(query).split(" ");
      expect(
        names.some((name) => words.every((word) => name.includes(word))),
      ).toBe(true);
    }
  });
});
