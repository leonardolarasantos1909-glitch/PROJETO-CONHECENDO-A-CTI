import { describe, expect, it } from "vitest";
import { convertInfusion } from "./infusion";
import { applyRevisions, composeNote, noteProblems, reviewNote } from "./note-model";
import { events, labGroups } from "./clinical-catalog";
import { searchContent } from "../../search";

describe("anotação educacional", () => {
  it("deixa o registro vazio até o usuário fornecer um dado", () => {
    expect(composeNote({}, [{}], [])).toBe("");
    const text = composeNote({ "Frequência cardíaca (bpm)": "87", "Volume urinário (mL)": "27,5" }, [
      { "Tipo de acesso": "CVC", "Lateralidade": "Direita" },
      { "Tipo de acesso": "AVP", "Localização": "Antebraço esquerdo" },
    ], ["Higiene oral"]);
    expect(text).toContain("87");
    expect(text).toContain("27,5");
    expect(text).toContain("Acesso vascular 2");
    expect(text).toContain("Antebraço esquerdo");
    expect(text).not.toMatch(/afebril|sem intercorrências|pérvio|estável|sem sinais/i);
  });
  it("sinaliza incompatibilidades explícitas e não infere dados ausentes", () => {
    expect(noteProblems({ "Eliminação urinária": "Ausência de diurese observada", "Volume urinário (mL)": "8",
      "Suporte respiratório": "Ar ambiente", "Ventilação mecânica": "Em uso", "Saturação (%)": "110" })).toHaveLength(3);
    expect(noteProblems({ "Eliminação urinária": "Ausência de diurese observada" })).toEqual([]);
  });
  it("aplica só sugestões aceitas e não presume o tipo de dispositivo", () => {
    const text = "Paciente tá com tubo, tava com sonda.";
    const { revisions, questions } = reviewNote(text);
    expect(revisions).toHaveLength(2);
    expect(questions.some((item) => item.includes("tipo de tubo"))).toBe(true);
    expect(applyRevisions(text, [revisions[0]])).toBe("Paciente está com tubo, tava com sonda.");
    expect(applyRevisions(text, [])).toBe(text);
  });
});

describe("conversão de infusão", () => {
  const base = { from: "mL/h", to: "mcg/kg/min", rate: "24", weight: "80", strength: "4", finalVolume: "50", strengthUnit: "mg" } as const;
  it("converte e inverte usando massa, peso, tempo e volume final informados", () => {
    expect(convertInfusion(base).value).toBeCloseTo(0.4);
    expect(convertInfusion({ ...base, from: base.to, to: base.from, rate: "0,4" }).value).toBeCloseTo(24);
  });
  it("rejeita massa em conversão de unidades biológicas e aceita tempo no mesmo sistema", () => {
    expect(() => convertInfusion({ ...base, to: "unidades/min" })).toThrow(/dimensão/);
    expect(convertInfusion({ ...base, from: "unidades/min", to: "unidades/h", rate: "0,5" }).value).toBe(30);
    expect(convertInfusion({ ...base, strengthUnit: "unidades", to: "unidades/min", rate: "60" }).value).toBeCloseTo(0.08);
  });
  it("usa a concentração por mL informada sem assumir um volume", () => {
    expect(convertInfusion({ ...base, directConcentration: true, strength: "80", strengthUnit: "mcg", finalVolume: "" }).value).toBeCloseTo(0.4);
  });
  it("bloqueia valor vazio, peso ausente ou negativo e volume final zero", () => {
    for (const change of [{ rate: "" }, { weight: "" }, { weight: "-2" }, { finalVolume: "0" }]) {
      expect(() => convertInfusion({ ...base, ...change })).toThrow();
    }
  });
  it("não pede peso ou concentração quando a dimensão não muda", () => {
    expect(convertInfusion({ ...base, from: "mg/kg/h", to: "mcg/kg/min", rate: "1", weight: "", strength: "" }).value).toBeCloseTo(1000 / 60);
  });
});

it("mantém catálogo pesquisável e 26 intercorrências únicas", () => {
  expect(new Set(events.map(({ id }) => id)).size).toBe(26);
  expect(labGroups.flatMap(([, entries]) => [...entries])).toHaveLength(45);
  expect(searchContent("comunicacao sbar").some(({ href }) => href === "#plantao/sbar")).toBe(true);
  expect(searchContent("revisor").some(({ href }) => href === "#plantao/anotacoes")).toBe(true);
});
