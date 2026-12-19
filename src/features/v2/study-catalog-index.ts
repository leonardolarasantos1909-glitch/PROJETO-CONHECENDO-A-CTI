import { pharmacologyIndex } from "../pharmacology/drugs";
import { clinicalIndex } from "../expansion/clinical-catalog";
import { expansionIndex } from "../expansion/catalog";
import {
  emergencyHref, emergencyTitle, iotHref, iotTitle, pcrStudyHref, pcrStudyTitle,
} from "../emergency/emergency-routes";

const neuro = [
  ["avaliacao", "Avaliação neurológica", "Consciência, pupilas, resposta motora e linguagem"],
  ["dispositivos", "Dispositivos e monitorização", "DVE, DVP, PIC, PPC e EEG"],
  ["escalas", "Escalas neurológicas interativas", "Glasgow, RASS, NIHSS, FOUR e CAM-ICU"],
  ["patologias", "Patologias neurológicas", "AVC, TCE, hidrocefalia e crises"],
  ["cuidados", "Cuidados de enfermagem neurointensiva", "Monitorização, posicionamento e prevenção"],
  ["medicamentos", "Medicamentos neurointensivos", "Finalidade, vigilância e apresentações na Diluição"],
  ["alertas", "Emergências neurológicas", "Sinais de deterioração e comunicação"],
  ["ppc", "Calculadora neurointensiva", "PAM e pressão de perfusão cerebral"],
  ["checklist", "Checklist de plantão neurointensivo", "Avaliação, cuidados e passagem de plantão"],
  ["registros", "Laboratório de anotações de enfermagem neurointensiva", "Exemplos de DVE e comunicação SBAR"],
  ["casos", "Simulador de casos neurológicos", "Situações fictícias com correção e pontuação"],
  ["referencias", "Referências do CTI Neuro", "Publicações e recursos citados no módulo"],
];

const cardio = [
  ["anatomia", "Anatomia e fisiologia cardiovascular", "Fluxo, valvas, condução, débito e perfusão"],
  ["avaliacao", "Avaliação cardiovascular", "Sinais vitais, ritmo, perfusão e diurese"],
  ["hemodinamica", "Monitorização hemodinâmica", "PAI, PVC, débito cardíaco, índice cardíaco e lactato"],
  ["ecg", "Eletrocardiograma", "ECG, ondas, intervalos, registro e monitorização"],
  ["arritmias", "Arritmias cardíacas", "Reconhecimento de ritmos com monitor simulado"],
  ["dispositivos", "Dispositivos cardiovasculares", "Cateteres, suporte, marcapassos e drenos"],
  ["patologias", "Patologias cardiovasculares", "Isquemia, insuficiência cardíaca e choque"],
  ["pos-operatorio", "Pós-operatório de cirurgia cardíaca", "Recepção, esternotomia e complicações"],
  ["medicamentos", "Medicamentos cardiovasculares", "Finalidade, vigilância e apresentações cadastradas"],
  ["exames", "Exames laboratoriais e diagnósticos", "Marcadores, exames de imagem e limites de interpretação"],
  ["escalas", "Escalas e classificações cardiovasculares", "Dor, sedação, delirium, Killip, NYHA e SCAI"],
  ["emergencias", "Emergências cardiovasculares", "Alertas, comunicação imediata e reconhecimento de PCR"],
  ["calculadoras", "Calculadoras hemodinâmicas", "Pressões, débito, superfície corporal, balanço e frequência"],
  ["checklist", "Checklist de plantão cardiovascular", "Recebimento, acompanhamento e passagem de plantão"],
  ["registros", "Laboratório de anotações de enfermagem cardiovascular", "Anotações e comunicação SBAR em exemplos fictícios"],
  ["casos", "Simulador de casos cardiovasculares", "Situações fictícias com correção comentada"],
  ["glossario", "Glossário cardiovascular", "Termos e siglas do CTI Cardio"],
  ["referencias", "Referências do CTI Cardio", "Publicações e recursos citados no módulo"],
];

const emergency = [
  ["estudos", "PCR e emergências", "Reconhecimento, suporte de vida, ritmos e atribuições da equipe"],
  ["carrinho/revisao", "Revisão de PCR e emergências", "Compressões, desfibrilação, equipe e cuidados pós-PCR"],
  ["carrinho/medicamentos", "Medicamentos estudados para PCR", "Estudo farmacológico e materiais do carrinho"],
  ["carrinho/atlas", "Atlas do carrinho de parada", "Inventário ilustrado e dispositivos por compartimento"],
];

const specialtyEntries = Object.entries({ neuro, cardio, rcp: emergency }).flatMap(([module, sections]) =>
  sections.map(([slug, title, description]) => ({
    id: `section.${module}.${slug.replaceAll("/", ".")}`,
    href: `#${module}/${slug}`,
    kind: "Assunto" as const,
    title,
    description,
  })),
);

export const studySectionEntries = [
  ...specialtyEntries,
  ...pharmacologyIndex,
  {
    id: "section.pharmacology", href: "#farmacologia", kind: "Assunto" as const, title: "Farmacologia intensiva",
    description: "Fichas educacionais de sedativos, analgésicos e drogas vasoativas.",
  },
  {
    id: "section.apostilas-native", href: "#apostilas", kind: "Assunto" as const, title: "Apostilas nativas",
    description: "Busca e leitura nativa das cinco apostilas do CTI Conecta.",
  },
  ...expansionIndex.map(({ id, title, href, detail, terms }) => ({
    id: `section.expansion.${id}`, href, kind: "Assunto" as const, title,
    description: detail, terms,
  })),
  ...clinicalIndex.map(({ id, title, href, detail, terms }) => ({
    id: `section.expansion.${id}`, href, kind: "Ferramenta" as const, title,
    description: detail, terms,
  })),
  {
    id: "section.urgencia-emergencia", href: emergencyHref, kind: "Assunto" as const, title: emergencyTitle,
    description: "IOT e PCR no CTI Adulto, com materiais, funções de enfermagem e treinamento.",
  },
  {
    id: "section.urgencia-emergencia.iot", href: iotHref, kind: "Assunto" as const, title: iotTitle,
    description: "Intubação, via aérea, TOT, capnografia, medicamentos e bandeja de identificação.",
  },
  {
    id: "section.urgencia-emergencia.pcr", href: pcrStudyHref, kind: "Assunto" as const, title: pcrStudyTitle,
    description: "AHA 2025, ritmos chocáveis e não chocáveis, 5 Hs e 5 Ts, casos e reposição do carrinho.",
  },
];
