import type { ComponentProps } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { V2AccountProvider } from "../v2/account";
import { V2StudyProvider } from "../v2/study";
import VascularGuide from "./VascularGuide";
import { vascularComparisonIndex } from "./VascularComparisons";
import { vascularComplications } from "./complications-data";
import { vascularComplicationsIndex } from "./complications-index";
import { vascularDeviceHref, vascularDevices, vascularDeviceTitle } from "./vascular-devices";
import { vascularQuestionBank } from "./vascular-questions";
import { vascularReferences } from "./vascular-references";
import { vascularHomeHref, vascularSearchEntries, vascularSections } from "./vascular-search";

const references = new Set<string>(vascularReferences.map(({ id }) => id));

function renderGuide(props: ComponentProps<typeof VascularGuide>) {
  return renderToStaticMarkup(
    <MemoryRouter>
      <V2AccountProvider>
        <V2StudyProvider>
          <VascularGuide {...props} />
        </V2StudyProvider>
      </V2AccountProvider>
    </MemoryRouter>,
  );
}

describe("Catálogo de Acessos Vasculares", () => {
  it("indexa uma ficha independente para cada dispositivo", () => {
    expect(vascularDevices).toHaveLength(27);
    expect(new Set(vascularDevices.map(({ id }) => id)).size).toBe(27);
    for (const device of vascularDevices) {
      const entry = vascularSearchEntries.find(({ href }) => href === vascularDeviceHref(device.id));
      expect(entry?.title).toBe(vascularDeviceTitle(device));
      expect(device.purpose.trim()).not.toBe("");
      expect(device.refs.every((id) => references.has(id))).toBe(true);
    }
    expect(vascularDevices.find(({ id }) => id === "shilley")?.institutionalName).toBe("Cateter Shilley");
  });

  it("abre fichas, ilustrações e referências por rotas indexadas", () => {
    expect(vascularComparisonIndex).toHaveLength(13);
    expect(vascularComplicationsIndex).toHaveLength(18);
    expect(new Set(vascularSearchEntries.map(({ href }) => href)).size).toBe(vascularSearchEntries.length);

    for (const [section, title] of vascularSections) {
      const html = renderGuide({ section });
      expect(html).toContain(`href="${vascularHomeHref}/${section}" aria-current="location"`);
      expect(html).toContain(title);
    }
    for (const { id } of vascularComparisonIndex) {
      const href = `${vascularHomeHref}/comparadores/${id}`;
      expect(vascularSearchEntries.some((entry) => entry.href === href)).toBe(true);
      const html = renderGuide({ section: "comparadores", item: id });
      expect(html.match(/href="#acessos-vasculares\/atlas\//g)).toHaveLength(2);
    }

    for (const { id } of vascularComplicationsIndex) {
      expect(vascularComplications[id].refs.every((ref) => references.has(ref))).toBe(true);
    }
  });

  it("reúne os quatro modelos do PowerPICC e sinaliza os limites ainda sem confirmação", () => {
    const html = renderGuide({ section: "atlas", item: "powerpicc" });
    for (const name of ["PowerPICC® SOLO 2", "PowerPICC® Provena", "PowerPICC® SV"]) {
      expect(html).toContain(name);
    }
    expect(html).toContain("Pendente de verificação.");
    expect(html).toContain("https://eifu.bd.com/");
  });

  it("oferece 54 questões com respostas e referências válidas", () => {
    const questions = Object.values(vascularQuestionBank).flat();
    expect(questions).toHaveLength(54);
    expect(new Set(questions.map(({ id }) => id)).size).toBe(54);
    for (const question of questions) {
      expect(question.options[question.answer]).toBeTruthy();
      expect(question.explanation.trim()).not.toBe("");
      expect(references.has(question.ref)).toBe(true);
      if (question.device) {
        expect(vascularDevices.some(({ id }) => id === question.device)).toBe(true);
      }
    }
  });
});
