import Markdown, { type Components } from "react-markdown";
import remarkGfm from "remark-gfm";

const citationPattern = /\[(\d+(?:\s*[,–-]\s*\d+)*)\]/g;

function expandCitation(group: string) {
  return group.split(",").flatMap((entry) => {
    const [start, end = start] = entry.trim().split(/[–-]/).map(Number);
    return end >= start && end - start < 100
      ? Array.from({ length: end - start + 1 }, (_, index) =>
          String(start + index),
        )
      : [String(start)];
  });
}

export function specialtyReferenceNumbers(markdown: string) {
  return [
    ...new Set(
      Array.from(markdown.matchAll(citationPattern)).flatMap((match) =>
        expandCitation(match[1]),
      ),
    ),
  ];
}

const externalLink: Components["a"] = ({ href, children }) => {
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
};

export function SpecialtyMarkdown({
  children,
  specialty,
  referenceRoute,
}: {
  children: string;
  specialty: string;
  referenceRoute?: string;
}) {
  const text = referenceRoute
    ? children.replace(citationPattern, (_, group: string) =>
        expandCitation(group)
          .map(
            (number) =>
              "[\\[" +
              number +
              "\\]](" +
              referenceRoute +
              "?ref=" +
              number +
              ")",
          )
          .join(", "),
      )
    : children;
  return (
    <div className="neuro-content">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: externalLink,
          table: ({ children }) => (
            <div
              className="neuro-table-scroll"
              role="region"
              aria-label={"Tabela do módulo " + specialty}
              tabIndex={0}
            >
              <table>{children}</table>
            </div>
          ),
        }}
      >
        {text}
      </Markdown>
    </div>
  );
}
