import { useEffect, useState } from "react";
import { SpecialtyDashboard } from "../specialties/SpecialtyDashboard";
import { SpecialtyMarkdown } from "../specialties/SpecialtyMarkdown";
import { CardioCalculators } from "./CardioCalculators";
import { CardioDevices } from "./CardioDevices";
import { CardioMonitor } from "./CardioMonitor";
import { CardioCases, CardioChecklist, CardioLab } from "./CardioTraining";
import {
  cardioIntroduction,
  cardioMedicationLinks,
  cardioReferences,
  cardioReview,
  cardioRhythmNotes,
  cardioSections,
  type CardioSection,
} from "./cardio-content";
import "../neuro/neuro.css";

function renderCardioMarkdown(markdown: string, citations = true) {
  return (
    <SpecialtyMarkdown
      specialty="CTI Cardio"
      referenceRoute={citations ? "#cardio/referencias" : undefined}
    >
      {markdown}
    </SpecialtyMarkdown>
  );
}

function Disclosure({ title, markdown }: { title: string; markdown: string }) {
  return (
    <details className="neuro-disclosure">
      <summary>{title}</summary>
      {renderCardioMarkdown(markdown)}
    </details>
  );
}

function Postoperative({ markdown }: { markdown: string }) {
  const [introduction, ...items] = markdown.split("\n");
  return (
    <>
      {renderCardioMarkdown(introduction)}
      <p className="neuro-content">
        A disponibilidade de procedimentos e dispositivos, assim como os
        cuidados prescritos, depende da unidade e de seus protocolos.
      </p>
      {items.filter(Boolean).map((item) => {
        const line = item.replace(/^- /, "");
        const end = line.indexOf(":");
        const title =
          end > 0 ? line.slice(0, end) : "Prevenção de complicações";
        return <Disclosure key={item} title={title} markdown={line} />;
      })}
    </>
  );
}

