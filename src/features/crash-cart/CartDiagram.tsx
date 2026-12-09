import { useId, useState, type ReactNode } from "react";
import { compartments } from "./cart-data";
import "./cart-diagram.css";

type View = "perspectiva" | "frontal" | "lateral";

const views = [
  ["perspectiva", "Perspectiva"],
  ["frontal", "Frontal"],
  ["lateral", "Lateral esquerda"],
] as const;

const projections = {
  perspectiva: {
    front: "matrix(1,-.10,0,1,178,226)",
    side: "matrix(.897,.5,0,1,117,192)",
    lid: "M117 192L281 174L350 205L177 223Z",
    lip: "M117 192L177 223L350 205V215L177 234L117 202Z",
    tray: "M140 190L238 180L279 198L178 210Z",
    upperLabel: [200, 197],
    monitor: [100, 102],
    pole: 269,
    oxygen: 297,
    frontLabel: [255, 428],
    kitLabel: [371, 299],
    kitLeader: "M333 299H371",
    wheels: [
      [138, 395, 0.85],
      [187, 428, 1],
      [326, 411, 1],
    ],
  },
  frontal: {
    front: "matrix(1.29,0,0,1,119,217)",
    side: null,
    lid: "M119 212L106 197H318L333 212Z",
    lip: "M119 212H333V225H119Z",
    tray: "M135 205L127 200H277L282 205Z",
    upperLabel: [203, 206],
    monitor: [113, 102],
    pole: 282,
    oxygen: 309,
    frontLabel: [224, 424],
    kitLabel: [356, 305],
    kitLeader: "M328 305H356",
    wheels: [
      [140, 420, 1],
      [310, 420, 1],
    ],
  },
  lateral: {
    front: null,
    side: "matrix(2.86,0,0,1,135,216)",
    lid: "M135 212L124 196H321L336 212Z",
    lip: "M135 212H336V224H135Z",
    tray: "M152 205L145 199H269L280 205Z",
    upperLabel: [213, 206],
    monitor: [123, 103],
    pole: 242,
    oxygen: 302,
    frontLabel: [0, 0],
    kitLabel: [0, 0],
    kitLeader: "",
    wheels: [
      [149, 419, 1],
      [320, 419, 1],
    ],
  },
} as const;

const frontDrawers = [
  { id: "gaveta-1", label: "1ª", y: 12, height: 22 },
  { id: "gaveta-2", label: "2ª", y: 37, height: 26 },
  { id: "gaveta-3", label: "3ª", y: 66, height: 45 },
  { id: "gaveta-4", label: "4ª", y: 114, height: 67 },
] as const;
const sideDrawers = [
  { id: "lateral-1", label: "1ª", y: 14, height: 51 },
  { id: "lateral-2", label: "2ª", y: 68, height: 47 },
  { id: "lateral-3", label: "3ª", y: 118, height: 63 },
] as const;

function visibleIn(view: View, id: string) {
  if (id.startsWith("lateral-")) return view !== "frontal";
  if (id.startsWith("gaveta-") || id === "frente") return view !== "lateral";
  return true;
}

function Wheel({ x, y, scale }: { x: number; y: number; scale: number }) {
  return (
    <g transform={`translate(${x},${y}) scale(${scale})`}>
      <path d="M-15-7H11L15 1L-12 5Z" fill="#a19f99" />
      <ellipse
        cx="-1"
        cy="16"
        rx="13"
        ry="16"
        transform="rotate(13 -1 16)"
        fill="#c2c2ba"
        stroke="#92948d"
        strokeWidth="2"
      />
      <ellipse
        cx="-1"
        cy="16"
        rx="7"
        ry="10"
        transform="rotate(13 -1 16)"
        fill="#e9e9e4"
      />
      <path
        d="M8-1L8 12Q5 21-2 22"
        fill="none"
        stroke="#8e918b"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </g>
  );
}

