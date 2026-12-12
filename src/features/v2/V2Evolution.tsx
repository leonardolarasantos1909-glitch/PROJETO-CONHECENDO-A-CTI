import { useEffect, useState, type FormEvent } from "react";
import { useLocation } from "react-router-dom";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, History, NotebookPen, RefreshCw, Target, Bell } from "lucide-react";
import { useV2Account } from "./account";
import { dayOf } from "./study-records";
import { useV2Study, type StudyGoals } from "./study";
import "./v2-study.css";

const navigation = [
  ["resumo", "Evolução", Target],
  ["historico", "Histórico", History],
  ["metas", "Minhas metas", CheckCircle2],
  ["anotacoes", "Anotações", NotebookPen],
  ["sincronizacao", "Sincronização", RefreshCw],
  ["avisos", "Avisos", Bell],
] as const;

function formatDuration(seconds: number) {
  if (seconds < 60) return `${seconds} s`;
  const minutes = Math.floor(seconds / 60);
  return minutes < 60 ? `${minutes} min` : `${Math.floor(minutes / 60)} h ${minutes % 60} min`;
}

function formatDate(timestamp: number) {
  return timestamp > 0 ? new Intl.DateTimeFormat("pt-BR", { dateStyle: "short", timeStyle: "short" }).format(timestamp) : "Data indisponível";
}

function Bars({ label, items, duration = true }: { label: string; items: { label: string; value: number }[]; duration?: boolean }) {
  const maximum = Math.max(1, ...items.map(({ value }) => value));
  return (
    <section className="v2-study-card v2-study-group" aria-label={label}>
      <h2>{label}</h2>
      {items.some(({ value }) => value > 0) ? <div className="v2-study-bars">{items.map(({ label, value }) => <div key={label}><span>{label}</span><progress aria-label={label} value={value} max={maximum} /><strong>{duration ? formatDuration(value) : value}</strong></div>)}</div> : <p>Os dados aparecem conforme você registra atividades de estudo.</p>}
    </section>
  );
}

