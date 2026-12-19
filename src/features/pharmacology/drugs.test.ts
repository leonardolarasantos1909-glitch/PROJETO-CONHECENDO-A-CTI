import { describe, expect, it } from "vitest";
import dilution from "../knowledge/diluicoes.json";
import { pharmacology } from "./drugs";
import { events } from "../expansion/clinical-catalog";
import { intercorrenceCase } from "../expansion/intercurrence-cases";
import { searchContent } from "../../search";

describe("catálogo de Farmacologia intensiva", () => {
  it("vincula 16 fichas às apresentações existentes, sem confundir cetamina e escetamina", () => {
    expect(new Set(pharmacology.map(({ id }) => id)).size).toBe(16);
    const presentations = new Set(dilution.records.map(({ column }) => column));
    expect(pharmacology.every((drug) => drug.presentationIds.every((id) => presentations.has(id)))).toBe(true);
    expect(pharmacology.find(({ id }) => id === "cetamina")).toMatchObject({ presentationIds: [], alternate: "escetamina" });
  });
  it("mantém fontes e termos equivalentes pesquisáveis sem alterar a planilha", () => {
    const cardiovascular = pharmacology.find(({ id }) => id === "noradrenalina");
    expect(cardiovascular?.sources.some(({ href }) => href === "#apostilas/medicacoes-bombas-infusao/8")).toBe(true);
    expect(searchContent("norepinefrina farmacologia").some(({ href }) => href === "#farmacologia/noradrenalina")).toBe(true);
  });
});

it("fornece um caso educacional próprio para cada intercorrência existente", () => {
  const cases = events.map(({ id, title }) => intercorrenceCase(id, title));
  expect(cases.filter(Boolean)).toHaveLength(26);
  expect(new Set(cases.map((entry) => entry?.situation)).size).toBe(26);
  expect(new Set(cases.map((entry) => entry?.answer))).toEqual(new Set(["A", "B"]));
});
