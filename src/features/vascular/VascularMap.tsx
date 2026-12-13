import { useId, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import "./vascular-map.css";

type LinkedDevice = readonly [id: string, label: string];
type Structure = {
  id: string;
  name: string;
  kind: "veia" | "arteria" | "osso";
  path: string;
  target: [number, number];
  label: [number, number];
  description: string;
  entry: string;
  endpoint: string;
  links: readonly LinkedDevice[];
};

const piccs = [
  ["picc", "PICC"],
  ["powerpicc", "PowerPICC®"],
] as const;
const dialysis = [
  ["shilley", "Cateter Shilley"],
  ["permcath", "Permcath"],
] as const;
const circuits = [
  ["ecmo-vv", "ECMO venovenosa"],
  ["ecmo-va", "ECMO venoarterial"],
] as const;
const dialysisSurgery = [
  ["fav", "Fístula arteriovenosa"],
  ["eav", "Enxerto arteriovenoso"],
] as const;

const structures: Structure[] = [
  {
    id: "jugular-interna",
    name: "Veia jugular interna",
    kind: "veia",
    path: "M151 62C153 77 150 95 153 106Q154 114 161 124",
    target: [153, 86],
    label: [67, 48],
    description:
      "Veia profunda do pescoço que drena em direção à veia braquiocefálica.",
    entry:
      "Região cervical de entrada para alguns CVCs, cateteres dialíticos e cânulas de ECMO, conforme a indicação.",
    endpoint:
      "O vaso de entrada e a ponta são referências distintas. O alvo de um CVC de longa permanência geralmente fica no eixo cava superior–átrio direito. Em diálise e ECMO, a posição depende do tipo de dispositivo e da configuração.",
    links: [["cvc-triplo", "CVC triplo lúmen"], ...dialysis, ...circuits],
  },
  {
    id: "subclavia",
    name: "Veia subclávia",
    kind: "veia",
    path: "M110 122C122 113 138 112 151 110Q158 113 161 124",
    target: [128, 114],
    label: [50, 87],
    description:
      "Continuação da veia axilar após a primeira costela, em relação profunda com a clavícula.",
    entry:
      "Acesso venoso da região infraclavicular em contextos selecionados. A preservação da rede venosa deve ser discutida antes do acesso em pessoas com doença renal crônica.",
    endpoint:
      "A ponta de um cateter central de uso continuado deve ter sua posição central documentada, de acordo com o dispositivo e o protocolo.",
    links: [
      ["cvc-duplo", "CVC duplo lúmen"],
      ["hickman", "Hickman"],
      ["port-a-cath", "Port-a-Cath"],
      ["shilley", "Cateter Shilley e preservação venosa"],
    ],
  },
  {
    id: "axilar",
    name: "Veia axilar",
    kind: "veia",
    path: "M105 144Q105 130 110 122",
    target: [108, 130],
    label: [43, 125],
    description: "Veia profunda na axila, contínua com a veia subclávia.",
    entry:
      "Pode ser região de entrada para acessos centrais em situações selecionadas. Também faz parte do trajeto em direção ao tórax de dispositivos de inserção periférica.",
    endpoint:
      "Um Midline permanece em território periférico, sem terminar na cava. PICC e PowerPICC® atravessam esse território e seguem até um alvo central documentado.",
    links: [["midline", "Midline"], ["cvc-mono", "CVC mono lúmen"], ...piccs],
  },
  {
    id: "basilica",
    name: "Veia basílica",
    kind: "veia",
    path: "M95 236Q105 213 112 180Q115 154 105 144",
    target: [113, 174],
    label: [34, 163],
    description:
      "Veia superficial que percorre habitualmente o lado medial do membro superior e se comunica com a drenagem profunda.",
    entry:
      "Possível região de entrada de PICC, PowerPICC® ou Midline. A seleção do vaso exige avaliação especializada e atenção à preservação venosa.",
    endpoint:
      "Acesso pela mesma região pode ter ponta periférica (Midline) ou central (PICC ou PowerPICC®). Confira a posição no registro.",
    links: [["midline", "Midline"], ...piccs, ...dialysisSurgery],
  },
  {
    id: "cefalica",
    name: "Veia cefálica",
    kind: "veia",
    path: "M70 269Q74 237 85 207Q86 172 93 145Q98 122 111 122",
    target: [85, 205],
    label: [27, 200],
    description:
      "Veia superficial do lado lateral do membro superior. Ascende em direção ao ombro.",
    entry:
      "Pode ser território de acesso periférico ou de inserção periférica de um cateter central, conforme avaliação da rede venosa.",
    endpoint:
      "No AVP, a ponta fica em uma veia periférica. No PICC, a ponta segue até o território venoso central definido no registro de inserção.",
    links: [
      ["avp", "AVP"],
      ["jelco-insyte", "Jelco / Insyte"],
      ["periferico-longo", "Cateter periférico longo"],
      ...piccs,
      ...dialysisSurgery,
    ],
  },
  {
    id: "braquiais",
    name: "Veias braquiais",
    kind: "veia",
    path: "M87 226Q96 194 98 170L105 144M93 228Q102 195 104 172L109 147",
    target: [94, 221],
    label: [27, 238],
    description:
      "Veias profundas, frequentemente pares, que acompanham a artéria braquial.",
    entry:
      "Possível território para dispositivos de inserção periférica selecionados por equipe habilitada.",
    endpoint:
      "A veia usada para entrada no braço não distingue PICC e Midline. O primeiro tem ponta central, enquanto o segundo permanece no sistema periférico.",
    links: [
      ["periferico-longo", "Cateter periférico longo"],
      ["midline", "Midline"],
      ...piccs,
    ],
  },
  {
    id: "femoral-veia",
    name: "Veia femoral",
    kind: "veia",
    path: "M162 257Q150 268 149 292L146 352",
    target: [150, 299],
    label: [62, 320],
    description:
      "Veia profunda da coxa que se continua com o eixo venoso ilíaco em direção à cava inferior.",
    entry:
      "Pode ser região de entrada de acessos venosos centrais, dialíticos, introdutores ou cânulas de ECMO em cenários específicos.",
    endpoint:
      "A ponta ou as aberturas da cânula podem estar no eixo iliocava ou em território central mais próximo do coração, conforme o dispositivo. A documentação define a posição.",
    links: [
      ["cvc-quadruplo", "CVC quádruplo lúmen"],
      ["introdutor", "Introdutor venoso central"],
      ["shilley", "Cateter Shilley"],
      ...circuits,
    ],
  },
  {
    id: "cava-superior",
    name: "Veia cava superior",
    kind: "veia",
    path: "M161 124Q159 141 160 162",
    target: [160, 136],
    label: [262, 50],
    description:
      "Grande veia do tórax que recebe sangue da parte superior do corpo e desemboca no átrio direito.",
    entry:
      "Referência interna ao trajeto de cateteres centrais inseridos pelo pescoço, tórax ou braço.",
    endpoint:
      "A região da cava superior distal e da junção cavoatrial é referência de ponta para muitos acessos centrais. O alvo para um modelo específico é definido pela indicação, pela documentação do dispositivo e pelo protocolo.",
    links: [
      ["cvc-mono", "CVC mono lúmen"],
      ...piccs,
      ["hickman", "Hickman"],
      ["broviac", "Broviac"],
      ["port-a-cath", "Port-a-Cath"],
    ],
  },
  {
    id: "cava-inferior",
    name: "Veia cava inferior",
    kind: "veia",
    path: "M161 257Q163 228 160 203Q155 193 161 180",
    target: [161, 222],
    label: [294, 174],
    description:
      "Grande vaso abdominal que recebe a drenagem da parte inferior do corpo e alcança o átrio direito.",
    entry:
      "Referência interna para dispositivos introduzidos por via femoral venosa.",
    endpoint:
      "Pode ser território de ponta de cateteres centrais femorais e de drenagem de determinadas cânulas de ECMO. A configuração e o registro determinam a posição real.",
    links: [
      ["shilley", "Cateter Shilley"],
      ["cvc-triplo", "CVC triplo lúmen"],
      ...circuits,
    ],
  },
  {
    id: "radial",
    name: "Artéria radial",
    kind: "arteria",
    path: "M247 224Q261 246 266 263L271 281",
    target: [265, 264],
    label: [308, 281],
    description: "Artéria do antebraço que percorre o lado do polegar.",
    entry:
      "A região do punho é um dos territórios de uma linha arterial ou de uma FAV distal.",
    endpoint:
      "Em PAI radial, a ponta fica na luz arterial desse território. Uma FAV estabelece comunicação com uma veia para hemodiálise. A linha arterial é destinada à monitorização e coleta conforme protocolo. Para administração intravenosa, confirme o acesso venoso indicado.",
    links: [
      ["pai-radial", "PAI radial"],
      ["fav", "Fístula arteriovenosa"],
    ],
  },
  {
    id: "braquial-arteria",
    name: "Artéria braquial",
    kind: "arteria",
    path: "M231 150Q239 175 240 194Q243 215 247 224",
    target: [240, 193],
    label: [309, 225],
    description:
      "Artéria profunda do braço que se divide em ramos para o antebraço.",
    entry:
      "Possível território de monitorização arterial em contextos selecionados. É também referência anatômica de alguns acessos arteriovenosos.",
    endpoint:
      "Uma PAI braquial termina no sistema arterial. Na FAV ou no EAV, a comunicação entre artéria e veia integra o acesso dialítico.",
    links: [["pai-braquial", "PAI braquial"], ...dialysisSurgery],
  },
  {
    id: "femoral-arteria",
    name: "Artéria femoral",
    kind: "arteria",
    path: "M179 256Q192 267 194 290L196 353",
    target: [194, 304],
    label: [303, 330],
    description:
      "Grande artéria da coxa, contínua com a artéria ilíaca externa.",
    entry:
      "Possível território de PAI e de retorno arterial em configurações periféricas de ECMO venoarterial.",
    endpoint:
      "Na PAI, a ponta fica na luz arterial documentada. Em ECMO, a cânula e os demais dispositivos do circuito têm relações anatômicas próprias e requerem avaliação da perfusão do membro.",
    links: [
      ["pai-femoral", "PAI femoral"],
      ["ecmo-va", "ECMO venoarterial"],
    ],
  },
  {
    id: "dorsal-pe",
    name: "Artéria dorsal do pé",
    kind: "arteria",
    path: "M197 484Q207 502 215 509L219 521",
    target: [214, 511],
    label: [286, 522],
    description:
      "Artéria do dorso do pé, também chamada pediosa e habitualmente contínua com a tibial anterior.",
    entry:
      "Possível território de monitorização arterial periférica em situações selecionadas.",
    endpoint:
      "A ponta de uma PAI pediosa fica na circulação arterial do pé. Confirme a linha pela identificação e pelo registro e acompanhe a perfusão distal no contexto clínico.",
    links: [["pai-pediosa", "PAI pediosa"]],
  },
  {
    id: "pulmonar",
    name: "Artéria pulmonar",
    kind: "arteria",
    path: "M173 178Q180 166 176 151Q174 144 169 143M176 151Q181 146 188 146L208 152M169 143Q161 141 155 145L137 151",
    target: [177, 151],
    label: [283, 126],
    description:
      "Leva sangue do ventrículo direito para os pulmões. A classificação arterial se refere à direção do fluxo em relação ao coração.",
    entry:
      "A entrada do Swan-Ganz ocorre por via venosa central, com passagem pelo coração direito.",
    endpoint:
      "A ponta do cateter termina na artéria pulmonar. Uma ponta na circulação pulmonar distingue o Swan-Ganz de um CVC habitual.",
    links: [
      ["swan-ganz", "Cateter de artéria pulmonar (Swan-Ganz)"],
      ["introdutor", "Introdutor venoso central"],
    ],
  },
  {
    id: "tibia",
    name: "Tíbia",
    kind: "osso",
    path: "M142 391Q146 435 140 486",
    target: [144, 426],
    label: [66, 433],
    description: "Osso medial da perna, entre o joelho e o tornozelo.",
    entry:
      "O osso é uma das referências anatômicas para acesso intraósseo em situações de emergência. A seleção depende do dispositivo e da avaliação habilitada.",
    endpoint:
      "A extremidade intraóssea fica na cavidade medular. O mapa representa o osso de modo geral, sem procedimentos e sem indicar ponto de punção.",
    links: [["intraosseo", "Acesso intraósseo"]],
  },
  {
    id: "umero",
    name: "Úmero",
    kind: "osso",
    path: "M220 126Q227 155 237 186",
    target: [224, 137],
    label: [286, 87],
    description: "Osso longo do braço, entre ombro e cotovelo.",
    entry:
      "O úmero é uma das referências possíveis para acesso intraósseo em emergências, de acordo com os modelos autorizados e a avaliação profissional.",
    endpoint:
      "A extremidade intraóssea fica no espaço medular. A equipe habilitada confirma a posição e a funcionalidade conforme o dispositivo e o protocolo.",
    links: [["intraosseo", "Acesso intraósseo"]],
  },
];

const bodyOutline =
  "M149 75C138 66 136 51 139 39C142 23 154 17 170 17C186 17 198 23 201 39C204 51 202 66 191 75L191 93Q197 100 220 103Q237 105 243 123L258 189Q263 211 270 228L280 264L286 280Q299 290 300 309L303 323Q300 330 296 322L288 307L289 321Q289 328 285 326L277 309L279 318Q277 326 273 320L263 302L259 287L247 250L231 219L219 166Q209 193 209 216Q210 236 219 261Q224 281 219 305L211 380L211 420L213 477Q215 493 223 506L234 521Q238 532 226 534L198 533Q186 532 185 523L184 494Q179 465 180 435L174 393L170 321L166 393L160 435Q161 465 156 494L155 523Q154 532 142 533L114 534Q102 532 106 521L117 506Q125 493 127 477L129 420L129 380L121 305Q116 281 121 261Q130 236 131 216Q131 193 121 166L109 219L93 250L81 287L77 302L67 320Q63 326 61 318L63 309L55 326Q51 328 51 321L52 307L44 322Q40 330 37 323L40 309Q41 290 54 280L60 264L70 228Q77 211 82 189L97 123Q103 105 120 103Q143 100 149 93Z";

const categoryNames = {
  veia: "Venosa",
  arteria: "Arterial",
  osso: "Óssea",
} as const;

function BodyLandmarks({ posterior }: { posterior: boolean }) {
  return posterior ? (
    <g className="vascular-map-landmarks" fill="none">
      <path d="M170 90V254M125 124Q140 151 153 148M215 124Q200 151 187 148M137 259Q150 280 170 277Q190 280 203 259" />
      <path d="M120 380Q135 389 151 383M189 383Q205 389 220 380" />
    </g>
  ) : (
    <g className="vascular-map-landmarks" fill="none">
      <path d="M147 43Q151 40 156 43M184 43Q189 40 193 43M163 63Q170 66 177 63M127 107Q146 110 160 118M180 118Q194 110 213 107" />
      <path d="M135 383Q142 388 150 384M190 384Q198 388 205 383" />
      <path
        className="vascular-map-heart"
        d="M164 190Q143 176 148 162Q152 151 164 155Q175 158 179 167Q190 162 192 171Q196 181 187 194Q178 201 164 190Z"
      />
    </g>
  );
}

export function VascularMap() {
  const id = useId();
  const [view, setView] = useState<"anterior" | "posterior">("anterior");
  const [selected, setSelected] = useState(structures[0]);
  const posterior = view === "posterior";
  const layer = posterior ? "translate(340 0) scale(-1 1)" : undefined;
  const projectX = (x: number) => (posterior ? 340 - x : x);

  return (
    <section className="vascular-map" aria-labelledby={`${id}-heading`}>
      <header className="vascular-map-intro">
        <h2 id={`${id}-heading`}>Mapa anatômico interativo</h2>
        <p>
          Selecione uma estrutura para comparar a região de entrada com a
          posição da ponta. No uso assistencial, confira a identificação e o
          registro do dispositivo.
        </p>
      </header>
      <div className="vascular-map-layout">
        <figure className="vascular-map-figure">
          <div
            className="vascular-map-views"
            role="group"
            aria-label="Vista anatômica"
          >
            {(["anterior", "posterior"] as const).map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={view === option}
                onClick={() => setView(option)}
              >
                {option === "anterior" ? "Vista anterior" : "Vista posterior"}
              </button>
            ))}
          </div>
          <svg
            viewBox="0 0 340 548"
            role="group"
            aria-labelledby={`${id}-svg-title ${id}-svg-description`}
            className={posterior ? "vascular-map-posterior" : undefined}
          >
            <title id={`${id}-svg-title`}>{`Corpo humano em vista ${view}`}</title>
            <desc id={`${id}-svg-description`}>
              Desenho esquemático de veias, artérias e ossos. Selecione um
              número ou utilize a lista de estruturas.
            </desc>
            <path className="vascular-map-outline" d={bodyOutline} />
            <BodyLandmarks posterior={posterior} />
            <g transform={layer} aria-hidden="true">
              {structures.map((part) => (
                <path
                  key={part.id}
                  className="vascular-map-vessel"
                  data-kind={part.kind}
                  data-selected={selected.id === part.id}
                  d={part.path}
                />
              ))}
            </g>
            <g transform={layer} aria-hidden="true">
              {structures.map((part) => (
                <path
                  key={part.id}
                  className="vascular-map-leader"
                  data-kind={part.kind}
                  data-selected={selected.id === part.id}
                  d={`M${part.label[0]} ${part.label[1]}L${part.target[0]} ${part.target[1]}`}
                />
              ))}
            </g>
            {structures.map((part, index) => {
              const [x, y] = part.label;
              const chosen = selected.id === part.id;
              return (
                <g
                  key={part.id}
                  className="vascular-map-marker"
                  data-kind={part.kind}
                  role="button"
                  tabIndex={0}
                  aria-label={`Selecionar ${part.name}`}
                  aria-controls={`${id}-detail`}
                  aria-pressed={chosen}
                  onClick={() => setSelected(part)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelected(part);
                    }
                  }}
                >
                  <title>{part.name}</title>
                  <circle
                    className="vascular-map-hit"
                    cx={projectX(x)}
                    cy={y}
                    r="20"
                  />
                  <circle
                    className="vascular-map-pin"
                    cx={projectX(x)}
                    cy={y}
                    r="12"
                  />
                  <text x={projectX(x)} y={y + 3.8}>
                    {index + 1}
                  </text>
                </g>
              );
            })}
          </svg>
          <figcaption>
            <ul
              className="vascular-map-legend"
              aria-label="Legenda de estruturas"
            >
              {Object.entries(categoryNames).map(([kind, name]) => (
                <li key={kind} data-kind={kind}>
                  {name}
                </li>
              ))}
            </ul>
            <p>
              {posterior
                ? "As estruturas profundas ou anteriores aparecem projetadas sob a silhueta posterior. O tracejado representa essa projeção."
                : "Alguns vasos e ossos pares aparecem de um lado para facilitar a leitura. As proporções são esquemáticas."}
            </p>
          </figcaption>
        </figure>
        <div className="vascular-map-info">
          <article
            id={`${id}-detail`}
            className="vascular-map-detail"
            data-kind={selected.kind}
            aria-labelledby={`${id}-current-name`}
          >
            <p className="vascular-map-kind">
              Estrutura {categoryNames[selected.kind].toLowerCase()}
            </p>
            <h3 id={`${id}-current-name`}>{selected.name}</h3>
            <p>{selected.description}</p>
            <dl>
              <div>
                <dt>Região de entrada e trajeto</dt>
                <dd>{selected.entry}</dd>
              </div>
              <div>
                <dt>Ponta ou extremidade do dispositivo</dt>
                <dd>{selected.endpoint}</dd>
              </div>
            </dl>
            <h4>Acessos associados</h4>
            <ul className="vascular-map-links">
              {selected.links.map(([device, label]) => (
                <li key={device}>
                  <a href={`#acessos-vasculares/atlas/${device}`}>
                    {label} <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </article>
          <div
            className="vascular-map-picker"
            role="group"
            aria-labelledby={`${id}-structures`}
          >
            <h3 id={`${id}-structures`}>Estruturas do mapa</h3>
            <ul>
              {structures.map((part, index) => (
                <li key={part.id}>
                  <button
                    type="button"
                    data-kind={part.kind}
                    aria-controls={`${id}-detail`}
                    aria-pressed={selected.id === part.id}
                    onClick={() => setSelected(part)}
                  >
                    <span className="vascular-map-number" aria-hidden="true">
                      {index + 1}
                    </span>
                    {part.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="sr-only" role="status">
        {selected.name} selecionada, vista {view}.
      </p>
    </section>
  );
}
