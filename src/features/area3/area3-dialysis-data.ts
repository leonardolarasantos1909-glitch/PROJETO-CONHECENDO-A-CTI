type Therapy = {
  id: string;
  title: string;
  summary: string;
  principle: string;
  modalities: string;
  equipment: "plataforma" | "hemodialise" | "trrc";
  usesDialysate: boolean;
  usesReplacement: boolean;
  complications: string;
  care: string;
};

export const dialysisTherapies: readonly Therapy[] = [
  {
    id: "prismax",
    title: "PrisMax",
    summary:
      "Plataforma da Vantive para terapias renais contínuas, com controle dos fluxos do circuito extracorpóreo e monitorização de pressões e balanço.",
    principle:
      "A bomba de sangue mantém a circulação pelo filtro. Bombas e sistemas de pesagem acompanham o transporte de soluções e a coleta do efluente na terapia selecionada.",
    modalities:
      "SCUF, CVVH, CVVHD e CVVHDF são modalidades de referência da plataforma. Consulte a instrução de uso da versão e do conjunto disponíveis para confirmar as opções habilitadas, as soluções compatíveis e as unidades de exibição.",
    equipment: "plataforma",
    usesDialysate: true,
    usesReplacement: true,
    complications:
      "Coagulação do circuito, interrupção da terapia, perda sanguínea, desequilíbrio de fluidos e alterações eletrolíticas ou térmicas.",
    care: "Compare a modalidade em andamento e o balanço com a prescrição registrada. Observe as tendências das pressões, o sítio do acesso, as soluções e o efluente. Registre interrupções e comunique divergências.",
  },
  {
    id: "prismaflex",
    title: "Prismaflex",
    summary:
      "Plataforma da Vantive para condução de terapias renais contínuas e acompanhamento de um circuito extracorpóreo com conjunto dedicado.",
    principle:
      "O sistema impulsiona o sangue pelo filtro e controla a movimentação dos fluidos. As pressões e a pesagem das bolsas ajudam a acompanhar o circuito e o balanço de líquidos.",
    modalities:
      "SCUF, CVVH, CVVHD e CVVHDF são modalidades de referência da plataforma. Confirme as opções, os nomes na interface e a compatibilidade do conjunto no manual da versão instalada.",
    equipment: "plataforma",
    usesDialysate: true,
    usesReplacement: true,
    complications:
      "Perdas de continuidade, coagulação do filtro, desequilíbrio da remoção líquida, perda de sangue e complicações do acesso ocorrem conforme o circuito e a condição clínica.",
    care: "Observe o paciente, o acesso, a integridade das linhas e as tendências de pressão. Compare soluções e volumes registrados com a prescrição. Use a documentação do equipamento para interpretar alarmes e registre o tempo interrompido.",
  },
  {
    id: "hemodialise",
    title: "Hemodiálise convencional",
    summary:
      "Terapia extracorpórea intermitente para remover solutos e, quando prescrito, excesso de água.",
    principle:
      "O sangue e o dialisato percorrem compartimentos separados pela membrana do dialisador. A diferença de concentração favorece a difusão de solutos. A pressão transmembrana permite a ultrafiltração.",
    modalities:
      "Sessões intermitentes, com duração, composição do dialisato e objetivo de remoção definidos na prescrição. Não se deve deduzir o protocolo apenas pelo modelo do equipamento.",
    equipment: "hemodialise",
    usesDialysate: true,
    usesReplacement: false,
    complications:
      "Hipotensão, cãibras, náuseas, sangramento ou infiltração no acesso, coagulação do circuito e alterações eletrolíticas. Em condições selecionadas pode ocorrer síndrome de desequilíbrio.",
    care: "Observe sinais vitais e sintomas ao longo da sessão, acesso, registro da remoção líquida e ocorrências. Alteração neurológica, dispneia ou sangramento exigem comunicação imediata à equipe.",
  },
  {
    id: "sled",
    title: "SLED",
    summary:
      "Diálise prolongada de baixa eficiência, uma modalidade intermitente estendida usada conforme indicação e recursos do serviço.",
    principle:
      "A difusão remove solutos e a ultrafiltração remove água. A terapia distribui as trocas por uma sessão prolongada com fluxos prescritos.",
    modalities:
      "Pode ser realizada em sistema compatível com diálise estendida segundo a organização local. Sua duração, os fluxos e a remoção líquida dependem da prescrição. Não equivale automaticamente a uma modalidade contínua de 24 horas.",
    equipment: "hemodialise",
    usesDialysate: true,
    usesReplacement: false,
    complications:
      "Instabilidade hemodinâmica, intercorrências no acesso, perda de continuidade e alterações eletrolíticas podem ocorrer durante a sessão prolongada.",
    care: "Acompanhe a resposta hemodinâmica, a duração efetiva, as pausas e o balanço. Comunique sintomas novos ou discrepâncias entre a remoção registrada e a planejada.",
  },
  {
    id: "scuf",
    title: "SCUF",
    summary:
      "Ultrafiltração lenta contínua com objetivo principal de controlar a sobrecarga hídrica.",
    principle:
      "A pressão através da membrana promove a passagem de água para o ultrafiltrado. Solutos permeáveis podem acompanhar a água. A técnica é voltada principalmente à remoção de fluido.",
    modalities:
      "SCUF é uma modalidade contínua sem fluxo de dialisato ou de solução de reposição da modalidade isolada. Outros fluidos administrados por indicação específica devem ser considerados no balanço.",
    equipment: "trrc",
    usesDialysate: false,
    usesReplacement: false,
    complications:
      "Remoção excessiva em relação à tolerância hemodinâmica, hipotensão, desvio do balanço planejado e coagulação do circuito.",
    care: "Acompanhe o balanço e a perfusão, registre os períodos de interrupção e comunique mudanças na tolerância clínica ou diferenças de volume.",
  },
  {
    id: "cvvh",
    title: "CVVH",
    summary:
      "Hemofiltração venovenosa contínua. A convecção é o mecanismo predominante de remoção de solutos.",
    principle:
      "A ultrafiltração arrasta solutos através da membrana. A solução de reposição compensa parte do volume filtrado, conforme o plano de terapia, com infusão antes ou depois do filtro.",
    modalities:
      "Pode empregar reposição pré-filtro, pós-filtro ou ambas, conforme o sistema e a prescrição. A pré-diluição reduz a concentração de solutos que entra no filtro e altera a depuração efetiva.",
    equipment: "trrc",
    usesDialysate: false,
    usesReplacement: true,
    complications:
      "Hemoconcentração no filtro, coagulação, alterações eletrolíticas, desequilíbrio da remoção líquida e perda sanguínea na interrupção do circuito.",
    care: "Identifique a via de reposição prescrita, observe volumes e pressões e documente as pausas. Diferencie o volume de efluente da remoção líquida do paciente.",
  },
  {
    id: "cvvhd",
    title: "CVVHD",
    summary:
      "Hemodiálise venovenosa contínua. A difusão é o mecanismo predominante de remoção de solutos.",
    principle:
      "O dialisato percorre um compartimento separado do sangue pela membrana. O gradiente de concentração favorece a difusão e pode haver remoção de água pelo controle de ultrafiltração.",
    modalities:
      "A CVVHD isolada usa dialisato sem solução de reposição da modalidade. A remoção líquida e outros fluidos do circuito dependem da prescrição.",
    equipment: "trrc",
    usesDialysate: true,
    usesReplacement: false,
    complications:
      "Alterações de eletrólitos, como hipofosfatemia, perda de calor, coagulação e variações do balanço quando há interrupção do fluxo.",
    care: "Confira a identificação das bolsas, a continuidade do fluxo e o volume registrado. É importante comunicar alterações de temperatura, eletrólitos, pressão ou perfusão.",
  },
  {
    id: "cvvhdf",
    title: "CVVHDF",
    summary:
      "Hemodiafiltração venovenosa contínua. Combina difusão e convecção para remover solutos.",
    principle:
      "O dialisato no compartimento separado favorece a difusão. A ultrafiltração promove convecção com uso de solução de reposição, e o controle de fluidos permite a remoção líquida prescrita.",
    modalities:
      "Combina fluxo de dialisato e reposição pré-filtro, pós-filtro ou ambas conforme prescrição e conjunto. A soma de fluidos no efluente não representa diretamente a perda de fluido do paciente.",
    equipment: "trrc",
    usesDialysate: true,
    usesReplacement: true,
    complications:
      "Coagulação do filtro, alterações eletrolíticas ou térmicas, instabilidade hemodinâmica e balanço diferente do planejado.",
    care: "Observe cada tipo de solução, as tendências do circuito, as pausas e o balanço registrado. Comunique sinais clínicos novos ou diferenças entre o volume planejado e o demonstrado.",
  },
];

