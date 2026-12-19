import { useEffect, useState } from "react";
import { SpecialtyDashboard } from "../specialties/SpecialtyDashboard";
import { SpecialtyMarkdown } from "../specialties/SpecialtyMarkdown";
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

function NeuroMarkdown({
  children,
  citations = true,
}: {
  children: string;
  citations?: boolean;
}) {
  return (
    <SpecialtyMarkdown
      specialty="CTI Neuro"
      referenceRoute={citations ? "#neuro/referencias" : undefined}
    >
      {children}
    </SpecialtyMarkdown>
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

const neuroCategories = neuroSections.map((section) => ({
  ...section,
  href: "#neuro/" + section.id,
  searchText:
    section.markdown +
    (section.id === "patologias"
      ? " AVC hemorrágico aneurisma cerebral hematomas intracranianos"
      : ""),
}));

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
            {current.id === "escalas" && <p><a className="secondary" href="#plantao/padis">Central PADIS</a></p>}
            {current.id === "checklist" && <p><a className="secondary" href="#plantao/admissao">Treinar admissão</a></p>}
            {current.id === "registros" && <p><a className="secondary" href="#plantao/anotacoes">Central de Anotações</a></p>}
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
        <SpecialtyDashboard
          specialty="CTI Neuro"
          overview={
            <>
              <p>
                <strong>
                  Material educacional com validação clínica pendente.
                </strong>{" "}
                Em deterioração aguda, acione a equipe imediatamente.
              </p>
              <Disclosure
                title="Público, versão e orientações de uso"
                markdown={neuroIntroduction}
              />
            </>
          }
          categories={neuroCategories}
          query={query}
          category={category}
          onQuery={setQuery}
          onCategory={setCategory}
        />
      )}
    </div>
  );
}
