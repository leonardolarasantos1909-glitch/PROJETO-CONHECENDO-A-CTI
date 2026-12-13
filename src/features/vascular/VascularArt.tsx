import { Maximize2, X } from "lucide-react";
import { useId, useRef, useState, type ReactNode } from "react";
import "./vascular-art.css";

type Marker = [x: number, y: number, label: string, explanation: string];
type Drawing = { body: ReactNode; markers: Marker[]; note?: string };

const distal = (x: number, y: number): Marker => [
  x,
  y,
  "Ponta distal",
  "Extremidade interna. Sua posição é confirmada pelo método apropriado ao acesso e pelo registro de inserção.",
];
const hub = (x: number, y: number): Marker => [
  x,
  y,
  "Hub",
  "Corpo de conexão do dispositivo. Confira a identificação gravada ou impressa e a documentação do modelo.",
];
const extension = (x: number, y: number): Marker => [
  x,
  y,
  "Extensão",
  "Via externa entre o hub e o conector. Cada ramo precisa ser rastreado até o dispositivo e identificado no registro.",
];
const connector = (x: number, y: number): Marker => [
  x,
  y,
  "Conector",
  "Extremidade de conexão. A cor e o formato isolados não confirmam a via, a função ou a compatibilidade.",
];
const length = (x: number, y: number): Marker => [
  x,
  y,
  "Marcações de comprimento",
  "As marcas, quando presentes, ajudam a conferir o comprimento externo com o registro. A escala e a orientação dependem do fabricante.",
];
const cuff = (x: number, y: number): Marker => [
  x,
  y,
  "Cuff",
  "Anel localizado no túnel subcutâneo. Quando presente, incorpora-se ao tecido com o tempo e integra a fixação do cateter tunelizado.",
];
const clamp = (x: number, y: number): Marker => [
  x,
  y,
  "Clamp",
  "Elemento de oclusão externa previsto em alguns modelos. Sua presença e seu manejo dependem da arquitetura do cateter e da instrução de uso.",
];
const dressing = (x: number, y: number): Marker => [
  x,
  y,
  "Curativo e fixação",
  "A cobertura protege o sítio, e a fixação estabiliza o dispositivo. Observe a aderência, a integridade e sinais de tração conforme protocolo.",
];

function End({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x - 10}
      y={y - 7}
      width="22"
      height="14"
      rx="3"
      className="va-art-plug"
    />
  );
}

function Clip({ x, y }: { x: number; y: number }) {
  return (
    <rect
      x={x - 7}
      y={y - 8}
      width="14"
      height="16"
      rx="3"
      className="va-art-clamp"
    />
  );
}

function Ruler({ x, y }: { x: number; y: number }) {
  return (
    <path
      d={`M${x} ${y - 5}v10m10 -10v10m10 -10v10m10 -10v10`}
      className="va-art-tick"
    />
  );
}

function Site({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <rect
        x={x - 39}
        y={y - 32}
        width="78"
        height="64"
        rx="12"
        className="va-art-dressing"
      />
      <path d={`M${x - 22} ${y - 11}h44v22h-44z`} className="va-art-anchor" />
    </g>
  );
}

function peripheral(id: string): Drawing {
  const long = id === "periferico-longo" || id === "midline";
  const winged = id === "jelco-insyte" || id === "midline";
  const extensionLine = id === "midline";
  const end = long ? 378 : 299;
  return {
    body: (
      <>
        <Site x={165} y={120} />
        {extensionLine && (
          <>
            <End x={49} y={146} />
            <path
              d="M60 146Q89 146 102 130T143 120"
              className="va-art-branch"
            />
          </>
        )}
        <path d={`M169 120H${end}`} className="va-art-tube va-art-thin" />
        {winged && (
          <path
            d="M139 116l-18-24h24l12 20 13-20h24l-21 24v12l21 20h-24l-13-18-12 18h-24l18-22z"
            className="va-art-wing"
          />
        )}
        <path d="M129 110h27l25 7v6l-25 7h-27z" className="va-art-hub" />
        {long && <Ruler x={253} y={120} />}
        <circle cx={end} cy="120" r="4" className="va-art-orifice" />
      </>
    ),
    markers: [
      distal(end, 119),
      hub(151, 119),
      dressing(181, 94),
      ...(long ? [length(270, 119)] : []),
      ...(extensionLine ? [connector(49, 146), extension(94, 135)] : []),
    ],
    note:
      id === "jelco-insyte"
        ? "Cateter periférico curto sobre agulha, com desenho genérico. As linhas comerciais têm diferentes sistemas de segurança e fixação."
        : undefined,
  };
}