function MonitorSupport({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <path d="M35 58H48L51 96L36 99Z" fill="#9ba5a7" />
      <path d="M27 96L89 90L102 96L45 103Z" fill="#c8cecc" />
      <path d="M-4 50L89 47L109 53L12 61Z" fill="#c7cecb" />
      <path d="M-4 50L12 61L109 53V59L12 69L-4 57Z" fill="#7d8d92" />
      <path d="M0 7L73 1L97 35L85 53L0 49Z" fill="#dadedd" stroke="#a6adaf" />
      <path d="M34 8L71 5L90 34L45 37Z" fill="#2f6f9a" />
      <path d="M52 10L69 9L80 27L60 28Z" fill="#253946" />
      <path
        d="M59 20L63 20L66 16L69 21H72"
        fill="none"
        stroke="#99a4a4"
        strokeWidth="1.15"
      />
      <ellipse cx="43" cy="24" rx="4" ry="6" fill="#bcb4a8" />
      <path d="M3 14H28V41H3Z" fill="#53656b" />
      <path d="M7 18H23M7 22H23M7 26H23" stroke="#252e31" strokeWidth="1" />
      <path
        d="M36 46Q43 73 35 94"
        fill="none"
        stroke="#384854"
        strokeWidth="4"
        strokeLinecap="round"
      />
    </g>
  );
}

function ExteriorHardware({ view }: { view: View }) {
  const layout = projections[view];
  return (
    <>
      <path d={`M${layout.pole} 187V47`} stroke="#7c8888" strokeWidth="2.5" />
      <path
        d={`M${layout.pole} 52Q${layout.pole - 6} 33 ${layout.pole - 13} 45M${layout.pole} 52Q${layout.pole + 6} 34 ${layout.pole + 13} 44`}
        fill="none"
        stroke="#9ca5a4"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <path
        d={`M${layout.pole - 6} 187H${layout.pole + 6}`}
        stroke="#5c6e72"
        strokeWidth="4"
      />
      <g transform={`translate(${layout.oxygen},143)`}>
        <rect x="-11" y="38" width="25" height="9" rx="3" fill="#526c72" />
        <path
          d="M-9 41V18Q-9 9 0 8Q10 10 10 18V41Z"
          fill="#3a815e"
          stroke="#21543b"
        />
        <path d="M-4 10V2H5V10" fill="#9eac9e" stroke="#647774" />
        <path d="M0 2V-3H13V2H6" fill="none" stroke="#9eac9e" strokeWidth="2" />
        <circle cx="13" cy="-4" r="4" fill="#ecf1ed" stroke="#647774" />
        <path d="M-6 19V36" stroke="#79ae89" strokeWidth="1.5" />
      </g>
      <MonitorSupport x={layout.monitor[0]} y={layout.monitor[1]} />
    </>
  );
}

type DiagramProps = {
  selected?: string;
  onSelect: (id: string) => void;
  disabled?: boolean;
};

