import { BookOpen, CircleUserRound, Folder, HeartPulse, House } from "lucide-react";
import "./v2-navigation.css";

const tabs = [
  { id: "home", label: "Home", href: "#inicio", Icon: House },
  { id: "studies", label: "Estudos", href: "#estudos", Icon: BookOpen },
  { id: "pcr", label: "PCR", href: "#rcp", Icon: HeartPulse },
  { id: "files", label: "Arquivos", href: "#arquivos", Icon: Folder },
  { id: "profile", label: "Perfil", href: "#perfil", Icon: CircleUserRound },
] as const;

const activeTabs: Record<string, (typeof tabs)[number]["id"]> = {
  inicio: "home",
  rcp: "pcr",
  arquivos: "files",
  biblioteca: "files",
  caderno: "files",
  pdf: "files",
  perfil: "profile",
  evolucao: "profile",
  favoritos: "profile",
  projeto: "profile",
};

export function V2Navigation({ route }: { route: string }) {
  const activeTab = activeTabs[route] ?? "studies";

  return (
    <nav className="v2-dock" aria-label="Navegação principal">
      {tabs.map(({ id, label, href, Icon }) => (
        <a
          key={id}
          className={`v2-dock-link${id === "pcr" ? " v2-dock-link-pcr" : ""}`}
          href={href}
          aria-current={id === activeTab ? "page" : undefined}
        >
          <span className="v2-dock-icon">
            <Icon size={id === "pcr" ? 30 : 21} strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span>{label}</span>
        </a>
      ))}
    </nav>
  );
}
