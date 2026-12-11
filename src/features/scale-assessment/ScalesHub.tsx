import { useState, type ReactNode } from "react";
import {
  Activity,
  ArrowLeft,
  BookOpen,
  ClipboardCheck,
  Trash2,
} from "lucide-react";
import ScalesGuide from "../../ScalesGuide";
import { modules } from "../../content";
import { scales } from "../../scales";
import {
  Annotation,
  AssessmentEditor,
  AssessmentReferences,
} from "./AssessmentEditor";
import {
  assessmentResult,
  emptyDraft,
  makeAnnotation,
  type Assessment,
  type Draft,
} from "./assessment-model";
import {
  assessmentRoute,
  completeAssessmentRoute,
  scaleConsultationHref,
  scalesRoute,
} from "./assessment-route";
import { coreAssessments } from "./core-assessments";
import { neuroAssessments } from "./neuro-assessments";
import { cardioAssessments } from "./cardio-assessments";
import "./scale-assessment.css";

const assessments = [
  ...coreAssessments,
  ...neuroAssessments,
  ...cardioAssessments,
];
const instrumentGroups = [
  { name: "Dor, consciência e sedação", instruments: coreAssessments },
  { name: "Avaliação neurológica", instruments: neuroAssessments },
  { name: "Avaliação cardiovascular", instruments: cardioAssessments },
];
const findAssessment = (id: string | undefined) =>
  assessments.find((item) => item.id === id);
const glasgowTopic = modules
  .find(({ id }) => id === "escalas")
  ?.topics.find(({ title }) => title === "Escala de Coma de Glasgow");

type Drafts = Record<string, Draft>;