export const dialysisPressures = [
  [
    "Acesso",
    "mmHg",
    "Antes da bomba de sangue. Uma tendência mais negativa pode indicar dificuldade na retirada pelo acesso.",
  ],
  [
    "Pré-filtro",
    "mmHg",
    "Entre a bomba e o filtro, quando monitorizada. A elevação pode acompanhar aumento da resistência ao fluxo, dobras ou coágulos.",
  ],
  [
    "Retorno",
    "mmHg",
    "Na linha que retorna sangue ao paciente. Aumento pode acompanhar obstrução. Queda inesperada requer avaliação de desconexão, entre outras causas.",
  ],
  [
    "Efluente",
    "mmHg",
    "Na via de efluente, quando o sistema possui esse monitoramento. Alterações podem acompanhar obstrução ou variação de fluxo nessa via.",
  ],
  [
    "Pressão transmembrana (PTM/TMP)",
    "mmHg",
    "Estimativa da diferença de pressão através da membrana. Tendência crescente pode ocorrer com aumento da resistência do filtro. O cálculo e os pontos de medição variam por equipamento.",
  ],
] as const;

export const dialysisAlarms = [
  [
    "Pressão de acesso ou retorno",
    "Obstrução, posição do acesso, dobra ou desconexão podem alterar o sinal. Priorize a avaliação do paciente e do acesso pela equipe.",
  ],
  [
    "Pressão transmembrana ou filtro",
    "Coagulação, obstrução e mudanças de viscosidade ou fluxo podem influenciar as pressões. Relacione a tendência aos demais dados do circuito.",
  ],
  [
    "Ar na linha de retorno",
    "Pode haver ar, condição de detecção inadequada ou outra causa dependente do sistema. Comunique imediatamente e siga o protocolo da equipe habilitada.",
  ],
  [
    "Sangue no efluente ou dialisato",
    "Sinal de possível comprometimento da membrana ou interferência de detecção. Exige avaliação da equipe, sem desativar o alarme.",
  ],
] as const;

