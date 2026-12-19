import { useId, useState } from "react";
import { hasPocketBookNoteIdentifier } from "../pocket-book/usePocketBookStudy";
import {
  accessFields, applyRevisions, careOptions, composeNote, eventFields, handoffFields, noteProblems,
  procedureFields, reviewNote, sbarFields, suppliedLines, systems, textFields, timeFields,
  type Fields, type FieldValues,
} from "./note-model";

export function StructuredFields({ fields, values, onChange }: {
  fields: Fields;
  values: FieldValues;
  onChange: (label: string, value: string) => void;
}) {
  return <div className="expansion-fields">{fields.map(({ label, options, type, multiline, hint }) => (
    <label key={label}>{label}
      {options
        ? <select value={values[label] ?? ""} onChange={(e) => onChange(label, e.currentTarget.value)}>
          <option value="">Não informado</option>{options.map((option) => <option key={option}>{option}</option>)}
        </select>
        : multiline
          ? <textarea rows={3} spellCheck={false} autoComplete="off" value={values[label] ?? ""} maxLength={600} onChange={(e) => onChange(label, e.currentTarget.value)} />
          : <input type={type === "decimal" ? "text" : (type ?? "text")} inputMode={type === "decimal" ? "decimal" : undefined}
            value={values[label] ?? ""} maxLength={250} spellCheck={false} autoComplete="off" onChange={(e) => onChange(label, e.currentTarget.value)} />}
      {hint && <small>{hint}</small>}
    </label>
  ))}</div>;
}

export function RecordOutput({ generated, problems = [] }: { generated: string; problems?: string[] }) {
  const [manual, setManual] = useState<string | null>(null);
  const [reviewedText, setReviewedText] = useState<string | null>(null);
  const [status, setStatus] = useState("");
  const value = manual ?? generated;
  const privateText = hasPocketBookNoteIdentifier(value);
  return <section className="expansion-card" aria-label="Prévia do registro">
    <h2>Prévia do registro</h2>
    {problems.length > 0 && <ul aria-label="Dados a conferir">{problems.map((message) => <li key={message}>{message}</li>)}</ul>}
    {manual === null
      ? <p className="expansion-output" aria-live="polite">{generated || "Preencha os campos observados no cenário fictício."}</p>
      : <label>Texto editado<textarea rows={8} spellCheck={false} autoComplete="off" maxLength={12000} value={manual} onChange={(e) => { setManual(e.currentTarget.value); setStatus(""); }} /></label>}
    <div className="expansion-actions">
      {manual === null
        ? <button className="secondary" type="button" disabled={!generated} onClick={() => setManual(generated)}>Editar texto</button>
        : <button className="secondary" type="button" onClick={() => { setManual(null); setReviewedText(null); }}>Voltar à prévia gerada</button>}
    </div>
    {privateText && <p className="expansion-alert" role="alert">Retire nomes, prontuários ou outros identificadores antes de copiar.</p>}
    <label className="expansion-option"><input type="checkbox" checked={Boolean(value && reviewedText === value)} disabled={!value || privateText || problems.length > 0}
      onChange={(e) => setReviewedText(e.currentTarget.checked ? value : null)} />
      Revisei o texto e confirmo que ele contém apenas dados fictícios.
    </label>
    <button className="button" type="button" disabled={!value || reviewedText !== value || privateText || problems.length > 0} onClick={() => {
      if (!navigator.clipboard) {
        setStatus("Use a seleção do texto para copiar.");
        return;
      }
      void navigator.clipboard.writeText(value).then(
        () => setStatus("Texto copiado."),
        () => setStatus("Use a seleção do texto para copiar."),
      );
    }}>Copiar texto</button>
    {status && <p role="status">{status}</p>}
  </section>;
}