function scalp(): Drawing {
  return {
    body: (
      <>
        <End x={44} y={156} />
        <path d="M55 156Q124 156 126 125T204 120" className="va-art-branch" />
        <path d="M229 119h77l13 2-13 3h-77" className="va-art-steel" />
        <path
          d="M201 112l-18-26 21 7 16 21 18-21 22-7-19 27v16l19 26-22-8-18-22-16 22-21 8 18-26z"
          className="va-art-wing"
        />
        <rect
          x="198"
          y="114"
          width="54"
          height="14"
          rx="5"
          className="va-art-hub"
        />
      </>
    ),
    markers: [
      [
        315,
        121,
        "Ponta metálica",
        "Neste esquema, a agulha rígida permanece ligada à extensão durante o uso. Confirme o modelo antes de interpretar a aparência.",
      ],
      [
        220,
        92,
        "Asas",
        "Aletas externas para manuseio e estabilização. O formato de borboleta também pode aparecer em outros dispositivos.",
      ],
      extension(120, 144),
      connector(44, 156),
    ],
  };
}

function central(id: string): Drawing {
  const count =
    id === "cvc-mono" || id === "broviac"
      ? 1
      : id === "cvc-triplo"
        ? 3
        : id === "cvc-quadruplo"
          ? 4
          : 2;
  const tun = ["hickman", "broviac", "permcath"].includes(id);
  const dialysis = ["shilley", "permcath"].includes(id);
  const peripheralCentral = ["picc", "powerpicc"].includes(id);
  const branchYs =
    count === 1
      ? [114]
      : Array.from(
          { length: count },
          (_, index) => 62 + index * (100 / (count - 1)),
        );
  const baseY = tun ? 149 : 114;
  const tipX = peripheralCentral ? 402 : 379;
  const tipY = tun ? 74 : 114;
  const tubePath = tun
    ? "M140 149Q220 149 257 117T325 74H379"
    : `M140 114H${tipX}`;
  return {
    body: (
      <>
        {tun && (
          <path
            d="M151 176Q230 168 259 137T328 95h51v20h-54q-29 3-60 34t-114 46z"
            className="va-art-tunnel"
          />
        )}
        <Site x={148} y={baseY} />
        <path
          d={tubePath}
          className={`va-art-tube${dialysis ? " va-art-wide" : ""}${peripheralCentral ? " va-art-thin" : ""}`}
        />
        {tun ? (
          <ellipse
            cx="225"
            cy="139"
            rx="10"
            ry="12"
            transform="rotate(61 225 139)"
            className="va-art-cuff"
          />
        ) : (
          <Ruler x={217} y={114} />
        )}
        {branchYs.map((y, index) => (
          <g key={index}>
            <path
              d={`M56 ${y}C85 ${y} 101 ${baseY} 142 ${baseY}`}
              className="va-art-branch"
            />
            <End x={44} y={y} />
            {(tun || dialysis || id === "powerpicc") && (
              <Clip x={66} y={y + (baseY - y) * 0.1} />
            )}
          </g>
        ))}
        <rect
          x="119"
          y={baseY - 7}
          width="37"
          height="14"
          rx="6"
          className={id === "powerpicc" ? "va-art-power" : "va-art-hub"}
        />
        <circle cx={tipX} cy={tipY} r="4" className="va-art-orifice" />
        {Array.from({ length: count - 1 }, (_, index) => (
          <ellipse
            cx={tipX - 18 - index * 15}
            cy={tipY - (index % 2 ? -3 : 3)}
            rx="4"
            ry="2.3"
            key={index}
            className="va-art-orifice"
          />
        ))}
      </>
    ),
    markers: [
      distal(tipX, tipY),
      ...(count > 1
        ? [
            [
              tipX - 23,
              tipY - 8,
              "Aberturas dos lúmens",
              "Vias independentes podem terminar em pontos distintos do segmento distal. O número de ramos no desenho é ilustrativo para famílias com variantes; confira no registro e na ficha do modelo.",
            ] as Marker,
          ]
        : []),
      hub(140, baseY),
      connector(44, branchYs[0]),
      ...(id === "powerpicc"
        ? [
            [
              132,
              139,
              "Marcação do modelo",
              "Verifique inscrição do fabricante, referência, lúmen autorizado, instruções de uso e registro de inserção. A coloração roxa isolada não autoriza injeção sob pressão.",
            ] as Marker,
          ]
        : [dressing(168, baseY + 25)]),
      ...(tun ? [cuff(225, 139)] : [length(236, 113)]),
      ...(tun || dialysis || id === "powerpicc"
        ? [clamp(68, branchYs.at(-1) ?? 112)]
        : []),
    ],
    note: dialysis
      ? "As duas vias pertencem ao circuito dialítico. Aberturas, marcações e traçado variam conforme o modelo e a via de acesso."
      : tun
        ? "O segmento sombreado representa o túnel subcutâneo. O esquema omite variações de tamanho, número de lúmens e construção."
        : peripheralCentral
          ? "O desenho representa o cateter, com segmento mais longo que o de um CVC de inserção direta. Consulte o mapa para diferenciar a veia de inserção da posição central da ponta."
          : undefined,
  };
}

