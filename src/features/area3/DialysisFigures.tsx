import { useId, useState } from "react";

function Box({
  x,
  y,
  width,
  lines,
  fluid = false,
}: {
  x: number;
  y: number;
  width: number;
  lines: readonly string[];
  fluid?: boolean;
}) {
  return (
    <g
      className={
        fluid ? "dialysis-svg-box dialysis-svg-fluid-box" : "dialysis-svg-box"
      }
    >
      <rect x={x} y={y} width={width} height={42} rx={7} />
      <text x={x + width / 2} y={y + (lines.length === 1 ? 25 : 17)}>
        {lines.map((line, index) => (
          <tspan key={line} x={x + width / 2} dy={index === 0 ? 0 : 15}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

export function DialysisCircuit({
  title,
  dialysate,
  replacement,
  conventional,
  platform,
}: {
  title: string;
  dialysate: boolean;
  replacement: boolean;
  conventional: boolean;
  platform: boolean;
}) {
  const id = useId();
  const outlet = conventional ? ["Dialisato", "usado"] : ["Efluente"];
  return (
    <figure className="dialysis-figure">
      <svg
        viewBox="0 0 352 296"
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>Circuito extracorpóreo de {title}</title>
        <desc id={`${id}-description`}>
          O sangue sai do acesso, segue pela bomba e pelo filtro e volta pela
          linha de retorno.
          {dialysate && " O dialisato circula do outro lado da membrana."}
          {replacement &&
            " A solução de reposição é administrada na via prescrita do circuito."}
          {conventional
            ? " O dialisato usado sai pelo lado dos fluidos."
            : " O efluente é coletado pelo lado dos fluidos."}
        </desc>
        <defs>
          <marker
            id={`${id}-blood`}
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path className="dialysis-blood-fill" d="M0 0L6 3L0 6Z" />
          </marker>
          <marker
            id={`${id}-fluid`}
            markerWidth="6"
            markerHeight="6"
            refX="5"
            refY="3"
            orient="auto"
          >
            <path className="dialysis-fluid-fill" d="M0 0L6 3L0 6Z" />
          </marker>
        </defs>
        <g className="dialysis-blood-path" markerEnd={`url(#${id}-blood)`}>
          <path d="M50 118V48H112" />
          <path d="M162 69V118" />
          <path d="M162 160V229" />
          <path d="M112 250H50V160" />
        </g>
        <text className="dialysis-svg-label" x="79" y="39">
          Acesso
        </text>
        <text className="dialysis-svg-label" x="78" y="273">
          Retorno
        </text>
        <Box x={8} y={118} width={84} lines={["Paciente"]} />
        <Box x={112} y={27} width={100} lines={["Bomba", "de sangue"]} />
        <Box x={112} y={118} width={100} lines={["Filtro", "Membrana"]} />
        <Box
          x={112}
          y={229}
          width={100}
          lines={["Monitoramento", "do retorno"]}
        />
        {replacement && (
          <>
            <path
              className="dialysis-fluid-path dialysis-optional-path"
              markerEnd={`url(#${id}-fluid)`}
              d="M238 52H223V91H163"
            />
            <Box
              x={238}
              y={31}
              width={106}
              lines={["Solução de", "reposição"]}
              fluid
            />
          </>
        )}
        {dialysate && (
          <>
            <path
              className="dialysis-fluid-path"
              markerEnd={`url(#${id}-fluid)`}
              d="M238 123H212"
            />
            <Box x={238} y={102} width={106} lines={["Dialisato"]} fluid />
          </>
        )}
        <path
          className="dialysis-fluid-path"
          markerEnd={`url(#${id}-fluid)`}
          d="M212 151H224V191H238"
        />
        <Box x={238} y={170} width={106} lines={outlet} fluid />
      </svg>
      <figcaption>
        As setas em vermelho mostram o sangue. As setas em azul mostram os
        fluidos. Esquema conceitual, sem instruções de conexão ou montagem.
        {replacement &&
          " A reposição pode ocorrer antes ou depois do filtro conforme a modalidade e a prescrição."}
        {platform &&
          " Os ramais de solução variam com a modalidade selecionada."}
      </figcaption>
    </figure>
  );
}

export function DialysisEquipment({
  platform,
  conventional,
}: {
  platform: boolean;
  conventional: boolean;
}) {
  const id = useId();
  return (
    <figure className="dialysis-figure">
      <svg
        viewBox="0 0 352 205"
        role="img"
        aria-labelledby={`${id}-title ${id}-description`}
      >
        <title id={`${id}-title`}>
          Mapa funcional dos componentes da terapia
        </title>
        <desc id={`${id}-description`}>
          O equipamento reúne interface e alarmes, bomba de sangue, sensores de
          segurança e controle do lado dos fluidos. O filtro integra o circuito
          extracorpóreo.
        </desc>
        <rect
          className="dialysis-device-outline"
          x="98"
          y="12"
          width="156"
          height="184"
          rx="12"
        />
        <Box x={112} y={26} width={128} lines={["Interface e alarmes"]} />
        <Box x={112} y={83} width={128} lines={["Bomba de sangue"]} />
        <Box
          x={112}
          y={140}
          width={128}
          lines={
            conventional
              ? ["Controle", "de dialisato"]
              : ["Controle de fluidos", "e pesagem"]
          }
          fluid
        />
        <path className="dialysis-connector" d="M98 104H85M254 104H267" />
        <Box x={5} y={83} width={80} lines={["Filtro"]} />
        <Box x={267} y={83} width={80} lines={["Sensores", "de segurança"]} />
      </svg>
      <figcaption>
        Mapa funcional dos componentes.
        {platform &&
          " A disposição física e os acessórios dependem do modelo e da versão."}
      </figcaption>
    </figure>
  );
}

const mechanisms = [
  {
    id: "difusao",
    title: "Difusão",
    description:
      "Solutos permeáveis passam de uma região de maior concentração para outra de menor concentração. O dialisato circula em um compartimento separado do sangue.",
    left: "Mais soluto",
    right: "Menos soluto",
  },
  {
    id: "conveccao",
    title: "Convecção",
    description:
      "A água atravessa a membrana e arrasta parte dos solutos permeáveis. O tamanho do soluto e as propriedades do filtro influenciam a passagem.",
    left: "Água e solutos",
    right: "Ultrafiltrado",
  },
  {
    id: "ultrafiltracao",
    title: "Ultrafiltração",
    description:
      "Uma diferença de pressão através da membrana favorece a passagem de água. A remoção líquida do paciente deve ser analisada no balanço do circuito.",
    left: "Lado do sangue",
    right: "Fluido filtrado",
  },
  {
    id: "adsorcao",
    title: "Adsorção",
    description:
      "Algumas substâncias aderem à superfície de certos materiais do filtro. A retenção depende das características do material e pode diminuir quando os sítios estão ocupados.",
    left: "Solutos",
    right: "Membrana",
  },
] as const;

export function DialysisMechanisms() {
  const [active, setActive] =
    useState<(typeof mechanisms)[number]["id"]>("difusao");
  const [stage, setStage] = useState(0);
  const id = useId();
  const mechanism =
    mechanisms.find((item) => item.id === active) ?? mechanisms[0];
  const water = active === "ultrafiltracao" || active === "conveccao";
  const particles = [
    [43, 68],
    [76, 94],
    [53, 121],
    [107, 62],
    [114, 125],
    [132, 94],
  ] as const;
  return (
    <section className="dialysis-mechanisms" aria-labelledby={`${id}-heading`}>
      <h3 id={`${id}-heading`}>Mecanismos de transporte</h3>
      <div className="dialysis-actions">
        {mechanisms.map(({ id: mechanismId, title }) => (
          <button
            className="secondary"
            type="button"
            key={mechanismId}
            aria-pressed={mechanism.id === mechanismId}
            onClick={() => {
              setActive(mechanismId);
              setStage(0);
            }}
          >
            {title}
          </button>
        ))}
      </div>
      <p>{mechanism.description}</p>
      <label className="dialysis-stage">
        Etapa da demonstração
        <input
          type="range"
          min={0}
          max={3}
          value={stage}
          aria-valuetext={
            ["Início", "Movimento parcial", "Movimento avançado", "Fim"][stage]
          }
          onChange={(event) => setStage(Number(event.target.value))}
        />
      </label>
      <figure className="dialysis-figure">
        <svg viewBox="0 0 352 166" role="img" aria-labelledby={`${id}-title`}>
          <title id={`${id}-title`}>
            Ilustração esquemática de {mechanism.title.toLowerCase()}
          </title>
          <rect
            className="dialysis-svg-box-fill"
            x="7"
            y="35"
            width="338"
            height="124"
            rx="8"
          />
          <path className="dialysis-membrane" d="M176 39V155" />
          <text className="dialysis-svg-label" x="87" y="23">
            {mechanism.left}
          </text>
          <text
            className="dialysis-svg-label"
            x={active === "adsorcao" ? 176 : 264}
            y="23"
          >
            {mechanism.right}
          </text>
          {active === "difusao" && (
            <circle cx={218} cy={88} r={4.5} className="dialysis-blood-fill" />
          )}
          {particles.map(([x, y], index) => {
            const remains =
              (active === "difusao" && index > 1) ||
              (active === "adsorcao" && index > 3) ||
              (active === "conveccao" && index === 5);
            const opposite = index % 2 === 0 ? 265 : 236;
            const target = remains ? x : active === "adsorcao" ? 171 : opposite;
            const moved = x + ((target - x) * stage) / 3;
            const fluidParticle =
              water && (active !== "conveccao" || index % 2 === 0);
            return (
              <circle
                key={x}
                cx={moved}
                cy={y + (active === "adsorcao" ? (index % 2) * 10 : 0)}
                r={fluidParticle ? 6 : 4.5}
                className={
                  fluidParticle ? "dialysis-fluid-fill" : "dialysis-blood-fill"
                }
              />
            );
          })}
        </svg>
        <figcaption>
          O traçado vertical separa os compartimentos. Os pontos representam
          partículas de modo esquemático, sem escala ou vazão clínica.
        </figcaption>
      </figure>
    </section>
  );
}