function InstrumentCards({ evaluateOnly = false }: { evaluateOnly?: boolean }) {
  return (
    <div className="assessment-catalog">
      {instrumentGroups.map(({ name, instruments }) => (
        <section key={name} aria-label={name}>
          <h2>{name}</h2>
          <div className="assessment-card-grid">
            {instruments.map((assessment) => (
              <article
                className="assessment-panel assessment-instrument"
                key={assessment.id}
              >
                <h3>{assessment.label}</h3>
                {assessment.title !== assessment.label && (
                  <p className="assessment-muted">{assessment.title}</p>
                )}
                <div className="assessment-actions">
                  {!evaluateOnly && (
                    <a
                      className="secondary"
                      href={scaleConsultationHref(assessment.id)}
                    >
                      Consultar escala
                    </a>
                  )}
                  <a
                    className="button"
                    href={`${assessmentRoute}/${assessment.id}`}
                  >
                    Avaliar paciente
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

function Consultation({
  assessment,
  renderFavorite,
}: {
  assessment: Assessment;
  renderFavorite?: (id: string) => ReactNode;
}) {
  if (scales.some(({ id }) => id === assessment.id)) {
    return (
      <ScalesGuide
        initialScale={assessment.id}
        renderFavorite={renderFavorite}
      />
    );
  }
  return (
    <section className="assessment-panel assessment-consultation">
      <h2>{assessment.title}</h2>
      <p>{assessment.purpose}</p>
      {renderFavorite?.(assessment.id)}
      {assessment.id === "glasgow" && glasgowTopic && (
        <p>
          {glasgowTopic.care} {glasgowTopic.risk}
        </p>
      )}
      <div className="assessment-actions">
        <a className="button" href={`${assessmentRoute}/${assessment.id}`}>
          Avaliar paciente
        </a>
        {assessment.theoryHref && (
          <a className="secondary" href={assessment.theoryHref}>
            Consultar conteúdo de referência
          </a>
        )}
      </div>
      <dl className="assessment-application">
        <div>
          <dt>Indicações</dt>
          <dd>{assessment.population}</dd>
        </div>
        <div>
          <dt>Limitações</dt>
          <dd>{assessment.limitations}</dd>
        </div>
      </dl>
      {assessment.steps?.length ? (
        <ol className="assessment-steps">
          {assessment.steps.map(({ title, detail }) => (
            <li key={title}>
              <strong>{title}</strong>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      ) : null}
      <details className="assessment-panel assessment-references">
        <summary>Critérios da escala</summary>
        {assessment.fields
          .filter(({ optional }) => !optional)
          .map((field) => (
            <section className="assessment-theory-field" key={field.id}>
              <h3>{field.label}</h3>
              {field.hint && <p>{field.hint}</p>}
              {field.options && (
                <ul>
                  {field.options.map(({ value, label, points }) => (
                    <li key={value}>
                      {points === undefined ? label : `${points} · ${label}`}
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
      </details>
      <AssessmentReferences assessment={assessment} />
    </section>
  );
}

function Summary({
  drafts,
  annotation,
  onChange,
}: {
  drafts: Drafts;
  annotation?: string;
  onChange: (value: string) => void;
}) {
  const applied = assessments.flatMap((assessment) => {
    const draft = drafts[assessment.id];
    if (!draft) return [];
    const result = assessmentResult(assessment, draft.answers);
    return result
      ? [
          {
            assessment,
            result,
            text: draft.annotation ?? makeAnnotation(assessment, draft, result),
          },
        ]
      : [];
  });
  const generated = applied.map(({ text }) => text).join("\n\n");

  return (
    <section
      className="assessment-panel assessment-summary"
      aria-labelledby="assessment-summary-title"
    >
      <h2 id="assessment-summary-title">Resumo da avaliação completa</h2>
      {applied.length ? (
        <>
          <ul>
            {applied.map(({ assessment, result }) => (
              <li key={assessment.id}>
                <a href={`${completeAssessmentRoute}/${assessment.id}`}>
                  {assessment.label}
                </a>
                <strong>{result.score ?? result.interpretation}</strong>
              </li>
            ))}
          </ul>
          <Annotation
            key={generated}
            title="Anotação consolidada"
            caption="Copiar avaliação completa"
            text={annotation ?? generated}
            onChange={onChange}
          />
        </>
      ) : (
        <p>
          Os resultados aparecem conforme você preenche as escalas aplicáveis.
        </p>
      )}
    </section>
  );
}

export default function ScalesHub({
  target,
  item,
  renderFavorite,
}: {
  target?: string;
  item?: string;
  renderFavorite?: (id: string) => ReactNode;
}) {
  const [drafts, setDrafts] = useState<Drafts>({});
  const [summaryNote, setSummaryNote] = useState<string>();
  const [status, setStatus] = useState("");
  const complete = target === "avaliacao-completa";
  const evaluation = complete || target === "avaliar";
  const assessment = findAssessment(
    evaluation
      ? item
      : target === "escala-de-coma-de-glasgow"
        ? "glasgow"
        : target,
  );
  const draft = assessment && (drafts[assessment.id] ?? emptyDraft);
  const edit = (id: string, value: Draft) => {
    setDrafts((current) => ({ ...current, [id]: value }));
    setSummaryNote(undefined);
    setStatus("");
  };
  const reset = (id?: string) => {
    if (id) setDrafts(({ [id]: _previous, ...rest }) => rest);
    else setDrafts({});
    setSummaryNote(undefined);
    setStatus(id ? "Avaliação da escala limpa." : "Avaliação completa limpa.");
  };

  return (
    <div className="assessment-hub">
      <nav className="assessment-nav" aria-label="Central de escalas clínicas">
        <a
          className="secondary"
          href={scalesRoute}
          aria-current={!target ? "page" : undefined}
        >
          <BookOpen size={17} aria-hidden="true" /> Todas as escalas
        </a>
        <a
          className="secondary"
          href={assessmentRoute}
          aria-current={target === "avaliar" ? "page" : undefined}
        >
          <Activity size={17} aria-hidden="true" /> Avaliar paciente
        </a>
        <a
          className="secondary"
          href={`${completeAssessmentRoute}${assessment ? `/${assessment.id}` : ""}`}
          aria-current={complete ? "page" : undefined}
        >
          <ClipboardCheck size={17} aria-hidden="true" /> Avaliação completa
        </a>
      </nav>
      {evaluation && (
        <p className="assessment-notice">
          Use apenas achados observados. Evite dados identificáveis nas
          anotações. As respostas permanecem na memória enquanto a central está
          aberta. Confira a aplicação com o protocolo do serviço e a equipe
          responsável.
        </p>
      )}
      {complete ? (
        <>
          <section className="assessment-panel assessment-switcher">
            <label htmlFor="assessment-complete-select">
              Escolher escala para a avaliação completa
            </label>
            <select
              id="assessment-complete-select"
              value={assessment?.id ?? ""}
              onChange={(event) => {
                window.location.hash = `${completeAssessmentRoute}${event.currentTarget.value ? `/${event.currentTarget.value}` : ""}`;
              }}
            >
              <option value="">Selecione uma escala</option>
              {instrumentGroups.map(({ name, instruments }) => (
                <optgroup key={name} label={name}>
                  {instruments.map(({ id, title }) => (
                    <option value={id} key={id}>
                      {title}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
            <button
              type="button"
              className="secondary"
              disabled={
                !Object.keys(drafts).length && summaryNote === undefined
              }
              onClick={() => reset()}
            >
              <Trash2 size={17} aria-hidden="true" /> Limpar avaliação completa
            </button>
          </section>
          {assessment && draft && (
            <AssessmentEditor
              key={assessment.id}
              assessment={assessment}
              draft={draft}
              onChange={(next) => edit(assessment.id, next)}
              onReset={() => reset(assessment.id)}
            />
          )}
          <Summary
            drafts={drafts}
            annotation={summaryNote}
            onChange={setSummaryNote}
          />
        </>
      ) : evaluation ? (
        assessment && draft ? (
          <AssessmentEditor
            key={assessment.id}
            assessment={assessment}
            draft={draft}
            onChange={(next) => edit(assessment.id, next)}
            onReset={() => reset(assessment.id)}
          />
        ) : (
          <>
            <h2>Avaliar paciente</h2>
            <InstrumentCards evaluateOnly />
          </>
        )
      ) : assessment ? (
        <>
          <a className="back" href={scalesRoute}>
            <ArrowLeft size={16} aria-hidden="true" /> Voltar às escalas
          </a>
          <Consultation
            assessment={assessment}
            renderFavorite={renderFavorite}
          />
        </>
      ) : (
        <>
          <InstrumentCards />
          <ScalesGuide renderFavorite={renderFavorite} />
        </>
      )}
      {evaluation && (
        <p className="assessment-status" role="status">
          {status}
        </p>
      )}
    </div>
  );
}