function port(): Drawing {
  return {
    body: (
      <>
        <rect
          x="49"
          y="34"
          width="356"
          height="166"
          rx="35"
          className="va-art-tunnel"
        />
        <path d="M155 132C187 132 190 83 242 83H378" className="va-art-tube" />
        <circle cx="121" cy="132" r="43" className="va-art-plug" />
        <circle cx="121" cy="132" r="26" className="va-art-septum" />
        <circle cx="378" cy="83" r="4" className="va-art-orifice" />
      </>
    ),
    markers: [
      [
        121,
        131,
        "Septo",
        "Superfície do reservatório implantado. Tipo de agulha e uso dependem da instrução de uso, cadastro do dispositivo e protocolo.",
      ],
      [
        87,
        153,
        "Reservatório implantável",
        "O corpo do port permanece sob a pele. A identificação precisa de registro de implantação, cartão ou identificação do modelo.",
      ],
      [
        55,
        76,
        "Camada subcutânea",
        "O sombreado mostra o compartimento anatômico conceitual, sem indicar posição obrigatória.",
      ],
      distal(378, 83),
    ],
  };
}

function introducer(): Drawing {
  return {
    body: (
      <>
        <Site x={151} y={123} />
        <path d="M138 123H342" className="va-art-tube va-art-wide" />
        <path d="M151 120Q123 120 101 159H63" className="va-art-branch" />
        <rect
          x="104"
          y="109"
          width="56"
          height="29"
          rx="6"
          className="va-art-hub"
        />
        <ellipse cx="105" cy="123" rx="9" ry="14" className="va-art-septum" />
        <End x={53} y={159} />
        <circle cx="342" cy="123" r="5" className="va-art-orifice" />
      </>
    ),
    markers: [
      [
        108,
        123,
        "Válvula hemostática",
        "Elemento que integra a entrada principal da bainha introdutora. Compatibilidade e finalidade são verificadas pelo modelo.",
      ],
      [
        92,
        159,
        "Via lateral",
        "Ramo lateral quando presente. A função autorizada é específica do conjunto.",
      ],
      hub(146, 114),
      distal(342, 123),
    ],
  };
}

function arterial(): Drawing {
  return {
    body: (
      <>
        <rect
          x="240"
          y="103"
          width="171"
          height="34"
          rx="17"
          className="va-art-artery"
        />
        <Site x={241} y={120} />
        <path d="M242 120H371" className="va-art-tube va-art-thin" />
        <rect
          x="208"
          y="112"
          width="43"
          height="16"
          rx="6"
          className="va-art-hub"
        />
        <path d="M80 120H208" className="va-art-branch" />
        <rect
          x="35"
          y="97"
          width="47"
          height="46"
          rx="7"
          className="va-art-plug"
        />
        <path d="M45 124h5l7-15 5 9h10" className="va-art-trace" />
        <circle cx="371" cy="120" r="3" className="va-art-orifice" />
      </>
    ),
    markers: [
      [
        59,
        120,
        "Transdutor",
        "Converte a pressão em sinal para o monitor. A equipe valida a configuração e a qualidade da curva segundo o protocolo.",
      ],
      [
        137,
        120,
        "Linha de pressão",
        "Extensão do circuito de monitorização arterial. Preserve identificação, conexão segura e separação das linhas venosas. Não administre medicamentos por esta via.",
      ],
      dressing(246, 96),
      [
        375,
        121,
        "Ponta intra-arterial",
        "A ponta está na artéria canulada. O sítio é confirmado com a documentação e a avaliação da linha.",
      ],
    ],
    note: "A forma do cateter pode ser semelhante em sítios diferentes. Consulte o local registrado para distinguir radial, femoral, braquial e pediosa.",
  };
}

