import { Menu, Moon, Search, Sun } from "lucide-react";
import { useLocation } from "react-router-dom";
import { useV2Theme } from "./theme";

const menuLinks = [
  ["Biblioteca", "#biblioteca"],
  ["Central de Anotações", "#plantao/anotacoes"],
  ["Módulos", "#modulos"],
  ["Escalas clínicas", "#escalas"],
  ["Diluição", "#diluicao"],
  ["Dicionário de Patologias", "#clinica"],
  ["Glossário", "#glossario"],
  ["Acessos Vasculares", "#acessos-vasculares"],
  ["Meus favoritos", "#favoritos"],
  ["Gerenciar arquivos", "#arquivos"],
  ["Sobre o projeto", "#projeto"],
] as const;

export function AppBrand() {
  return (
    <a href="#inicio" className="cti-home-brand" aria-label="CTI Conecta, início">
      <img src="/icon.svg" alt="" width="42" height="42" />
      <span>CTI <strong>Conecta</strong></span>
    </a>
  );
}

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useV2Theme();
  const dark = resolvedTheme === "dark";
  const label = dark ? "Ativar tema claro" : "Ativar tema escuro";
  return (
    <button className="cti-icon-control" type="button" aria-label={label} title={label}
      onClick={() => setTheme(dark ? "light" : "dark")}>
      {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
    </button>
  );
}

export function AppHeader() {
  const { pathname, search } = useLocation();
  return (
    <header className="topbar cti-app-topbar">
      <div className="cti-app-header">
        <AppBrand />
        <div className="cti-home-actions">
          <a className="cti-icon-control" href="#pesquisa" aria-label="Pesquisar" title="Pesquisar">
            <Search size={20} aria-hidden="true" />
          </a>
          <ThemeToggle />
          <details className="top-menu cti-app-menu" key={pathname + search}>
            <summary aria-label="Menu" title="Menu"><Menu size={21} aria-hidden="true" /></summary>
            <nav aria-label="Mais atalhos">
              {menuLinks.map(([label, href]) => (
                <a key={href} href={href} onClick={(event) => event.currentTarget.closest("details")?.removeAttribute("open")}>{label}</a>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function LoadingSkeleton({ label = "Carregando conteúdo…" }: { label?: string }) {
  return <div className="v2-loading" role="status">{label}</div>;
}
