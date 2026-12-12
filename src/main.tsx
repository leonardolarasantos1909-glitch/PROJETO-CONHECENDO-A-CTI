import React, { Suspense, lazy, useEffect, useRef, useState } from "react";
import { HashRouter, useLocation } from "react-router-dom";
import InstallHint from "./InstallHint";
import { createRoot } from "react-dom/client";
import {
  HeartPulse,
  HeartHandshake,
  Brain,
  House,
  BookOpen,
  ArrowUpRight,
  ArrowRight,
  ArrowLeft,
  Stethoscope,
  Activity,
  ClipboardList,
  ShieldCheck,
  ShieldPlus,
  FilePenLine,
  GraduationCap,
  Library,
  Check,
  ChevronRight,
  Download,
  X,
  Info,
  WifiOff,
  Monitor,
  Wind,
  Syringe,
  ClipboardCheck,
  Languages,
  Bookmark,
  Waypoints,
} from "lucide-react";
import {
  modules,
  sources,
  questions,
  scoreAnswers,
  type Topic,
} from "./content";
import { PdfMaterials, MaterialsShortcut } from "./PdfMaterials";
import { visitorFolder } from "./materials";
import { InstallInstructions } from "./MobileInstructions";
import { ApostilaMaterials, RelatedApostilas } from "./ApostilaMaterials";
const ScalesHub = lazy(() => import("./features/scale-assessment/ScalesHub"));
import { assessmentRoute } from "./features/scale-assessment/assessment-route";
import { FirstDayChecklist, Glossary } from "./StarterTools";
import {
  FavoriteButton,
  FavoritesPage,
  FavoritesProvider,
  LearningShortcuts,
} from "./Favorites";
import { topicFavoriteId, topicHref, topicSlug } from "./favorites";
import { legacyGlossaryFavorites } from "./hospital-glossary";
import { clearLearningStorage } from "./learning-storage";
const EquipmentIllustration = lazy(() => import("./EquipmentIllustration"));
const CaseStudies = lazy(() => import("./CaseStudies"));
const PavGuide = lazy(() => import("./PavGuide"));
import { pavTopic } from "./pav";
import HomeSearch from "./HomeSearch";
import { findAppPdf } from "./pdf-catalog";
import { cartRoute, cartTitle } from "./features/crash-cart/cart-data";
import {
  pathologyDictionaryHref,
  pathologyDictionaryRoute,
  pathologyDictionaryTitle,
} from "./features/knowledge/pathology-dictionary";
import "./style.css";
import "./connect.css";
import { V2Home } from "./features/v2/V2Home";
import { V2Navigation } from "./features/v2/V2Navigation";
import { V2ThemeProvider, useV2Theme } from "./features/v2/theme";
import { V2AccountProvider } from "./features/v2/account";
import {
  V2StudyProvider,
  StudyCompletion,
  useV2Study,
} from "./features/v2/study";
import { PwaStatus } from "./features/v2/PwaStatus";
import "./features/v2/app-shell.css";
const V2Studies = lazy(() =>
  import("./features/v2/V2Studies").then((m) => ({ default: m.V2Studies })),
);
const V2Evolution = lazy(() =>
  import("./features/v2/V2Evolution").then((m) => ({ default: m.V2Evolution })),
);
const V2Files = lazy(() =>
  import("./features/v2/V2Files").then((m) => ({ default: m.V2Files })),
);
const V2Profile = lazy(() =>
  import("./features/v2/V2Profile").then((m) => ({ default: m.V2Profile })),
);
const V2Search = lazy(() => import("./features/v2/V2Search"));
const EmergencyStudy = lazy(() => import("./features/v2/EmergencyStudy"));
const VascularGuide = lazy(() => import("./features/vascular/VascularGuide"));
const ProjectQr = lazy(() => import("./ProjectQr"));
const Calculator = lazy(() => import("./features/calculator/Calculator"));
const Resuscitation = lazy(
  () => import("./features/resuscitation/Resuscitation"),
);
const Clinical = lazy(() =>
  import("./features/knowledge/Knowledge").then((m) => ({
    default: m.Clinical,
  })),
);
const Dilution = lazy(() => import("./features/knowledge/Dilution"));
const Integration = lazy(() =>
  import("./features/knowledge/Knowledge").then((m) => ({
    default: m.Integration,
  })),
);
const VirtualCti = lazy(() =>
  import("./features/knowledge/Knowledge").then((m) => ({
    default: m.VirtualCti,
  })),
);
const BookReader = lazy(() => import("./BookReader"));
const PdfReader = lazy(() => import("./PdfReader"));
const NeuroGuide = lazy(() => import("./features/neuro/NeuroGuide"));
const CardioGuide = lazy(() => import("./features/cardio/CardioGuide"));
const Area3Guide = lazy(() => import("./features/area3/Area3Guide"));
const CrashCart = lazy(() => import("./features/crash-cart/CrashCart"));
const specialties = ["neuro", "cardio", "area-3"];
const icons = [
  HeartPulse,
  ClipboardList,
  Activity,
  Stethoscope,
  ShieldCheck,
  FilePenLine,
  GraduationCap,
  Library,
  Brain,
  HeartPulse,
  ShieldPlus,
  Waypoints,
];
type InstallEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};
function readVisited(): string[] {
  try {
    const value = JSON.parse(localStorage.getItem("cti-visited") || "[]");
    return Array.isArray(value)
      ? value.filter(
          (v: unknown) =>
            typeof v === "string" && modules.some((m) => m.id === v),
        )
      : [];
  } catch {
    return [];
  }
}
function App() {
  const study = useV2Study();
  const { theme, setTheme } = useV2Theme();
  const locationState = useLocation();
  const routePath =
    locationState.pathname.replace(/^\//, "") + locationState.search ||
    "inicio";
  const [, setRoutePath] = useState(routePath);
  const [calculator, setCalculator] = useState<string | null>(null);
  const [routeBase, routeQuery] = routePath.split("?");
  const [requestedRoute, target, item, resource] = routeBase.split("/");
  const route = ["dicionario-de-patologias", "dicionario-de-doencas"].includes(
    requestedRoute,
  )
    ? pathologyDictionaryRoute
    : requestedRoute;
  const isRcpRoute = route === "rcp";
  const isLiveRcp = isRcpRoute && !target;
  const routeParams = new URLSearchParams(routeQuery);
  const initialQuery = routeParams.get("q") ?? undefined;
  const [clearStatus, setClearStatus] = useState("");
  const [query, setQuery] = useState("");
  const [visited, setVisited] = useState(readVisited);
  const [detail, setDetail] = useState<Topic | null>(null);
  const [install, setInstall] = useState<InstallEvent | null>(null);
  const [offline, setOffline] = useState(!navigator.onLine);
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const handler = () => {
      setRoutePath(location.hash.slice(1) || "inicio");
      setDetail(null);
      setQuery("");
      window.scrollTo(0, 0);
    };
    const before = (e: Event) => {
      e.preventDefault();
      setInstall(e as InstallEvent);
    };
    const net = () => setOffline(!navigator.onLine);
    window.addEventListener("hashchange", handler);
    window.addEventListener("beforeinstallprompt", before);
    window.addEventListener("online", net);
    window.addEventListener("offline", net);
    return () => {
      window.removeEventListener("hashchange", handler);
      window.removeEventListener("beforeinstallprompt", before);
      window.removeEventListener("online", net);
      window.removeEventListener("offline", net);
    };
  }, []);
  useEffect(() => {
    if (modules.some((m) => m.id === route))
      setVisited((previous) => {
        const next = [...new Set([...previous, route])];
        try {
          localStorage.setItem("cti-visited", JSON.stringify(next));
        } catch {}
        return next;
      });
    const heading =
      route === "modulos"
        ? document.querySelector<HTMLHeadingElement>(".home-search h2")
        : title.current;
    heading?.focus({ preventScroll: true });
  }, [routePath]);
  useEffect(() => {
    const current = modules.find((m) => m.id === route);
    setDetail(
      route === "escalas"
        ? null
        : (current?.topics.find((t) => topicSlug(t.title) === target) ?? null),
    );
  }, [routePath]);
  useEffect(() => {
    if (route !== "biblioteca" || !target) return;
    const card = document.getElementById(`material-${target}`);
    if (!card) return;
    const frame = requestAnimationFrame(() => {
      card.scrollIntoView({ block: "start", behavior: "auto" });
      card.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [routePath]);
  useEffect(() => {
    document
      .querySelector<HTMLDetailsElement>(".top-menu")
      ?.removeAttribute("open");
    try {
      localStorage.removeItem("cti-profile");
    } catch {}
    document.body.classList.toggle(
      "reading-mode",
      ["pdf", "caderno"].includes(route),
    );
    return () => document.body.classList.remove("reading-mode");
  }, [route]);
  const module = modules.find((m) => m.id === route);
  const pdfMaterial = findAppPdf(target);
  const toolLabels: Record<string, string> = Object.assign(
    Object.create(null),
    {
      [pathologyDictionaryRoute]: pathologyDictionaryTitle,
      "primeiro-dia": "Checklist do primeiro dia",
      glossario: "Siglário",
      favoritos: "Meus favoritos",
      "isolamento-contato": "Isolamento de Contato",
      estudos: "Estudos",
      avaliacao: "Minha evolução",
      evolucao: "Minha evolução",
      arquivos: "Arquivos",
      perfil: "Perfil",
      pesquisa: "Pesquisa global",
      calculadora: "Calculadora de enfermagem",
    },
  );
  const scaleFavorite = (id: string) => {
    const i = ["eva", "bps", "painad", "rass", "glasgow"].indexOf(id);
    const t = modules.find((m) => m.id === "escalas")?.topics[i];
    return t ? (
      <FavoriteButton id={topicFavoriteId("escalas", t.title)} />
    ) : null;
  };
  const resetLearning = async () => {
    const cleared = clearLearningStorage();
    setVisited([]);
    try {
      await study.clearLocal();
      if (!cleared)
        throw new Error(
          "O navegador bloqueou a limpeza de alguns dados locais.",
        );
      setClearStatus("Dados de aprendizado apagados neste navegador.");
    } catch (error) {
      setClearStatus("O navegador não permitiu apagar todos os dados salvos.");
      throw error;
    }
  };
  useEffect(() => {
    if (detail) study.observe(topicHref(route, detail.title), detail.title);
  }, [detail, route]);
  return (
    <>
      <a
        className="v2-skip"
        href="#conteudo-principal"
        onClick={(event) => {
          event.preventDefault();
          document.getElementById("conteudo-principal")?.focus();
        }}
      >
        Pular para o conteúdo
      </a>
      <aside className="sidebar">
        <a className="brand" href="#inicio">
          <span className="brand-symbol">
            <img src="/icon.svg" alt="" width="43" height="43" />
          </span>
          <span>
            CTI
            <span className="brand-line">
              Conecta<span className="brand-dot">.</span>
            </span>
          </span>
        </a>
        <div className="sidebar-caption">APRENDER, ACOLHER E CUIDAR</div>
        <nav aria-label="Navegação de módulos">
          <a className={route === "inicio" ? "active" : ""} href="#inicio">
            <House size={19} />
            Visão geral
          </a>
          <a
            className={
              module && route !== "biblioteca" && route !== "escalas"
                ? "active"
                : ""
            }
            href="#modulos"
          >
            <BookOpen size={19} />
            Módulos de aprendizado
            <span className="nav-count">{modules.length}</span>
          </a>
          <a href="#estudos">
            <BookOpen size={19} /> Central de estudos
          </a>
          <a className={route === "escalas" ? "active" : ""} href="#escalas">
            <Activity size={19} />
            Escalas clínicas
          </a>
          <a
            className={
              route === "biblioteca" || route === "caderno" || route === "pdf"
                ? "active"
                : ""
            }
            href="#biblioteca"
          >
            <Library size={19} />
            Biblioteca científica
          </a>
          <a className={route === "projeto" ? "active" : ""} href="#projeto">
            <Info size={19} />
            Sobre o projeto
          </a>
          <a
            className={route === pathologyDictionaryRoute ? "active" : ""}
            href={pathologyDictionaryHref}
          >
            <Stethoscope size={19} />
            {pathologyDictionaryTitle}
          </a>
          <a href="#diluicao">
            <Syringe size={19} />
            Diluição
          </a>
          <a href="#integracao">
            <ClipboardCheck size={19} />
            Integração
          </a>
          <a href="#cti-virtual">
            <Monitor size={19} />
            CTI virtual
          </a>
          <a className={isRcpRoute ? "active" : ""} href="#rcp">
            <HeartPulse size={19} />
            Registro de RCP
          </a>
          <div className="tools-caption">FERRAMENTAS DE ESTUDO</div>
          <a
            className={route === "primeiro-dia" ? "active" : ""}
            href="#primeiro-dia"
          >
            <ClipboardCheck size={19} />
            Meu primeiro dia
          </a>
          <a
            className={route === "glossario" ? "active" : ""}
            href="#glossario"
          >
            <Languages size={19} />
            Siglário
          </a>
          <a
            className={route === "favoritos" ? "active" : ""}
            href="#favoritos"
          >
            <Bookmark size={19} />
            Meus favoritos
          </a>
        </nav>
        <div className="sidebar-bottom">
          <div className="student-icon">
            <GraduationCap />
          </div>
          <strong>Aprender para cuidar melhor.</strong>
          <p>Um passo de cada vez, com conhecimento e segurança.</p>
          <span className="pilot-dot" /> Projeto-piloto educativo
        </div>
        <div className="sidebar-footer">PBL · ENFERMAGEM INTENSIVA</div>
      </aside>
      <div
        className={`page v2-page${isLiveRcp ? " rcp-shell" : ""}${route === "inicio" ? " v2-home-page" : ""}`}
      >
        <header className="topbar">
          <a href="#inicio" className="compact-brand">
            CTI Conecta
          </a>
          <div>
            <details className="top-menu">
              <summary>Menu</summary>
              <nav>
                <a href="#modulos">Módulos</a>
                <a href="#estudos">Estudos</a>
                <a href="#escalas">Escalas clínicas</a>
                <a href="#diluicao">Diluição</a>
                <a href="#projeto">Sobre o projeto</a>
                <a href={pathologyDictionaryHref}>{pathologyDictionaryTitle}</a>
                <a href="#biblioteca">Biblioteca</a>
                <a href="#glossario">Siglário</a>
                <a href="#primeiro-dia">Primeiro dia</a>
                <a href="#integracao">Integração</a>
                <a href="#cti-virtual">CTI virtual</a>
                <a href="#favoritos">Favoritos</a>
                <a href="#rcp">Registro de RCP</a>
              </nav>
            </details>
            <button className="secondary" onClick={() => setCalculator("math")}>
              Calculadora
            </button>
            <span className="badge">
              <span /> Protótipo educativo
            </span>
            <span className="avatar">
              <Stethoscope size={19} />
            </span>
          </div>
        </header>
        <main
          id="conteudo-principal"
          tabIndex={-1}
          className={isLiveRcp ? "rcp-main" : undefined}
        >
          <div className="breadcrumb">
            <a href="#inicio">Início</a>
            {route !== "inicio" && (
              <>
                <ChevronRight size={14} />
                <span>
                  {module?.title ||
                    toolLabels[route] ||
                    (route === "projeto"
                      ? "Sobre o projeto"
                      : route === "caderno"
                        ? "Caderno digital"
                        : route === "pdf"
                          ? "Documento em PDF"
                          : "Módulos")}
                </span>
              </>
            )}
          </div>
          {offline && (
            <div role="status" className="notice">
              <WifiOff size={18} /> Você está offline. Conteúdos salvos neste
              dispositivo continuam disponíveis. A versão salva pode estar
              desatualizada. Fontes externas e arquivos da conta precisam de
              conexão.
            </div>
          )}
          <PwaStatus available={!isLiveRcp} />
          <Suspense
            fallback={
              <div className="v2-loading" role="status">
                Carregando conteúdo…
              </div>
            }
          >
            {route === "inicio" || route === "modulos" ? (
              <>
                {route === "inicio" && !query.trim() && (
                  <V2Home onCalculator={setCalculator} />
                )}
                <HomeSearch query={query} onQueryChange={setQuery} />
                {!query.trim() && (
                  <>
                    {route === "inicio" && (
                      <a
                        className="materials-shortcut home-visitor-folder"
                        href={`#pdf/${visitorFolder.id}`}
                      >
                        <span className="pdf-icon" aria-hidden="true">
                          <HeartHandshake size={23} />
                        </span>
                        <span>
                          <strong>{visitorFolder.title}</strong>
                          <span>
                            Folder para familiares e visitantes do CTI
                          </span>
                        </span>
                        <ArrowRight size={20} aria-hidden="true" />
                      </a>
                    )}
                    {route === "modulos" && (
                      <section className="connect-intro">
                        <h1 ref={title} tabIndex={-1}>
                          CTI Conecta
                        </h1>
                        <p>Conectando conhecimento ao cuidado intensivo.</p>
                        <span>
                          Aprender, acolher e cuidar. Para estagiários e novos
                          colaboradores.
                        </span>
                      </section>
                    )}
                    <section
                      className="connect-shortcuts"
                      aria-label="Consulta rápida"
                    >
                      <a href={pathologyDictionaryHref}>
                        <strong>{pathologyDictionaryTitle}</strong>
                        <span>
                          Consulte os temas e as categorias disponíveis
                        </span>
                      </a>
                      <a href="#integracao">
                        <strong>Integração</strong>
                        <span>Seu checklist de acolhimento</span>
                      </a>
                      <a href="#cti-virtual">
                        <strong>CTI virtual</strong>
                        <span>Explore equipamentos e rotinas</span>
                      </a>
                      <a href="#diluicao">
                        <strong>Diluição</strong>
                        <span>Consulta de medicamentos e apresentações</span>
                      </a>
                      <a href={cartRoute}>
                        <strong>{cartTitle}</strong>
                        <span>Inventário, checklist e treinamento</span>
                      </a>
                      <a href="#isolamento-contato">
                        <strong>Isolamento de Contato</strong>
                        <span>EPIs, cuidados e cartaz</span>
                      </a>
                    </section>
                    <LearningShortcuts />
                    <section className="module-section">
                      <div className="section-heading">
                        <div>
                          <span className="eyebrow">EXPLORE E APRENDA</span>
                          <h2>Módulos de aprendizado</h2>
                          <p>
                            Conteúdos essenciais para uma experiência de estágio
                            mais segura.
                          </p>
                        </div>
                      </div>
                      <div className="module-grid">
                        {(route === "inicio"
                          ? [
                              ...modules.filter(({ id }) =>
                                specialties.includes(id),
                              ),
                              ...modules.filter(
                                ({ id }) => !specialties.includes(id),
                              ),
                            ]
                          : modules
                        ).map((m) => {
                          const index = modules.indexOf(m),
                            Icon = icons[index];
                          return (
                            <article className="module-tile" key={m.id}>
                              <a className="module-card" href={`#${m.id}`}>
                                <div className="card-top">
                                  <span
                                    className={`module-icon color-${index}`}
                                  >
                                    <Icon size={25} />
                                  </span>
                                  <span className="module-number">
                                    {visited.includes(m.id) ? (
                                      <Check size={16} />
                                    ) : (
                                      String(index + 1).padStart(2, "0")
                                    )}
                                  </span>
                                </div>
                                <h3>{m.title}</h3>
                                <p>{m.description}</p>
                                <div className="card-bottom">
                                  <span>{m.label}</span>
                                  <ArrowUpRight size={18} />
                                </div>
                              </a>
                              {m.id === "escalas" && (
                                <a
                                  className="button module-assessment-link"
                                  href={assessmentRoute}
                                >
                                  Avaliar paciente{" "}
                                  <ArrowRight size={16} aria-hidden="true" />
                                </a>
                              )}
                              <FavoriteButton id={`module.${m.id}`} />
                            </article>
                          );
                        })}
                      </div>
                      <MaterialsShortcut />
                      <div className="learning-tip">
                        <span className="tip-icon">
                          <Stethoscope />
                        </span>
                        <div>
                          <strong>O cuidado começa com uma boa base.</strong>
                          <p>
                            Explore, tire dúvidas com seu preceptor e transforme
                            conhecimento em cuidado.
                          </p>
                        </div>
                        <span className="tip-decoration">+</span>
                      </div>
                    </section>
                  </>
                )}
              </>
            ) : route === "estudos" ? (
              <V2Studies />
            ) : route === "evolucao" || route === "avaliacao" ? (
              <V2Evolution />
            ) : route === "arquivos" ? (
              <V2Files
                query={initialQuery}
                initialItem={routeParams.get("item") ?? undefined}
              />
            ) : route === "perfil" ? (
              <V2Profile
                view={routeParams.get("view") ?? undefined}
                syncStatus={study.syncStatus}
                theme={theme}
                onTheme={setTheme}
                onClearLocal={resetLearning}
              />
            ) : route === "pesquisa" ? (
              <V2Search query={query} onQueryChange={setQuery} />
            ) : route === "calculadora" ? (
              <section className="panel v2-tool-launch">
                <h1 className="page-title" ref={title} tabIndex={-1}>
                  Calculadora de enfermagem
                </h1>
                <p>
                  Abra a ferramenta para conferir valores e unidades nas
                  operações disponíveis.
                </p>
                <button
                  className="button"
                  type="button"
                  onClick={() => setCalculator(target || "math")}
                >
                  Abrir calculadora
                </button>
              </section>
            ) : isRcpRoute && target === "estudos" ? (
              <EmergencyStudy />
            ) : [
                pathologyDictionaryRoute,
                "diluicao",
                "integracao",
                "cti-virtual",
                "isolamento-contato",
                "rcp",
              ].includes(route) ? (
              <Suspense fallback={<p role="status">Carregando ferramenta…</p>}>
                {route === pathologyDictionaryRoute ? (
                  <Clinical />
                ) : route === "diluicao" ? (
                  <Dilution key={initialQuery} initialQuery={initialQuery} />
                ) : route === "integracao" ? (
                  <Integration />
                ) : route === "cti-virtual" ? (
                  <VirtualCti />
                ) : route === "isolamento-contato" ? (
                  <>
                    <h1 ref={title} tabIndex={-1} className="page-title">
                      Isolamento de Contato
                    </h1>
                    <Area3Guide
                      section="precaucoes"
                      item="contato"
                      reference={null}
                      openCalculator={setCalculator}
                    />
                  </>
                ) : target === "carrinho" ? (
                  <CrashCart
                    section={item}
                    item={resource}
                    compartment={routeParams.get("compartimento") ?? undefined}
                  />
                ) : (
                  <Resuscitation />
                )}
              </Suspense>
            ) : module ? (
              <>
                <a className="back" href="#modulos">
                  <ArrowLeft size={16} /> Todos os módulos
                </a>
                <div className="eyebrow">
                  MÓDULO {String(modules.indexOf(module) + 1).padStart(2, "0")}{" "}
                  · CONTEÚDO DEMONSTRATIVO
                </div>
                <div className="module-heading-row">
                  <h1 ref={title} tabIndex={-1} className="page-title">
                    {module.title}
                  </h1>
                  <FavoriteButton id={`module.${module.id}`} />
                </div>
                <p className="page-description">{module.description}</p>
                {route === "acolhimento" && (
                  <div className="tool-actions">
                    <a className="button" href="#primeiro-dia">
                      Abrir checklist do primeiro dia{" "}
                      <ClipboardCheck size={17} />
                    </a>
                    <a className="secondary" href={`#pdf/${visitorFolder.id}`}>
                      {visitorFolder.title} <ArrowUpRight size={16} />
                    </a>
                  </div>
                )}
                {route === "neuro" ? (
                  <Suspense
                    fallback={<p role="status">Carregando CTI Neuro…</p>}
                  >
                    <NeuroGuide
                      section={target}
                      reference={routeParams.get("ref")}
                    />
                  </Suspense>
                ) : route === "cardio" ? (
                  <Suspense
                    fallback={<p role="status">Carregando CTI Cardio…</p>}
                  >
                    <CardioGuide
                      section={target}
                      reference={routeParams.get("ref")}
                    />
                  </Suspense>
                ) : route === "area-3" ? (
                  <Suspense
                    fallback={<p role="status">Carregando CTI Área 3…</p>}
                  >
                    <Area3Guide
                      section={target}
                      item={item}
                      query={initialQuery}
                      reference={routeParams.get("ref")}
                      openCalculator={setCalculator}
                    />
                  </Suspense>
                ) : route === "acessos-vasculares" ? (
                  <Suspense
                    fallback={
                      <p role="status">Carregando Acessos Vasculares…</p>
                    }
                  >
                    <VascularGuide
                      section={target}
                      item={item}
                      query={initialQuery}
                      reference={routeParams.get("ref")}
                    />
                  </Suspense>
                ) : route === "escalas" ? (
                  <>
                    <Suspense
                      fallback={
                        <p role="status">Carregando escalas clínicas…</p>
                      }
                    >
                      <ScalesHub
                        target={target}
                        item={item}
                        renderFavorite={scaleFavorite}
                      />
                    </Suspense>
                    {target !== "avaliar" &&
                      target !== "avaliacao-completa" && (
                        <>
                          <RelatedApostilas moduleId={route} />
                          <a className="button" href="#quiz">
                            Praticar com casos simulados{" "}
                            <ArrowRight size={16} />
                          </a>
                        </>
                      )}
                  </>
                ) : route === "quiz" ? (
                  <>
                    <CaseStudies initialCase={target} />
                    <h2 className="scales-extra-heading">Quiz de revisão</h2>
                    <Quiz />
                  </>
                ) : route === "biblioteca" ? (
                  <>
                    <PdfMaterials />
                    <ApostilaMaterials />
                    <h2 className="sources-heading">Fontes de consulta</h2>
                    <p className="library-intro">
                      Portais de consulta para aprofundamento. Os links não
                      significam validação deste protótipo. Cada conteúdo
                      precisa de revisão técnica e bibliográfica antes do uso no
                      estágio.
                    </p>
                    <div className="topic-grid">
                      {sources.map((s) => (
                        <a
                          key={s.url}
                          className="topic-card source"
                          href={s.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Library />
                          <h2>{s.title}</h2>
                          <p>{s.description}</p>
                          <span>
                            Consultar fonte oficial <ArrowUpRight size={16} />
                          </span>
                        </a>
                      ))}
                    </div>
                    <div className="panel">
                      <h2>Controle de revisão</h2>
                      <p>
                        Todos os módulos: revisão técnica e validação de
                        referências pendentes. Data da revisão clínica: não
                        realizada. Responsável técnico: a definir.
                      </p>
                      <p>
                        Os módulos trazem introduções educativas. A calculadora
                        auxilia operações e não valida condutas. Os cadernos
                        anexados incluem quadros de escalas e suas referências.
                      </p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="topic-grid">
                      {module.topics.map((t, i) => (
                        <article className="topic-tile" key={t.title}>
                          <button
                            className="topic-card"
                            onClick={() => setDetail(t)}
                          >
                            {route === "equipamentos" ? (
                              <span className="equipment-art">
                                {i === 1 || i === 5 || i === 6 ? (
                                  <Wind />
                                ) : i === 2 || i === 3 ? (
                                  <Syringe />
                                ) : (
                                  <Monitor />
                                )}
                              </span>
                            ) : (
                              <span className="topic-index">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                            )}
                            <h2>{t.title}</h2>
                            <p>{t.purpose}</p>
                            <span>
                              Explorar conteúdo <ArrowRight size={16} />
                            </span>
                          </button>
                          <FavoriteButton
                            id={topicFavoriteId(route, t.title)}
                          />
                        </article>
                      ))}
                    </div>
                    <RelatedApostilas moduleId={route} />
                    <div className="panel">
                      <strong>Revisão clínica: pendente</strong>
                      <p>
                        Material demonstrativo. Consulte a{" "}
                        <a href="#biblioteca">biblioteca científica</a> e valide
                        o conteúdo com os responsáveis pelo estágio.
                      </p>
                    </div>
                  </>
                )}
              </>
            ) : toolLabels[route] ? (
              <>
                <div className="eyebrow">FERRAMENTAS DE ESTUDO</div>
                <h1 ref={title} tabIndex={-1} className="page-title">
                  {toolLabels[route]}
                </h1>
                <nav className="tools-nav" aria-label="Ferramentas de estudo">
                  <a
                    href="#primeiro-dia"
                    aria-current={route === "primeiro-dia" ? "page" : undefined}
                  >
                    <ClipboardCheck size={17} />
                    Primeiro dia
                  </a>
                  <a
                    href="#glossario"
                    aria-current={route === "glossario" ? "page" : undefined}
                  >
                    <Languages size={17} />
                    Siglário
                  </a>
                  <a
                    href="#favoritos"
                    aria-current={route === "favoritos" ? "page" : undefined}
                  >
                    <Bookmark size={17} />
                    Favoritos
                  </a>
                </nav>
                {route === "primeiro-dia" ? (
                  <>
                    <FavoriteButton id="tool.primeiro-dia" />
                    <FirstDayChecklist />
                  </>
                ) : route === "glossario" ? (
                  <>
                    <FavoriteButton id="tool.glossario" />
                    <Glossary
                      initialTerm={
                        Object.hasOwn(legacyGlossaryFavorites, `term.${target}`)
                          ? legacyGlossaryFavorites[`term.${target}`].replace(
                              /^term\./,
                              "",
                            )
                          : target
                      }
                      initialQuery={initialQuery}
                      initialSpecialty={
                        routeParams.get("especialidade") ?? undefined
                      }
                      renderFavorite={(id) => (
                        <FavoriteButton id={`term.${id}`} />
                      )}
                    />
                  </>
                ) : (
                  <FavoritesPage />
                )}
              </>
            ) : route === "caderno" ? (
              <>
                <a className="back" href="#biblioteca">
                  <ArrowLeft size={16} /> Voltar à Biblioteca
                </a>
                <div className="eyebrow">LEITURA DIGITAL</div>
                <h1 ref={title} tabIndex={-1} className="page-title">
                  Caderno CTI Adulto
                </h1>
                <p className="page-description">
                  Uma página por vez. Deslize para os lados ou use os botões
                  para continuar a leitura.
                </p>
                <FavoriteButton id="tool.caderno" />
                <Suspense fallback={<p role="status">Preparando o leitor…</p>}>
                  <BookReader />
                </Suspense>
              </>
            ) : route === "pdf" && pdfMaterial ? (
              <Suspense
                fallback={
                  <div className="panel">
                    <a className="back" href={`#biblioteca/${pdfMaterial.id}`}>
                      <ArrowLeft size={16} /> Voltar à biblioteca
                    </a>
                    <a className="back" href="#inicio">
                      <House size={16} /> Início
                    </a>
                    <p role="status">Preparando acesso ao documento…</p>
                  </div>
                }
              >
                <PdfReader
                  key={pdfMaterial.id}
                  material={pdfMaterial}
                  initialPage={new URLSearchParams(routeQuery).get("page")}
                />
              </Suspense>
            ) : route === "projeto" ? (
              <>
                <div className="eyebrow">APRENDIZAGEM BASEADA EM PROBLEMAS</div>
                <h1 ref={title} tabIndex={-1} className="page-title">
                  Conhecimento que aproxima.
                </h1>
                <p className="page-description">
                  Um projeto PBL para acolher quem está começando na terapia
                  intensiva.
                </p>
                <div className="panel">
                  <h2>Sobre o CTI Conecta</h2>
                  <p>
                    Plataforma educativa para estagiários e novos colaboradores
                    de enfermagem em CTI Adulto. Aprender, acolher e cuidar. A
                    proposta foi concebida no contexto de um projeto de
                    estudantes durante o estágio no Hospital Moinhos de Vento,
                    em Porto Alegre/RS.
                  </p>
                  <p>
                    Este aplicativo não representa uma publicação oficial ou
                    conteúdo validado pelo hospital. Não utiliza sua identidade
                    visual ou logotipo institucional.
                  </p>
                  <ProjectQr />
                  <h2>Construção e revisão</h2>
                  <p>
                    Autores: a definir.
                    <br />
                    Orientadores: a definir.
                    <br />
                    Responsáveis pela revisão clínica: a definir.
                    <br />
                    Data de revisão clínica: pendente.
                  </p>
                  <h2>Privacidade</h2>
                  <p>
                    Em modo visitante, os dados de estudo ficam neste navegador.
                    Quando configurada, uma conta pode sincronizar informações
                    de estudo e a biblioteca pessoal. Avaliações de escalas e o
                    registro de RCP permanecem separados da conta. Consulte a
                    política no <a href="#perfil?view=privacidade">Perfil</a>.
                  </p>
                  <button
                    className="secondary"
                    onClick={() => void resetLearning().catch(() => {})}
                  >
                    Apagar dados locais de aprendizado
                  </button>
                  {clearStatus && (
                    <p role="status" className="project-clear-status">
                      {clearStatus}
                    </p>
                  )}
                  <h2>Adicionar à tela inicial</h2>
                  <InstallInstructions />
                  {install && (
                    <button
                      className="button"
                      onClick={async () => {
                        await install.prompt();
                        await install.userChoice;
                        setInstall(null);
                      }}
                    >
                      <Download size={18} /> Instalar aplicativo
                    </button>
                  )}
                  <p>
                    A publicação em outra conta gera um novo endereço. O QR Code
                    antigo aponta para a hospedagem anterior; um novo QR deve
                    ser gerado e conferido após a publicação.
                  </p>
                </div>
              </>
            ) : (
              <div className="panel">
                <h1 ref={title} tabIndex={-1}>
                  Página não encontrada
                </h1>
                <a href="#inicio">Voltar ao início</a>
              </div>
            )}
          </Suspense>
          <StudyCompletion href={`#${routeBase}`} />
          <footer>
            <a href="#projeto">Como instalar no iPhone e Android</a>
            <div>
              <HeartPulse size={18} />
              <strong>CTI Conecta</strong>
              <span>Aprender. Acolher. Cuidar.</span>
            </div>
            <p>
              Conteúdo educativo e demonstrativo. Não substitui protocolos
              institucionais ou supervisão do enfermeiro.
            </p>
            <span>Projeto-piloto PBL · Revisão clínica pendente</span>
          </footer>
        </main>
      </div>
      <V2Navigation route={route} />
      <InstallHint />
      {calculator && (
        <Suspense fallback={<p role="status">Abrindo calculadora…</p>}>
          <Calculator
            key={calculator}
            initialKind={calculator}
            close={() => setCalculator(null)}
          />
        </Suspense>
      )}
      {detail && (
        <Detail
          topic={detail}
          moduleId={route}
          close={() => {
            setDetail(null);
            study.observe(`#${route}`);
          }}
        />
      )}
    </>
  );
}
function Detail({
  topic,
  moduleId,
  close,
}: {
  topic: Topic;
  moduleId: string;
  close: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement;
    element?.showModal();
    return () => {
      if (element?.open) element.close();
      if (opener instanceof HTMLElement && opener.isConnected)
        opener.focus({ preventScroll: true });
    };
  }, []);
  return (
    <dialog
      ref={dialog}
      onCancel={(event) => {
        event.preventDefault();
        close();
      }}
      onClick={(e) => {
        if (e.target === dialog.current) close();
      }}
      aria-labelledby="detail-title"
    >
      <div className="dialog-top">
        <span className="eyebrow">GUIA EDUCATIVO · DEMONSTRAÇÃO</span>
        <button
          className="icon-button"
          onClick={close}
          aria-label="Fechar conteúdo"
        >
          <X />
        </button>
      </div>
      <h2 id="detail-title">{topic.title}</h2>
      <div className="detail-favorite">
        <FavoriteButton id={topicFavoriteId(moduleId, topic.title)} />
      </div>
      <StudyCompletion href={topicHref(moduleId, topic.title)} />
      <EquipmentIllustration moduleId={moduleId} topicTitle={topic.title} />
      <h3>Finalidade e contexto</h3>
      <p>{topic.purpose}</p>
      <h3>Cuidados e atuação do técnico</h3>
      <p>{topic.care}</p>
      <div className="review-note">
        <ShieldCheck />
        <div>
          <strong>Atenção à segurança</strong>
          <p>{topic.risk}</p>
        </div>
      </div>
      {moduleId === "rotinas" && topic.title === pavTopic.title && <PavGuide />}
      <p className="muted">
        Revisão técnica pendente · Data de revisão clínica: não realizada.
      </p>
      <a href="#biblioteca" onClick={close}>
        Consultar fontes na biblioteca <ArrowUpRight size={14} />
      </a>
    </dialog>
  );
}
function Quiz() {
  const { recordQuiz } = useV2Study();
  const [subject, setSubject] = useState("Todos");
  const [answers, setAnswers] = useState<number[]>([]);
  const [index, setIndex] = useState(0);
  const items = questions.filter(
    (q) => subject === "Todos" || q.subject === subject,
  );
  const q = items[index];
  const finished = index >= items.length;
  const answered = answers[index] !== undefined;
  const reset = () => {
    setAnswers([]);
    setIndex(0);
  };
  return (
    <section className="quiz panel">
      <p className="quiz-intro">
        Banco com <strong>{questions.length} questões de revisão</strong>.
        Escolha um assunto ou pratique todos os temas e leia a explicação após
        cada resposta.
      </p>
      <label className="filter">
        Escolha um assunto{" "}
        <select
          value={subject}
          onChange={(e) => {
            setSubject(e.target.value);
            reset();
          }}
        >
          {["Todos", ...new Set(questions.map((q) => q.subject))].map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      {finished ? (
        <div role="status" className="quiz-result">
          <span className="module-icon">
            <GraduationCap size={35} />
          </span>
          <h2>Uma nova etapa no seu aprendizado.</h2>
          <p>
            Você acertou{" "}
            <strong>
              {scoreAnswers(items, answers)} de {items.length}
            </strong>{" "}
            questões.
          </p>
          <p>
            Continue explorando os módulos e leve suas dúvidas ao preceptor.
            Este resultado não certifica competência clínica.
          </p>
          <button className="button" onClick={reset}>
            Refazer quiz <ArrowRight size={17} />
          </button>
        </div>
      ) : (
        <>
          <div className="quiz-meta">
            <span>
              QUESTÃO {index + 1} DE {items.length}
            </span>
            <span>{q.subject}</span>
          </div>
          <div className="progress-track">
            <span style={{ width: `${(index / items.length) * 100}%` }} />
          </div>
          <h2>{q.text}</h2>
          <fieldset disabled={answered}>
            <legend className="sr-only">Selecione uma resposta</legend>
            {q.options.map((option, i) => (
              <button
                key={option}
                className={`answer ${answered ? (i === q.answer ? "correct" : i === answers[index] ? "incorrect" : "") : ""}`}
                onClick={() => {
                  recordQuiz(i === q.answer);
                  setAnswers([...answers, i]);
                }}
              >
                <b>{String.fromCharCode(65 + i)}</b>
                {option}
                {answered && i === q.answer && <Check size={18} />}
              </button>
            ))}
          </fieldset>
          {answered && (
            <div role="status" className="feedback">
              <strong>
                {answers[index] === q.answer
                  ? "Resposta correta."
                  : "Vamos aprender com essa resposta."}
              </strong>
              <p>{q.explanation}</p>
              <button className="button" onClick={() => setIndex(index + 1)}>
                {index === items.length - 1
                  ? "Ver resultado"
                  : "Próxima questão"}
                <ArrowRight size={17} />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
}
if (location.pathname !== "/" && !location.hash) {
  history.replaceState(
    null,
    "",
    `/#${location.pathname.slice(1)}${location.search}`,
  );
}
createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <HashRouter>
      <V2AccountProvider>
        <V2StudyProvider>
          <V2ThemeProvider>
            <FavoritesProvider>
              <Suspense
                fallback={
                  <div className="v2-loading" role="status">
                    Carregando CTI Conecta…
                  </div>
                }
              >
                <App />
              </Suspense>
            </FavoritesProvider>
          </V2ThemeProvider>
        </V2StudyProvider>
      </V2AccountProvider>
    </HashRouter>
  </React.StrictMode>,
);