function pulmonary(): Drawing {
  return {
    body: (
      <>
        <path
          d="M139 139Q235 139 260 94T382 91"
          className="va-art-tube va-art-thin"
        />
        {[61, 102, 173].map((y) => (
          <g key={y}>
            <path
              d={`M53 ${y}C96 ${y} 101 137 152 137`}
              className="va-art-branch"
            />
            <End x={43} y={y} />
          </g>
        ))}
        <rect
          x="134"
          y="130"
          width="38"
          height="16"
          rx="7"
          className="va-art-hub"
        />
        <Ruler x={181} y={136} />
        <ellipse cx="358" cy="86" rx="14" ry="12" className="va-art-balloon" />
        <circle cx="382" cy="91" r="4" className="va-art-orifice" />
        <path d="M283 83l7 10" className="va-art-thermistor" />
      </>
    ),
    markers: [
      [
        358,
        85,
        "Balão distal",
        "Componente de alguns perfis de cateter de artéria pulmonar. Seu uso e manuseio são especializados e dependem do modelo.",
      ],
      [
        286,
        89,
        "Sensor de temperatura",
        "Alguns modelos incluem termistor para avaliações hemodinâmicas. O registro e a instrução de uso indicam os recursos disponíveis.",
      ],
      [
        382,
        91,
        "Ponta na artéria pulmonar",
        "O cateter tem acesso venoso, mas a ponta alcança a artéria pulmonar. Confirme o posicionamento pelo registro e método institucional.",
      ],
      connector(43, 61),
      length(202, 136),
    ],
    note: "O conjunto esquemático omite conexões opcionais. O número de ramais e as funções variam entre modelos.",
  };
}

function dialysisSurgery(graft: boolean): Drawing {
  return {
    body: (
      <>
        <path d="M47 154H389" className="va-art-vessel va-art-artery-stroke" />
        <path d="M47 68H389" className="va-art-vessel va-art-vein-stroke" />
        {graft ? (
          <path
            d="M146 153c48 0 54 22 87 22s51-45 25-70c-16-16-49-19-49-37"
            className="va-art-graft"
          />
        ) : (
          <path
            d="M209 69Q267 69 262 103Q253 140 209 153"
            className="va-art-vessel va-art-vein-stroke"
          />
        )}
        <path
          d="M52 154h39m238 0h39M56 68h39m230 0h39"
          className="va-art-trace"
        />
      </>
    ),
    markers: [
      [
        82,
        153,
        "Segmento arterial",
        "Fluxo arterial alimenta o acesso cirúrgico. A localização e a anatomia real constam do registro.",
      ],
      [
        117,
        68,
        "Segmento venoso",
        "A comunicação cirúrgica direciona fluxo para a rede venosa do acesso.",
      ],
      [
        graft ? 259 : 262,
        103,
        graft ? "Enxerto" : "Veia nativa",
        graft
          ? "O enxerto conecta artéria e veia. O material e a configuração dependem da cirurgia."
          : "A fístula é feita com vasos do paciente. O trajeto depende da configuração cirúrgica.",
      ],
      [
        graft ? 145 : 208,
        153,
        "Anastomose",
        "Junção cirúrgica. O desenho explica o conceito; a avaliação do acesso requer localização e exame conforme protocolo.",
      ],
    ],
    note: "Vasos e conexões representados em esquema, sem indicação de pontos de punção.",
  };
}

