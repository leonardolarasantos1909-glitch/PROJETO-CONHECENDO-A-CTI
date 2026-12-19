import { useMemo, useState, type FormEvent } from "react";
import { SpecialtyCases } from "../specialties/SpecialtyTraining";
import "../neuro/neuro.css";
import { intercorrenceCase } from "./intercurrence-cases";
import { gasometryCases, labCollection } from "./lab-practice";
import { FavoriteButton } from "../../Favorites";
import { normalizeSearch } from "../../search";
import { assessmentRoute } from "../scale-assessment/assessment-route";
import { numberInput } from "../calculator/calculations";
import { ExpansionLinks } from "./links";
import { StructuredRecord } from "./Records";
import { eventFields } from "./note-model";
import { convertInfusion, infusionUnits, type InfusionUnit, type StrengthUnit } from "./infusion";
import { events, labGroups, labSlug, sedativeGroups, vasoactiveGroups } from "./clinical-catalog";
import { drugSlug } from "../pharmacology/drugs";

const sccm = "https://www.sccm.org/clinical-resources/iculiberation-home";
const cofen = "https://www.cofen.gov.br/resolucao-cofen-no-736-de-17-de-janeiro-de-2024/";
const anvisa = "https://consultas.anvisa.gov.br/#/bulario/";
const format = new Intl.NumberFormat("pt-BR", { maximumSignificantDigits: 8 });

function MedicationLinks({ groups }: { groups: typeof sedativeGroups | typeof vasoactiveGroups }) {
  return <section className="expansion-card">
    <h2>Fichas farmacológicas</h2>
    <ExpansionLinks items={groups.flatMap(([category, drugs]) => drugs.map((name) => ({
      title: name, detail: category, href: `#farmacologia/${drugSlug(name)}`,
    })))} />
    <p>Um fármaco pode ter mais de um efeito. Bloqueio neuromuscular exige avaliação independente de hipnose, analgesia e ventilação.</p>
    <p className="expansion-reference">Confira a bula no <a href={anvisa}>Bulário da Anvisa</a> e os protocolos da instituição.</p>
  </section>;
}

function RassTarget() {
  const [actual, setActual] = useState("");
  const [low, setLow] = useState("");
  const [high, setHigh] = useState("");
  const choices = ["", "4", "3", "2", "1", "0", "-1", "-2", "-3", "-4", "-5"];
  const complete = Boolean(actual && low && high);
  const result = !complete ? "" : Number(low) > Number(high) ? "O limite inferior deve ser menor ou igual ao superior."
    : Number(actual) < Number(low) ? "RASS atual abaixo do intervalo informado."
      : Number(actual) > Number(high) ? "RASS atual acima do intervalo informado."
        : "RASS atual dentro do intervalo informado.";
  return <section className="expansion-card">
    <h2>RASS atual e meta informada</h2>
    <div className="expansion-fields">{([
      ["RASS atual", actual, setActual], ["Limite inferior da meta", low, setLow], ["Limite superior da meta", high, setHigh],
    ] as const).map(([label, value, setter]) => <label key={label}>{label}
      <select value={value} onChange={(e) => setter(e.currentTarget.value)}>
        {choices.map((entry) => <option key={entry} value={entry}>{!entry ? "Não informado" : Number(entry) > 0 ? "+" + entry : entry}</option>)}
      </select>
    </label>)}</div>
    {result && <p role="status">{result}</p>}
    <p>Informe a meta definida no cenário ou na prescrição. Este comparador não orienta titulação.</p>
    <a className="secondary" href={`${assessmentRoute}/rass`}>Abrir avaliação RASS</a>
  </section>;
}

