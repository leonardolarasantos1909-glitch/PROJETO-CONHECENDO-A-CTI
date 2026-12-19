export type Field = {
  label: string;
  options?: readonly string[];
  type?: "date" | "time" | "decimal";
  multiline?: boolean;
  hint?: string;
};
export type Fields = readonly Field[];
export type FieldValues = Record<string, string>;

export const textFields = (...labels: string[]): Fields => labels.map((label) => ({ label }));
const choice = (label: string, ...options: string[]): Field => ({ label, options });
const number = (label: string): Field => ({ label, type: "decimal" });
export const timeFields: Fields = [
  { label: "Data fictícia", type: "date" }, { label: "Horário", type: "time" },
  choice("Turno", "Manhã", "Tarde", "Noite"),
  choice("Tipo de registro", "Observação de enfermagem", "Cuidado realizado", "Intercorrência", "Admissão"),
];

export const systems = [
  { title: "Neurológico", fields: [choice("Nível de consciência", "Alerta", "Sonolento", "Agitado", "Sedado"), ...textFields("Orientação", "RASS", "Glasgow", "Avaliação pupilar", "Resposta motora", "Dor", "Comunicação")] },
  { title: "Respiratório", fields: [
    choice("Suporte respiratório", "Ar ambiente", "Cateter nasal", "Máscara de oxigênio", "Máscara com reservatório", "CNAF", "VNI", "TOT", "Traqueostomia"),
    choice("Ventilação mecânica", "Em uso", "Fora de uso"),
    number("Frequência respiratória (irpm)"), number("Saturação (%)"),
    ...textFields("Secreções e características", "Aspiração realizada", "Resposta observada"),
  ] },
  { title: "Cardiovascular", fields: [
    number("Frequência cardíaca (bpm)"), ...textFields("Pressão arterial observada (mmHg)"), number("PAM (mmHg)"),
    ...textFields("Ritmo observado", "Perfusão periférica", "Enchimento capilar", "Temperatura das extremidades", "Edema", "Drogas vasoativas prescritas e em uso"),
  ] },
  { title: "Gastrointestinal", fields: [
    choice("Via de alimentação", "Via oral", "SNE", "SNG", "Gastrostomia", "Jejum", "Nutrição parenteral"),
    ...textFields("Nutrição enteral e aceitação", "Náuseas e vômitos", "Evacuação e características"),
  ] },
  { title: "Urinário", fields: [
    choice("Eliminação urinária", "Espontânea", "SVD", "Sondagem de alívio", "Diurese reduzida observada", "Ausência de diurese observada"),
    number("Volume urinário (mL)"), ...textFields("Características da urina", "Hemodiálise", "Balanço hídrico e período"),
  ] },
  { title: "Pele e integridade tecidual", fields: textFields("Pele e localização", "Lesões e características", "Curativos", "Equimoses, hematomas ou edema", "Incisão cirúrgica", "Drenos") },
  { title: "Mobilidade", fields: [
    choice("Mobilidade observada", "Restrito ao leito", "Mobilização no leito", "Sedestação", "Transferência para poltrona", "Deambulação"),
    ...textFields("Auxílio necessário", "Mudança de decúbito", "Posicionamento"),
  ] },
] satisfies readonly { title: string; fields: Fields }[];