function MedicationLinks() {
  return (
    <div className="neuro-content">
      <h3>Apresentações na aba Diluição</h3>
      <ul className="neuro-inline-links">
        {cardioMedicationLinks.map(([label, query]) => (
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
  );
}

function ProfessionalScope() {
  return (
    <details className="neuro-disclosure">
      <summary>Atribuições, supervisão e protocolo</summary>
      <dl className="neuro-content">
        <dt>
          <strong>Técnico de enfermagem</strong>
        </dt>
        <dd>
          Observar, monitorar, registrar achados objetivos e comunicar
          alterações, de acordo com a capacitação, a supervisão e o plano de
          cuidados.
        </dd>
        <dt>
          <strong>Enfermeiro</strong>
        </dt>
        <dd>
          No âmbito da equipe de enfermagem, a instalação de PAI e a punção
          arterial descritas na Resolução Cofen 703/2022, bem como o choque
          manual na condição descrita pela Resolução 704/2022, são atribuições
          privativas do enfermeiro. Diagnóstico e prescrição de enfermagem
          também são atribuições privativas do enfermeiro.
        </dd>
        <dt>
          <strong>Profissionais habilitados</strong>
        </dt>
        <dd>
          Avaliação diagnóstica, intervenções avançadas e ajustes de
          dispositivos dependem de habilitação, prescrição e protocolo
          institucional.
        </dd>
      </dl>
      {renderCardioMarkdown("Resoluções do Cofen [13,14].")}
    </details>
  );
}

function References() {
  return (
    <div className="neuro-content">
      <ol className="neuro-reference-list">
        {cardioReferences.map(({ id, markdown, related }) => (
          <li
            key={id}
            value={Number(id)}
            id={"cardio-reference-" + id}
            tabIndex={-1}
          >
            {renderCardioMarkdown(markdown, false)}
            {related.length > 0 && (
              <ul
                className="neuro-inline-links"
                aria-label="Seções que citam esta referência"
              >
                {related.map(({ id, title, href }) => (
                  <li key={id}>
                    <a href={href}>{title}</a>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ol>
      {renderCardioMarkdown(cardioReview, false)}
    </div>
  );
}

function Content({ section }: { section: CardioSection }) {
  const { id, markdown } = section;
  switch (id) {
    case "arritmias":
      return (
        <>
          <CardioMonitor studyNotes={cardioRhythmNotes} />
          <Disclosure
            title="Características e alertas por ritmo"
            markdown={markdown}
          />
        </>
      );
    case "ecg":
      return (
        <>
          {renderCardioMarkdown(markdown)}
          <p className="neuro-inline-links">
            <a className="button" href="#cardio/arritmias">
              Abrir simulador de monitor cardíaco
            </a>
          </p>
        </>
      );
    case "dispositivos":
      return (
        <>
          <CardioDevices
            markdown={markdown}
            renderMarkdown={renderCardioMarkdown}
          />
          <ProfessionalScope />
        </>
      );
    case "pos-operatorio":
      return <Postoperative markdown={markdown} />;
    case "medicamentos":
      return (
        <>
          {renderCardioMarkdown(markdown)}
          <MedicationLinks />
        </>
      );
    case "escalas":
      return (
        <>
          {renderCardioMarkdown(markdown)}
          <ul className="neuro-inline-links">
            <li>
              <a className="secondary" href="#escalas/eva">
                EVA
              </a>
            </li>
            <li>
              <a className="secondary" href="#escalas/bps">
                BPS
              </a>
            </li>
            <li>
              <a className="secondary" href="#escalas/rass">
                RASS
              </a>
            </li>
            <li>
              <a className="secondary" href="#neuro/escalas">
                CAM-ICU no CTI Neuro
              </a>
            </li>
          </ul>
        </>
      );
    case "emergencias": {
      const [first, ...rest] = markdown.split("\n");
      return (
        <>
          <div className="neuro-alert">
            <strong>Comunicação imediata à equipe</strong>
            <p>{first.replace(/^- /, "")}</p>
          </div>
          {renderCardioMarkdown(rest.join("\n"))}
          <p className="neuro-inline-links">
            <a className="button" href="#rcp">
              Abrir registro de RCP
            </a>
          </p>
          <ProfessionalScope />
        </>
      );
    }
    case "calculadoras":
      return (
        <>
          <CardioCalculators />
          <Disclosure
            title="Fórmulas, exemplos e limites do cálculo"
            markdown={markdown}
          />
        </>
      );
    case "checklist":
      return <CardioChecklist markdown={markdown} />;
    case "registros":
      return (
        <CardioLab markdown={markdown} renderMarkdown={renderCardioMarkdown} />
      );
    case "casos":
      return <CardioCases markdown={markdown} />;
    case "glossario":
      return (
        <>
          <p className="neuro-inline-links">
            <a className="button" href="#glossario?especialidade=cardio">
              Abrir Siglário filtrado por CTI Cardio
            </a>
          </p>
          <Disclosure
            title="Termos na fonte do CTI Cardio"
            markdown={markdown}
          />
        </>
      );
    case "referencias":
      return <References />;
    default:
      return renderCardioMarkdown(markdown);
  }
}

export default function CardioGuide({
  section,
  reference,
}: {
  section?: string;
  reference?: string | null;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const index = cardioSections.findIndex(({ id }) => id === section);
  const current = cardioSections[index];
  const target =
    current &&
    (current.id === "referencias" &&
    cardioReferences.some(({ id }) => id === reference)
      ? "cardio-reference-" + reference
      : "cardio-" + current.id);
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

  const previous = cardioSections[index - 1];
  const next = cardioSections[index + 1];
  const related = cardioSections.filter(({ id }) =>
    current?.related.some((item) => item === id),
  );
  return (
    <div className="neuro-guide cardio-guide">
      {current ? (
        <>
          <section
            key={current.id}
            className="neuro-section"
            aria-labelledby={"cardio-" + current.id}
          >
            <h2 id={"cardio-" + current.id} tabIndex={-1}>
              {current.title}
            </h2>
            <nav
              className="neuro-section-nav"
              aria-label="Navegação da categoria"
            >
              <a className="secondary" href="#cardio">
                ← Categorias do CTI Cardio
              </a>
            </nav>
            <p className="neuro-section-note">
              Conteúdo educacional. Validação clínica institucional pendente.
            </p>
            <Content section={current} />
            {current.id === "pos-operatorio" && <p><a className="secondary" href="#plantao/admissao">Treinar admissão</a></p>}
            {current.id === "medicamentos" && <p><a className="secondary" href="#plantao/dva">Central de Drogas Vasoativas</a></p>}
            {current.id === "escalas" && <p><a className="secondary" href="#plantao/padis">Central PADIS</a></p>}
            {current.id === "exames" && <p><a className="secondary" href="#plantao/exames">Central de Exames</a></p>}
            {related.length > 0 && (
              <div className="neuro-content">
                <h3>Conteúdos relacionados</h3>
                <ul className="neuro-inline-links">
                  {related.map(({ id, title, href }) => (
                    <li key={id}>
                      <a href={href}>{title}</a>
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
              <a className="secondary" href={previous.href}>
                ← {previous.title}
              </a>
            )}
            {next && (
              <a className="secondary" href={next.href}>
                {next.title} →
              </a>
            )}
          </nav>
        </>
      ) : (
        <SpecialtyDashboard
          specialty="CTI Cardio"
          overview={
            <>
              <p>
                <strong>
                  Material educacional com validação clínica institucional
                  pendente.
                </strong>{" "}
                Em deterioração aguda, acione a equipe imediatamente.
              </p>
              <Disclosure
                title="Público, versão e orientações de uso"
                markdown={cardioIntroduction}
              />
            </>
          }
          categories={cardioSections}
          query={query}
          category={category}
          onQuery={setQuery}
          onCategory={setCategory}
        />
      )}
    </div>
  );
}