function InfusionCalculator() {
  const [fields, setFields] = useState({
    from: "mL/h" as InfusionUnit, to: "mcg/kg/min" as InfusionUnit, rate: "", weight: "", strength: "", finalVolume: "", strengthUnit: "mg" as StrengthUnit, directConcentration: false,
  });
  const [result, setResult] = useState<ReturnType<typeof convertInfusion> | null>(null);
  const [error, setError] = useState("");
  function change<K extends keyof typeof fields>(key: K, value: (typeof fields)[K]) {
    setFields({ ...fields, [key]: value });
    setError("");
    setResult(null);
  }
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try { setResult(convertInfusion(fields)); setError(""); }
    catch (failure) { setError(failure instanceof Error ? failure.message : "Confira os dados informados."); setResult(null); }
  }
  const from = infusionUnits[fields.from];
  const to = infusionUnits[fields.to];
  const needStrength = from.dimension !== to.dimension && [from.dimension, to.dimension].includes("volume");
  return <form className="expansion-card" onSubmit={submit}>
    <h2>Cálculo dimensional de infusão</h2>
    <p>Preencha a taxa do cenário com sua unidade. O cálculo usa concentração e peso somente quando a conversão requer esses dados.</p>
    <div className="expansion-fields">
      <label>Taxa informada<input inputMode="decimal" value={fields.rate} onChange={(e) => change("rate", e.currentTarget.value)} /></label>
      {(["from", "to"] as const).map((key) => <label key={key}>{key === "from" ? "Unidade informada" : "Unidade de destino"}
        <select value={fields[key]} onChange={(e) => change(key, e.currentTarget.value as InfusionUnit)}>
          {Object.keys(infusionUnits).map((value) => <option key={value}>{value}</option>)}
        </select>
      </label>)}
      {from.perKg !== to.perKg && <label>Peso de referência (kg)<input inputMode="decimal" value={fields.weight} onChange={(e) => change("weight", e.currentTarget.value)} /></label>}
      {needStrength && <>
        <label className="expansion-option"><input type="checkbox" checked={fields.directConcentration} onChange={(e) => {
          setFields({ ...fields, strength: "", finalVolume: "", directConcentration: e.currentTarget.checked });
          setResult(null);
          setError("");
        }} /> Informar concentração por mL</label>
        <label>{fields.directConcentration ? "Concentração por mL" : "Quantidade de princípio ativo"}
          <input inputMode="decimal" value={fields.strength} onChange={(e) => change("strength", e.currentTarget.value)} />
        </label>
        <label>Unidade do princípio ativo<select value={fields.strengthUnit} onChange={(e) => change("strengthUnit", e.currentTarget.value as StrengthUnit)}>
          <option value="mg">{fields.directConcentration ? "mg/mL" : "mg"}</option>
          <option value="mcg">{fields.directConcentration ? "mcg/mL" : "mcg"}</option>
          <option value="unidades">{fields.directConcentration ? "unidades/mL" : "unidades"}</option>
        </select></label>
        {!fields.directConcentration && <label>Volume final da solução (mL)<input inputMode="decimal" value={fields.finalVolume} onChange={(e) => change("finalVolume", e.currentTarget.value)} /></label>}
      </>}
    </div>
    <p><button className="button" type="submit">Calcular conversão</button></p>
    {error && <p role="alert" className="expansion-alert">{error}</p>}
    {result && <section aria-label="Memória de cálculo" role="status">
      <h3>{format.format(result.value)} {fields.to}</h3>
      {result.concentration !== null && <p>{fields.directConcentration ? "Concentração informada, em unidade de referência" : "Concentração = quantidade ÷ volume final"} = {format.format(result.concentration)} {result.concentrationUnit}.</p>}
      <p>Taxa informada × fator de origem ÷ fator de destino = {fields.rate} × {format.format(result.multiplier)} ÷ {format.format(result.divider)}.</p>
      <small>Os fatores aplicados convertem tempo, massa, peso ou volume conforme as unidades selecionadas. Resultado apresentado com até oito algarismos significativos.</small>
    </section>}
  </form>;
}

function Padis() {
  return <>
    <ExpansionLinks items={[
      { title: "Dor", href: "#escalas", detail: "Compare EVA, BPS, PAINAD e a consulta do CPOT." },
      { title: "Agitação e sedação", href: "#plantao/sedoanalgesia", detail: "Avalie RASS e compare com a meta informada." },
      { title: "Delirium", href: `${assessmentRoute}/cam-icu`, detail: "Use a triagem com RASS e o instrumento CAM-ICU já disponível." },
    ]} />
    <section className="expansion-card"><h2>Imobilidade</h2><p>Discuta o nível atual, a segurança para mobilizar e o auxílio necessário com a equipe. Registre a atividade realizada e a tolerância observada.</p></section>
    <section className="expansion-card"><h2>Sono</h2><p>Observe interrupções, ruído e iluminação. Discuta como organizar cuidados noturnos e preservar o ciclo dia–noite de acordo com o plano.</p></section>
    <p className="expansion-reference"><a href={sccm}>SCCM · ICU Liberation</a> · Conteúdo educacional. Validação institucional pendente.</p>
  </>;
}