function EvolutionSummary() {
  const study = useV2Study();
  const indicators = [
    ["Tempo total de estudo", formatDuration(study.totalSeconds)],
    ["Nesta semana", formatDuration(study.weeklySeconds)],
    ["Neste mês", formatDuration(study.monthlySeconds)],
    ["Módulos iniciados", study.moduleCount],
    ["Módulos concluídos", study.completedModules],
    ["Conteúdos acessados", study.recent.length],
    ["Questões respondidas", study.questions],
    ["Percentual de acertos", study.accuracy === null ? "—" : `${study.accuracy}%`],
    ["Sequência de dias de estudo", study.streak],
  ];
  const weekly = study.weeklyActivity.map(({ day, seconds }) => ({ label: day.slice(8) + "/" + day.slice(5, 7), value: seconds }));
  const monthly = study.monthlyActivity.reduce<{ label: string; value: number }[]>((groups, { day, seconds }, index) => {
    if (index % 5 === 0) groups.push({ label: day.slice(8) + "/" + day.slice(5, 7), value: 0 });
    groups[groups.length - 1].value += seconds;
    return groups;
  }, []);
  return <>
    <section className="v2-study-card v2-study-group"><h2>Seu progresso</h2><strong>{study.percent}%</strong><progress aria-label="Conteúdos concluídos" value={study.completed} max={study.total || 1} /><p>{study.completed} de {study.total} conteúdos marcados como concluídos. Um módulo é concluído quando todos os seus conteúdos cadastrados são marcados.</p><p>O tempo de estudo é registrado na tela ativa, até 30 segundos após cada interação. Os indicadores orientam o aprendizado.</p></section>
    <dl className="v2-study-grid v2-study-metrics">{indicators.map(([label, value]) => <div className="v2-study-card" key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
    <div className="v2-study-charts"><Bars label="Atividade dos últimos 7 dias" items={weekly} /><Bars label="Evolução dos últimos 30 dias" items={monthly} /><Bars label="Distribuição do tempo por área" items={study.categories.filter(({ seconds }) => seconds > 0).map(({ label, seconds }) => ({ label, value: seconds }))} /><Bars label="Desempenho em questões" duration={false} items={[{ label: "Certas", value: study.correct }, { label: "Outras respostas", value: study.questions - study.correct }]} /></div>
    <section className="v2-study-card v2-study-group"><h2>Progresso por categoria</h2><ul className="v2-study-list v2-study-by-category">{study.categories.map(({ label, total, completed }) => <li key={label}><span>{label}</span><progress aria-label={label} value={completed} max={total} /><strong>{completed} de {total}</strong></li>)}</ul></section>
  </>;
}

function HistoryView() {
  const { recent } = useV2Study();
  return <section className="v2-study-card v2-study-group"><h2>Histórico de estudos</h2>{recent.length ? <ul className="v2-study-list">{recent.map(({ href, title, category, lastVisited, seconds }) => <li key={href}><div><small>{category} · {formatDate(lastVisited)}</small><a href={href}>{title} <ArrowRight size={15} aria-hidden="true" /></a><p>{formatDuration(seconds)} de atividade registrada</p></div></li>)}</ul> : <p>Seus conteúdos de estudo mais recentes aparecem aqui após o primeiro acesso.</p>}</section>;
}

const goalFields = [
  ["dailyMinutes", "Minutos por dia", 1440],
  ["weeklyMinutes", "Minutos por semana", 10080],
  ["monthlyModules", "Módulos por mês", 100],
  ["weeklyQuestions", "Questões por semana", 10000],
] as const;

function Goals() {
  const study = useV2Study();
  const [draft, setDraft] = useState(study.goals);
  const [saved, setSaved] = useState(false);
  useEffect(() => { setDraft(study.goals); }, [study.goals.dailyMinutes, study.goals.weeklyMinutes, study.goals.monthlyModules, study.goals.weeklyQuestions, study.goals.reviewDate]);
  const checks = [study.dailyMinutes, Math.floor(study.weeklySeconds / 60), study.monthlyModules, study.weeklyQuizzes];
  const achieved = goalFields.filter(([key], index) => study.goals[key] > 0 && checks[index] >= study.goals[key]).length;
  function update<K extends keyof StudyGoals>(key: K, value: StudyGoals[K]) { setDraft((old) => ({ ...old, [key]: value })); setSaved(false); }
  function save(event: FormEvent) { event.preventDefault(); study.setGoals(draft); setSaved(true); }
  return <>
    <section className="v2-study-card v2-study-group"><h2>Metas de estudo</h2><p>Use zero para desativar uma meta. {achieved} metas atingidas no período.</p><form className="v2-study-form" onSubmit={save}>{goalFields.map(([key, label, max], index) => <label key={key}>{label}<input type="number" min="0" max={max} value={draft[key]} onChange={(event) => update(key, Number(event.currentTarget.value))} /><small>{checks[index]} realizados no período</small></label>)}<label>Data para próxima revisão<input type="date" value={draft.reviewDate} onChange={(event) => update("reviewDate", event.currentTarget.value)} /></label><button type="submit" className="button" disabled={!study.ready}>Salvar metas</button><p role="status">{saved ? "Metas salvas." : ""}</p></form></section>
    <section className="v2-study-card v2-study-group"><h2>Conquistas educacionais</h2><ul className="v2-study-list"><li><span>Primeiro módulo concluído</span><strong>{study.completedModules > 0 ? "Alcançada" : "Em andamento"}</strong></li><li><span>Sete dias seguidos de estudo</span><strong>{study.streak >= 7 ? "Alcançada nesta sequência" : "Em andamento"}</strong></li><li><span>Dez horas de estudo</span><strong>{study.totalSeconds >= 36_000 ? "Alcançada" : "Em andamento"}</strong></li></ul></section>
  </>;
}

function Notes() {
  const study = useV2Study();
  const [id, setId] = useState<string>();
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState("");
  const [remove, setRemove] = useState<string>();
  const reset = () => { setId(undefined); setTitle(""); setBody(""); setConsent(false); };
  function save(event: FormEvent) { event.preventDefault(); if (!consent || !body.trim() || !title.trim()) return; study.saveNote(title, body, id); reset(); setStatus("Anotação salva."); }
  return <>
    <section className="v2-study-card v2-study-group"><h2>Anotações de estudo</h2><p>Registre resumos educacionais. Evite nomes de pacientes, prontuários, prescrições identificáveis ou conteúdo institucional confidencial.</p><form className="v2-study-form" onSubmit={save}><label>Título<input maxLength={120} value={title} required onChange={(event) => setTitle(event.currentTarget.value)} /></label><label>Anotação<textarea rows={5} maxLength={6000} required value={body} onChange={(event) => setBody(event.currentTarget.value)} /></label><label className="v2-study-check"><input type="checkbox" checked={consent} required onChange={(event) => setConsent(event.currentTarget.checked)} /> Confirmo que o texto contém apenas conteúdo educacional autorizado.</label><div className="v2-study-actions"><button type="submit" className="button" disabled={!study.ready || !consent}>{id ? "Salvar alterações" : "Criar anotação"}</button>{id && <button type="button" className="secondary" onClick={reset}>Cancelar edição</button>}</div><p role="status">{status}</p></form></section>
    <section className="v2-study-card v2-study-group"><h2>Minhas anotações</h2>{study.notes.length ? <ul className="v2-study-list v2-study-notes">{study.notes.map((note) => <li key={note.id}><div><h3>{note.title}</h3><p>{note.body}</p><div className="v2-study-actions"><button type="button" className="secondary" onClick={() => { setId(note.id); setTitle(note.title); setBody(note.body); setConsent(false); setStatus("Editando anotação."); }}>Editar</button>{remove === note.id ? <><button type="button" className="button" onClick={() => { study.deleteNote(note.id); setRemove(undefined); if (id === note.id) reset(); setStatus("Anotação excluída."); }}>Excluir anotação</button><button type="button" className="secondary" onClick={() => setRemove(undefined)}>Cancelar</button></> : <button type="button" className="secondary" onClick={() => setRemove(note.id)}>Excluir</button>}</div></div></li>)}</ul> : <p>Você ainda não tem anotações de estudo.</p>}</section>
  </>;
}

function SyncView() {
  const study = useV2Study();
  const [consent, setConsent] = useState(false);
  const [notice, setNotice] = useState("");
  const [importing, setImporting] = useState(false);
  async function importRecords() {
    if (!consent || importing) return;
    setImporting(true);
    try { const count = await study.importGuest(); setNotice(`${count} registros de visitante importados para sua conta.`); setConsent(false); }
    catch { setNotice("O navegador impediu a leitura dos dados de visitante."); }
    finally { setImporting(false); }
  }
  return <section className="v2-study-card v2-study-group">
    <h2>Sincronização de estudos</h2><p role="status"><strong>{study.syncStatus}</strong>{study.lastSync > 0 ? ` · Última conferência em ${formatDate(study.lastSync)}` : ""}</p>
    {!study.durable && <p>O navegador impediu o armazenamento local. As alterações desta sessão podem ser perdidas se a página for fechada.</p>}
    {study.signedIn ? <>
      <button type="button" className="secondary" disabled={!study.ready || study.syncStatus === "Sincronizando" || study.syncStatus === "Offline"} onClick={() => void study.syncNow()}>Sincronizar agora</button>
      <details><summary>Importar meus estudos de visitante</summary><p>Confira se os dados locais pertencem a você. A importação acrescenta registros ausentes e preserva os que já existem na conta.</p><label className="v2-study-check"><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.currentTarget.checked)} /> Autorizo importar meus dados deste navegador.</label><button type="button" className="secondary" disabled={!consent || importing || !study.ready} onClick={() => void importRecords()}>{importing ? "Importando…" : "Importar dados de visitante"}</button><p role="status">{notice}</p></details>
    </> : <p>Você está usando o modo visitante. <a href="#perfil">Entre na conta</a> para sincronizar os estudos com outros dispositivos.</p>}
    {study.conflicts.length > 0 && <ul className="v2-study-list">{study.conflicts.map((row) => <li key={`${row.kind}/${row.key}`}><div><h3>Alteração em {row.kind === "note" ? "anotação" : row.kind === "completion" ? "conclusão de conteúdo" : row.kind === "favorite" ? "favorito" : row.kind === "goal" ? "metas" : "preferência"}</h3><details><summary>Comparar versões</summary><p>Dispositivo · {row.tombstone ? "Exclusão" : JSON.stringify(row.data)}</p><p>Conta · {row.conflict?.tombstone ? "Exclusão" : JSON.stringify(row.conflict?.data)}</p></details><div className="v2-study-actions"><button type="button" className="secondary" onClick={() => study.resolveConflict(row, "device")}>Usar versão do dispositivo</button><button type="button" className="secondary" onClick={() => study.resolveConflict(row, "account")}>Usar versão da conta</button></div></div></li>)}</ul>}
  </section>;
}

