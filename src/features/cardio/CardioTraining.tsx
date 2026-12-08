import type { ReactNode } from "react";
import { SpecialtyMarkdown } from "../specialties/SpecialtyMarkdown";
import {
  SpecialtyCases,
  SpecialtyChecklist,
} from "../specialties/SpecialtyTraining";

const checklistPattern = /^(Recebimento|Durante|Passagem):\s+(.+)$/;
const casePattern =
  /^(\d+)\. (.+?) A (.+?); B (.+?); C (.+?); D (.+?)\. Correta ([ABCD])[.:] (.+)$/;

function SourceText({ markdown }: { markdown: string }) {
  return (
    <SpecialtyMarkdown
      specialty="CTI Cardio"
      referenceRoute="#cardio/referencias"
    >
      {markdown}
    </SpecialtyMarkdown>
  );
}

export function CardioChecklist({ markdown }: { markdown: string }) {
  const lines = markdown.trim().split(/\r?\n/);
  const groups = lines.flatMap((line) => {
    const match = line.match(checklistPattern);
    if (!match) return [];
    const [, title, body] = match;
    const items = body
      .split(/\. Exibir progresso e reiniciar/)[0]
      .replace(/\.$/, "")
      .split("[ ]")
      .slice(1)
      .map((item) => ({ text: item.trim().replace(/;$/, "") }));
    return items.length && items.every(({ text }) => text)
      ? [{ title, items }]
      : [];
  });
  if (groups.length !== lines.length) return <SourceText markdown={markdown} />;

  return (
    <>
      <p className="neuro-content">
        Checklist educacional e sem dados reais. Siga a prescrição da equipe.
      </p>
      <SpecialtyChecklist groups={groups} />
    </>
  );
}

export function CardioCases({ markdown }: { markdown: string }) {
  const lines = markdown.trim().split(/\r?\n/);
  const cases = lines.flatMap((line) => {
    const match = line.trim().match(casePattern);
    if (!match) return [];
    const [, number, situation, a, b, c, d, answer, explanation] = match;
    return [
      {
        title: `Caso ${number}`,
        situation,
        options: [a, b, c, d],
        answer,
        explanation,
      },
    ];
  });
  if (cases.length !== lines.length) return <SourceText markdown={markdown} />;

  return <SpecialtyCases cases={cases} />;
}

const sourceTitles = [
  "Avaliação cardiovascular",
  "Drenos",
  "Dor torácica e intercorrências",
  "Comunicação SBAR",
];

const practiceModels = [
  {
    title: "Alterações do ritmo cardíaco",
    href: "#cardio/ecg",
    related: "Eletrocardiograma",
    text: "[Horário] — Monitor exibiu [achado observado]. Pulso, sinais vitais e sintomas observados [achados]. [Horário] — [Profissional comunicado e resposta]. [6]",
  },
  {
    title: "Pós-operatório cardíaco",
    href: "#cardio/pos-operatorio",
    related: "Pós-operatório de cirurgia cardíaca",
    text: "[Horário] — Recepção após [procedimento e horário]. Registrados [ritmo, perfusão, PA, suporte, dor, ferida, drenos e intercorrências observadas]. [Exames ou cuidados pendentes informados à equipe]. [9]",
  },
  {
    title: "Marcapassos",
    href: "#cardio/dispositivos",
    related: "Dispositivos cardiovasculares",
    text: "[Horário] — Observados [espículas e complexos no monitor], [pulso e PA] e [fixação, conexões ou alertas]. [Sintomas e profissional comunicado, quando aplicável]. [8]",
  },
  {
    title: "Pressão arterial invasiva",
    href: "#cardio/hemodinamica",
    related: "Monitorização hemodinâmica",
    text: "[Horário] — PAI [valor observado e aspecto da curva]. [Condições do sítio, fixação e perfusão distal]. [Discrepância observada e comunicação à equipe, quando aplicável]. [13]",
  },
  {
    title: "Drogas vasoativas",
    href: "#cardio/medicamentos",
    related: "Medicamentos cardiovasculares",
    text: "[Horário] — Infusão prescrita conferida [identificação, bomba e acesso]. [PA/PAM, perfusão e condição do sítio observadas]. [Alterações e profissional comunicado, quando aplicável]. [7,14]",
  },
  {
    title: "Passagem de plantão",
    href: "#cardio/checklist",
    related: "Checklist de plantão",
    text: "[Horário] — Comunicados [última avaliação, metas e suporte atual], [intercorrências e horários], [infusões e débitos] e [pendências, restrições e alertas].",
  },
];

export function CardioLab({
  markdown,
  renderMarkdown,
}: {
  markdown: string;
  renderMarkdown: (markdown: string) => ReactNode;
}) {
  const passages = markdown.split(/\r?\n/).filter((line) => line.trim());
  return (
    <div className="neuro-content">
      <p>
        Exemplos fictícios para estudo. Registre apenas os achados observados e
        as ações efetivamente realizadas ao usar o registro institucional.
      </p>
      {passages.length === sourceTitles.length
        ? passages.map((passage, index) => (
            <details className="neuro-disclosure" key={sourceTitles[index]}>
              <summary>{sourceTitles[index]}</summary>
              {renderMarkdown(passage)}
            </details>
          ))
        : renderMarkdown(markdown)}
      <h3>Modelos para praticar a estrutura do registro</h3>
      {practiceModels.map(({ title, href, related, text }) => (
        <details className="neuro-disclosure" key={title}>
          <summary>{title}</summary>
          {renderMarkdown(text)}
          <p className="neuro-content">
            <a href={href}>{related}</a>
          </p>
        </details>
      ))}
    </div>
  );
}
