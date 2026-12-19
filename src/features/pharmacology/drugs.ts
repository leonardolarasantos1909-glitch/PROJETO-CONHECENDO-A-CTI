import { drugMechanisms, sedativeGroups, vasoactiveGroups } from "../expansion/clinical-catalog";

const anvisa = "https://consultas.anvisa.gov.br/#/bulario/";
const monographs = {
  fentanil: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=0c10e465-4117-48ba-a454-23ccb7a3fcc7",
  midazolam: "https://www.dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=575d8bf0-7af7-427c-a231-966e2a5e070d",
  propofol: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=fdb77e13-f5a7-4c4a-9f8e-338b702239c8",
  dexmedetomidina: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=649e777b-9b30-4f1e-9fb9-6bba57580976",
  noradrenalina: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=4bb42f07-a41e-42f3-92e7-dab665584f84",
} as const;

export const drugSlug = (name: string) =>
  name.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Facts = {
  study: string;
  kinetics: string;
  restrictions: string;
  effects: string;
  monitor: string;
  record: string;
  presentationIds: readonly string[];
  lookup: string;
  page?: number;
  alternate?: string;
};

const facts: Record<(typeof sedativeGroups | typeof vasoactiveGroups)[number][1][number], Facts> = {
  Fentanil: {
    study: "Analgesia opioide em cuidados intensivos e procedimentos definidos pela equipe.",
    kinetics: "Início rápido por via intravenosa. O efeito pode se prolongar após infusão contínua. Metabolização predominantemente hepática, sobretudo por CYP3A4.",
    restrictions: "Confira hipersensibilidade, condições respiratórias e interações com depressores do sistema nervoso central. A formulação com conservante e a via precisam de conferência específica.",
    effects: "Depressão ventilatória, sedação, bradicardia, hipotensão e rigidez torácica são riscos descritos.",
    monitor: "Ventilação, frequência respiratória, sedação, dor, pressão arterial e frequência cardíaca.",
    record: "Identifique apresentação e conservante. Registre a resposta observada e comunique alteração respiratória ou sedação excessiva.",
    presentationIds: ["GG", "GH"], lookup: "fentanila", page: 11,
  },
  Remifentanil: {
    study: "Analgesia opioide em anestesia e procedimentos monitorizados conforme a apresentação e a indicação.",
    kinetics: "Início e término rápidos por via intravenosa. É hidrolisado por esterases inespecíficas no sangue e nos tecidos. A analgesia cai rapidamente após a interrupção.",
    restrictions: "Confira alergia a opioides e a via autorizada na bula. Algumas apresentações contêm glicina e trazem restrições para administração neuraxial.",
    effects: "Depressão ventilatória, rigidez muscular, bradicardia e hipotensão.",
    monitor: "Ventilação, dor e resposta hemodinâmica, inclusive durante a transição analgésica prevista pela equipe.",
    record: "Confira linha, conexões e apresentação. Registre a transição prescrita e os sinais observados.",
    presentationIds: ["EU"], lookup: "remifentanila", page: 12,
  },
  Morfina: {
    study: "Analgesia opioide para dor moderada a intensa em situações avaliadas.",
    kinetics: "O início e a duração dependem da via. Há glucuronidação hepática e eliminação renal de metabólitos, inclusive um metabólito analgésico ativo.",
    restrictions: "Confira depressão respiratória significativa, obstrução gastrointestinal, hipersensibilidade e restrições da via. A disfunção renal pode alterar a exposição a metabólitos.",
    effects: "Sedação, depressão respiratória, náusea, constipação e hipotensão.",
    monitor: "Dor, frequência respiratória, sedação, pressão arterial, sintomas gastrointestinais e função renal disponível.",
    record: "Confira apresentação, concentração e via. Registre o nível de sedação e a resposta analgésica observada.",
    presentationIds: ["DS", "DT"], lookup: "morfina", page: 12,
  },
  Midazolam: {
    study: "Sedação, amnésia em procedimentos e usos selecionados conforme a apresentação. Avaliação de dor permanece separada.",
    kinetics: "Via intravenosa de início rápido. O efeito pode se prolongar após infusão. A metabolização é hepática por CYP3A e metabólitos ativos podem se acumular na disfunção renal.",
    restrictions: "Confira hipersensibilidade a benzodiazepínicos, glaucoma agudo de ângulo fechado quando previsto na bula, interações com opioides e depressão cardiorrespiratória.",
    effects: "Depressão ventilatória, sedação prolongada e hipotensão, especialmente com outros depressores.",
    monitor: "Nível de sedação, ventilação, oxigenação e hemodinâmica conforme o plano.",
    record: "Compare o nível de sedação com a meta registrada e comunique desvios à equipe.",
    presentationIds: ["DP", "DQ"], lookup: "midazolam", page: 11,
  },
  Propofol: {
    study: "Hipnose para indução e manutenção de anestesia ou sedação em indicações selecionadas.",
    kinetics: "Início rápido por via intravenosa. A redistribuição contribui para término rápido após bolus. A duração depende da exposição. A depuração envolve metabolismo hepático e extra-hepático.",
    restrictions: "Confira hipersensibilidade ao propofol e aos excipientes da emulsão específica. Faixas etárias e indicações de sedação variam conforme a bula.",
    effects: "Hipotensão, depressão ventilatória e, em contextos de infusão, hipertrigliceridemia e síndrome de infusão.",
    monitor: "Ventilação, saturação, pressão arterial, sedação e parâmetros laboratoriais quando previstos.",
    record: "Identifique a concentração da emulsão, siga as condições de manipulação da apresentação e registre intercorrências.",
    presentationIds: ["ER", "ES"], lookup: "propofol", page: 11,
  },
  Dexmedetomidina: {
    study: "Sedação em situações selecionadas, inclusive durante cuidados intensivos, conforme avaliação e bula da apresentação.",
    kinetics: "Resposta dependente do modo de administração e da exposição. Sofre biotransformação hepática, com excreção predominante dos metabólitos pela urina.",
    restrictions: "Confira hipersensibilidade e as advertências sobre bradicardia, bloqueios de condução e comprometimento hepático. A faixa etária é específica da bula.",
    effects: "Bradicardia e hipotensão. Alterações pressóricas também podem ocorrer no início da administração.",
    monitor: "Frequência e ritmo cardíacos, pressão arterial, ventilação e nível de sedação.",
    record: "Registre a resposta em relação à meta informada. Comunique bradicardia ou alteração pressórica.",
    presentationIds: ["BG"], lookup: "dexmedetomidina", page: 11,
  },
  Cetamina: {
    study: "Anestesia dissociativa com efeito analgésico. A indicação e a via são definidas pela equipe habilitada.",
    kinetics: "Início rápido por via intravenosa. A duração depende da via e da exposição. Metabolização hepática com formação de norcetamina e eliminação principalmente renal como metabólitos.",
    restrictions: "Confira hipersensibilidade e situações em que elevação importante da pressão arterial representa risco. Confirme o princípio ativo, pois cetamina e escetamina são apresentações distintas.",
    effects: "Alterações de pressão arterial e frequência cardíaca, hipersecreções e reações de emergência. Alterações respiratórias também podem ocorrer.",
    monitor: "Ventilação, pressão arterial, frequência cardíaca, secreções e recuperação observada.",
    record: "Confirme princípio ativo, concentração e via. O acervo tem uma entrada rotulada como escetamina, mantida separada.",
    presentationIds: [], lookup: "ketamine", alternate: "escetamina", page: 12,
  },
  Noradrenalina: {
    study: "Suporte vasopressor em choque ou hipotensão grave selecionada. O uso exige avaliação da equipe.",
    kinetics: "A resposta intravenosa costuma ser rápida e de curta persistência após interrupção. O metabolismo envolve MAO e COMT.",
    restrictions: "Confira hipovolemia e risco de isquemia, interações e restrições da apresentação. Confirme se a concentração está expressa como base ou sal.",
    effects: "Isquemia periférica, arritmias, alterações pressóricas e lesão por extravasamento.",
    monitor: "Pressão arterial, ritmo, perfusão, diurese no período avaliado e sinais no sítio do acesso.",
    record: "Identifique a solução e a via. Comunique alterações de perfusão, suspeita de extravasamento ou interrupção.",
    presentationIds: ["EA"], lookup: "norepinefrina", page: 8,
  },
  Adrenalina: {
    study: "Uso em contextos distintos, como anafilaxia, PCR e suporte circulatório. Indicação, apresentação e via precisam ser confirmadas separadamente.",
    kinetics: "A resposta é rápida por via intravenosa e depende da via nas demais apresentações. O metabolismo envolve MAO e COMT.",
    restrictions: "Consulte a apresentação e o protocolo da indicação. A anafilaxia é uma emergência com considerações distintas do uso em infusão.",
    effects: "Taquicardia, arritmias, alterações pressóricas, isquemia e elevação de glicemia ou lactato.",
    monitor: "Ritmo, pressão arterial, perfusão, acesso e parâmetros metabólicos quando indicados.",
    record: "Diferencie concentração, via e contexto de uso. Registre medidas e horário e comunique eventos observados.",
    presentationIds: ["BR"], lookup: "epinefrina", page: 8,
  },
  Vasopressina: {
    study: "Adjuvante vasopressor em situações selecionadas de choque vasodilatador.",
    kinetics: "O efeito da infusão depende da exposição. Há degradação por peptidases e depuração em múltiplos tecidos; a meia-vida não define a resposta de cada paciente.",
    restrictions: "Confira hipersensibilidade e excipientes. Risco de isquemia e baixa reserva cardíaca exigem avaliação individual.",
    effects: "Isquemia, alterações hemodinâmicas, bradicardia e alterações de sódio.",
    monitor: "Pressão arterial, perfusão, frequência cardíaca, balanço hídrico e tendência de sódio conforme plano.",
    record: "Confirme que a unidade é biológica e verifique a unidade de tempo. Comunique suspeita de isquemia e interrupção.",
    presentationIds: ["FN"], lookup: "vasopressina", page: 8,
  },
  Dopamina: {
    study: "Suporte inotrópico ou vasopressor em situações selecionadas, com avaliação do ritmo e da indicação.",
    kinetics: "Via intravenosa de início rápido. O efeito é breve após interrupção. Metabolização principalmente por MAO e COMT.",
    restrictions: "Confira feocromocitoma, arritmias relevantes, hipovolemia e interações com inibidores da MAO.",
    effects: "Taquiarritmias, isquemia periférica e lesão por extravasamento.",
    monitor: "ECG, pressão arterial, perfusão e sítio do acesso.",
    record: "Descreva o ritmo e o método de monitorização. Comunique alteração do ritmo ou do acesso.",
    presentationIds: ["BN"], lookup: "dopamina", page: 9,
  },
  Dobutamina: {
    study: "Apoio inotrópico temporário em estados de baixo débito selecionados.",
    kinetics: "Início intravenoso rápido e persistência curta após interrupção. Metabolizada por metilação e conjugação.",
    restrictions: "Confira obstrução dinâmica à via de saída, arritmias relevantes e hipersensibilidade ao princípio ativo ou aos excipientes.",
    effects: "Taquicardia, ectopias, arritmias e alterações da pressão arterial.",
    monitor: "Ritmo, frequência cardíaca, pressão, perfusão e diurese observada.",
    record: "Registre as tendências e comunique alterações de ritmo, pressão ou perfusão.",
    presentationIds: ["GF"], lookup: "dobutamina", page: 8,
  },
  Milrinona: {
    study: "Inodilatador para baixo débito e insuficiência cardíaca aguda em contextos selecionados.",
    kinetics: "O efeito e a duração dependem da exposição. É eliminada principalmente pelos rins. A exposição pode aumentar com comprometimento renal.",
    restrictions: "Confira hipersensibilidade e presença de obstrução valvar ou dinâmica relevante. Hipotensão, arritmias e função renal são pontos de avaliação.",
    effects: "Hipotensão e arritmias, inclusive ventriculares.",
    monitor: "ECG, pressão arterial, perfusão, função renal e eletrólitos disponíveis.",
    record: "Registre alterações hemodinâmicas e comunique mudanças no ritmo ou na diurese.",
    presentationIds: ["DR"], lookup: "milrinona", page: 9,
  },
  "Nitroprussiato de sódio": {
    study: "Vasodilatação em situações selecionadas que exigem controle pressórico e monitorização contínua.",
    kinetics: "Efeito intravenoso rápido e de curta persistência. Forma cianeto, que pode ser convertido em tiocianato, eliminado principalmente pelos rins.",
    restrictions: "Confira condições em que a vasodilatação é inadequada, hipoperfusão, função hepática e renal e requisitos da apresentação.",
    effects: "Hipotensão abrupta e risco de toxicidade por cianeto ou acúmulo de tiocianato em exposições relevantes.",
    monitor: "Pressão arterial contínua conforme prescrição, perfusão, equilíbrio ácido-base e sinais de toxicidade conforme plano.",
    record: "Confira proteção da luz segundo a bula e comunique alterações pressóricas ou achados compatíveis com toxicidade.",
    presentationIds: ["GL"], lookup: "nitroprussiato", page: 9,
  },
  Nitroglicerina: {
    study: "Vasodilatação em situações cardiovasculares selecionadas, como isquemia ou congestão, conforme avaliação.",
    kinetics: "Via intravenosa de resposta rápida e curta persistência. Metabolização sistêmica com formação de metabólitos dinitratos.",
    restrictions: "Confira uso de inibidores de PDE5 ou riociguate, hipotensão e outras restrições da apresentação e do contexto.",
    effects: "Hipotensão, cefaleia e alterações reflexas de frequência. Tolerância é possível com exposição contínua.",
    monitor: "Pressão arterial, frequência cardíaca, sintomas, perfusão e resposta observada.",
    record: "Valide equipo e material da via conforme a apresentação. Comunique hipotensão e sintomas relevantes.",
    presentationIds: ["GK"], lookup: "nitroglicerina", page: 9,
  },
  Esmolol: {
    study: "Betabloqueio intravenoso de curta ação para controle de frequência ou pressão em indicações selecionadas.",
    kinetics: "Resposta rápida e curta duração. É hidrolisado principalmente por esterases das hemácias.",
    restrictions: "Confira bradicardia grave, bloqueio atrioventricular relevante, choque cardiogênico e insuficiência cardíaca descompensada.",
    effects: "Hipotensão, bradicardia, bloqueio de condução e broncoespasmo em pessoas suscetíveis.",
    monitor: "ECG, pressão arterial, frequência cardíaca, perfusão e sintomas respiratórios.",
    record: "Distinga concentrado e apresentação pronta conforme bula. Comunique alterações de condução, pressão ou perfusão.",
    presentationIds: ["BY", "BZ"], lookup: "esmolol",
  },
};

