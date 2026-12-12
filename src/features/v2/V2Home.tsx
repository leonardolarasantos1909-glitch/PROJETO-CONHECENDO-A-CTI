import { useEffect, useState } from "react";
import {
  Activity,
  ArrowLeftRight,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Bookmark,
  Calculator,
  ChevronDown,
  CircleHelp,
  Clock3,
  Cloud,
  Droplets,
  Gauge,
  HeartPulse,
  Moon,
  Pill,
  Search,
  Sun,
  Syringe,
  Target,
} from "lucide-react";
import { useFavorites } from "../../Favorites";
import { findFavorites } from "../../favorites";
import { useV2Account } from "./account";
import { useV2Study } from "./study";
import { useV2Theme } from "./theme";
import "./v2-home.css";

const todayFormat = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const shortDateFormat = new Intl.DateTimeFormat("pt-BR", {
  day: "numeric",
  month: "short",
});

const shiftShortcuts = [
  { label: "PCR", href: "#rcp", Icon: HeartPulse },
  { label: "Escalas", href: "#escalas", Icon: Activity },
  { label: "Medicações", href: "#diluicao", Icon: Pill },
  { label: "Dispositivos", href: "#dispositivos", Icon: Syringe },
];

const primaryTools = [
  { mode: "pam", label: "PAM", description: "Pressão arterial média", Icon: Gauge },
  { mode: "balance", label: "Balanço hídrico", description: "Entradas e saídas", Icon: Droplets },
  { mode: "urine", label: "Diurese", description: "Débito urinário", Icon: Activity },
  { mode: "drip", label: "Gotejamento", description: "Gotas por minuto", Icon: Syringe },
];

const moreTools = [
  { mode: "microdrops", label: "Microgotas", Icon: Droplets },
  { mode: "convert", label: "Conversão de unidades", Icon: ArrowLeftRight },
  { mode: "infusion", label: "Cálculos de medicamentos", Icon: Pill },
  { mode: "math", label: "Calculadora de enfermagem", Icon: Calculator },
];

function useLocalTime() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const update = () => setNow(new Date());
    const timer = window.setInterval(update, 30_000);
    document.addEventListener("visibilitychange", update);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  return now;
}

function greeting(now: Date) {
  const hour = now.getHours();
  if (hour >= 5 && hour < 12) return "Bom dia";
  if (hour >= 12 && hour < 18) return "Boa tarde";
  return "Boa noite";
}

