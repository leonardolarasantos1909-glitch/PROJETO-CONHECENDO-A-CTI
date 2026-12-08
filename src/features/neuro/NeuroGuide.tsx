import { useEffect, useState } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { normalizeSearch } from "../../search";
import { NeuroCalculator } from "./NeuroCalculator";
import { NeuroDiagrams } from "./NeuroDiagrams";
import { NeuroScales } from "./NeuroScales";
import { NeuroCases, NeuroChecklist } from "./NeuroTraining";
import {
  neuroIntroduction,
  neuroMedicationLinks,
  neuroReferenceNotes,
  neuroReferences,
  neuroSections,
  type NeuroSection,
} from "./neuro-content";
import "./neuro.css";

const markdownComponents: Components = {
  table({ children }) {
    return (
      <div
        className="neuro-table-scroll"
        role="region"
        aria-label="Tabela do módulo CTI Neuro"
        tabIndex={0}
      >
        <table>{children}</table>
      </div>
    );
  },
  a({ href, children }) {
    const external = href?.startsWith("https://");
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  },
};

function NeuroMarkdown({
  children,
  citations = true,
}: {
  children: string;
  citations?: boolean;
}) {
  const text = citations
    ? children.replace(
        /\[(\d+)\]/g,
        (_, number: string) =>
          "[\\[" + number + "\\]](#neuro/referencias?ref=" + number + ")",
      )
    : children;
  return (
    <div className="neuro-content">
      <Markdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
        {text}
      </Markdown>
    </div>
  );
}

function Disclosure({ title, markdown }: { title: string; markdown: string }) {
  return (
    <details className="neuro-disclosure">
      <summary>{title}</summary>
      <NeuroMarkdown>{markdown}</NeuroMarkdown>
    </details>
  );
}

