import { useState } from "react";
import { ArrowLeft, Pill } from "lucide-react";
import { FavoriteButton } from "../../Favorites";
import { normalizeSearch } from "../../search";
import dilution from "../knowledge/diluicoes.json";
import { ExpansionLinks } from "../expansion/links";
import { pharmacology } from "./drugs";

const families = [...new Set(pharmacology.map(({ category }) => category))];
const pharmIntro = "Conteúdo educacional com validação clínica e farmacêutica pendente. Confira a bula da apresentação, a prescrição e o protocolo local.";

function DrugDetail({ drug }: { drug: (typeof pharmacology)[number] }) {
  const presentations = dilution.records.filter(({ column }) => drug.presentationIds.includes(column));
  const topics = [
    ["Classe e estudos", drug.category + ". " + drug.study],
    ["Mecanismo de ação", drug.mechanism],
    ["Início, duração e destino no organismo", drug.kinetics],
    ["Contraindicações e precauções a conferir", drug.restrictions],
    ["Efeitos adversos relevantes", drug.effects],
    ["Monitorização", drug.monitor],
    ["Cuidados de enfermagem", drug.record],
  ];
  return <>
    <FavoriteButton id={`section.pharmacology.${drug.id}`} />
    <p className="expansion-alert">{pharmIntro}</p>
    <div className="expansion-grid">
      {topics.map(([title, content]) => <section key={title} className="expansion-card"><h2>{title}</h2><p>{content}</p></section>)}
    </div>
    <section className="expansion-card">
      <h2>Apresentações no acervo</h2>
      {presentations.length ? <ul>{presentations.map(({ name, column }) => <li key={column}>{name}</li>)}</ul>
        : <p>{drug.alternate
          ? "O acervo não discrimina uma apresentação de cetamina racêmica. A entrada de escetamina é consultada separadamente e não deve ser tratada como equivalente."
          : "Nenhuma apresentação correspondente foi localizada no acervo."}</p>}
      <ExpansionLinks items={[
        ...(presentations.length ? [{ title: "Ver registros na tabela de diluição", href: `#diluicao?q=${encodeURIComponent(drug.lookup)}` }] : []),
        ...(drug.alternate ? [{ title: "Entrada de escetamina no acervo", href: `#diluicao?q=${encodeURIComponent(drug.alternate)}` }] : []),
        { title: "Revisar conversões educacionais", href: drug.category.includes("opioides") || /Sedativos|dissociativo/.test(drug.category) ? "#plantao/sedoanalgesia" : "#plantao/dva" },
      ]} />
    </section>
    <section className="expansion-card">
      <h2>Fontes e revisão</h2>
      <p>As apresentações foram vinculadas à planilha já disponível no CTI Conecta. As informações clínicas requerem conferência com o produto utilizado e com as fontes da instituição.</p>
      <ul>{drug.sources.map(({ title, href }) => <li key={href}><a href={href}>{title}</a></li>)}</ul>
      <p className="expansion-reference">Edição educacional 1 · Validação clínica institucional pendente.</p>
    </section>
  </>;
}

export default function Pharmacology({ id, initialQuery = "" }: { id?: string; initialQuery?: string }) {
  const [query, setQuery] = useState(initialQuery);
  const [family, setFamily] = useState("");
  const drug = pharmacology.find((entry) => entry.id === id);
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const results = pharmacology.filter(({ name, lookup, category, mechanism }) =>
    (!family || family === category) && terms.every((term) => normalizeSearch(`${name} ${lookup} ${category} ${mechanism}`).includes(term)));
  return <div className="expansion">
    <a className="back" href={id ? "#farmacologia" : "#estudos"}><ArrowLeft size={17} /> {id ? "Todas as fichas" : "Voltar a Estudos"}</a>
    <header className="expansion-heading"><Pill size={27} aria-hidden="true" /><div>
      <h1 className="page-title" tabIndex={-1}>{drug?.name ?? "Farmacologia intensiva"}</h1>
      {drug && <p>{drug.category}</p>}
    </div></header>
    {drug ? <DrugDetail drug={drug} /> : <>
      {id && <p role="status">Ficha indisponível. Escolha um medicamento no catálogo.</p>}
      <p className="expansion-alert">{pharmIntro}</p>
      <div className="expansion-fields">
        <label>Pesquisar medicamento<input type="search" value={query} maxLength={120} onChange={(event) => setQuery(event.currentTarget.value)} /></label>
        <label>Classe<select value={family} onChange={(event) => setFamily(event.currentTarget.value)}>
          <option value="">Todas as classes</option>{families.map((category) => <option key={category}>{category}</option>)}
        </select></label>
      </div>
      <p role="status">{results.length} fichas farmacológicas</p>
      <ExpansionLinks items={results.map(({ name, href, category }) => ({ title: name, href, detail: category }))} />
    </>}
  </div>;
}