type Note = { fields: FieldValues; accesses: FieldValues[]; care: string[] };
const emptyNote: Note = { fields: {}, accesses: [], care: [] };
function NoteEditor({ bySystem }: { bySystem: boolean }) {
  const [snapshots, setSnapshots] = useState<Note[]>([emptyNote]);
  const [outputRevision, resetOutput] = useState(0);
  const [section, setSection] = useState(systems[0].title);
  const note = snapshots.at(-1)!;
  const update = (next: Note) => setSnapshots((old) => [...old.slice(-29), next]);
  const change = (label: string, value: string) => update({ ...note, fields: { ...note.fields, [label]: value } });
  const visibleSystems = bySystem ? systems.filter(({ title }) => title === section) : systems;

  return <>
    <section className="expansion-card">
      <h2>Identificação temporal</h2>
      <StructuredFields fields={timeFields} values={note.fields} onChange={change} />
    </section>
    {bySystem && <label>Sistema a preencher<select value={section} onChange={(e) => setSection(e.currentTarget.value)}>
      {systems.map(({ title }) => <option key={title}>{title}</option>)}
    </select></label>}
    {visibleSystems.map(({ title, fields }) => <details key={title} className="expansion-card" open={bySystem ? true : undefined}>
      <summary className="expansion-summary">{title}</summary>
      <StructuredFields fields={fields} values={note.fields} onChange={change} />
    </details>)}
    <details className="expansion-card">
      <summary className="expansion-summary">Acessos vasculares</summary>
      {note.accesses.map((access, index) => <fieldset key={index}>
        <legend>Acesso {index + 1}</legend>
        <StructuredFields fields={accessFields} values={access} onChange={(label, value) => update({
          ...note, accesses: note.accesses.map((entry, position) => position === index ? { ...entry, [label]: value } : entry),
        })} />
        <p><button className="secondary" type="button" onClick={() => update({ ...note, accesses: note.accesses.filter((_, position) => position !== index) })}>Remover acesso {index + 1}</button></p>
      </fieldset>)}
      <button className="secondary" type="button" disabled={note.accesses.length >= 12}
        onClick={() => update({ ...note, accesses: [...note.accesses, {}] })}>Adicionar acesso</button>
    </details>
    <details className="expansion-card">
      <summary className="expansion-summary">Cuidados realizados</summary>
      <div className="expansion-fields">{careOptions.map((value) => <label key={value} className="expansion-option">
        <input type="checkbox" checked={note.care.includes(value)} onChange={(e) => update({
          ...note, care: e.currentTarget.checked ? [...note.care, value] : note.care.filter((entry) => entry !== value),
        })} />{value}
      </label>)}</div>
      <StructuredFields fields={textFields("Outros cuidados realizados")} values={note.fields} onChange={change} />
    </details>
    <details className="expansion-card">
      <summary className="expansion-summary">Intercorrências</summary>
      <StructuredFields fields={eventFields} values={note.fields} onChange={change} />
    </details>
    <div className="expansion-actions">
      <button className="secondary" type="button" onClick={() => { update(emptyNote); resetOutput((key) => key + 1); }}>Limpar formulário</button>
      <button className="secondary" type="button" disabled={snapshots.length < 2} onClick={() => { setSnapshots(snapshots.slice(0, -1)); resetOutput((key) => key + 1); }}>Desfazer alteração</button>
    </div>
    <RecordOutput key={outputRevision} generated={composeNote(note.fields, note.accesses, note.care)} problems={noteProblems(note.fields)} />
  </>;
}

export function StructuredRecord({ fields, title, event = false }: { fields: Fields; title: string; event?: boolean }) {
  const [values, setValues] = useState<FieldValues>({});
  const [revision, setRevision] = useState(0);
  const lines = suppliedLines(fields, values);
  const missing = [...(event ? ["Horário da intercorrência", "Dados objetivos", "Profissional comunicado"] : [])]
    .filter((label) => fields.some((field) => field.label === label) && !values[label]?.trim());
  return <>
    <section className="expansion-card">
      <h2>{title}</h2>
      <StructuredFields fields={fields} values={values} onChange={(label, value) => setValues({ ...values, [label]: value })} />
      <p><button className="secondary" type="button" onClick={() => { setValues({}); setRevision(revision + 1); }}>Limpar formulário</button></p>
      {lines.length > 0 && missing.length > 0 && <p>Dados a conferir, se disponíveis no cenário: {missing.join(", ")}.</p>}
    </section>
    <RecordOutput key={revision} generated={lines.join("\n")} />
  </>;
}

function Procedures() {
  const [selected, setSelected] = useState("Admissão");
  return <>
    <label>Procedimento<select value={selected} onChange={(e) => setSelected(e.currentTarget.value)}>
      {Object.keys(procedureFields).map((name) => <option key={name}>{name}</option>)}
    </select></label>
    <p className="expansion-alert">Registre os fatos do exercício. Confira atribuições, prescrição e protocolo com a equipe responsável.</p>
    <StructuredRecord key={selected} title={selected} fields={[...timeFields.slice(0, 2), ...procedureFields[selected], ...textFields("Cuidado efetivamente realizado", "Resposta e comunicação")]} />
  </>;
}

