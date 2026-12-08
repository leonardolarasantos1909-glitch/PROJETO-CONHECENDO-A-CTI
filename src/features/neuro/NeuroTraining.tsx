import Markdown from "react-markdown";
import {
  SpecialtyCases,
  SpecialtyChecklist,
} from "../specialties/SpecialtyTraining";

const casePattern =
  /^\*\*(Caso \d+ — .+?)\.\*\* (.+?) A\) (.+?); B\) (.+?); C\) (.+?) \*\*Resposta ([ABC])\.\*\* (.+)$/;
const receiptLabels = ["Avaliação inicial", "Conferência dos dispositivos"];

function parseChecklist(markdown: string) {
  const groups = markdown.trim().split(/(?=^### )/m);
  return groups.map((group) => {
    const [heading, ...lines] = group.trim().split(/\r?\n/);
    const entries = lines.filter((line) => line.trim());
    if (
      !heading.startsWith("### ") ||
      !entries.length ||
      entries.some((line) => !line.startsWith("- "))
    ) {
      return null;
    }
    const title = heading.slice(4);
    return {
      title,
      items: entries.map((line, index) => ({
        text: line.slice(2),
        label: title === "Recebimento" ? receiptLabels[index] : undefined,
      })),
    };
  });
}

export function NeuroChecklist({ markdown }: { markdown: string }) {
  const parsed = parseChecklist(markdown);
  const groups = parsed.filter((group) => group !== null);
  return groups.length === parsed.length ? (
    <SpecialtyChecklist groups={groups} />
  ) : (
    <div className="neuro-content">
      <Markdown>{markdown}</Markdown>
    </div>
  );
}

function parseCases(markdown: string) {
  return markdown
    .trim()
    .split(/\n\s*\n/)
    .map((entry) => {
      const match = entry.trim().match(casePattern);
      if (!match) return null;
      const [
        ,
        title,
        situation,
        optionA,
        optionB,
        optionC,
        answer,
        explanation,
      ] = match;
      return {
        title,
        situation,
        options: [optionA, optionB, optionC],
        answer,
        explanation,
      };
    });
}

export function NeuroCases({ markdown }: { markdown: string }) {
  const parsed = parseCases(markdown);
  const cases = parsed.filter((entry) => entry !== null);
  return cases.length === parsed.length ? (
    <SpecialtyCases cases={cases} />
  ) : (
    <div className="neuro-content">
      <Markdown>{markdown}</Markdown>
    </div>
  );
}