const grouped = [...sedativeGroups, ...vasoactiveGroups] as const;
export const pharmacology = grouped.flatMap(([category, names]) => names.map((name) => {
  const id = drugSlug(name);
  const entry: Facts = facts[name];
  const label = monographs[id as keyof typeof monographs];
  return {
    ...entry, id, name, category, mechanism: drugMechanisms[name],
    href: `#farmacologia/${id}`,
    sources: [
      { title: "Bulário eletrônico da Anvisa", href: anvisa },
      ...(label
        ? [{ title: "DailyMed · rótulo citado no Caderno de Bolso", href: label }]
        : []),
      ...(entry.page
        ? [{ title: `Medicações e Bombas de Infusão · p. ${entry.page}`, href: `#apostilas/medicacoes-bombas-infusao/${entry.page}` }]
        : [{ title: "CTI Cardio · Medicamentos cardiovasculares", href: "#cardio/medicamentos" }]),
    ],
  };
}));

export const pharmacologyIndex = pharmacology.map(({ id, name, href, category, lookup, mechanism }) => ({
  id: `section.pharmacology.${id}`,
  title: `${name} · Ficha farmacológica`,
  kind: "Assunto" as const,
  href,
  description: category,
  terms: `${lookup} ${mechanism} farmacologia`,
}));