function Labs({ subpage }: { subpage?: string }) {
  const all = useMemo(() => labGroups.flatMap(([, exams]) => [...exams]), []);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(all.find(([name]) => labSlug(name) === subpage)?.[0] ?? "pH");
  const [input, setInput] = useState({ result: "", lower: "", upper: "", previous: "", unit: "" });
  const [outcome, setOutcome] = useState("");
  const [trend, setTrend] = useState<{ previous: number; current: number; unit: string }>();
  const search = normalizeSearch(query);
  const exams = all.filter(([name, alias]) => normalizeSearch(`${name} ${alias}`).includes(search));
  const exam = all.find(([name]) => name === selected)!;
  const category = labGroups.find(([, group]) => group.some(([name]) => name === selected))?.[0];
  function compare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      const value = numberInput(input.result);
      const min = numberInput(input.lower);
      const max = numberInput(input.upper);
      if (min > max) throw new Error("O limite inferior deve ser menor ou igual ao superior.");
      if (!input.unit.trim()) throw new Error("Informe a mesma unidade para os valores e o intervalo.");
      const range = value < min ? "abaixo" : value > max ? "acima" : "dentro";
      const previous = input.previous.trim() ? numberInput(input.previous) : null;
      const delta = previous === null ? null : value - previous;
      setTrend(previous === null ? undefined : { previous, current: value, unit: input.unit.trim() });
      setOutcome(`Valor ${range} do intervalo informado.${delta === null ? "" : ` Variação desde o valor anterior: ${format.format(delta)} ${input.unit.trim()}.`}`);
    } catch (error) { setTrend(undefined); setOutcome(error instanceof Error ? error.message : "Confira os campos."); }
  }
  return <>
    <section className="expansion-card">
      <label>Buscar exame<input type="search" value={query} onChange={(e) => setQuery(e.currentTarget.value)} /></label>
      <p role="status">{exams.length} exames encontrados</p>
      {labGroups.map(([category, list]) => {
        const matching = list.filter((entry) => exams.some(([name]) => name === entry[0]));
        return matching.length > 0 && <details key={category} open={Boolean(search) || undefined}><summary className="expansion-summary">{category}</summary>
          <div className="expansion-links">{matching.map(([name]) => <button type="button" className="secondary" key={name} aria-pressed={name === selected}
            onClick={() => { setSelected(name); setInput({ result: "", lower: "", upper: "", previous: "", unit: "" }); setOutcome(""); setTrend(undefined); }}>{name}</button>)}</div>
        </details>;
      })}
    </section>
    <section className="expansion-card" aria-label="Exame selecionado"><h2>{exam[0]}</h2>
      <FavoriteButton id={`section.expansion.exames.${labSlug(exam[0])}`} />
      <p>{exam[2]}</p>{category && <p><strong>Coleta e conferência</strong> {labCollection[category]}</p>}<p>Unidade comum: {exam[3]}. Confira o método, a unidade e o intervalo no laudo. Valores críticos dependem do fluxo institucional.</p>
      <ExpansionLinks items={[{ title: "Referências do Caderno de Bolso", href: "#caderno/4" }, { title: "Gasometria arterial", href: "#caderno/6" }, { title: "Relação PaO₂/FiO₂", href: "#calculadora/pf" }, { title: "Exames no CTI Cardio", href: "#cardio/exames" }]} />
    </section>
    {exam[3] !== "resultado qualitativo" && <form className="expansion-card" onSubmit={compare}>
      <h2>Comparar um resultado fictício</h2>
      <div className="expansion-fields">{([
        ["result", "Valor atual"], ["lower", "Limite inferior"], ["upper", "Limite superior"], ["previous", "Valor anterior (opcional)"], ["unit", "Unidade do laudo"],
      ] as const).map(([key, label]) => <label key={key}>{label}<input inputMode={key === "unit" ? "text" : "decimal"} maxLength={24}
        value={input[key]} onChange={(e) => { setInput({ ...input, [key]: e.currentTarget.value }); setOutcome(""); setTrend(undefined); }} /></label>)}</div>
      <p><button type="submit" className="button">Comparar intervalo</button></p>
      {outcome && <p role="status">{outcome}</p>}
      {trend && <Trend {...trend} />}
    </form>}
    {category === "Gasometria" && <section className="expansion-card expansion" aria-label="Simulação de gasometria">
      <h2>Simulação de gasometria</h2>
      <p>Compare os dados fictícios. Use o <a href="#caderno/6">intervalo didático do Caderno de Bolso</a> para conferir o exercício.</p>
      <SpecialtyCases cases={gasometryCases} />
    </section>}
  </>;
}