export function CartDiagram({
  selected,
  onSelect,
  disabled = false,
}: DiagramProps) {
  const [view, setView] = useState<View>("perspectiva");
  const id = useId();
  const layout = projections[view];
  const selectedName = compartments.find((part) => part.id === selected)?.nome;
  const viewDescription =
    view === "perspectiva"
      ? "em perspectiva"
      : view === "frontal"
        ? "em vista frontal"
        : "em vista lateral esquerda";

  function select(part: string) {
    if (disabled) return;
    if (!visibleIn(view, part)) setView("perspectiva");
    onSelect(part);
  }

  function hotspot(part: string, content: ReactNode) {
    const label = compartments.find(({ id: partId }) => partId === part)?.nome;
    return (
      <g
        key={part}
        className={
          selected === part
            ? "cart-hotspot cart-hotspot-selected"
            : "cart-hotspot"
        }
        data-compartment={part}
        onClick={() => select(part)}
      >
        <title>{label}</title>
        {content}
      </g>
    );
  }

  function marker(x: number, y: number, label: string, width: number) {
    return (
      <g transform={`translate(${x},${y})`}>
        <rect
          className="cart-marker cart-hit"
          x={-width / 2}
          y="-12"
          width={width}
          height="24"
          rx="7"
        />
        <text className="cart-marker-text" y="4">
          {label}
        </text>
      </g>
    );
  }

  return (
    <div className="cart-diagram">
      <div
        className="cart-diagram-views"
        role="group"
        aria-label="Vista do carrinho"
      >
        {views.map(([value, label]) => (
          <button
            type="button"
            className="secondary"
            aria-pressed={view === value}
            key={value}
            onClick={() => setView(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <figure className="cart-diagram-figure">
        <svg
          viewBox="62 27 391 434"
          role="img"
          aria-labelledby={`${id}-title ${id}-description`}
          className={disabled ? "cart-svg cart-svg-disabled" : "cart-svg"}
        >
          <title id={`${id}-title`}>Carrinho de parada {viewDescription}</title>
          <desc id={`${id}-description`}>
            Esquema azul e branco com suporte de cardioversor, haste de soro,
            suporte de oxigênio e rodízios. Escolha uma vista ou use a lista de
            compartimentos. O kit de punção subclávia pertence à terceira
            gaveta.
          </desc>
          <defs>
            <linearGradient id={`${id}-blue`} x2="1" y2="0">
              <stop stopColor="#07628e" />
              <stop offset="0.44" stopColor="#0d91c4" />
              <stop offset="1" stopColor="#05719a" />
            </linearGradient>
            <linearGradient id={`${id}-drawer`} x2="0" y2="1">
              <stop stopColor="#fcfcf9" />
              <stop offset="1" stopColor="#d8ddda" />
            </linearGradient>
            <pattern
              id={`${id}-grooves`}
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M2 0V4"
                stroke="#a6b4b4"
                strokeWidth=".4"
                opacity=".33"
              />
            </pattern>
          </defs>
          <ellipse cx="229" cy="437" rx="132" ry="18" className="cart-ground" />
          {layout.wheels.map(([x, y, scale]) => (
            <Wheel key={x} x={x} y={y} scale={scale} />
          ))}

          {layout.side && (
            <g transform={layout.side}>
              <rect
                x="0"
                y="0"
                width="68"
                height="191"
                rx="4"
                fill="#cad5d5"
                stroke="#a3b3b4"
              />
              {sideDrawers.map(({ id: part, label, y, height }) =>
                hotspot(
                  part,
                  <>
                    <rect
                      x="5"
                      y={y}
                      width="60"
                      height={height}
                      rx="2"
                      fill="#073b55"
                    />
                    <g className="cart-drawer cart-drawer-side">
                      <rect
                        className="cart-hit"
                        x="5"
                        y={y}
                        width="60"
                        height={height}
                        rx="2"
                        fill={`url(#${id}-drawer)`}
                        stroke="#79939d"
                      />
                      <path
                        d={`M7 ${y + 2}H63`}
                        stroke="#aabfc3"
                        strokeWidth="3"
                      />
                      <rect
                        x="28"
                        y={y + 5}
                        width="13"
                        height="4"
                        rx="1.8"
                        fill="#6c8997"
                      />
                      <text
                        className="cart-drawer-text"
                        x="34"
                        y={y + height / 2 + 5}
                      >
                        {label}
                      </text>
                    </g>
                  </>,
                ),
              )}
              <path
                d="M0 4V190M67 4V191"
                stroke="#137ba6"
                strokeWidth="6"
                strokeLinecap="round"
              />
            </g>
          )}

          {layout.front && (
            <g transform={layout.front}>
              <rect
                x="0"
                y="0"
                width="165"
                height="194"
                rx="6"
                fill={`url(#${id}-blue)`}
              />
              {hotspot(
                "frente",
                <>
                  <rect
                    className="cart-hit"
                    x="9"
                    y="6"
                    width="147"
                    height="180"
                    rx="5"
                    fill="#e1e4df"
                    stroke="#b4c0bc"
                  />
                  <path d="M2 184H163V194H2Z" fill="#d2d7d2" />
                </>,
              )}
              {frontDrawers.map(({ id: part, label, y, height }) =>
                hotspot(
                  part,
                  <>
                    <rect
                      x="16"
                      y={y}
                      width="135"
                      height={height}
                      rx="3"
                      fill="#073b55"
                    />
                    <g className="cart-drawer">
                      <rect
                        className="cart-hit"
                        x="16"
                        y={y}
                        width="135"
                        height={height}
                        rx="3"
                        fill={`url(#${id}-drawer)`}
                        stroke="#afbfbd"
                      />
                      <rect
                        className="cart-drawer-grooves"
                        x="18"
                        y={y + 3}
                        width="131"
                        height={height - 5}
                        fill={`url(#${id}-grooves)`}
                      />
                      <path
                        d={`M18 ${y + 3}H149V${y + 9}Q84 ${y + 19} 18 ${y + 11}Z`}
                        fill="#0b85b5"
                      />
                      <rect
                        x="70"
                        y={y + 6}
                        width="30"
                        height="5.5"
                        rx="2.7"
                        fill="#0b698e"
                        stroke="#39a9ce"
                        strokeWidth=".7"
                      />
                      <text
                        className="cart-drawer-text"
                        x="32"
                        y={y + height / 2 + 5}
                      >
                        {label}
                      </text>
                    </g>
                  </>,
                ),
              )}
              <path
                d="M5 4V191M161 4V188"
                stroke={`url(#${id}-blue)`}
                strokeWidth="12"
                strokeLinecap="round"
              />
              <path
                d="M8 27V175M158 25V174"
                stroke="#1bafd3"
                strokeWidth="2"
                opacity=".8"
              />
            </g>
          )}

          {hotspot(
            "superior",
            <g className="cart-lid">
              <path
                className="cart-hit"
                d={layout.lid}
                fill="#28a4c6"
                stroke="#2d94b6"
                strokeWidth="2"
              />
              <path d={layout.tray} fill="#e5eeed" stroke="#7aafba" />
              <path d={layout.lip} fill={`url(#${id}-blue)`} stroke="#1d88ad" />
              <text
                className="cart-top-text"
                x={layout.upperLabel[0]}
                y={layout.upperLabel[1]}
              >
                Superior
              </text>
            </g>,
          )}

          {hotspot(
            "externa",
            <>
              <ExteriorHardware view={view} />
              {marker(
                layout.monitor[0] + 43,
                layout.monitor[1] - 14,
                "Externa",
                75,
              )}
            </>,
          )}
          {layout.front && (
            <>
              {hotspot(
                "frente",
                marker(
                  layout.frontLabel[0],
                  layout.frontLabel[1],
                  "Frente",
                  71,
                ),
              )}
              {hotspot(
                "gaveta-3-kit",
                <>
                  <path className="cart-kit-leader" d={layout.kitLeader} />
                  {marker(
                    layout.kitLabel[0] + 30,
                    layout.kitLabel[1],
                    "Kit · 3ª",
                    72,
                  )}
                </>,
              )}
            </>
          )}
        </svg>
        <figcaption>
          Ilustração baseada na fotografia fornecida. O marcador do kit indica
          sua gaveta. A abertura animada é didática e não autoriza abrir lacres.
        </figcaption>
      </figure>
      <div
        className="cart-diagram-compartments"
        role="group"
        aria-label="Compartimentos do carrinho"
      >
        {compartments.map(({ id: part, nome, itens }) => (
          <button
            className={
              part === "gaveta-3-kit"
                ? "secondary cart-kit-option"
                : "secondary"
            }
            key={part}
            type="button"
            aria-pressed={selected === part}
            disabled={disabled}
            onClick={() => select(part)}
          >
            <span>{nome}</span>
            <small>
              {itens.length} {itens.length === 1 ? "registro" : "registros"}
            </small>
          </button>
        ))}
      </div>
      {selectedName && (
        <p className="cart-diagram-selection" role="status">
          Selecionado · {selectedName}
        </p>
      )}
    </div>
  );
}
