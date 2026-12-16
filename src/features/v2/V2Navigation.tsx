import {
  Calculator,
  CircleUserRound,
  GraduationCap,
  HeartPulse,
  House,
  LibraryBig,
} from "lucide-react";
import "./v2-navigation.css";
import { emergencyRoute } from "../emergency/emergency-routes";

const tabs = [
  { route: "inicio", label: "Início", Icon: House, matches: ["inicio"] },
  { route: "biblioteca", label: "Biblioteca", Icon: LibraryBig, matches: [] },
  { route: "rcp", label: "PCR", Icon: HeartPulse, matches: ["rcp"] },
  {
    route: "estudos",
    label: "Estudos",
    Icon: GraduationCap,
    matches: ["estudos", "evolucao", "avaliacao", "quiz", "cti-virtual", "primeiro-dia", "integracao", emergencyRoute],
  },
  { route: "perfil", label: "Perfil", Icon: CircleUserRound, matches: ["perfil", "projeto"] },
];

function PCRButton({ active }: { active: boolean }) {
  return (
    <a
      className="v2-dock-link v2-dock-link-pcr"
      href="#rcp"
      aria-current={active ? "page" : undefined}
    >
      <span className="v2-dock-icon">
        <HeartPulse size={29} strokeWidth={2} aria-hidden="true" />
      </span>
      <span>PCR</span>
    </a>
  );
}

export function V2Navigation({ route }: { route: string }) {
  const activeTab = tabs.find(({ matches }) => matches.includes(route))?.route ?? "biblioteca";

  return (
    <nav className="v2-dock" aria-label="Navegação principal">
      {tabs.map(({ route: target, label, Icon }) => {
        const active = target === activeTab;
        return target === "rcp" ? (
          <PCRButton key={target} active={active} />
        ) : (
          <a
            key={target}
            className="v2-dock-link"
            href={`#${target}`}
            aria-current={active ? "page" : undefined}
          >
            <span className="v2-dock-icon">
              <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
            </span>
            <span>{label}</span>
          </a>
        );
      })}
    </nav>
  );
}

export function FloatingCalculator({ onOpen }: { onOpen: () => void }) {
  return (
    <button
      type="button"
      className="v2-calculator-fab"
      aria-label="Calculadora"
      aria-haspopup="dialog"
      title="Calculadora"
      onClick={onOpen}
    >
      <Calculator size={22} strokeWidth={1.85} aria-hidden="true" />
    </button>
  );
}
