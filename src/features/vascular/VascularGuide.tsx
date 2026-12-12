import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  GitCompareArrows,
  GraduationCap,
  Map,
  Ruler,
  ShieldCheck,
  Syringe,
  TriangleAlert,
} from "lucide-react";
import { VascularAtlas } from "./VascularAtlas";
import { VascularCare } from "./VascularCare";
import { VascularComparisons } from "./VascularComparisons";
import { VascularComplications } from "./VascularComplications";
import { VascularMap } from "./VascularMap";
import { VascularMeasurements } from "./VascularMeasurements";
import { VascularQuiz } from "./VascularQuiz";
import { VascularReferences } from "./VascularReferences";
import { vascularDeviceHref } from "./vascular-devices";
import { vascularHomeHref, vascularSections } from "./vascular-search";
import "./vascular-guide.css";

const icons = {
  atlas: Syringe,
  mapa: Map,
  comparadores: GitCompareArrows,
  medidas: Ruler,
  cuidados: ShieldCheck,
  complicacoes: TriangleAlert,
  simulador: GraduationCap,
  referencias: BookOpen,
};

const related = [
  ["Acessos dialíticos no CTI Área 3", "#area-3/terapias/acessos"],
  ["Dispositivos do CTI Cardio", "#cardio/dispositivos"],
  ["Dispositivos invasivos", "#dispositivos"],
  ["Diluição de medicamentos", "#diluicao"],
  ["Isolamento de Contato", "#isolamento-contato"],
  ["PCR e Carrinho de Parada", "#rcp/carrinho"],
] as const;

function VascularOverview() {
  return (
    <>
      <section className="vascular-guide-intro" aria-labelledby="vascular-guide-intro">
        <div>
          <h2 id="vascular-guide-intro">Atlas e prática guiada</h2>
          <p>
            Reconheça o acesso, confirme sua finalidade e relacione o dispositivo
            aos cuidados de enfermagem.
          </p>
        </div>
        <a className="vascular-guide-primary" href={vascularDeviceHref("powerpicc")}>
          Consultar PowerPICC® <ArrowRight size={18} aria-hidden="true" />
        </a>
      </section>
      <nav className="vascular-guide-cards" aria-label="Categorias de Acessos Vasculares">
        {vascularSections.map(([id, title, description]) => {
          const Icon = icons[id];
          return (
            <a key={id} className="vascular-guide-card" href={`${vascularHomeHref}/${id}`}>
              <span className="vascular-guide-icon"><Icon size={22} aria-hidden="true" /></span>
              <strong>{title}</strong>
              <p>{description}</p>
              <ArrowRight className="vascular-guide-arrow" size={17} aria-hidden="true" />
            </a>
          );
        })}
      </nav>
      <section className="vascular-guide-related" aria-labelledby="vascular-guide-related">
        <h2 id="vascular-guide-related">Conteúdos relacionados</h2>
        <ul>
          {related.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}
        </ul>
      </section>
    </>
  );
}

type VascularGuideProps = {
  section?: string;
  item?: string;
  query?: string;
  reference?: string | null;
};

function VascularSection({ section, item, query, reference }: VascularGuideProps) {
  switch (section) {
    case "atlas":
      return <VascularAtlas item={item} query={query} />;
    case "mapa":
      return <VascularMap />;
    case "comparadores":
      return <VascularComparisons item={item} />;
    case "medidas":
      return <VascularMeasurements />;
    case "cuidados":
      return <VascularCare />;
    case "complicacoes":
      return <VascularComplications item={item} />;
    case "simulador":
      return <VascularQuiz />;
    case "referencias":
      return <VascularReferences reference={reference} />;
    default:
      return <VascularOverview />;
  }
}

export default function VascularGuide(props: VascularGuideProps) {
  const section = vascularSections.find(([id]) => id === props.section)?.[0];
  return (
    <div className="vascular-guide">
      {section && (
        <nav className="vascular-guide-nav" aria-label="Navegação de Acessos Vasculares">
          <a className="vascular-guide-back" href={vascularHomeHref}>
            <ArrowLeft size={16} aria-hidden="true" /> Visão geral
          </a>
          {vascularSections.map(([id, title]) => (
            <a key={id} href={`${vascularHomeHref}/${id}`} aria-current={id === section ? "location" : undefined}>
              {title}
            </a>
          ))}
        </nav>
      )}
      <VascularSection {...props} section={section} key={section} />
    </div>
  );
}
