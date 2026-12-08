import {
  Activity,
  BookOpen,
  Brain,
  Calculator,
  ClipboardCheck,
  FilePenLine,
  HeartPulse,
  Monitor,
  Pill,
  ShieldCheck,
  Stethoscope,
  TriangleAlert,
} from "lucide-react";
import source from "./CTI_Conecta_Modulo_Neuro.md?raw";

const categories = [
  {
    id: "avaliacao",
    title: "Avaliação neurológica",
    icon: Brain,
    summary: "Consciência, pupilas, resposta motora e linguagem",
    related: ["escalas", "alertas"],
  },
  {
    id: "dispositivos",
    title: "Dispositivos e monitorização",
    icon: Monitor,
    summary: "DVE, DVP, PIC, PPC e EEG com esquemas educacionais",
    related: ["ppc", "cuidados"],
  },
  {
    id: "escalas",
    title: "Escalas neurológicas interativas",
    icon: Activity,
    summary: "Glasgow, RASS, NIHSS, FOUR, CAM-ICU e avaliação pupilar",
    related: ["avaliacao", "casos"],
  },
  {
    id: "patologias",
    title: "Patologias neurológicas",
    icon: Stethoscope,
    summary: "AVC, TCE, hidrocefalia, crises e outras situações",
    related: ["alertas", "cuidados"],
  },
  {
    id: "cuidados",
    title: "Cuidados de enfermagem",
    icon: ShieldCheck,
    summary: "Monitorização, posicionamento e prevenção de lesões secundárias",
    related: ["dispositivos", "checklist"],
  },
  {
    id: "medicamentos",
    title: "Medicamentos neurointensivos",
    icon: Pill,
    summary: "Finalidade, vigilância e acesso às apresentações da Diluição",
    related: ["cuidados", "alertas"],
  },
  {
    id: "alertas",
    title: "Emergências neurológicas",
    icon: TriangleAlert,
    summary: "Sinais de deterioração e comunicação imediata à equipe",
    related: ["avaliacao", "casos"],
  },
  {
    id: "ppc",
    title: "Calculadora neurointensiva",
    icon: Calculator,
    summary: "PAM e PPC em tempo real, com representação gráfica",
    related: ["dispositivos", "casos"],
  },
  {
    id: "checklist",
    title: "Checklist de plantão",
    icon: ClipboardCheck,
    summary: "Recebimento, avaliação, cuidados e passagem de plantão",
    related: ["cuidados", "registros"],
  },
  {
    id: "registros",
    title: "Laboratório de anotações de enfermagem",
    icon: FilePenLine,
    summary: "Registros fictícios de DVE e intercorrências e comunicação SBAR",
    related: ["avaliacao", "checklist"],
  },
  {
    id: "casos",
    title: "Simulador de casos clínicos",
    icon: HeartPulse,
    summary: "Cinco situações fictícias com correção e pontuação",
    related: ["dispositivos", "alertas"],
  },
  {
    id: "referencias",
    title: "Referências científicas",
    icon: BookOpen,
    summary: "Publicações e recursos citados no módulo",
    related: [],
  },
] as const;

const [preamble, ...chapters] = source.split(/^## /m);
export const neuroIntroduction = preamble.replace(/^# [^\n]+\n/, "").trim();
export const neuroSections = categories.map((category, index) => {
  const chapter = chapters[index];
  const markdown = chapter.slice(chapter.indexOf("\n") + 1).trim();
  return { ...category, markdown };
});
export type NeuroSection = (typeof neuroSections)[number];

export function neuroReferenceNumbers(markdown: string) {
  return [
    ...new Set(
      Array.from(markdown.matchAll(/\[(\d+)\]/g), ([, number]) => number),
    ),
  ];
}

const referenceBlocks = neuroSections
  .find(({ id }) => id === "referencias")!
  .markdown.split(/\n\s*\n/);
export const neuroReferences = referenceBlocks.flatMap((block) => {
  const match = block.match(/^\[(\d+)\] (.+)$/s);
  if (!match) return [];
  const [, id, markdown] = match;
  const related = neuroSections.filter(
    (section) =>
      section.id !== "referencias" &&
      neuroReferenceNumbers(section.markdown).includes(id),
  );
  return [
    {
      id,
      markdown,
      related,
      hasYear: /\b(?:19|20)\d{2}\b/.test(
        markdown.replace(/https?:\/\/\S+/g, ""),
      ),
    },
  ];
});
export const neuroReferenceNotes = referenceBlocks
  .filter((block) => !/^\[\d+\] /.test(block))
  .join("\n\n");

export const neuroMedicationLinks = [
  ["Cloreto de sódio", "cloreto de sódio"],
  ["Levetiracetam", "levetiracetam"],
  ["Fenitoína", "fenitoína"],
  ["Midazolam", "midazolam"],
  ["Propofol", "propofol"],
  ["Fentanila", "fentanila citrato"],
  ["Noradrenalina (norepinefrina)", "norepinefrina"],
] as const;
