export const sedativeGroups = [
  ["Analgésicos opioides", ["Fentanil", "Remifentanil", "Morfina"]],
  ["Sedativos e hipnóticos", ["Midazolam", "Propofol", "Dexmedetomidina"]],
  ["Anestésico dissociativo", ["Cetamina"]],
] as const;
export const vasoactiveGroups = [
  ["Vasopressores", ["Noradrenalina", "Adrenalina", "Vasopressina", "Dopamina"]],
  ["Inotrópicos", ["Dobutamina", "Milrinona"]],
  ["Vasodilatadores", ["Nitroprussiato de sódio", "Nitroglicerina"]],
  ["Betabloqueadores", ["Esmolol"]],
] as const;

export const labGroups = [
  ["Hemograma", [
    ["Hemoglobina", "Hb", "Proteína das hemácias que transporta oxigênio.", "g/dL"],
    ["Hematócrito", "Ht Hct", "Fração do volume sanguíneo ocupada pelas hemácias.", "%"],
    ["Hemácias", "eritrócitos RBC", "Contagem de glóbulos vermelhos do sangue.", "milhões/µL"],
    ["Leucócitos", "WBC", "Contagem total de células brancas.", "células/µL"],
    ["Plaquetas", "PLT", "Contagem de plaquetas no sangue.", "plaquetas/µL"],
    ["Neutrófilos", "neutrofilia", "Subpopulação de leucócitos no diferencial.", "% ou células/µL"],
    ["Linfócitos", "linfopenia", "Subpopulação de leucócitos no diferencial.", "% ou células/µL"],
  ]],
  ["Função renal", [
    ["Ureia", "azotemia", "Produto do metabolismo proteico avaliado no contexto renal e metabólico.", "mg/dL"],
    ["Creatinina", "Cr", "Marcador usado para avaliar função renal em conjunto com tendência, contexto e diurese.", "mg/dL"],
    ["Estimativa da função renal", "TFGe eGFR", "Estimativa da taxa de filtração glomerular. A interpretação exige cautela em função renal instável.", "mL/min/1,73 m²"],
    ["Diurese", "volume urinário", "Volume urinário observado no intervalo informado.", "mL ou mL/kg/h"],
  ]],
  ["Eletrólitos", [
    ["Sódio", "Na natremia", "Concentração sanguínea de sódio.", "mmol/L"],
    ["Potássio", "K calemia", "Concentração sanguínea de potássio. Hemólise da amostra pode interferir no resultado.", "mmol/L"],
    ["Cálcio", "Ca cálcio iônico total", "Distinguir cálcio total e ionizado ao conferir resultado e intervalo.", "mg/dL ou mmol/L"],
    ["Magnésio", "Mg", "Concentração de magnésio na amostra.", "mg/dL ou mmol/L"],
    ["Fósforo", "fosfato", "Concentração de fosfato inorgânico na amostra.", "mg/dL ou mmol/L"],
    ["Cloro", "Cl cloreto", "Concentração de cloreto na amostra.", "mmol/L"],
  ]],
  ["Gasometria", [
    ["pH", "gasometria acidez", "Medida de acidez da amostra, interpretada com os componentes respiratório e metabólico.", "sem unidade"],
    ["PaCO₂", "paco2 gasometria", "Pressão parcial arterial de dióxido de carbono.", "mmHg"],
    ["PaO₂", "pao2 gasometria", "Pressão parcial arterial de oxigênio. Registre o suporte de oxigênio observado na coleta.", "mmHg"],
    ["Bicarbonato", "HCO3 gasometria", "Componente metabólico da análise ácido-base, conforme método e amostra.", "mmol/L"],
    ["Base excess", "BE excesso de base", "Indicador do componente metabólico na análise ácido-base.", "mmol/L"],
    ["Saturação arterial", "SaO2 gasometria", "Percentual de hemoglobina arterial saturada, conforme técnica. Confira a diferença em relação à SpO₂.", "%"],
    ["Lactato", "perfusão gasometria", "Analito interpretado com o contexto clínico e a tendência.", "mmol/L"],
  ]],
  ["Coagulação", [
    ["Tempo de protrombina", "TP", "Tempo medido em ensaio de coagulação.", "s"],
    ["INR", "RNI TP", "Razão normalizada derivada do ensaio de tempo de protrombina.", "sem unidade"],
    ["TTPa", "aPTT tromboplastina parcial", "Tempo de tromboplastina parcial ativada.", "s"],
    ["Fibrinogênio", "fibrina coagulação", "Concentração de proteína precursora da fibrina.", "mg/dL"],
    ["Dímero D", "d-dímero", "Produto de degradação da fibrina. Confira se o método informa FEU ou DDU.", "FEU ou DDU na unidade do método"],
  ]],
  ["Marcadores cardíacos", [
    ["Troponina", "cTnI cTnT", "Marcador de lesão miocárdica. Interprete com método, série e contexto.", "ng/L ou ng/mL"],
    ["BNP", "peptídeo natriurético", "Peptídeo natriurético tipo B, interpretado no contexto cardiovascular.", "pg/mL"],
    ["NT-proBNP", "peptídeo natriurético", "Fragmento distinto do BNP, com intervalo e método próprios.", "pg/mL"],
    ["CK-MB", "creatina quinase", "Isoenzima da creatina quinase. A unidade depende da técnica de atividade ou massa.", "U/L ou ng/mL"],
  ]],
  ["Função hepática", [
    ["AST", "TGO", "Aminotransferase encontrada no fígado e em outros tecidos.", "U/L"],
    ["ALT", "TGP", "Aminotransferase avaliada no contexto de lesão hepatocelular.", "U/L"],
    ["Bilirrubinas", "total direta indireta", "Pigmento avaliado em frações conforme o método.", "mg/dL"],
    ["Albumina", "proteína plasmática", "Proteína plasmática interpretada com contexto inflamatório, nutricional e de volume.", "g/dL"],
    ["GGT", "gama glutamil transferase", "Enzima avaliada com outros marcadores hepáticos.", "U/L"],
    ["Fosfatase alcalina", "FA ALP", "Enzima de origem em diferentes tecidos, incluindo fígado e ossos.", "U/L"],
  ]],
  ["Inflamação e infecção", [
    ["Proteína C reativa", "PCR CRP inflamação", "Marcador de resposta inflamatória, dependente do contexto clínico.", "mg/L"],
    ["Procalcitonina", "PCT", "Marcador usado no contexto da avaliação de infecção, interpretado junto aos demais dados.", "ng/mL"],
    ["Hemocultura", "hemoculturas microbiologia", "Pesquisa de crescimento de microrganismos em sangue. Confira a coleta e a interpretação do laboratório.", "resultado qualitativo"],
    ["Urocultura", "urina microbiologia", "Pesquisa de crescimento de microrganismos na urina.", "UFC/mL ou resultado qualitativo"],
  ]],
  ["Metabolismo", [
    ["Glicemia", "glicose HGT", "Concentração de glicose. Identifique o tipo de amostra e o contexto da medida.", "mg/dL"],
    ["Hemoglobina glicada", "HbA1c", "Fração glicada da hemoglobina, interpretada conforme limitações do método e contexto.", "% ou mmol/mol"],
  ]],
] as const;