function HomeHeader({ onCalculator }: { onCalculator: (mode: string) => void }) {
  const now = useLocalTime();
  const { user, profile } = useV2Account();
  const { resolvedTheme, setTheme } = useV2Theme();
  const firstName = user ? profile?.name?.trim().split(/\s+/)[0] : undefined;
  const dark = resolvedTheme === "dark";

  return (
    <header className="v2-home-header">
      <div className="v2-home-bar">
        <div className="v2-home-brand">
          <img src="/icon.svg" alt="" width="39" height="39" />
          <span>CTI Conecta</span>
        </div>
        <div className="v2-home-controls">
          <button className="v2-home-icon-button" type="button" aria-label="Calculadora" title="Calculadora" onClick={() => onCalculator("math")}>
            <Calculator size={19} aria-hidden="true" />
          </button>
          <button className="v2-home-icon-button" type="button" aria-label={dark ? "Ativar tema claro" : "Ativar tema escuro"} title={dark ? "Ativar tema claro" : "Ativar tema escuro"} onClick={() => setTheme(dark ? "light" : "dark")}>
            {dark ? <Sun size={20} aria-hidden="true" /> : <Moon size={19} aria-hidden="true" />}
          </button>
          <details className="v2-home-help">
            <summary className="v2-home-icon-button" aria-label="Ajuda" title="Ajuda">
              <CircleHelp size={20} aria-hidden="true" />
            </summary>
            <div className="v2-home-help-panel">
              <strong>Ajuda</strong>
              <a href="#projeto">Sobre o projeto e instalação</a>
              <a href="#perfil?view=configuracoes">Tema e configurações</a>
              <a href="#perfil?view=privacidade">Privacidade</a>
            </div>
          </details>
        </div>
      </div>
      <div className="v2-home-greeting">
        <div>
          <p>{todayFormat.format(now)}</p>
          <h1 tabIndex={-1}>{greeting(now)}{firstName ? `, ${firstName}` : ""}!</h1>
        </div>
        <a className="v2-home-search" href="#pesquisa">
          <Search size={19} aria-hidden="true" />
          Pesquisar no app
          <ArrowRight size={17} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

function ShiftCard() {
  return (
    <section className="v2-shift-card" aria-labelledby="v2-shift-title">
      <div className="v2-shift-copy">
        <h2 id="v2-shift-title"><Activity size={18} aria-hidden="true" /> Plantão de hoje</h2>
        <strong>Ações essenciais do CTI</strong>
        <p>Protocolos, escalas, medicações e dispositivos.</p>
      </div>
      <div className="v2-shift-shortcuts">
        {shiftShortcuts.map(({ label, href, Icon }) => (
          <a href={href} key={href}>
            <Icon size={21} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function QuickTools({ onCalculator }: { onCalculator: (mode: string) => void }) {
  return (
    <section className="v2-home-section" aria-labelledby="v2-tools-title">
      <h2 id="v2-tools-title">Ferramentas rápidas</h2>
      <div className="v2-tool-grid">
        {primaryTools.map(({ mode, label, description, Icon }) => (
          <button className="v2-tool-tile" type="button" key={mode} onClick={() => onCalculator(mode)}>
            <span className="v2-tile-icon"><Icon size={22} aria-hidden="true" /></span>
            <strong>{label}</strong>
            <span>{description}</span>
          </button>
        ))}
      </div>
      <details className="v2-home-more">
        <summary>Mais ferramentas <ChevronDown size={17} aria-hidden="true" /></summary>
        <div>
          {moreTools.map(({ mode, label, Icon }) => (
            <button type="button" key={mode} onClick={() => onCalculator(mode)}>
              <Icon size={19} aria-hidden="true" /> {label}
            </button>
          ))}
          <a href="#diluicao"><Pill size={19} aria-hidden="true" /> Diluições</a>
        </div>
      </details>
    </section>
  );
}

export function V2Home({ onCalculator }: { onCalculator: (mode: string) => void }) {
  const { recent, completed, total, percent, moduleCount, syncStatus, goalMinutes, dailyMinutes } = useV2Study();
  const { ids } = useFavorites();
  const favorites = findFavorites(ids);
  const last = recent[0];
  const lastPercent = last?.complete ? 100 : 0;

  return (
    <div className="v2-home">
      <HomeHeader onCalculator={onCalculator} />
      <div className="v2-home-overview">
        <ShiftCard />
        <section className="v2-home-card v2-progress-card" aria-labelledby="v2-progress-title">
          <div className="v2-card-heading">
            <h2 id="v2-progress-title">Seu progresso</h2>
            <a href="#evolucao" className="v2-text-action">Detalhes <ArrowUpRight size={16} aria-hidden="true" /></a>
          </div>
          <strong className="v2-progress-value">{percent}%</strong>
          <progress className="v2-progress-track" max={Math.max(total, 1)} value={completed} aria-label="Conteúdos concluídos" />
          <p>{completed} de {total} conteúdos concluídos</p>
          <p>{moduleCount} {moduleCount === 1 ? "módulo estudado" : "módulos estudados"}</p>
          {recent.length === 0 && <p className="v2-home-empty">Abra um conteúdo de estudo para começar.</p>}
        </section>
      </div>
      <section className="v2-home-card v2-resume-card" aria-labelledby="v2-resume-title">
        <div className="v2-card-heading">
          <h2 id="v2-resume-title">Continue de onde parou</h2>
          <BookOpen size={21} aria-hidden="true" />
        </div>
        {last ? (
          <div className="v2-resume-content">
            <div className="v2-resume-detail">
              <p>{last.category}</p>
              <strong>{last.title}</strong>
              <div className="v2-resume-progress">
                <progress className="v2-progress-track" max={100} value={lastPercent} aria-label="Conclusão do último conteúdo" />
                <span>{lastPercent}%</span>
              </div>
            </div>
            <a className="v2-home-button" href={last.href}>Continuar <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        ) : (
          <div className="v2-resume-content">
            <p>Os conteúdos que você abrir aparecem aqui.</p>
            <a className="v2-home-button" href="#estudos">Abrir Estudos <ArrowRight size={17} aria-hidden="true" /></a>
          </div>
        )}
      </section>
      <QuickTools onCalculator={onCalculator} />
      <div className="v2-home-personal">
        <section className="v2-home-card" aria-labelledby="v2-saved-title">
          <div className="v2-card-heading">
            <h2 id="v2-saved-title"><Bookmark size={19} aria-hidden="true" /> Favoritos</h2>
            <a className="v2-text-action" href="#favoritos">Ver todos</a>
          </div>
          {favorites.length ? (
            <ul className="v2-home-list">
              {favorites.slice(0, 3).map((favorite) => <li key={favorite.id}><a href={favorite.href}>{favorite.title}<ArrowRight size={16} aria-hidden="true" /></a></li>)}
            </ul>
          ) : <p>Marque um conteúdo como favorito para encontrá-lo aqui.</p>}
        </section>
        <section className="v2-home-card" aria-labelledby="v2-recent-title">
          <div className="v2-card-heading">
            <h2 id="v2-recent-title"><Clock3 size={19} aria-hidden="true" /> Acessados recentemente</h2>
            <a className="v2-text-action" href="#evolucao?view=historico">Histórico</a>
          </div>
          {recent.length ? (
            <ul className="v2-home-list">
              {recent.slice(0, 3).map((entry) => <li key={entry.id}><a href={entry.href}>{entry.title}<span>{shortDateFormat.format(entry.lastVisited)}</span></a></li>)}
            </ul>
          ) : <p>Seu histórico de estudos está vazio.</p>}
        </section>
        <section className="v2-home-card" aria-labelledby="v2-goal-title">
          <div className="v2-card-heading">
            <h2 id="v2-goal-title"><Target size={19} aria-hidden="true" /> Meta de estudo</h2>
            <a className="v2-text-action" href="#evolucao?view=metas">{goalMinutes ? "Gerenciar" : "Definir meta"}</a>
          </div>
          {goalMinutes ? (
            <>
              <p>{dailyMinutes} de {goalMinutes} min hoje</p>
              <progress className="v2-progress-track" max={goalMinutes} value={Math.min(dailyMinutes, goalMinutes)} aria-label="Meta diária de estudo" />
            </>
          ) : <p>Escolha quantos minutos quer estudar por dia.</p>}
        </section>
        <section className="v2-home-card" aria-labelledby="v2-news-title">
          <div className="v2-card-heading">
            <h2 id="v2-news-title">Novidades</h2>
            <a className="v2-text-action" href="#evolucao?view=avisos">Avisos</a>
          </div>
          <p>CTI Conecta 2.0 reúne os atalhos do plantão e a central de estudos.</p>
          <a className="v2-home-sync" href="#evolucao?view=sincronizacao">
            <Cloud size={17} aria-hidden="true" /> <span>Sincronização · {syncStatus}</span>
          </a>
        </section>
      </div>
    </div>
  );
}