function Devices({ markdown }: { markdown: string }) {
  const [intro, ...devices] = markdown.split(/^### /m);
  return (
    <>
      <NeuroDiagrams />
      {intro && <NeuroMarkdown>{intro}</NeuroMarkdown>}
      {devices.map((device) => {
        const lineEnd = device.indexOf("\n");
        const title = device.slice(0, lineEnd);
        return (
          <Disclosure
            key={title}
            title={title}
            markdown={device.slice(lineEnd + 1).trim()}
          />
        );
      })}
    </>
  );
}

function NursingScope() {
  return (
    <details className="neuro-disclosure">
      <summary>Responsabilidades, supervisão e prescrição</summary>
      <dl className="neuro-content">
        <dt>
          <strong>Técnico de enfermagem</strong>
        </dt>
        <dd>
          Observar, registrar achados objetivos e comunicar alterações à equipe,
          dentro das atribuições profissionais e do plano de cuidados.
        </dd>
        <dt>
          <strong>Sob supervisão do enfermeiro</strong>
        </dt>
        <dd>
          Alinhar banho, mudança de decúbito, transporte e mobilização quando
          houver dispositivos neurológicos.
        </dd>
        <dt>
          <strong>Profissional habilitado e autorizado</strong>
        </dt>
        <dd>
          Conferir nivelamento e realizar manipulações da DVE conforme a
          autorização e o protocolo da unidade.
        </dd>
        <dt>
          <strong>Prescrição e protocolo institucional</strong>
        </dt>
        <dd>
          Seguir metas, frequência de avaliação, infusões e restrições
          prescritas. Comunicar alterações para avaliação da equipe.
        </dd>
      </dl>
      <p className="neuro-inline-links">
        <a href="#neuro/referencias?ref=9">Referência profissional do Cofen</a>
      </p>
    </details>
  );
}

function Medications({ markdown }: { markdown: string }) {
  return (
    <>
      <NeuroMarkdown>{markdown}</NeuroMarkdown>
      <div className="neuro-content">
        <h3>Apresentações na tabela de Diluição</h3>
        <ul className="neuro-inline-links">
          {neuroMedicationLinks.map(([label, query]) => (
            <li key={query}>
              <a
                className="secondary"
                href={"#diluicao?q=" + encodeURIComponent(query)}
              >
                {label}
              </a>
            </li>
          ))}
          <li>
            <a className="secondary" href="#diluicao">
              Abrir tabela completa
            </a>
          </li>
        </ul>
      </div>
    </>
  );
}

function Alerts({ markdown }: { markdown: string }) {
  const end = markdown.indexOf("\n\n");
  return (
    <>
      <div className="neuro-alert">
        <strong>Comunicação imediata à equipe</strong>
        <p>{markdown.slice(0, end)}</p>
      </div>
      <NeuroMarkdown>{markdown.slice(end + 2)}</NeuroMarkdown>
    </>
  );
}

function NursingLab({ markdown }: { markdown: string }) {
  return markdown.split(/\n\s*\n/).map((block) => {
    const heading = block.match(/^\*\*(.+?):\*\*/)?.[1];
    return heading ? (
      <Disclosure
        key={block}
        title={heading === "SBAR" ? "Comunicação SBAR" : heading}
        markdown={block}
      />
    ) : (
      <NeuroMarkdown key={block}>{block}</NeuroMarkdown>
    );
  });
}

function References() {
  return (
    <div className="neuro-content">
      <ol className="neuro-reference-list">
        {neuroReferences.map(({ id, markdown, related, hasYear }) => (
          <li
            key={id}
            id={"neuro-reference-" + id}
            tabIndex={-1}
            value={Number(id)}
          >
            <NeuroMarkdown citations={false}>{markdown}</NeuroMarkdown>
            {!hasYear && <p className="muted">Ano não indicado na fonte.</p>}
            {related.length > 0 && (
              <ul
                className="neuro-inline-links"
                aria-label="Seções que citam esta referência"
              >
                {related.map(({ id, title }) => (
                  <li key={id}>
                    <a href={"#neuro/" + id}>{title}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      <NeuroMarkdown citations={false}>{neuroReferenceNotes}</NeuroMarkdown>
    </div>
  );
}

function SectionContent({ section }: { section: NeuroSection }) {
  const { id, markdown } = section;
  switch (id) {
    case "dispositivos":
      return <Devices markdown={markdown} />;
    case "escalas":
      return (
        <>
          <NeuroScales />
          <Disclosure
            title="Finalidade e faixas dos instrumentos"
            markdown={markdown}
          />
        </>
      );
    case "patologias":
      return (
        <>
          <NeuroMarkdown>{markdown}</NeuroMarkdown>
          <details className="neuro-disclosure">
            <summary>
              AVC hemorrágico, aneurisma e hematomas intracranianos
            </summary>
            <div className="neuro-content">
              <p>
                <strong>AVC hemorrágico.</strong> Na tabela, a hemorragia
                intracerebral e a hemorragia subaracnóidea aneurismática
                aparecem separadas.
              </p>
              <p>
                <strong>Aneurisma cerebral.</strong> A HSA aneurismática é
                descrita no contexto da ruptura de aneurisma.
              </p>
              <p>
                <strong>Hematomas intracranianos.</strong> O guia descreve
                coleções ou hemorragias subdurais entre as possíveis
                complicações da drenagem excessiva pela DVE.
              </p>
              <a href="#neuro/dispositivos">
                Consultar DVE em Dispositivos e monitorização
              </a>
            </div>
          </details>
        </>
      );
    case "cuidados":
      return (
        <>
          <NeuroMarkdown>{markdown}</NeuroMarkdown>
          <NursingScope />
        </>
      );
    case "medicamentos":
      return <Medications markdown={markdown} />;
    case "alertas":
      return <Alerts markdown={markdown} />;
    case "ppc":
      return (
        <>
          <NeuroCalculator />
          <Disclosure title="Orientações de cálculo" markdown={markdown} />
        </>
      );
    case "checklist":
      return <NeuroChecklist markdown={markdown} />;
    case "registros":
      return <NursingLab markdown={markdown} />;
    case "casos":
      return <NeuroCases markdown={markdown} />;
    case "referencias":
      return <References />;
    default:
      return <NeuroMarkdown>{markdown}</NeuroMarkdown>;
  }
}

const searchableSections = neuroSections.map((section) => ({
  section,
  text: normalizeSearch(
    [
      section.title,
      section.summary,
      section.markdown,
      section.id === "patologias"
        ? "AVC hemorrágico aneurisma cerebral hematomas intracranianos"
        : "",
    ].join(" "),
  ),
}));

function Dashboard({
  query,
  category,
  onQuery,
  onCategory,
}: {
  query: string;
  category: string;
  onQuery: (value: string) => void;
  onCategory: (value: string) => void;
}) {
  const terms = normalizeSearch(query).split(" ").filter(Boolean);
  const visible = searchableSections.filter(
    ({ section, text }) =>
      (!category || section.id === category) &&
      terms.every((term) => text.includes(term)),
  );

  return (
    <div className="neuro-dashboard">
      <div className="neuro-overview">
        <p>
          <strong>Material educacional com validação clínica pendente.</strong>{" "}
          Em deterioração aguda, acione a equipe imediatamente.
        </p>
        <Disclosure
          title="Público, versão e orientações de uso"
          markdown={neuroIntroduction}
        />
      </div>
      <div className="neuro-filters">
        <label>
          Buscar no CTI Neuro
          <input
            type="search"
            value={query}
            onChange={(event) => onQuery(event.target.value)}
          />
        </label>
        <label>
          <span id="neuro-category-filter">Categoria</span>
          <select
            aria-labelledby="neuro-category-filter"
            value={category}
            onChange={(event) => onCategory(event.target.value)}
          >
            <option value="">Todas as categorias</option>
            {neuroSections.map(({ id, title }) => (
              <option value={id} key={id}>
                {title}
              </option>
            ))}
          </select>
        </label>
      </div>
      <p role="status">
        {visible.length}{" "}
        {visible.length === 1
          ? "categoria encontrada"
          : "categorias encontradas"}
      </p>
      {visible.length > 0 ? (
        <nav
          className="neuro-category-grid"
          aria-label="Categorias do CTI Neuro"
        >
          {visible.map(({ section: { id, title, summary, icon: Icon } }) => (
            <a className="neuro-category-card" href={"#neuro/" + id} key={id}>
              <Icon size={24} aria-hidden="true" />
              <strong>{title}</strong>
              <span>{summary}</span>
            </a>
          ))}
        </nav>
      ) : (
        <p>Nenhuma categoria corresponde aos filtros.</p>
      )}
    </div>
  );
}

export default function NeuroGuide({
  section,
  reference,
}: {
  section?: string;
  reference?: string | null;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const index = neuroSections.findIndex(({ id }) => id === section);
  const current = neuroSections[index];
  const target =
    current &&
    (current.id === "referencias" &&
    neuroReferences.some(({ id }) => id === reference)
      ? "neuro-reference-" + reference
      : "neuro-" + current.id);
  useEffect(() => {
    if (!target) return;
    const heading = document.getElementById(target);
    if (!heading) return;
    const frame = requestAnimationFrame(() => {
      heading.scrollIntoView({ block: "start" });
      heading.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [target]);

  const previous = neuroSections[index - 1];
  const next = neuroSections[index + 1];
  const related = neuroSections.filter(({ id }) =>
    current?.related.some((item) => item === id),
  );
  return (
    <div className="neuro-guide">
      {current ? (
        <>
          <section
            key={current.id}
            className="neuro-section"
            aria-labelledby={"neuro-" + current.id}
          >
            <h2 id={"neuro-" + current.id} tabIndex={-1}>
              {current.title}
            </h2>
            <nav
              className="neuro-section-nav"
              aria-label="Navegação da categoria"
            >
              <a className="secondary" href="#neuro">
                ← Categorias do CTI Neuro
              </a>
            </nav>
            <p className="neuro-section-note">
              Conteúdo educacional. Validação clínica pendente pela equipe
              responsável pelo CTI Neuro.
            </p>
            <SectionContent section={current} />
            {related.length > 0 && (
              <div className="neuro-content">
                <h3>Conteúdos relacionados</h3>
                <ul className="neuro-inline-links">
                  {related.map(({ id, title }) => (
                    <li key={id}>
                      <a href={"#neuro/" + id}>{title}</a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>
          <nav
            className="neuro-section-nav"
            aria-label="Categorias anterior e seguinte"
          >
            {previous && (
              <a className="secondary" href={"#neuro/" + previous.id}>
                ← {previous.title}
              </a>
            )}
            {next && (
              <a className="secondary" href={"#neuro/" + next.id}>
                {next.title} →
              </a>
            )}
          </nav>
        </>
      ) : (
        <Dashboard
          query={query}
          category={category}
          onQuery={setQuery}
          onCategory={setCategory}
        />
      )}
    </div>
  );
}
