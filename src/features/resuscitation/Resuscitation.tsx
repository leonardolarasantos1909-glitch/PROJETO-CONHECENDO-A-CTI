import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ArrowLeft,
  ArrowUpRight,
  BookOpen,
  ClipboardCheck,
  History,
  Pill,
  Plus,
} from "lucide-react";
import { cartRoute, cartTitle } from "../crash-cart/cart-data";
import {
  ampouleLabel,
  currentSession,
  duration,
  eventDescription,
  isAmpouleCount,
  record,
  rememberSession,
  report,
  summary,
  type EventKind,
  type RcpEvent,
  type Session,
} from "./session";
import "./resuscitation.css";

const historyKey = "cti-rcp-history-v1";
const consultLinks = [
  { title: "Estudar PCR e emergências", href: "#rcp/estudos", Icon: BookOpen },
  { title: "Ritmos cardíacos e monitor simulado", href: "#cardio/arritmias", Icon: Activity },
  { title: "Medicamentos para estudo de PCR", href: `${cartRoute}/medicamentos`, Icon: Pill },
  { title: cartTitle, href: cartRoute, Icon: ClipboardCheck },
  { title: "Checklist do carrinho", href: `${cartRoute}/checklist`, Icon: ClipboardCheck },
];
const medicines = [
  "Adrenalina",
  "Amiodarona",
  "Lidocaína",
  "Sulfato de magnésio",
];
const eventKinds: EventKind[] = [
  "departure",
  "arrival",
  "pause",
  "resume",
  "cycle",
  "shock",
  "medicine",
  "end",
];
const correctableKinds: EventKind[] = ["cycle", "shock", "medicine"];
const clock = (ms: number) => duration(ms).replace(/^0(?=\d:)/, "");

function readHistory(): Session[] {
  try {
    const data = JSON.parse(localStorage.getItem(historyKey) ?? "[]");
    return Array.isArray(data)
      ? data
          .filter(
            (s) =>
              typeof s?.id === "string" &&
              Array.isArray(s.events) &&
              s.events.length > 0 &&
              s.events.every(
                (e: RcpEvent) =>
                  e &&
                  eventKinds.includes(e.kind) &&
                  Number.isFinite(e.at) &&
                  (e.label === undefined || typeof e.label === "string") &&
                  (e.ampoules === undefined ||
                    (e.kind === "medicine" && isAmpouleCount(e.ampoules))),
              ),
          )
          .slice(-30)
      : [];
  } catch {
    return [];
  }
}

function Timeline({ session }: { session: Session }) {
  return (
    <details className="rcp-disclosure rcp-timeline">
      <summary>Ver linha do tempo ({session.events.length})</summary>
      <ol className="rcp-event-list">
        {session.events.map((event, index) => (
          <li key={index}>
            <time dateTime={new Date(event.at).toISOString()}>
              {new Date(event.at).toLocaleTimeString("pt-BR")}
            </time>{" "}
            {eventDescription(event, index === 0 && event.kind === "arrival")}
          </li>
        ))}
      </ol>
    </details>
  );
}

