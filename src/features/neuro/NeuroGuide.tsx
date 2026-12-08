import { useEffect, useState, type FormEvent } from "react";
import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";
import { NeuroCalculator } from "./NeuroCalculator";
import source from "./CTI_Conecta_Modulo_Neuro.md?raw";
import "./neuro.css";

const [preamble, ...chapters] = source.split(/^## /m);
const introduction = preamble.replace(/^# [^\n]+\n/, "").trim();
const sectionIds = [
  "avaliacao",
  "dispositivos",
  "escalas",
  "patologias",
  "cuidados",
  "medicamentos",
  "alertas",
  "ppc",
  "checklist",
  "registros",
  "casos",
  "referencias",
];
const sections = chapters.map((chapter) => {
  const lineEnd = chapter.indexOf("\n");
  const title = chapter.slice(0, lineEnd).trim();
  const number = Number(title.split(".", 1)[0]);
  return {
    id: sectionIds[number - 1] ?? `secao-${number}`,
    title,
    markdown: chapter.slice(lineEnd + 1).trim(),
  };
});
const optionKeys = ["A", "B", "C"];
const casePattern =
  /^\*\*(Caso \d+ — .+?)\.\*\* (.+?) A\) (.+?); B\) (.+?); C\) (.+?) \*\*Resposta ([ABC])\.\*\* (.+)$/;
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
};
const checklistComponents: Components = {
  ...markdownComponents,
  li({ children }) {
    return (
      <li>
        <label>
          <input type="checkbox" />
          <span>{children}</span>
        </label>
      </li>
    );
  },
};

function NeuroMarkdown({
  children,
  checklist = false,
}: {
  children: string;
  checklist?: boolean;
}) {
  return (
    <div className="neuro-content">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={checklist ? checklistComponents : markdownComponents}
      >
        {children}
      </Markdown>
    </div>
  );
}

function NeuroCase({
  title,
  situation,
  options,
  answer,
  explanation,
}: {
  title: string;
  situation: string;
  options: string[];
  answer: string;
  explanation: string;
}) {
  const [checked, setChecked] = useState<string | null>(null);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const selected = new FormData(event.currentTarget).get("answer");
    if (typeof selected === "string") setChecked(selected);
  }

  return (
    <form
      className="neuro-case"
      onSubmit={check}
      onChange={() => setChecked(null)}
    >
      <fieldset>
        <legend>{title}</legend>
        <p>{situation}</p>
        {options.map((option, index) => (
          <label key={optionKeys[index]}>
            <input
              type="radio"
              name="answer"
              value={optionKeys[index]}
              required
            />
            <span>
              {optionKeys[index]}) {option}
            </span>
          </label>
        ))}
      </fieldset>
      <button type="submit" className="button">
        Conferir resposta
      </button>
      {checked && (
        <p role="status" className="neuro-case-result">
          <strong>
            {checked === answer
              ? "Resposta correta."
              : `A resposta correta é ${answer}.`}
          </strong>{" "}
          {explanation}
        </p>
      )}
    </form>
  );
}

function NeuroCases({ markdown }: { markdown: string }) {
  const cases = markdown
    .split(/\n\s*\n/)
    .map((entry) => entry.match(casePattern));
  if (cases.some((entry) => !entry))
    return <NeuroMarkdown>{markdown}</NeuroMarkdown>;
  return cases.map((entry) => {
    if (!entry) return null;
    const [, title, situation, optionA, optionB, optionC, answer, explanation] =
      entry;
    return (
      <NeuroCase
        key={title}
        title={title}
        situation={situation}
        options={[optionA, optionB, optionC]}
        answer={answer}
        explanation={explanation}
      />
    );
  });
}

export default function NeuroGuide({ section }: { section?: string }) {
  useEffect(() => {
    if (!section) return;
    const heading = document.getElementById(`neuro-${section}`);
    if (!heading) return;
    const frame = requestAnimationFrame(() => {
      heading.scrollIntoView({ block: "start" });
      heading.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [section]);

  return (
    <div className="neuro-guide">
      <div className="neuro-overview">
        <NeuroMarkdown>{introduction}</NeuroMarkdown>
      </div>
      <nav className="neuro-index" aria-label="Índice do CTI Neuro">
        <h2>Índice do módulo</h2>
        <ul>
          {sections.map(({ id, title }) => (
            <li key={id}>
              <a
                href={`#neuro/${id}`}
                aria-current={section === id ? "location" : undefined}
              >
                {title}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {sections.map(({ id, title, markdown }) => (
        <section
          key={id}
          className="neuro-section"
          aria-labelledby={`neuro-${id}`}
        >
          <h2 id={`neuro-${id}`} tabIndex={-1}>
            {title}
          </h2>
          {id === "ppc" ? (
            <>
              <NeuroCalculator />
              <details>
                <summary>Orientações de cálculo</summary>
                <NeuroMarkdown>{markdown}</NeuroMarkdown>
              </details>
            </>
          ) : id === "checklist" ? (
            <div className="neuro-checklist">
              <NeuroMarkdown checklist>{markdown}</NeuroMarkdown>
            </div>
          ) : id === "casos" ? (
            <NeuroCases markdown={markdown} />
          ) : (
            <NeuroMarkdown>{markdown}</NeuroMarkdown>
          )}
        </section>
      ))}
    </div>
  );
}
