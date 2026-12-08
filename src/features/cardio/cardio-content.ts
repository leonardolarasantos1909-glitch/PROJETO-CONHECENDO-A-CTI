import {
  Activity,
  BookOpen,
  Calculator,
  ClipboardCheck,
  FilePenLine,
  FlaskConical,
  HeartPulse,
  Hospital,
  List,
  Monitor,
  Pill,
  ShieldCheck,
  Stethoscope,
  TriangleAlert,
} from "lucide-react";
import { specialtyReferenceNumbers } from "../specialties/SpecialtyMarkdown";
import source from "./CTI_Conecta_Modulo_Cardio.md?raw";

const [intro, ...chapters] = source.split(/^## /m);
const sections = chapters.map((chapter) =>
  chapter.slice(chapter.indexOf("\n") + 1).trim(),
);
export const cardioIntroduction = intro.replace(/^# [^\n]+\n/, "").trim();

const [assessmentTable, monitoringNotes] = sections[1].split(/\n\s*\n/, 2);
const [assessmentHeading, assessmentRule, ...assessmentRows] =
  assessmentTable.split("\n");
const isHemodynamic = (row: string) =>
  /^\|\s*(PAI|PVC|DC\/IC|Lactato)\s*\|/.test(row);
const assessmentMarkdown = [
  assessmentHeading,
  assessmentRule,
  ...assessmentRows.filter((row) => !isHemodynamic(row)),
].join("\n");
const monitoringMarkdown = [
  [
    assessmentHeading,
    assessmentRule,
    ...assessmentRows.filter(isHemodynamic),
  ].join("\n"),
  monitoringNotes,
].join("\n\n");
const [ecgIntro, ecgElements, rhythmTable, rhythmNote] =
  sections[2].split(/\n\s*\n/);
const [exams, scales] = sections[7].split(/\n\s*\n/, 2);

const categories = [
  {
    id: "anatomia",
    title: "Anatomia e fisiologia cardiovascular",
    icon: HeartPulse,
    summary: "Fluxo, valvas, condução, débito e perfusão",
    markdown: sections[0],
    related: ["avaliacao", "hemodinamica"],
  },
  {
    id: "avaliacao",
    title: "Avaliação cardiovascular",
    icon: Stethoscope,
    summary: "Sinais vitais, ritmo, perfusão e diurese",
    markdown: assessmentMarkdown,
    related: ["hemodinamica", "emergencias"],
  },
  {
    id: "hemodinamica",
    title: "Monitorização hemodinâmica",
    icon: Monitor,
    summary: "PAI, PVC, débito cardíaco, índice cardíaco e lactato",
    markdown: monitoringMarkdown,
    related: ["dispositivos", "calculadoras"],
  },
  {
    id: "ecg",
    title: "Eletrocardiograma",
    icon: Activity,
    summary: "Ondas, intervalos, registro e monitorização",
    markdown: [ecgIntro, ecgElements, "Referências [1,2,6,7]."].join("\n\n"),
    related: ["arritmias", "calculadoras"],
  },
  {
    id: "arritmias",
    title: "Arritmias cardíacas",
    icon: Activity,
    summary: "Reconhecimento de ritmos com monitor simulado",
    markdown: [rhythmTable, rhythmNote].join("\n\n"),
    related: ["ecg", "emergencias"],
  },
  {
    id: "dispositivos",
    title: "Dispositivos cardiovasculares",
    icon: Monitor,
    summary: "Fichas ilustradas de cateteres, suporte, marcapassos e drenos",
    markdown: sections[3],
    related: ["hemodinamica", "pos-operatorio"],
  },
  {
    id: "patologias",
    title: "Patologias cardiovasculares",
    icon: HeartPulse,
    summary: "Isquemia, insuficiência cardíaca, choque e outras situações",
    markdown: sections[4],
    related: ["emergencias", "exames"],
  },
  {
    id: "pos-operatorio",
    title: "Pós-operatório de cirurgia cardíaca",
    icon: Hospital,
    summary: "Recepção, esternotomia, drenos e complicações",
    markdown: sections[5],
    related: ["dispositivos", "checklist"],
  },
  {
    id: "medicamentos",
    title: "Medicamentos cardiovasculares",
    icon: Pill,
    summary: "Finalidade, vigilância e apresentações cadastradas",
    markdown: sections[6],
    related: ["hemodinamica", "exames"],
  },
  {
    id: "exames",
    title: "Exames laboratoriais e diagnósticos",
    icon: FlaskConical,
    summary: "Marcadores, exames de imagem e limites de interpretação",
    markdown: exams + "\n\nReferências [3–7].",
    related: ["patologias", "escalas"],
  },
  {
    id: "escalas",
    title: "Escalas e classificações",
    icon: List,
    summary: "Dor, sedação, delirium, Killip, NYHA e SCAI",
    markdown: scales,
    related: ["avaliacao", "patologias"],
  },
  {
    id: "emergencias",
    title: "Emergências cardiovasculares",
    icon: TriangleAlert,
    summary: "Alertas, comunicação imediata e reconhecimento de PCR",
    markdown: sections[8],
    related: ["arritmias", "casos"],
  },
  {
    id: "calculadoras",
    title: "Calculadoras hemodinâmicas",
    icon: Calculator,
    summary:
      "Pressões, débito, superfície corporal, balanço e frequência pelo ECG",
    markdown: sections[9],
    related: ["hemodinamica", "ecg"],
  },
  {
    id: "checklist",
    title: "Checklist de plantão",
    icon: ClipboardCheck,
    summary: "Recebimento, acompanhamento e passagem de plantão",
    markdown: sections[10],
    related: ["pos-operatorio", "registros"],
  },
  {
    id: "registros",
    title: "Laboratório de anotações de enfermagem",
    icon: FilePenLine,
    summary: "Anotações e comunicação SBAR em exemplos fictícios",
    markdown: sections[11],
    related: ["avaliacao", "checklist"],
  },
  {
    id: "casos",
    title: "Simulador de casos clínicos",
    icon: ShieldCheck,
    summary: "Dez situações fictícias com correção comentada",
    markdown: sections[12],
    related: ["arritmias", "calculadoras"],
  },
  {
    id: "glossario",
    title: "Glossário cardiovascular",
    icon: BookOpen,
    summary: "Termos, siglas e integração com o Siglário",
    markdown: sections[13],
    related: ["anatomia", "referencias"],
  },
  {
    id: "referencias",
    title: "Referências científicas",
    icon: BookOpen,
    summary: "Publicações, diretrizes e revisão clínica",
    markdown: sections[14],
    related: [],
  },
] as const;

export const cardioSections = categories.map((section) => ({
  ...section,
  href: "#cardio/" + section.id,
  searchText: section.markdown,
}));
export type CardioSection = (typeof cardioSections)[number];

const [referenceLines, ...reviewBlocks] = sections[14].split(/\n\s*\n/);
export const cardioReview = reviewBlocks.join("\n\n");
export const cardioReferences = referenceLines.split("\n").flatMap((line) => {
  const match = line.match(/^\[(\d+)\]\s+(.+)$/);
  if (!match) return [];
  const [, id, markdown] = match;
  const related = cardioSections.filter(
    (section) =>
      section.id !== "referencias" &&
      specialtyReferenceNumbers(section.markdown).includes(id),
  );
  return [{ id, markdown, related }];
});

export const cardioRhythmNotes = Object.fromEntries(
  rhythmTable
    .split("\n")
    .slice(2)
    .map((row) => {
      const [, name, characteristics, alerts] = row
        .split("|")
        .map((cell) => cell.trim());
      return [name, { characteristics, alerts }];
    }),
);

export const cardioMedicationLinks = [
  ["Noradrenalina", "norepinefrina"],
  ["Adrenalina", "epinefrina"],
  ["Dobutamina", "dobutamina"],
  ["Milrinona", "milrinona"],
  ["Vasopressina", "vasopressina"],
  ["Nitroglicerina", "nitroglicerina"],
  ["Nitroprussiato", "nitroprussiato"],
  ["Amiodarona", "amiodarona"],
  ["Adenosina", "adenosina"],
  ["Atropina", "atropina"],
  ["Esmolol", "esmolol"],
  ["Metoprolol", "metoprolol"],
  ["Furosemida", "furosemida"],
  ["Heparina", "heparina sódica"],
  ["Cloreto de potássio", "cloreto de potássio"],
  ["Sulfato de magnésio", "sulfato de magnésio"],
] as const;