const eventRows = [
  ["hipotensao", "Hipotensão", "Pressão arterial abaixo da referência clínica do cenário.", "Medida, horário, método, tendência e perfusão observada.", "#cardio/hemodinamica"],
  ["hipertensao", "Hipertensão", "Pressão arterial acima da referência clínica do cenário.", "Medida, horário, método e sintomas associados.", "#cardio/hemodinamica"],
  ["bradicardia", "Bradicardia", "Frequência cardíaca reduzida para o contexto.", "Frequência, ritmo observado, sintomas e perfusão.", "#cardio/arritmias"],
  ["taquicardia", "Taquicardia", "Frequência cardíaca elevada para o contexto.", "Frequência, início, ritmo observado e sinais associados.", "#cardio/arritmias"],
  ["arritmias", "Arritmias", "Mudança no ritmo cardíaco observada no cenário.", "Traçado disponível, sintomas, horário e evolução.", "#cardio/ecg"],
  ["dessaturacao", "Dessaturação", "Queda na saturação medida.", "Valor, qualidade do sinal, suporte em uso e sinais respiratórios.", "#equipamentos/monitor-multiparametrico"],
  ["dispneia", "Dispneia", "Desconforto respiratório relatado ou dificuldade respiratória percebida.", "Início, esforço observado, frequência e suporte de oxigênio.", "#equipamentos/ventilador-mecanico"],
  ["hipoglicemia", "Hipoglicemia", "Glicemia abaixo do limite adotado no cenário.", "Valor, unidade, horário e manifestações observadas.", "#plantao/exames"],
  ["hiperglicemia", "Hiperglicemia", "Glicemia acima do limite adotado no cenário.", "Valor, unidade, horário e tendência da medida.", "#plantao/exames"],
  ["consciencia", "Alteração do nível de consciência", "Mudança observada em relação à avaliação anterior.", "Início, resposta observada, Glasgow quando aplicável e dados associados.", "#neuro/avaliacao"],
  ["agitacao", "Agitação psicomotora", "Aumento de atividade motora com potencial impacto na segurança.", "Comportamento, horário, dor observada, RASS e segurança dos dispositivos.", "#plantao/padis"],
  ["delirium", "Delirium", "Alteração aguda e flutuante da atenção e cognição.", "Estado basal, evolução, RASS e achados da triagem conforme cenário.", "#escalas/avaliar/cam-icu"],
  ["convulsao", "Convulsão", "Episódio com manifestações motoras ou alterações de consciência observadas.", "Hora de início, duração, manifestações e recuperação observada.", "#neuro/alertas"],
  ["oliguria", "Oligúria", "Redução da diurese observada no período de avaliação.", "Volume, intervalo, tendência e dispositivo coletor.", "#area-3/nefrologia"],
  ["anuria", "Anúria", "Ausência ou redução extrema da produção urinária no contexto avaliado.", "Intervalo sem diurese observada, perdas e condição do sistema coletor.", "#area-3/nefrologia"],
  ["febre", "Febre", "Elevação de temperatura interpretada no contexto clínico.", "Temperatura, via de medida, horário e sinais associados.", "#caderno/4"],
  ["hipotermia", "Hipotermia", "Temperatura corporal baixa para o contexto clínico.", "Temperatura, via de medida, tendência e condições associadas.", "#cardio/pos-operatorio"],
  ["sangramento", "Sangramento", "Perda de sangue observada ou suspeita no cenário.", "Local, aspecto, início, volume estimado se avaliado e sinais observados.", "#cardio/pos-operatorio"],
  ["queda", "Queda", "Evento de deslocamento não intencional para um nível mais baixo.", "Circunstância, posição, horário e alterações observadas.", "#acolhimento/seguranca-e-primeiro-dia"],
  ["perda-de-acesso", "Perda de acesso vascular", "Saída ou perda de funcionalidade do dispositivo observado.", "Tipo, sítio, condição do curativo e terapia interrompida.", "#acessos-vasculares/complicacoes"],
  ["extravasamento", "Extravasamento", "Saída de solução infundida para o tecido ao redor do acesso.", "Terapia em uso, sítio, alterações locais, horário e comunicação.", "#acessos-vasculares/complicacoes"],
  ["obstrucao", "Obstrução de dispositivos", "Fluxo comprometido em linha, sonda ou dreno observado.", "Tipo de dispositivo, função, sinais, alarmes e terapia afetada.", "#dispositivos"],
  ["extubacao-acidental", "Extubação acidental", "Retirada não planejada do tubo endotraqueal.", "Horário, suporte em uso, sinais respiratórios e acionamento da equipe.", "#urgencia-emergencia/iot"],
  ["reacao-medicamentosa", "Reação medicamentosa", "Alteração observada no contexto de exposição a um medicamento.", "Fármaco, horário, via e manifestações observadas.", "#diluicao"],
  ["reacao-transfusional", "Reação transfusional", "Sinais ou sintomas suspeitos no contexto de uma transfusão.", "Hemocomponente registrado, início, horário e sinais observados.", "#plantao/anotacoes/procedimentos"],
  ["pcr", "Parada cardiorrespiratória", "Evento que requer reconhecimento e acionamento imediato da equipe.", "Hora do reconhecimento, sinais observados e comunicação conforme o fluxo de emergência.", "#urgencia-emergencia/pcr"],
] as const;
export const events = eventRows.map(([id, title, observation, communicate, href]) => ({ id, title, observation, communicate, href }));

