import { describe, expect, it } from "vitest";
import { searchContent } from "../../search";
import { categoryOf, studyItem } from "../v2/study-records";
import { iotHref, pcrStudyHref } from "./emergency-routes";
import {
  iotCareStages,
  iotChecklist,
  iotMaterials,
  iotMedicationGroups,
  iotReferences,
  iotTrayCases,
} from "./iot-content";
import {
  pcrCases,
  pcrMedicines,
  pcrReferences,
  pcrRestockChecklist,
  pcrReversibleCauses,
  pcrRhythms,
} from "./pcr-content";

describe("Urgência e Emergência no CTI Adulto", () => {
  it("inclui os módulos na pesquisa e no progresso de estudos", () => {
    expect(searchContent("capnografia").map(({ href }) => href)).toContain(iotHref);
    expect(searchContent("AHA 2025 ritmos").map(({ href }) => href)).toContain(pcrStudyHref);
    for (const href of [iotHref, pcrStudyHref]) {
      expect(studyItem(href)?.href).toBe(href);
      expect(categoryOf(href)).toBe("Urgência e emergência");
    }
  });

  it("vincula cada alternativa e gabarito da bandeja de IOT a uma ficha ilustrável", () => {
    const materials = new Set(iotMaterials.map(({ id }) => id));
    expect(materials.size).toBe(iotMaterials.length);
    expect(iotTrayCases.length).toBeGreaterThanOrEqual(4);
    expect(new Set(iotTrayCases.map(({ id }) => id)).size).toBe(iotTrayCases.length);

    for (const question of iotTrayCases) {
      expect(question.options).toContain(question.answer);
      expect(new Set(question.options).size).toBe(question.options.length);
      expect(question.options.length).toBeGreaterThan(1);
      expect(question.options.every((option) => materials.has(option))).toBe(true);
      expect(question.explanation.trim()).not.toBe("");
    }
  });

  it("organiza as cinco categorias farmacológicas e os três momentos do cuidado na IOT", () => {
    expect(iotMedicationGroups).toHaveLength(5);
    for (const category of iotMedicationGroups) {
      expect(category.drugs.length).toBeGreaterThan(0);
      for (const drug of category.drugs) {
        for (const field of [drug.name, drug.purpose, drug.attention, drug.nursing]) {
          expect(field.trim()).not.toBe("");
        }
      }
    }
    expect(iotCareStages).toHaveLength(3);
    for (const stage of iotCareStages) {
      expect(stage.technical.length).toBeGreaterThan(0);
      expect(stage.nurse.length).toBeGreaterThan(0);
    }
  });

  it("discrimina os ritmos de PCR, as causas reversíveis e os fármacos de uso específico", () => {
    expect(Object.fromEntries(pcrRhythms.map(({ id, shockable }) => [id, shockable]))).toEqual({
      fv: true,
      tvsp: true,
      aesp: false,
      assistolia: false,
    });
    expect(pcrRhythms).toHaveLength(4);
    expect(pcrReversibleCauses.filter(({ group }) => group === "H")).toHaveLength(5);
    expect(pcrReversibleCauses.filter(({ group }) => group === "T")).toHaveLength(5);
    expect(new Set(pcrMedicines.map(({ category }) => category))).toEqual(new Set(["principais", "especificas"]));
  });

  it("valida as questões comentadas e mantém identificadores estáveis nos checklists", () => {
    expect(pcrCases.length).toBeGreaterThanOrEqual(4);
    expect(new Set(pcrCases.map(({ id }) => id)).size).toBe(pcrCases.length);
    for (const exercise of pcrCases) {
      expect(exercise.questions.length).toBeGreaterThan(0);
      for (const question of exercise.questions) {
        expect(question.options.length).toBeGreaterThan(1);
        expect(question.options[question.correct]).toBeTruthy();
        expect(question.explanation.trim()).not.toBe("");
      }
    }
    for (const checklist of [iotChecklist, pcrRestockChecklist]) {
      expect(checklist.length).toBeGreaterThan(0);
      expect(new Set(checklist.map(({ id }) => id)).size).toBe(checklist.length);
      expect(checklist.every(({ text }) => text.trim() !== "")).toBe(true);
    }
  });

  it("vincula as fontes à SCCM e à AHA por meio de referências HTTPS", () => {
    const iotLinks = iotReferences.map(({ href }) => href);
    const pcrLinks = pcrReferences.map(({ href }) => href);
    expect(iotLinks.some((link) => /https:\/\/(?:www\.)?sccm\.org\//.test(link))).toBe(true);
    expect(pcrLinks.some((link) => /https:\/\/cpr\.heart\.org\//.test(link))).toBe(true);
    expect([...iotLinks, ...pcrLinks].every((link) => new URL(link).protocol === "https:")).toBe(true);
  });
});
