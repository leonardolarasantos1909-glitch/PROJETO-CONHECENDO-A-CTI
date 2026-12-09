type LocationQuestion = { itemId: string; situation: string };

export const locationQuestions = {
  inicial: [
    {
      itemId: "externa-03",
      situation:
        "Em uma visita de reconhecimento, a turma precisa apontar onde está o equipamento de monitorização e terapia elétrica.",
    },
    {
      itemId: "frente-02",
      situation:
        "Durante a identificação das partes do carrinho, a tutora pede para localizar a tábua de parada.",
    },
    {
      itemId: "gaveta-1-01",
      situation:
        "No exercício de inventário, identifique o compartimento reservado ao kit indicado na planilha como KIT MEDICAMENTOS.",
    },
    {
      itemId: "gaveta-2-18",
      situation:
        "A turma está conferindo materiais de acesso vascular e precisa identificar onde a planilha registra o garrote.",
    },
    {
      itemId: "gaveta-4-01",
      situation:
        "Em uma conferência simulada, localize o compartimento da sonda gástrica nº 18.",
    },
    {
      itemId: "lateral-3-02",
      situation:
        "No inventário de materiais de aspiração, a equipe pede para localizar a sonda traqueal de calibre 12.",
    },
  ],
  intermediario: [
    {
      itemId: "superior-09",
      situation:
        "Na aula de reconhecimento dos materiais de via aérea, localize a pinça registrada no documento de conferência.",
    },
    {
      itemId: "gaveta-3-02",
      situation:
        "Em um exercício de diferenciação entre equipos, localize a apresentação com bureta.",
    },
    {
      itemId: "gaveta-3-kit-02",
      situation:
        "Diferencie a localização do cateter venoso central duplo lúmen da localização do mono lúmen.",
    },
    {
      itemId: "lateral-1-03",
      situation:
        "Em uma aula de inventário de seringas, localize a apresentação de 5 mL sem agulha.",
    },
    {
      itemId: "lateral-2-01",
      situation:
        "Localize a agulha cujo registro especifica 1,2 mm por 25 mm e acondicionamento em copo de 200 mL.",
    },
    {
      itemId: "superior-15",
      situation:
        "Durante o estudo dos itens de via aérea, localize o dispositivo T de Ayre.",
    },
  ],
  avancado: [
    {
      itemId: "externa-08",
      situation:
        "A equipe do exercício está mapeando os objetos usados na monitorização. Localize a célula de capnografia.",
    },
    {
      itemId: "gaveta-3-kit-10",
      situation:
        "Na leitura da planilha, diferencie a localização da capa protetora estéril para transdutor da dos outros materiais estéreis.",
    },
    {
      itemId: "lateral-3-03",
      situation:
        "Confira a localização do extensor transparente de aspiração de 2 m.",
    },
    {
      itemId: "gaveta-4-08",
      situation:
        "Identifique o compartimento do cateter venoso central mono lúmen no inventário do cenário.",
    },
    {
      itemId: "gaveta-3-06",
      situation:
        "Localize o Extensorfix de 60 cm ao revisar os materiais de infusão.",
    },
    {
      itemId: "gaveta-2-07",
      situation:
        "Durante a conferência fictícia, localize a apresentação 22G do cateter periférico com dispositivo de segurança.",
    },
  ],
} satisfies Record<string, LocationQuestion[]>;

export const restrictedLocationQuestions: LocationQuestion[] = [
  {
    itemId: "externa-10",
    situation:
      "A unidade selecionada tem uma previsão específica para a chave do elevador. Localize o registro correspondente.",
  },
  {
    itemId: "superior-04",
    situation:
      "Localize a lâmina curva nº 5 prevista pela observação para o carrinho selecionado.",
  },
  {
    itemId: "superior-05",
    situation:
      "Confira onde consta o cabo correspondente à lâmina nº 5 na planilha para o carrinho selecionado.",
  },
  {
    itemId: "gaveta-3-09",
    situation:
      "A planilha indica um gerador de marcapasso para o carrinho selecionado. Localize o seu compartimento.",
  },
  {
    itemId: "gaveta-3-01",
    situation:
      "Localize o cabo jacaré previsto para esta unidade, distinto do gerador de marcapasso.",
  },
  {
    itemId: "gaveta-4-10",
    situation:
      "Na seleção que contempla o tubo endotraqueal 6,5, identifique o compartimento indicado na planilha.",
  },
  {
    itemId: "gaveta-4-18",
    situation:
      "Localize o kit de cricotireoidostomia previsto para o carrinho selecionado.",
  },
  {
    itemId: "superior-20",
    situation:
      "A observação da planilha prevê o videolaringoscópio com lâmina 4 nesta seleção. Localize o seu compartimento.",
  },
];