export const dialysisAccesses = [
  {
    title: "CDL · cateter de duplo lúmen",
    summary:
      "Acesso venoso central com dois lúmens para retirada e retorno de sangue. Em cada sessão é necessário reconhecer qual tipo de cateter está em uso e seguir as orientações do serviço.",
    care: "Observe integridade, curativo, fixação, sangramento e sinais de infecção. Evite uso ou manipulação para fins não autorizados.",
  },
  {
    title: "Cateter Shilley",
    summary:
      "Nome utilizado para cateter de diálise temporário, em geral não tunelizado. Os modelos e as condições de uso variam e devem ser identificados pela documentação.",
    care: "Comunique dor, sangramento, saída do cateter, febre, secreção ou dificuldade de fluxo. Não manipule o dispositivo por iniciativa própria.",
  },
  {
    title: "Permcath",
    summary:
      "Designação comercial usada para cateter tunelizado de longa permanência com cuff, conforme o produto. Identifique no registro o acesso e seu modelo.",
    care: "Avalie o curativo, o orifício de saída e o trajeto visível conforme competência. Alterações locais e suspeita de infecção devem ser comunicadas.",
  },
  {
    title: "Fístula arteriovenosa (FAV)",
    summary:
      "Ligação cirúrgica entre uma artéria e uma veia, que fornece um acesso desenvolvido para a hemodiálise.",
    care: "Proteja o membro de compressão e de punções não autorizadas. Mudança ou ausência de frêmito, sangramento persistente, dor, edema ou sinais de má perfusão precisam de avaliação.",
  },
  {
    title: "Enxerto vascular",
    summary:
      "Prótese vascular entre artéria e veia usada como acesso para hemodiálise em pacientes selecionados.",
    care: "Observe sangramento, sinais de trombose ou infecção, edema, dor e alterações de perfusão. Punção e manejo dependem da equipe capacitada e dos protocolos locais.",
  },
] as const;