function intraosseous(): Drawing {
  return {
    body: (
      <>
        <path
          d="M198 81q68-21 157 9l27 27-27 26q-92 24-157 5l-42-15v-30z"
          className="va-art-bone"
        />
        <path
          d="M213 104q74-15 137 7l12 7-12 7q-67 19-137 5l-26-8v-10z"
          className="va-art-marrow"
        />
        <path d="M51 89q36 0 36-38h90" className="va-art-branch" />
        <End x={43} y={89} />
        <path d="M172 52l48 61" className="va-art-steel va-art-io" />
        <rect
          x="157"
          y="44"
          width="35"
          height="16"
          rx="5"
          transform="rotate(51 175 52)"
          className="va-art-hub"
        />
      </>
    ),
    markers: [
      [
        221,
        115,
        "Compartimento medular",
        "Destino do acesso temporário de emergência. O esquema é conceitual e não indica trajetória, ponto ou ângulo de punção.",
      ],
      [
        174,
        53,
        "Hub intraósseo",
        "Ponto externo de conexão. Confirme a identidade pelo dispositivo e pelo registro.",
      ],
      [
        323,
        93,
        "Cortical óssea",
        "Limite da representação anatômica. Indicação, escolha anatômica e uso dependem de competência e protocolo.",
      ],
      extension(87, 58),
    ],
  };
}

function ecmo(arterialReturn: boolean): Drawing {
  return {
    body: (
      <>
        <path d="M275 77h128" className="va-art-vessel va-art-vein-stroke" />
        <path
          d="M275 164h128"
          className={`va-art-vessel ${arterialReturn ? "va-art-artery-stroke" : "va-art-vein-stroke"}`}
        />
        <path d="M278 76H124q-36 0-36 29v10" className="va-art-circuit-drain" />
        <path d="M88 129v11q0 24 41 24h150" className="va-art-circuit-return" />
        <path d="M274 76h99M274 164h99" className="va-art-tube va-art-wide" />
        <rect
          x="64"
          y="101"
          width="49"
          height="42"
          rx="8"
          className="va-art-plug"
        />
        <path d="M75 121q14-14 27 0-13 14-27 0z" className="va-art-trace" />
        {[76, 164].map((y) => (
          <g key={y}>
            <circle cx="374" cy={y} r="4" className="va-art-orifice" />
            <circle cx="355" cy={y - 4} r="3" className="va-art-orifice" />
            <circle cx="340" cy={y + 4} r="3" className="va-art-orifice" />
          </g>
        ))}
      </>
    ),
    markers: [
      [
        338,
        75,
        "Cânula de drenagem venosa",
        "Conduz o sangue venoso para o circuito. Reconheça a via pela configuração e pelo registro, com rastreamento pela equipe especializada.",
      ],
      [
        339,
        164,
        arterialReturn ? "Retorno arterial" : "Retorno venoso",
        arterialReturn
          ? "O retorno da ECMO venoarterial entrega sangue ao sistema arterial."
          : "O retorno da ECMO venovenosa entrega sangue ao sistema venoso. Algumas configurações de duplo lúmen integram drenagem e retorno em um só dispositivo.",
      ],
      [
        89,
        122,
        "Circuito extracorpóreo",
        "Símbolo conceitual para a circulação extracorpórea. O circuito e suas cânulas requerem monitorização especializada.",
      ],
      [
        369,
        164,
        "Segmento distal fenestrado",
        "Aberturas e configuração são ilustrativas. Confirme a posição de cada ramo e o modelo no registro.",
      ],
    ],
    note: "Representação funcional de duas cânulas. As cores indicam vias e trajetos neste esquema, sem identificar conectores reais ou sugerir configuração clínica.",
  };
}

function drawingOf(id: string): Drawing {
  if (["avp", "jelco-insyte", "periferico-longo", "midline"].includes(id))
    return peripheral(id);
  if (id === "scalp") return scalp();
  if (id === "port-a-cath") return port();
  if (id === "introdutor") return introducer();
  if (id === "fav" || id === "eav") return dialysisSurgery(id === "eav");
  if (id.startsWith("pai-")) return arterial();
  if (id === "swan-ganz") return pulmonary();
  if (id === "intraosseo") return intraosseous();
  if (id === "ecmo-va" || id === "ecmo-vv") return ecmo(id === "ecmo-va");
  return central(id);
}

