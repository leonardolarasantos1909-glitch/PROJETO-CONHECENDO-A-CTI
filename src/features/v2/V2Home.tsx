import { useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  Activity, ArrowRight, ArrowUpRight, Bell, BookOpen, Bookmark, Brain,
  Calculator, ClipboardList, Droplet, HeartHandshake, HeartPulse, Hospital,
  Languages, Pill, Search, ShieldCheck, Stethoscope, Syringe, Waypoints,
  type LucideIcon,
} from "lucide-react";
import { ExpansionLinks } from "../expansion/links";
import { useFavorites } from "../../Favorites";
import { findFavorites } from "../../favorites";
import { visitorFolder } from "../../materials";
import { emergencyHref, emergencyTitle } from "../emergency/emergency-routes";
import { useV2Account } from "./account";
import { ProfileAvatar } from "./V2ProfilePhoto";
import { useV2Study } from "./study";
import { AppBrand, ThemeToggle } from "./AppHeader";
import "./v2-home.css";

const todayFormat = new Intl.DateTimeFormat("pt-BR", {
  weekday: "long",
  day: "numeric",
  month: "long",
});

const quickLinks = [
  { label: "Escalas", href: "#escalas", Icon: Activity, tone: "ruby" },
  { label: "Medicamentos", href: "#biblioteca?categoria=medicamentos", Icon: Pill, tone: "plum" },
  { label: "Calculadoras", href: "#calculadora", Icon: Calculator, tone: "slate" },
  { label: "Diluições", href: "#diluicao", Icon: Syringe, tone: "ruby" },
  { label: "Procedimentos", href: "#biblioteca?categoria=procedimentos", Icon: ClipboardList, tone: "slate" },
  { label: "Tipos de acesso", href: "#acessos-vasculares", Icon: Waypoints, tone: "plum" },
  { label: "Dicionário de patologias", href: "#clinica", Icon: BookOpen, tone: "ruby" },
  { label: "Glossário", href: "#glossario", Icon: Languages, tone: "slate" },
] as const;

const featured = [
  { title: "CTI Adulto", description: "Fundamentos e acolhimento", href: "#acolhimento", Icon: Hospital, tone: "ruby" },
  { title: "CTI Área 3", description: "Nefrologia e isolamentos", href: "#area-3", Icon: Droplet, tone: "plum" },
  { title: "CTI Neuro", description: "Cuidados neurointensivos", href: "#neuro", Icon: Brain, tone: "slate" },
  { title: "CTI Cardio", description: "Monitorização cardiovascular", href: "#cardio", Icon: HeartPulse, tone: "ruby" },
  { title: emergencyTitle, description: "IOT, PCR e treinamento", href: emergencyHref, Icon: HeartPulse, tone: "ruby" },
  { title: "Rotinas assistenciais", description: "Cuidados do plantão", href: "#rotinas", Icon: ClipboardList, tone: "slate" },
  { title: "Segurança do paciente", description: "Boas práticas no cuidado", href: "#acolhimento/seguranca-e-primeiro-dia", Icon: ShieldCheck, tone: "plum" },
] as const;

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

function HomeHeader() {
  const { client, user } = useV2Account();
  return (
    <header className="cti-home-header">
      <AppBrand />
      <div className="cti-home-actions">
        <a className="cti-icon-control" href="#evolucao?view=avisos" aria-label="Avisos" title="Avisos">
          <Bell size={19} aria-hidden="true" />
        </a>
        <ThemeToggle />
        <a className="cti-home-avatar" href="#perfil" aria-label="Meu perfil">
          <ProfileAvatar key={user?.id ?? "visitante"} session={client && user ? { client, userId: user.id } : undefined} />
        </a>
      </div>
    </header>
  );
}

function SearchBar() {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const input = query.trim();
    navigate(input ? { pathname: "/pesquisa", search: new URLSearchParams({ q: input }).toString() } : "/pesquisa");
  }
  return (
    <form className="cti-home-search" role="search" aria-label="Busca global" onSubmit={submit}>
      <Search size={21} aria-hidden="true" />
      <input name="q" type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)}
        placeholder="Buscar no aplicativo" aria-label="Pesquisar no app" enterKeyHint="search" maxLength={180} />
      <button type="submit" aria-label="Pesquisar" title="Pesquisar"><ArrowRight size={21} aria-hidden="true" /></button>
    </form>
  );
}

function HomeGreeting() {
  const now = useLocalTime();
  const { user, profile } = useV2Account();
  const firstName = user && profile?.name.trim().split(/\s+/)[0];
  return (
    <section className="cti-home-intro" aria-labelledby="home-greeting">
      <div className="cti-home-intro-art" aria-hidden="true"><Activity size={114} strokeWidth={1.05} /></div>
      <div className="cti-home-intro-copy">
        <time dateTime={now.toISOString()}>{todayFormat.format(now)}</time>
        <h1 id="home-greeting" tabIndex={-1}>{greeting(now)}{firstName ? ", " + firstName : ""}!</h1>
        <SearchBar />
      </div>
    </section>
  );
}

function QuickAccessCard({ label, href, Icon, tone, onOpen }: {
  label: string; href: string; Icon: LucideIcon; tone: string; onOpen?: () => void;
}) {
  const content = <><span className="cti-home-quick-icon" data-tone={tone}><Icon size={20} strokeWidth={1.9} aria-hidden="true" /></span><span>{label}</span></>;
  return onOpen
    ? <button className="cti-home-quick" type="button" onClick={onOpen}>{content}</button>
    : <a className="cti-home-quick" href={href}>{content}</a>;
}