function Notices() {
  const { client } = useV2Account();
  const { goals, dailyMinutes, syncStatus } = useV2Study();
  const [announcements, setAnnouncements] = useState<{ id: string; title: string; body: string; published_at: string }[]>([]);
  const [noticeStatus, setNoticeStatus] = useState("");
  const due = goals.reviewDate && goals.reviewDate <= dayOf(Date.now());
  useEffect(() => {
    if (!client) return;
    const controller = new AbortController();
    const loadAnnouncements = async () => {
      setNoticeStatus("Consultando avisos publicados…");
      try {
        const { data, error } = await client.from("app_announcements")
          .select("id,title,body,published_at")
          .order("published_at", { ascending: false })
          .limit(30)
          .abortSignal(controller.signal);
        if (error) throw error;
        if (!controller.signal.aborted) setAnnouncements(data);
      } catch {
        if (!controller.signal.aborted) {
          setNoticeStatus("Não foi possível consultar os avisos publicados.");
        }
        return;
      }
      if (!controller.signal.aborted) setNoticeStatus("");
    };
    void loadAnnouncements();
    return () => controller.abort();
  }, [client]);

  return <section className="v2-study-card v2-study-group">
    <h2>Central de avisos</h2>
    {noticeStatus && <p role="status">{noticeStatus}</p>}
    <ul className="v2-study-list">
      {announcements.map(({ id, title, body, published_at }) => <li key={id}><div>
        <small>{formatDate(Date.parse(published_at))}</small>
        <h3>{title}</h3><p>{body}</p>
      </div></li>)}
      <li><div><h3>CTI Conecta 2.0</h3><p>Estudos, biblioteca pessoal e evolução reunidos na navegação principal.</p></div></li>
      {due && <li><div><h3>Revisão programada</h3><p>Há uma revisão prevista para hoje ou em atraso. <a href="#evolucao?view=metas">Ver metas</a></p></div></li>}
      {goals.dailyMinutes > 0 && <li><div><h3>Meta de hoje</h3><p>{dailyMinutes} de {goals.dailyMinutes} minutos de estudo registrados.</p></div></li>}
      <li><div><h3>Sincronização</h3><p>{syncStatus}</p></div></li>
    </ul>
  </section>;
}

export function V2Evolution() {
  const { search } = useLocation();
  const selected = new URLSearchParams(search).get("view");
  const view = navigation.some(([id]) => id === selected) ? selected : "resumo";
  return <section className="v2-study v2-study-group" aria-labelledby="evolucao-title">
    <a className="secondary v2-study-back" href="#estudos"><ArrowLeft size={16} aria-hidden="true" /> Estudos</a>
    <header className="v2-study-heading"><div><h1 id="evolucao-title">Minha evolução</h1><p>Atividades, metas e registros do seu aprendizado em terapia intensiva.</p></div><Clock size={23} aria-hidden="true" /></header>
    <nav className="v2-study-actions" aria-label="Painel de evolução">{navigation.map(([id, label, Icon]) => <a className="secondary" key={id} href={id === "resumo" ? "#evolucao" : `#evolucao?view=${id}`} aria-current={view === id ? "page" : undefined}><Icon size={16} aria-hidden="true" /> {label}</a>)}</nav>
    {view === "historico" ? <HistoryView /> : view === "metas" ? <Goals /> : view === "anotacoes" ? <Notes /> : view === "sincronizacao" ? <SyncView /> : view === "avisos" ? <Notices /> : <EvolutionSummary />}
  </section>;
}