export const divergences = {
  insuficiente: "Quantidade insuficiente",
  excedente: "Quantidade excedente",
  vencido: "Material vencido",
  proximo: "Material próximo do vencimento",
  danificado: "Equipamento ou material danificado",
  lacres: "Divergência de lacres",
  reposicao: "Reposição pendente",
};

type ConferenceQuestion = {
  situation: string;
  divergence: keyof typeof divergences;
  code: string;
  explanation: string;
};

export const conferenceQuestions: ConferenceQuestion[] = [
  {
    situation:
      "A planilha registra uma Pinça Maguil. Nenhuma foi encontrada. No cenário, a Central de Material e Esterilização (CME) foi avisada e a unidade aguarda a reposição.",
    divergence: "insuficiente",
    code: "2",
    explanation:
      "Uma unidade prevista e nenhuma encontrada caracterizam quantidade insuficiente. O cenário confirma que a reposição está pendente via CME, situação descrita pelo código 2.",
  },
  {
    situation:
      "Para o cateter 20G com dispositivo de segurança, a planilha registra cinco unidades. A contagem encontrou seis. A equipe fictícia vai verificar a origem da unidade adicional.",
    divergence: "excedente",
    code: "sem-codigo",
    explanation:
      "Seis unidades diante de cinco previstas representam excedente. Os seis códigos descrevem situações de prescrição ou reposição. O excedente isolado precisa ser avaliado pela equipe conforme o fluxo local.",
  },
  {
    situation:
      "Na conferência fictícia da gaze estéril, uma unidade está com a data de validade anterior à data do exercício. O Almoxarifado foi comunicado e a reposição ainda não chegou.",
    divergence: "vencido",
    code: "3",
    explanation:
      "A data já passou, então a unidade está vencida. A reposição pendente de item vencido via Farmácia ou Almoxarifado corresponde ao código 3.",
  },
  {
    situation:
      "Uma luva cirúrgica estéril tamanho 7 tem validade que termina em 30 dias. No cenário, a reposição solicitada ao Almoxarifado ainda está pendente.",
    divergence: "proximo",
    code: "5",
    explanation:
      "Trinta dias estão dentro da janela de 90 dias descrita no quadro da planilha. Com a reposição pendente via Farmácia ou Almoxarifado, aplica-se o código 5 neste caso fictício.",
  },
  {
    situation:
      "A tesoura da segunda gaveta está quebrada. A equipe do cenário isolou o material e aguarda a reposição que solicitou ao Almoxarifado.",
    divergence: "danificado",
    code: "4",
    explanation:
      "A condição observada é dano físico no material. O cenário especifica a espera pela reposição do item quebrado via Almoxarifado, enquadrada no código 4.",
  },
  {
    situation:
      "O lacre observado no exercício tem a marca DEMO-002. No registro fictício da conferência anterior consta DEMO-001. Os dois dados são demonstrativos.",
    divergence: "lacres",
    code: "sem-codigo",
    explanation:
      "A diferença entre os lacres exige atenção ao fluxo local de conferência e comunicação. O quadro de códigos da planilha não atribui código específico à divergência de lacres.",
  },
  {
    situation:
      "Em um cenário fictício, uma prescrição já foi registrada e a solicitação foi enviada à Farmácia. A situação em análise é a espera pelo recebimento do item de reposição.",
    divergence: "reposicao",
    code: "1",
    explanation:
      "A prescrição já está disponível. O código 1 descreve a espera pela reposição via Farmácia. O código 6 é usado no quadro quando a própria prescrição ainda está pendente.",
  },
];