export const labSlug = (name: string) =>
  name.normalize("NFKD").toLowerCase().replace(/\p{M}/gu, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

export const clinicalIndex = [
  ...events.map(({ id, title, observation, communicate }) => ({
    id: `intercorrencias.${id}`, title: `${title} · Intercorrências`, href: `#plantao/intercorrencias/${id}`,
    detail: observation, terms: communicate,
  })),
  ...labGroups.flatMap(([category, group]) => group.map(([name, aliases, detail]) => ({
    id: `exames.${labSlug(name)}`, title: `${name} · Exames`, href: `#plantao/exames/${labSlug(name)}`,
    detail, terms: category + " " + aliases,
  }))),
];

export const drugMechanisms: Record<string, string> = {
  Fentanil: "Agonismo de receptores opioides, sobretudo μ.",
  Remifentanil: "Agonismo de receptores opioides μ. A hidrólise por esterases contribui para o efeito ultracurto.",
  Morfina: "Agonismo de receptores opioides μ. O efeito analgésico e a depressão ventilatória exigem acompanhamento.",
  Midazolam: "Benzodiazepínico. Potencializa a ação do GABA em receptores GABA-A.",
  Propofol: "Hipnótico intravenoso com ação sobre a neurotransmissão GABAérgica. A avaliação da analgesia é separada.",
  Dexmedetomidina: "Agonismo de receptores adrenérgicos α₂, com efeito sedativo.",
  Cetamina: "Ação dissociativa associada ao antagonismo de receptores NMDA.",
  Noradrenalina: "Ação adrenérgica com vasoconstrição mediada sobretudo por receptores α. Os efeitos variam com o contexto circulatório.",
  Adrenalina: "Ação em receptores adrenérgicos α e β, com efeitos vasculares e cardíacos.",
  Vasopressina: "Vasoconstrição mediada por receptores vasculares V₁. Suas unidades biológicas não são conversíveis em massa nesta ferramenta.",
  Dopamina: "Efeitos dopaminérgicos e adrenérgicos dependentes da exposição e do contexto.",
  Dobutamina: "Efeito predominantemente β₁ adrenérgico com ação inotrópica.",
  Milrinona: "Inibição da fosfodiesterase 3, com efeitos inotrópico e vasodilatador.",
  "Nitroprussiato de sódio": "Vasodilatação arterial e venosa mediada por óxido nítrico.",
  Nitroglicerina: "Vasodilatação mediada por óxido nítrico, com efeito venoso importante.",
  Esmolol: "Bloqueio β₁ adrenérgico de curta ação, com efeito sobre frequência e condução cardíacas.",
};