function Diagram({
  drawing,
  title,
  compact,
  active,
  onChoose,
}: {
  drawing: Drawing;
  title: string;
  compact?: boolean;
  active: number;
  onChoose: (value: number) => void;
}) {
  const titleId = useId();
  return (
    <svg
      className="va-art-svg"
      viewBox="0 0 438 216"
      role="img"
      aria-labelledby={titleId}
    >
      <title id={titleId}>{title}</title>
      {drawing.body}
      {!compact &&
        drawing.markers.map(([x, y, label], index) => (
          <g
            key={label}
            aria-hidden="true"
            className="va-art-marker"
            data-active={index === active}
            transform={`translate(${x + (x < 80 ? -6 : 3)},${y - 15})`}
            onClick={() => onChoose(index)}
          >
            <circle r="15" className="va-art-target" />
            <circle r="10" className="va-art-pin" />
            <text y="1" textAnchor="middle" dominantBaseline="middle">
              {index + 1}
            </text>
          </g>
        ))}
    </svg>
  );
}

function Legend({
  drawing,
  active,
  onChoose,
}: {
  drawing: Drawing;
  active: number;
  onChoose: (value: number) => void;
}) {
  const [, , label, explanation] = drawing.markers[active];
  return (
    <div className="va-art-legend">
      <div
        className="va-art-choices"
        role="group"
        aria-label="Estruturas representadas"
      >
        {drawing.markers.map(([, , name], index) => (
          <button
            type="button"
            key={name}
            aria-pressed={index === active}
            onClick={() => onChoose(index)}
          >
            <span aria-hidden="true">{index + 1}</span> {name}
          </button>
        ))}
      </div>
      <p className="va-art-readout" aria-live="polite">
        <strong>{label}</strong> · {explanation}
      </p>
    </div>
  );
}

export function VascularArt({
  id,
  title,
  compact,
}: {
  id: string;
  title: string;
  compact?: boolean;
}) {
  const drawing = drawingOf(id);
  const [selected, setSelected] = useState(0);
  const active = Math.min(selected, drawing.markers.length - 1);
  const dialog = useRef<HTMLDialogElement>(null);
  const dialogTitle = useId();
  if (compact)
    return (
      <div className="va-art va-art-compact">
        <Diagram
          drawing={drawing}
          title={title}
          active={0}
          onChoose={setSelected}
          compact
        />
      </div>
    );
  return (
    <figure className="va-art">
      <Diagram
        drawing={drawing}
        title={`Ilustração esquemática de ${title}`}
        active={active}
        onChoose={setSelected}
      />
      <figcaption>
        <p>
          {drawing.note ??
            "Esquema didático. Confira a identificação do dispositivo, o registro de inserção e as instruções do fabricante."}
        </p>
        <button
          type="button"
          className="va-art-expand"
          aria-haspopup="dialog"
          onClick={() => dialog.current?.showModal()}
        >
          <Maximize2 size={16} aria-hidden="true" /> Ampliar ilustração
        </button>
      </figcaption>
      <Legend drawing={drawing} active={active} onChoose={setSelected} />
      <dialog
        ref={dialog}
        className="va-art-dialog"
        aria-labelledby={dialogTitle}
      >
        <div className="va-art-dialog-head">
          <h3 id={dialogTitle}>{title}</h3>
          <button
            type="button"
            className="va-art-expand"
            onClick={() => dialog.current?.close()}
            aria-label="Fechar ilustração"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <Diagram
          drawing={drawing}
          title={`Ilustração ampliada de ${title}`}
          active={active}
          onChoose={setSelected}
        />
        <Legend drawing={drawing} active={active} onChoose={setSelected} />
      </dialog>
    </figure>
  );
}

export function NeedlelessDiagram() {
  return (
    <figure className="va-measure-figure">
      <svg
        viewBox="0 0 360 118"
        role="img"
        aria-label="Corte esquemático de um conector sem agulha, com corpo e membrana de acesso"
      >
        <path d="M253 59h61" className="va-art-branch" />
        <path
          d="M55 43h69l28-13h51l38 21v16l-38 21h-51l-28-13H55z"
          className="va-art-plug"
        />
        <path d="M85 57h80l26-10h25" className="va-art-branch" />
        <path d="M67 43v32" className="va-art-thermistor" />
        <rect
          x="231"
          y="51"
          width="22"
          height="16"
          rx="4"
          className="va-art-hub"
        />
      </svg>
      <figcaption>
        <strong>Conector sem agulha.</strong> Exemplo de acessório externo com
        válvula. Compatibilidade, desinfecção e substituição seguem a instrução
        de uso e a rotina institucional.
      </figcaption>
    </figure>
  );
}