export default function Resuscitation() {
  const [session, setSession] = useState<Session>(currentSession);
  const [history, setHistory] = useState(readHistory);
  const [now, setNow] = useState(Date.now);
  const [cycle, setCycle] = useState("120");
  const [medicine, setMedicine] = useState("");
  const [quantity, setQuantity] = useState("");
  const [showMedicineForm, setShowMedicineForm] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [storage, setStorage] = useState("");
  const [sound, setSound] = useState(false);
  const [reportText, setReportText] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const information = useRef<HTMLHeadingElement>(null);
  const medicineInput = useRef<HTMLInputElement>(null);
  const audio = useRef<AudioContext | null>(null);
  const alerted = useRef(false);

  const recentEvents = [...session.events].reverse();
  const arrived = session.events.some((event) => event.kind === "arrival");
  const ended = session.events.at(-1)?.kind === "end";
  const started = session.events.length > 0;
  const traveling = started && !arrived && !ended;
  const live = arrived && !ended;
  const active =
    live &&
    recentEvents.find((event) =>
      ["arrival", "pause", "resume"].includes(event.kind),
    )?.kind !== "pause";
  const lastCycle = recentEvents.find((event) => event.kind === "cycle");
  const correction = recentEvents.find((event) =>
    correctableKinds.includes(event.kind),
  );
  const stats = summary(session, now);
  const cycleSeconds = Number(cycle);
  const validCycle =
    Number.isInteger(cycleSeconds) &&
    cycleSeconds >= 10 &&
    cycleSeconds <= 3600;
  const timeLeft = Math.max(0, cycleSeconds * 1000 - stats.compressionInCycle);
  const validQuantity = quantity === "" || isAmpouleCount(Number(quantity));

  useEffect(() => rememberSession(session), [session]);
  useEffect(() => {
    if (!started || ended) return;
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [started, ended]);
  useEffect(
    () => () => {
      void audio.current?.close();
    },
    [],
  );
  useEffect(() => {
    alerted.current = false;
  }, [session.id, lastCycle, cycleSeconds]);
  useEffect(() => {
    const context = audio.current;
    if (
      !active ||
      !validCycle ||
      timeLeft !== 0 ||
      alerted.current ||
      !sound ||
      context?.state !== "running"
    )
      return;

    alerted.current = true;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    gain.gain.value = 0.12;
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start();
    oscillator.stop(context.currentTime + 0.4);
  }, [active, cycleSeconds, lastCycle, sound, timeLeft, validCycle]);
  useEffect(() => {
    if (showMedicineForm) medicineInput.current?.focus();
  }, [showMedicineForm]);

  function add(kind: EventKind, label?: string, ampoules?: number) {
    const at = Date.now();
    const next = record(session, kind, at, label, ampoules);
    setSession(next);
    setNow(at);
    if (kind === "end") {
      const updated = [...history, next].slice(-30);
      setHistory(updated);
      try {
        localStorage.setItem(historyKey, JSON.stringify(updated));
        setStorage("Histórico salvo neste navegador.");
      } catch {
        setStorage(
          "Armazenamento indisponível. Exporte o relatório antes de sair.",
        );
      }
    }
  }

  function download(s: Session) {
    const text = report(s);
    setReportText(text);
    const href = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    );
    const a = document.createElement("a");
    a.href = href;
    a.download = `rcp-${s.id}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  function focusSection(element: HTMLHeadingElement | null) {
    element?.scrollIntoView({ block: "start" });
    element?.focus({ preventScroll: true });
  }

  return (
    <section className="rcp-page">
      <header className="rcp-header">
        <a className="rcp-home" href="#inicio">
          <ArrowLeft size={20} aria-hidden="true" /> Início
        </a>
        <h1 ref={heading} tabIndex={-1}>
          RCP
        </h1>
        <button
          type="button"
          className="rcp-info-link"
          onClick={() => focusSection(information.current)}
        >
          Informações
        </button>
      </header>

      {!started && (
        <div className="rcp-idle">
          <button
            type="button"
            className="rcp-start-circle"
            onClick={() => add("departure")}
          >
            <span>
              Iniciar
              <br />
              deslocamento
            </span>
          </button>
          <button
            type="button"
            className="rcp-primary rcp-direct"
            onClick={() => add("arrival")}
          >
            Já estou no local — iniciar compressões
          </button>
        </div>
      )}

      {traveling && (
        <div className="rcp-travel">
          <div className="rcp-travel-clock">
            <span>Tempo de deslocamento</span>
            <strong>{clock(stats.travel)}</strong>
          </div>
          <button
            type="button"
            className="rcp-arrival-circle"
            aria-label="Cheguei — iniciar compressões"
            onClick={() => add("arrival")}
          >
            <strong>Cheguei</strong>
            <span>
              Iniciar
              <br />
              compressões
            </span>
          </button>
          <button
            type="button"
            className="rcp-link rcp-end-travel"
            onClick={() => add("end")}
          >
            Encerrar deslocamento
          </button>
        </div>
      )}

      {live && (
        <div className="rcp-live">
          <div className="rcp-live-summary">
            <p>
              RCP <strong>{clock(stats.after)}</strong>
            </p>
            <p title="Fração de compressão torácica">
              FCT estimada{" "}
              <strong>{stats.after ? Math.round(stats.fraction) : 100}%</strong>
            </p>
          </div>
          <div className="rcp-metrics">
            <div className="rcp-metric">
              <span>Tempo restante do ciclo</span>
              <strong>
                {validCycle ? clock(Math.ceil(timeLeft / 1000) * 1000) : "–:––"}
              </strong>
            </div>
            <div className="rcp-metric">
              <span>Ciclos marcados</span>
              <strong>{stats.cycles}</strong>
              <button
                type="button"
                className="rcp-metric-action"
                onClick={() => add("cycle")}
              >
                <Plus aria-hidden="true" /> <span>Próximo ciclo</span>
              </button>
            </div>
            <div className="rcp-metric">
              <span>Choques registrados</span>
              <strong>{stats.shocks}</strong>
              <button
                type="button"
                className="rcp-metric-action"
                onClick={() => add("shock")}
              >
                <Plus aria-hidden="true" /> <span>Registrar choque</span>
              </button>
            </div>
          </div>
          <button
            type="button"
            className="rcp-primary rcp-pause"
            onClick={() => add(active ? "pause" : "resume")}
          >
            {active ? "Pausar compressões" : "Retomar compressões"}
          </button>

          <section className="rcp-medicines">
            <h2>Medicamentos</h2>
            <div className="rcp-medicine-grid">
              {medicines.map((name) => {
                const count = stats.medicines[name] ?? 0;
                return (
                  <button
                    type="button"
                    className="rcp-medicine-card"
                    key={name}
                    onClick={() => add("medicine", name, 1)}
                  >
                    <span className="rcp-medicine-name">
                      <span>
                        {name === "Sulfato de magnésio" ? (
                          <>
                            Sulfato de
                            <br />
                            magnésio
                          </>
                        ) : (
                          name
                        )}
                      </span>
                      <span
                        className="rcp-medicine-badge"
                        aria-label={ampouleLabel(stats.ampoules[name] ?? 0)}
                      >
                        {stats.ampoules[name] ?? 0}
                      </span>
                    </span>
                    <span className="rcp-medicine-records">
                      {count} {count === 1 ? "registro" : "registros"}
                    </span>
                    <span className="rcp-medicine-action">
                      <Plus aria-hidden="true" /> 1 ampola
                    </span>
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              className="rcp-link rcp-other-medicine"
              aria-expanded={showMedicineForm}
              aria-controls="rcp-medicine-form"
              onClick={() => setShowMedicineForm(!showMedicineForm)}
            >
              Registrar outra quantidade ou medicamento
            </button>
            <form
              id="rcp-medicine-form"
              className="rcp-form"
              hidden={!showMedicineForm}
              onSubmit={(event) => {
                event.preventDefault();
                if (!medicine.trim() || !validQuantity) return;
                const label =
                  medicines.find(
                    (name) =>
                      name.toLowerCase() === medicine.trim().toLowerCase(),
                  ) ?? medicine.trim();
                add(
                  "medicine",
                  label,
                  quantity === "" ? undefined : Number(quantity),
                );
                setMedicine("");
                setQuantity("");
              }}
            >
              <label>
                Medicamento registrado
                <input
                  ref={medicineInput}
                  list="rcp-medicine-names"
                  value={medicine}
                  maxLength={80}
                  required
                  onChange={(event) => setMedicine(event.target.value)}
                />
                <datalist id="rcp-medicine-names">
                  {medicines.map((name) => (
                    <option key={name} value={name} />
                  ))}
                </datalist>
              </label>
              <label>
                Quantidade de ampolas (opcional)
                <input
                  type="number"
                  min="1"
                  step="1"
                  value={quantity}
                  onChange={(event) => setQuantity(event.target.value)}
                />
              </label>
              <button
                className="rcp-primary"
                disabled={!medicine.trim() || !validQuantity}
              >
                Registrar administração
              </button>
            </form>
          </section>

          <details className="rcp-disclosure rcp-other-events">
            <summary>Outros eventos e correções</summary>
            <div className="rcp-content">
              <p>
                Compressões {clock(stats.compression)} · Pausas{" "}
                {clock(stats.pause)}
              </p>
              {Object.entries(stats.medicines)
                .filter(([name]) => !medicines.includes(name))
                .map(([name, count]) => (
                  <button
                    type="button"
                    className="rcp-link"
                    key={name}
                    onClick={() => add("medicine", name)}
                  >
                    {name} ({count}) · registrar novamente
                  </button>
                ))}
              <button
                type="button"
                className="rcp-link"
                disabled={!correction}
                onClick={() =>
                  setSession({
                    ...session,
                    events: session.events.filter(
                      (event) => event !== correction,
                    ),
                  })
                }
              >
                Desfazer último registro de ciclo, choque ou medicamento
              </button>
            </div>
          </details>

          <Timeline session={session} />
          <button
            type="button"
            className="rcp-primary rcp-end-session"
            onClick={() => add("end")}
          >
            Encerrar sessão
          </button>
        </div>
      )}

      {ended && (
        <section className="rcp-content">
          <h2>Sessão encerrada</h2>
          <p>
            Deslocamento {clock(stats.travel)} · Compressões{" "}
            {clock(stats.compression)} · Pausas {clock(stats.pause)}
          </p>
          <Timeline session={session} />
          <div className="rcp-actions">
            <button
              type="button"
              className="rcp-primary"
              onClick={() => download(session)}
            >
              Gerar relatório
            </button>
            <button
              type="button"
              className="rcp-link"
              onClick={() => {
                setSession({ id: crypto.randomUUID(), events: [] });
                setReportText("");
                setStorage("");
                setMedicine("");
                setQuantity("");
                setShowMedicineForm(false);
                focusSection(heading.current);
              }}
            >
              Iniciar nova RCP
            </button>
          </div>
        </section>
      )}

      {(!started || ended) && (
        <nav className="rcp-consult" aria-labelledby="rcp-consult-title">
          <h2 id="rcp-consult-title">Consulta de PCR</h2>
          <ul>
            {consultLinks.map(({ title, href, Icon }) => (
              <li key={href}>
                <a href={href}>
                  <span className="rcp-consult-icon"><Icon size={18} aria-hidden="true" /></span>
                  <span>{title}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      <section className="rcp-options">
        <h2 ref={information} tabIndex={-1}>
          Informações e opções
        </h2>
        <details className="rcp-disclosure">
          <summary>Registro manual · sem validação clínica</summary>
          <div className="rcp-content">
            <p>
              Registre os eventos da sessão sem informar identificadores de
              pacientes. A FCT estimada é a proporção do tempo de RCP registrada
              como compressões.
            </p>
            <p>
              Sessões em andamento ficam apenas na memória. Sessões encerradas
              são salvas localmente quando permitido.
            </p>
          </div>
        </details>

        <div className="rcp-tabs">
          <button
            type="button"
            className="rcp-tab rcp-tab-current"
            onClick={() => focusSection(heading.current)}
          >
            <Activity aria-hidden="true" />{" "}
            {started && !ended ? "Sessão em andamento" : "Sessão"}
          </button>
          {!traveling && (
            <button
              type="button"
              className="rcp-tab"
              aria-expanded={showHistory}
              aria-controls="rcp-history"
              onClick={() => setShowHistory(!showHistory)}
            >
              <History aria-hidden="true" /> Histórico ({history.length})
            </button>
          )}
        </div>
        {!traveling && (
          <div id="rcp-history" className="rcp-content" hidden={!showHistory}>
            {history.length === 0 ? (
              <p>Nenhuma sessão encerrada neste navegador.</p>
            ) : (
              <>
                {history.map((item) => (
                  <button
                    type="button"
                    className="rcp-link"
                    key={item.id}
                    onClick={() => download(item)}
                  >
                    Relatório de{" "}
                    {new Date(item.events[0].at).toLocaleString("pt-BR")}
                  </button>
                ))}
                <button
                  type="button"
                  className="rcp-link"
                  onClick={() => {
                    try {
                      localStorage.removeItem(historyKey);
                      setHistory([]);
                      setStorage("Histórico apagado neste navegador.");
                    } catch {
                      setStorage("Não foi possível apagar o armazenamento.");
                    }
                  }}
                >
                  Apagar histórico de RCP
                </button>
              </>
            )}
          </div>
        )}

        {!traveling && (
          <>
            <details className="rcp-disclosure">
              <summary>Ajustar duração do ciclo</summary>
              <div className="rcp-form">
                <label>
                  Duração do ciclo (segundos)
                  <input
                    type="number"
                    min="10"
                    max="3600"
                    value={cycle}
                    onChange={(event) => setCycle(event.target.value)}
                  />
                </label>
                {!validCycle && (
                  <p role="alert">
                    Use um intervalo de 10 a 3600 segundos para o aviso.
                  </p>
                )}
                <button
                  type="button"
                  className="rcp-link"
                  disabled={sound}
                  onClick={async () => {
                    try {
                      audio.current ??= new AudioContext();
                      await audio.current.resume();
                      setSound(true);
                    } catch {
                      setSound(false);
                    }
                  }}
                >
                  {sound ? "Áudio autorizado" : "Autorizar aviso sonoro"}
                </button>
                <p>
                  O aviso depende da execução do navegador e do áudio
                  autorizado.
                </p>
              </div>
            </details>
            <details className="rcp-disclosure">
              <summary>Sobre os registros de medicamentos</summary>
              <div className="rcp-content">
                <p>
                  Os atalhos registram ampolas já administradas. A quantidade
                  serve apenas para o registro manual, sem indicação de dose ou
                  concentração.
                </p>
              </div>
            </details>
          </>
        )}
        {storage && (
          <p className="rcp-status" role="status">
            {storage}
          </p>
        )}
        {reportText && (
          <pre className="rcp-report" tabIndex={0}>
            {reportText}
          </pre>
        )}
      </section>
    </section>
  );
}
