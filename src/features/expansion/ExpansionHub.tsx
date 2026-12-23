import { Activity, BookOpen, ClipboardList, HeartPulse, Stethoscope } from "lucide-react";
import { FavoriteButton } from "../../Favorites";
import { useV2Study } from "../v2/study";
import { expansionRevision, expansionTools } from "./catalog";
import { ExpansionLinks } from "./links";
import { Checklists } from "./Checklists";
import { RecordCenter, StructuredRecord } from "./Records";
import { handoffFields, sbarFields } from "./note-model";
import { PcrPractice } from "./PcrPractice";
import { Scenarios } from "./Scenarios";
import { WoundTraining } from "./WoundTraining";
import { ClinicalExpansion } from "./ClinicalExpansion";
import "./expansion.css";

const existing = [
  { title: "Escalas interativas", href: "#escalas" },
  { title: "Calculadora de enfermagem", href: "#calculadora" },
  { title: "Medicamentos e diluições", href: "#diluicao" },
  { title: "Carrinho de parada", href: "#rcp/carrinho" },
  { title: "Central de intubação", href: "#urgencia-emergencia/iot" },
];
const simulation = [
  { title: "CTI Virtual", href: "#cti-virtual", detail: "Explore o box, os equipamentos e as situações do CTI." },
  { title: "Casos clínicos", href: "#quiz", detail: "Responda a questões e confira o feedback." },
  { title: "Cronômetro de PCR simulado", href: "#simular/pcr" },
  { title: "PCR em estudo", href: "#urgencia-emergencia/pcr" },
  { title: "Intubação em estudo", href: "#urgencia-emergencia/iot" },
  { title: "Casos do CTI Cardio", href: "#cardio/casos" },
  { title: "Casos do CTI Neuro", href: "#neuro/casos" },
  { title: "Casos do CTI Área 3", href: "#area-3/ferramentas/casos" },
  { title: "Simulação de acessos vasculares", href: "#acessos-vasculares/simulador" },
  { title: "Treino de feridas e curativos", href: "#plantao/curativos" },
  { title: "Treino de anotações", href: "#plantao/anotacoes/treino" },
  { title: "Treino de passagem de plantão", href: "#plantao/passagem" },
  { title: "Treino de admissão", href: "#plantao/admissao" },
  { title: "Treino de round", href: "#plantao/round" },
  { title: "Treino de alta e transferência", href: "#plantao/alta" },
];
const portableTools = [...expansionTools, ...existing.map((item) => ({ ...item, id: item.href.slice(1), detail: "" }))];

function PlantaoHome() {
  const { plantaoShortcuts, setPlantaoShortcuts, ready } = useV2Study();
  return <>
    <section className="expansion" aria-labelledby="plantao-quick">
      <h2 id="plantao-quick">Atalhos do plantão</h2>
      <ExpansionLinks items={[
        { title: "Acesso rápido à PCR", href: "#rcp" },
        ...portableTools.filter(({ id }) => plantaoShortcuts.includes(id)),
      ]} />
      <details className="expansion-card">
        <summary className="expansion-summary">Personalizar atalhos</summary>
        <div className="expansion-fields">{portableTools.map(({ id, title }) => <label key={id} className="expansion-option">
          <input type="checkbox" disabled={!ready} checked={plantaoShortcuts.includes(id)} onChange={(event) => {
            setPlantaoShortcuts(event.currentTarget.checked ? [...plantaoShortcuts, id] : plantaoShortcuts.filter((key) => key !== id));
          }} />{title}
        </label>)}</div>
      </details>
    </section>
    <section className="expansion" aria-labelledby="plantao-tools">
      <h2 id="plantao-tools">Ferramentas e consultas</h2>
      <ExpansionLinks items={[...expansionTools, ...existing]} />
    </section>
  </>;
}

export default function ExpansionHub({ route, section, subpage }: { route: "plantao" | "simular"; section?: string; subpage?: string }) {
  const simulationMode = route === "simular";
  const tool = !simulationMode ? expansionTools.find(({ id }) => id === section) : undefined;
  const title = simulationMode && section === "pcr" ? "Simulação de PCR" : tool?.title ?? (simulationMode ? "CTI Conecta Simulator" : "CTI Conecta Plantão");
  const description = tool?.detail ?? (simulationMode
    ? "Pratique com casos fictícios e acompanhe suas respostas nos estudos."
    : "Abra as ferramentas de consulta e pratique os fluxos de enfermagem.");
  const Icon = simulationMode ? Activity : tool ? ClipboardList : Stethoscope;
  return <div className="expansion" key={section}>
    <header className="expansion-heading">
      <Icon size={27} aria-hidden="true" />
      <div><h1 className="page-title" tabIndex={-1}>{title}</h1><p>{description}</p></div>
      {tool && <FavoriteButton id={`section.expansion.${tool.id}`} />}
    </header>
    <nav className="expansion-links" aria-label="Ambientes CTI Conecta">
      <a className="secondary" href="#estudos"><BookOpen size={16} aria-hidden="true" /> Study</a>
      {tool && <a className="secondary" href="#plantao">Plantão</a>}
      {!simulationMode && <a className="secondary" href="#simular">Simulator</a>}
      <a className="secondary" href="#biblioteca">Biblioteca</a>
      <a className="secondary" href="#rcp"><HeartPulse size={16} aria-hidden="true" /> PCR</a>
    </nav>
    {tool && <p className="expansion-alert">Use apenas dados fictícios. Esta ferramenta é educacional e não substitui o prontuário nem os fluxos institucionais.</p>}
    {simulationMode ? <>{section === "pcr" ? <PcrPractice /> : <Scenarios />}<ExpansionLinks items={simulation} /></>
      : !tool ? <PlantaoHome />
      : tool.id === "curativos" ? <WoundTraining />
      : tool.id === "anotacoes" ? <RecordCenter mode={subpage} />
      : tool.id === "sbar" ? <StructuredRecord title="Estruturar SBAR" fields={sbarFields} />
      : tool.id === "passagem" ? <StructuredRecord title="Estruturar passagem de plantão" fields={handoffFields} />
      : tool.id === "admissao" || tool.id === "round" || tool.id === "alta" ? <Checklists kind={tool.id} />
      : <ClinicalExpansion tool={tool.id} subpage={subpage} />}
    {tool && <p className="expansion-reference">
      {expansionRevision.status} · Versão {expansionRevision.version} · Revisão editorial <time dateTime={expansionRevision.editorialDate}>{expansionRevision.editorialDate.split("-").reverse().join("/")}</time> · Validação institucional pendente
    </p>}
  </div>;
}