export const accessFields: Fields = [
  choice("Tipo de acesso", "AVP", "CVC", "PICC", "Power PICC", "PAI", "Cateter Shilley", "Permicath", "Portocath"),
  ...textFields("Localização"), choice("Lateralidade", "Direita", "Esquerda", "Linha média"), number("Número de lúmens"),
  ...textFields("Condições do curativo", "Fixação", "Permeabilidade avaliada", "Sinais flogísticos observados", "Intercorrências do acesso"),
];
export const careOptions = ["Banho", "Higiene oral", "Troca de roupa de cama", "Curativos", "Administração de medicamentos", "Glicemia capilar", "Aspiração", "Mudança de decúbito", "Cuidados com dispositivos", "Monitorização"];
export const eventFields: Fields = [
  { label: "Horário da intercorrência", type: "time" },
  ...textFields("Evento observado", "Dados objetivos", "Profissional comunicado", "Condutas efetivamente realizadas", "Resposta à conduta", "Reavaliação"),
];
export const handoffFields = textFields("Contexto da internação", "Diagnóstico informado", "Antecedentes relevantes", "Alergias", "Estado neurológico", "Suporte respiratório", "Estado hemodinâmico", "Drogas vasoativas", "Sedação", "Analgesia", "Acessos vasculares", "Dispositivos", "Dieta", "Eliminações", "Balanço hídrico", "Curativos", "Drenos", "Exames", "Procedimentos realizados", "Intercorrências", "Pendências", "Metas assistenciais informadas");
export const sbarFields = textFields("S — Situação", "B — Antecedentes", "A — Avaliação observada", "R — Solicitação à equipe");
export const procedureFields: Record<string, Fields> = {
  "Admissão": textFields("Condições de chegada", "Alergias informadas", "Dispositivos presentes"),
  "Banho no leito": textFields("Auxílio necessário", "Pele observada", "Tolerância ao cuidado"),
  "Higiene oral": textFields("Condição da mucosa", "Cuidado realizado", "Tolerância ao cuidado"),
  "Mudança de decúbito": textFields("Posição anterior e atual", "Proteções e apoios usados", "Pele observada"),
  "Transferência para poltrona": textFields("Ajuda e equipamento usados", "Tolerância à mobilização"),
  "Punção venosa periférica": textFields("Local e lado", "Calibre informado", "Avaliação do sítio"),
  "Curativo de acesso vascular": textFields("Acesso e sítio", "Condição observada", "Cobertura utilizada"),
  "Curativo cirúrgico": textFields("Localização da incisão", "Aspecto observado", "Cobertura utilizada"),
  "Administração de medicamentos": textFields("Medicamento, dose e via registrados", "Horário efetivo", "Resposta observada"),
  "Glicemia capilar": textFields("Resultado e unidade", "Contexto da medida", "Comunicação realizada"),
  "Aspiração de vias aéreas": textFields("Via utilizada", "Secreção observada", "Resposta respiratória"),
  "Cuidados com TOT": textFields("Marcação observada do TOT", "Condição da fixação", "Cuidado efetuado"),
  "Cuidados com traqueostomia": textFields("Tipo de cânula informado", "Estoma e fixação", "Secreções"),
  "Cuidados com CNAF": textFields("Parâmetros observados", "Condição da interface", "Tolerância observada"),
  "Cuidados com VNI": textFields("Interface utilizada", "Parâmetros observados", "Adaptação e pele"),
  "Cuidados com SVD": textFields("Condição do sistema coletor", "Volume, período e aspecto da urina"),
  "Retirada de SVD": textFields("Horário e condição do dispositivo", "Eliminação após retirada observada"),
  "Cuidados com PAI": textFields("Sítio e lado", "Curativo", "Perfusão distal observada"),
  "Retirada de PAI": textFields("Sítio e lado", "Hemostasia observada", "Perfusão distal"),
  "Cuidados com PICC": textFields("Sítio e extensão externa observada", "Curativo e fixação", "Avaliação registrada"),
  "Cuidados com CVC": textFields("Sítio e lúmens identificados", "Curativo e fixação", "Achados do sítio"),
  "Cuidados com drenos": textFields("Tipo e localização", "Volume e aspecto drenados", "Período observado"),
  "Hemodiálise": textFields("Acesso utilizado", "Período registrado", "Intercorrências e comunicação"),
  "Diálise contínua": textFields("Modalidade registrada", "Acesso e circuito observados", "Interrupções comunicadas"),
  "Transfusão": textFields("Hemocomponente registrado", "Sinais observados", "Intercorrências comunicadas"),
  "Transporte intra-hospitalar": textFields("Destino", "Dispositivos e acompanhamento", "Condição no retorno"),
  "Alta": textFields("Destino", "Orientações comunicadas", "Pendências"),
  "Transferência": textFields("Destino e equipe receptora", "Dispositivos", "Pendências transmitidas"),
  "Cuidados pós-óbito": textFields("Cuidados realizados", "Pertences e encaminhamento", "Equipe comunicada"),
};

export function suppliedLines(fields: Fields, values: FieldValues) {
  return fields.flatMap(({ label }) => values[label]?.trim() ? [`${label}: ${values[label].trim()}`] : []);
}