function ModuleCard({ title, description, href, Icon, tone }: (typeof featured)[number]) {
  return (
    <a className="cti-home-module" href={href} data-tone={tone}>
      <span className="cti-home-module-icon"><Icon size={21} aria-hidden="true" /></span>
      <ArrowUpRight className="cti-home-module-arrow" size={16} aria-hidden="true" />
      <h3>{title}</h3>
      <p>{description}</p>
    </a>
  );
}

function ProgressCard() {
  const { ready, recent, total, completed, percent } = useV2Study();
  const last = recent[0];
  const lastPercent = last?.complete ? 100 : 0;
  return (
    <section className="cti-home-personal-card" aria-labelledby="home-progress-title">
      <div className="cti-home-heading">
        <h2 id="home-progress-title">Continue estudando</h2>
        <a href="#evolucao?view=historico">Histórico <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
      <div className="cti-home-progress">
        <div><strong>Seu progresso</strong><span>{ready ? percent + "%" : "…"}</span></div>
        <progress max={Math.max(total, 1)} value={completed} aria-label="Conteúdos concluídos" />
        <small>{ready ? completed + " de " + total + " conteúdos concluídos" : "Carregando seu progresso…"}</small>
      </div>
      {last ? (
        <div className="cti-home-continue">
          <span className="cti-home-quick-icon" data-tone="ruby"><BookOpen size={20} aria-hidden="true" /></span>
          <div>
            <small>{last.category} · {lastPercent}%</small>
            <strong>{last.title}</strong>
          </div>
          <a href={last.href} aria-label="Continuar"><ArrowRight size={19} aria-hidden="true" /></a>
        </div>
      ) : (
        <div className="cti-home-empty">
          <p>Os conteúdos acessados aparecem aqui.</p>
          <a href="#estudos">Abrir Estudos <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      )}
    </section>
  );
}

function SavedContents() {
  const { ids } = useFavorites();
  const favorites = findFavorites(ids).slice(0, 4);
  return (
    <section className="cti-home-personal-card" aria-labelledby="home-favorites-title">
      <div className="cti-home-heading">
        <h2 id="home-favorites-title"><Bookmark size={18} aria-hidden="true" /> Favoritos</h2>
        <a href="#favoritos">Ver todos <ArrowRight size={15} aria-hidden="true" /></a>
      </div>
      {favorites.length ? (
        <ul className="cti-home-saved">
          {favorites.map(({ id, title, href }) => <li key={id}><a href={href}>{title}<ArrowRight size={16} aria-hidden="true" /></a></li>)}
        </ul>
      ) : <p className="cti-home-muted">Salve um conteúdo na Biblioteca ou nos Estudos para acessá-lo aqui.</p>}
    </section>
  );
}

export function V2Home({ onCalculator }: { onCalculator: (mode: string) => void }) {
  return (
    <div className="v2-home cti-home">
      <HomeHeader />
      <HomeGreeting />
      <div className="cti-home-body">
        <div className="cti-home-content">
          <section className="cti-home-areas" aria-labelledby="home-areas-title">
            <div className="cti-home-heading"><h2 id="home-areas-title">Ambientes CTI Conecta</h2></div>
            <ExpansionLinks items={[
              { title: "Study", href: "#estudos", detail: "Biblioteca, especialidades e progresso de estudo." },
              { title: "Plantão", href: "#plantao", detail: "Anotações, cálculos, comunicação e checklists." },
              { title: "Simulator", href: "#simular", detail: "Casos fictícios e treinamento interativo." },
            ]} />
          </section>
          <section aria-labelledby="home-quick-title">
            <div className="cti-home-heading">
              <h2 id="home-quick-title">Acessos rápidos</h2>
              <a href="#biblioteca">Biblioteca <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="cti-home-quick-grid">
              {quickLinks.map((link) => <QuickAccessCard key={link.href} {...link}
                onOpen={link.href === "#calculadora" ? () => onCalculator("math") : undefined} />)}
            </div>
          </section>
          <section aria-labelledby="home-featured-title">
            <div className="cti-home-heading">
              <h2 id="home-featured-title">Conteúdos em destaque</h2>
              <a href="#modulos">Ver módulos <ArrowRight size={15} aria-hidden="true" /></a>
            </div>
            <div className="cti-home-modules" tabIndex={0} aria-label="Módulos em destaque">
              {featured.map((module) => <ModuleCard key={module.href} {...module} />)}
            </div>
          </section>
        </div>
        <div className="cti-home-aside">
          <ProgressCard />
          <SavedContents />
          <a className="cti-home-visitor home-visitor-folder" href={"#pdf/" + visitorFolder.id}>
            <span className="cti-home-quick-icon" data-tone="ruby"><HeartHandshake size={21} aria-hidden="true" /></span>
            <span><strong>Acolher também é cuidar</strong><small>Folder para visitantes e acompanhantes</small></span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
          <a className="cti-home-shortcut" href="#primeiro-dia"><Stethoscope size={19} aria-hidden="true" /> Checklist do primeiro plantão <ArrowRight size={16} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  );
}
