import type { TrainingCase } from "../specialties/SpecialtyTraining";

export const gasometryCases: TrainingCase[] = [
  {
    title: "pH abaixo do intervalo didático",
    situation: "Amostra arterial fictícia com pH 7,29, PaCO₂ 54 mmHg e HCO₃⁻ 24 mEq/L. Na tabela didática usada neste exercício, o intervalo de pH vai de 7,35 a 7,45. Qual observação pode ser registrada?",
    options: ["O pH está abaixo do intervalo informado.", "O pH está dentro do intervalo informado.", "A amostra permite decidir a conduta sem outros dados."],
    answer: "A",
    explanation: "7,29 é menor que 7,35. Classificar a comparação numérica não determina diagnóstico, causa ou conduta.",
  },
  {
    title: "Condições da coleta",
    situation: "A primeira amostra do exercício foi coletada com FiO₂ informada. Na segunda, após mudança de suporte, a FiO₂ não foi anotada. O que falta conferir?",
    options: ["Usar a primeira FiO₂ para as duas.", "Confirmar a FiO₂ e o horário da segunda coleta antes de comparar.", "Comparar apenas a saturação e desconsiderar os demais dados."],
    answer: "B",
    explanation: "Relate as condições de suporte no momento de cada coleta. A PaO₂ isolada não descreve a mesma condição após uma mudança de suporte.",
  },
  {
    title: "Variação ao longo do exercício",
    situation: "Duas PaCO₂ fictícias registradas na mesma unidade foram 42 mmHg e 49 mmHg. Qual foi a variação observada?",
    options: ["Redução de 7 mmHg.", "Aumento de 7 mmHg.", "Não houve mudança."],
    answer: "B",
    explanation: "49 menos 42 é 7 mmHg. A tendência descreve os valores informados e precisa ser interpretada com a condição clínica e a qualidade da amostra.",
  },
];

export const labCollection: Readonly<Record<string, string>> = {
  Hemograma: "Confira amostra e unidade, compare com o valor anterior e comunique alertas laboratoriais. Diferencie contagem absoluta e porcentagem.",
  "Função renal": "Relacione a amostra e o horário à diurese do período, à tendência da creatinina e à terapia renal registrada.",
  Eletrólitos: "Confira unidade, tipo de amostra e observações de hemólise. A amostra pode sofrer interferência durante coleta ou transporte.",
  Gasometria: "Identifique se a amostra é arterial ou venosa, horário e suporte no momento da coleta. Use o fluxo local para coleta, identificação e processamento.",
  Coagulação: "Confira amostra, unidade e método. Informe anticoagulantes em uso e observações de coleta indicadas pelo laboratório.",
  "Marcadores cardíacos": "Registre método, unidade e horário de cada amostra. Compare a série quando a equipe solicitou medidas sucessivas.",
  "Função hepática": "Confira se o laudo especifica fração, analito e unidade. Relacione a medida ao conjunto de exames e ao contexto informado.",
  "Inflamação e infecção": "Em microbiologia, informe sítio, horário e observações de coleta. Um resultado qualitativo não deve ser convertido em intervalo numérico.",
  Metabolismo: "Distinga resultado capilar, venoso ou de outro método, conforme o cenário. Registre o momento em relação à alimentação quando informado.",
};