function Trend({ previous, current, unit }: { previous: number; current: number; unit: string }) {
  const scale = Math.max(1, Math.abs(previous), Math.abs(current));
  const low = Math.min(previous, current) / scale;
  const high = Math.max(previous, current) / scale;
  const y = (point: number) => high === low ? 60 : 88 - 56 * ((point / scale - low) / (high - low));
  const firstY = y(previous);
  const lastY = y(current);
  return <figure className="expansion-trend">
    <svg viewBox="0 0 270 120" role="img" aria-label={`Tendência de ${format.format(previous)} para ${format.format(current)} ${unit}`}>
      <line x1="35" x2="235" y1={firstY} y2={lastY} stroke="currentColor" strokeWidth="3" />
      <circle cx="35" cy={firstY} r="5" fill="currentColor" /><circle cx="235" cy={lastY} r="5" fill="currentColor" />
    </svg>
    <figcaption>Anterior {format.format(previous)} {unit} · Atual {format.format(current)} {unit}</figcaption>
  </figure>;
}

function Events({ subpage }: { subpage?: string }) {
  const event = events.find(({ id }) => id === subpage);
  if (!event) return <ExpansionLinks items={events.map(({ id, title, observation }) => ({
    title, href: `#plantao/intercorrencias/${id}`, detail: observation,
  }))} />;
  const training = intercorrenceCase(event.id, event.title);
  return <>
    <section className="expansion-card">
      <a className="back" href="#plantao/intercorrencias">Todas as intercorrências</a>
      <h2>{event.title}</h2>
      <FavoriteButton id={`section.expansion.intercorrencias.${event.id}`} />
      <p>{event.observation}</p>
      {training && <p><strong>Contexto para avaliação</strong><br />{training.context}</p>}
      <p><strong>Dados para comunicar</strong><br />{event.communicate}</p>
      <p>Em caso real, acione o fluxo institucional e comunique à equipe sem aguardar o registro. No exercício, distinga observação, avaliação da equipe e ação realizada.</p>
      <ExpansionLinks items={[{ title: "Consultar conteúdo relacionado", href: event.href }, { title: "Praticar SBAR", href: "#plantao/sbar" }]} />
      <p className="expansion-reference"><a href={cofen}>Cofen · Processo de Enfermagem</a> · Treinamento educacional, com revisão institucional pendente.</p>
    </section>
    {training && <section className="expansion-card" aria-label="Caso fictício de intercorrência"><SpecialtyCases cases={[training]} /></section>}
    <StructuredRecord fields={eventFields} event title="Praticar anotação da intercorrência" />
  </>;
}

export function ClinicalExpansion({ tool, subpage }: { tool: string; subpage?: string }) {
  if (tool === "intercorrencias") return <Events key={subpage} subpage={subpage} />;
  if (tool === "exames") return <Labs key={subpage} subpage={subpage} />;
  if (tool === "padis") return <Padis />;
  return <>
    {tool === "sedoanalgesia" && <RassTarget />}
    <MedicationLinks groups={tool === "sedoanalgesia" ? sedativeGroups : vasoactiveGroups} />
    <InfusionCalculator key={tool} />
    <section className="expansion-card"><h2>Monitorização e segurança</h2>
      <p>Confira a unidade da prescrição, o volume final, a apresentação e a identificação do acesso. Compare os dados do cenário e comunique divergências à equipe. Os protocolos institucionais de titulação exigem validação clínica e farmacêutica.</p>
      <ExpansionLinks items={[
        { title: "Monitorização hemodinâmica", href: "#cardio/hemodinamica" },
        { title: "Acessos vasculares", href: "#acessos-vasculares" },
        { title: "Complicações dos acessos", href: "#acessos-vasculares/complicacoes" },
      ]} />
    </section>
  </>;
}