export function noteProblems(values: FieldValues) {
  const problems: string[] = [];
  if (values["Eliminação urinária"] === "Ausência de diurese observada" && Number(values["Volume urinário (mL)"]?.replace(",", ".")) > 0) {
    problems.push("O volume informado é maior que zero, mas foi selecionada ausência de diurese. Confira se os dados são do mesmo período.");
  }
  if (values["Suporte respiratório"] === "Ar ambiente" && values["Ventilação mecânica"] === "Em uso") {
    problems.push("Ar ambiente e ventilação mecânica foram selecionados para o mesmo registro. Esclareça o suporte ou separe os momentos observados.");
  }
  const saturation = values["Saturação (%)"]?.trim();
  if (saturation && !/^(?:100(?:[.,]0+)?|[0-9]{1,2}(?:[.,]\d+)?)$/.test(saturation)) {
    problems.push("Use uma saturação numérica entre 0 e 100%.");
  }
  return problems;
}

export function composeNote(values: FieldValues, accesses: readonly FieldValues[], care: readonly string[]) {
  const groups = [
    suppliedLines(timeFields, values).join("\n"),
    ...systems.map(({ title, fields }) => {
      const lines = suppliedLines(fields, values);
      return lines.length ? `${title}\n${lines.join("\n")}` : "";
    }),
    ...accesses.flatMap((access, index) => {
      const lines = suppliedLines(accessFields, access);
      return lines.length ? [`Acesso vascular ${index + 1}\n${lines.join("\n")}`] : [];
    }),
    care.length ? `Cuidados realizados: ${care.join(", ")}` : "",
    ...suppliedLines(textFields("Outros cuidados realizados"), values),
    ...suppliedLines(eventFields, values),
  ];
  return groups.filter(Boolean).join("\n\n");
}

export type Revision = { start: number; end: number; source: string; suggestion: string; reason: string };
export function reviewNote(text: string) {
  const rules = [
    { pattern: /(?<![\p{L}\p{N}])tá(?![\p{L}\p{N}])/giu, suggestion: "está", reason: "Troca de forma coloquial por escrita formal." },
    { pattern: /\btava\b/giu, suggestion: "estava", reason: "Preserva o tempo verbal e usa a forma escrita padrão." },
    { pattern: /\bpra\b/giu, suggestion: "para", reason: "Expande a forma coloquial." },
    { pattern: /\bintercorencia\b/giu, suggestion: "intercorrência", reason: "Corrige a grafia." },
    { pattern: /\bexessiva\b/giu, suggestion: "excessiva", reason: "Corrige a grafia." },
  ];
  const revisions: Revision[] = rules.flatMap(({ pattern, suggestion, reason }) => Array.from(text.matchAll(pattern), (match) => ({
    start: match.index, end: match.index + match[0].length, source: match[0],
    suggestion: /^[A-ZÁÉÍÓÚ]/u.test(match[0]) ? suggestion[0].toUpperCase() + suggestion.slice(1) : suggestion,
    reason,
  }))).sort((a, b) => a.start - b.start);
  const questions = [
    [/\btubo\b/i.test(text), "Confirme o tipo de tubo e o achado efetivamente observado."],
    [/\bsonda\b/i.test(text), "Identifique o tipo de sonda e as condições observadas."],
    [/\bacesso\b/i.test(text), "Especifique o tipo e a localização do acesso, se avaliados."],
    [/\b(?:s\/a|s\/q|s\/i)\b/i.test(text), "Expanda as abreviações ambíguas, conforme o significado pretendido."],
    [Boolean(text.trim()) && !/\b\d{1,2}(?::\d{2}|h\d{0,2})\b/u.test(text), "Informe o horário do cenário, se disponível."],
    [/\b(?:afebril|estável|normal)\b/i.test(text), "Confira se os termos avaliativos estão sustentados por uma observação registrada."],
    [/\bsem diurese\b/i.test(text) && /\b[1-9]\d*\s*mL\b/i.test(text), "O texto diz ‘sem diurese’ e informa um volume. Identifique o que o volume representa e seu período."],
  ] as const;
  return { revisions, questions: questions.filter(([flag]) => flag).map(([, question]) => question) };
}

export function applyRevisions(text: string, revisions: readonly Revision[]) {
  let result = text;
  for (const { start, end, suggestion } of [...revisions].sort((a, b) => b.start - a.start)) {
    result = result.slice(0, start) + suggestion + result.slice(end);
  }
  return result;
}
