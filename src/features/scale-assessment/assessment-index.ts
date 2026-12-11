import { scaleConsultationHref } from "./assessment-route";

export const supplementalScaleEntries = [
  {
    id: "evn",
    title: "Escala Verbal Numérica",
    aliases: ["EVN", "Escala Numérica da Dor"],
  },
  {
    id: "glasgow-pupilar",
    title: "Glasgow Pupilar",
    aliases: ["GCS-P", "Glasgow com resposta pupilar"],
  },
  {
    id: "nihss",
    title: "NIHSS",
    aliases: ["NIH Stroke Scale", "Escala de AVC"],
  },
  {
    id: "four",
    title: "FOUR Score",
    aliases: ["FOUR", "Full Outline of UnResponsiveness"],
  },
  {
    id: "cam-icu",
    title: "CAM-ICU",
    aliases: ["CAM ICU", "Rastreio de delirium"],
  },
  {
    id: "cpot",
    title: "CPOT",
    aliases: ["Critical-Care Pain Observation Tool"],
  },
  { id: "killip", title: "Classificação de Killip", aliases: ["Killip"] },
  { id: "nyha", title: "Classificação funcional NYHA", aliases: ["NYHA"] },
  {
    id: "scai",
    title: "Classificação SCAI",
    aliases: ["SCAI", "estágios de choque cardiogênico"],
  },
].map((entry) => ({ ...entry, href: scaleConsultationHref(entry.id) }));