function Reviewer() {
  const [draft, setDraft] = useState("");
  const [accepted, setAccepted] = useState<Set<number>>(new Set());
  const id = useId();
  const { revisions, questions } = reviewNote(draft);
  return <>
    <section className="expansion-card">
      <h2>Revisão local</h2>
      <label>Anotação fictícia<textarea rows={6} spellCheck={false} autoComplete="off" maxLength={6000} value={draft} onChange={(event) => {
        setDraft(event.currentTarget.value); setAccepted(new Set());
      }} /></label>
      <p>A revisão sugere melhorias de escrita e aponta dados a esclarecer. Toda alteração depende da sua seleção.</p>
      {revisions.length > 0 && <fieldset><legend>Sugestões de escrita</legend>
        {revisions.map(({ start, source, suggestion, reason }) => <label key={start} className="expansion-option">
          <input type="checkbox" checked={accepted.has(start)} onChange={(event) => {
            const next = new Set(accepted);
            if (event.currentTarget.checked) next.add(start);
            else next.delete(start);
            setAccepted(next);
          }} /> <span>“{source}” → “{suggestion}” · {reason}</span>
        </label>)}
      </fieldset>}
      {questions.length > 0 && <section aria-labelledby={id}><h3 id={id}>Informações a esclarecer</h3><ul>{questions.map((question) => <li key={question}>{question}</li>)}</ul></section>}
      {draft.trim() && revisions.length === 0 && questions.length === 0 && <p>As regras locais não encontraram sugestões para este texto. Revise o registro antes de copiar.</p>}
    </section>
    <RecordOutput generated={applyRevisions(draft, revisions.filter(({ start }) => accepted.has(start)))} />
  </>;
}

const tabs = [
  ["", "Anotação completa"], ["sistemas", "Anotação por sistemas"], ["procedimentos", "Procedimentos"],
  ["intercorrencias", "Intercorrências"], ["revisor", "Revisor de anotações"], ["modelos", "Modelos de referência"],
  ["passagem", "Passagem de plantão"], ["treino", "Treinamento"],
] as const;

export function RecordCenter({ mode = "" }: { mode?: string }) {
  const active = tabs.find(([key]) => key === mode)?.[0] ?? "";
  return <>
    <nav className="expansion-links expansion-tabs" aria-label="Ferramentas de anotação">
      {tabs.map(([key, label]) => <a key={key} className="secondary" aria-current={active === key ? "page" : undefined}
        href={`#plantao/anotacoes${key ? "/" + key : ""}`}>{label}</a>)}
    </nav>
    <section className="expansion-card">
      <h2>Registros de enfermagem</h2>
      <p>A anotação descreve observações, cuidados realizados e comunicação. A evolução de enfermagem integra o Processo de Enfermagem e é atribuição do enfermeiro. Consulte os <a href="https://www.cofen.gov.br/resolucao-cofen-no-736-de-17-de-janeiro-de-2024/">critérios da Resolução Cofen nº 736/2024</a>.</p>
    </section>
    {active === "revisor" ? <Reviewer />
      : active === "procedimentos" ? <Procedures />
      : active === "intercorrencias" ? <StructuredRecord title="Registro de intercorrência" fields={eventFields} event />
      : active === "passagem" ? <StructuredRecord title="Passagem de plantão" fields={handoffFields} />
      : active === "modelos" || active === "treino"
        ? <section className="expansion-card"><h2>{active === "modelos" ? "Modelos didáticos" : "Treino de registro"}</h2>
          <p>Às 14h10 foi observada queda da saturação no monitor. O dado exibido era 88%. O enfermeiro foi comunicado às 14h11. O cenário ainda não fornece reavaliação.</p>
          <p>Use os horários e o dado observado. Separe o que já foi comunicado do que ainda precisa ser conferido.</p>
          <div className="expansion-links"><a className="secondary" href="#plantao/anotacoes/intercorrencias">Praticar o registro</a><a className="secondary" href="#registros">Laboratório e exemplos originais</a></div>
        </section>
        : <NoteEditor key={active} bySystem={active === "sistemas"} />}
  </>;
}
