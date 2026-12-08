import type { ReactNode } from "react";
import "./cardio-devices.css";

type Device = {
  title: string;
  steps: string[];
  introduction: string;
  care: string;
};

function splitBefore(text: string, phrase: string): [string, string] {
  const index = text.indexOf(phrase);
  if (index < 0) return ["", ""];
  return [text.slice(0, index).trim(), text.slice(index).trim()];
}

function deviceCards(markdown: string): Device[] | null {
  const sections = markdown
    .trim()
    .split(/^### /m)
    .slice(1)
    .map((section) => section.slice(section.indexOf("\n") + 1).trim());
  if (sections.length !== 6 || sections.some((section) => !section))
    return null;

  const [access, swanGanz, balloon, pacers, support, drains] = sections;
  const [arterial, central] = splitBefore(access, "CVC: acesso venoso central");
  const [arterialIntro, arterialCare] = splitBefore(
    arterial,
    "Observar integridade",
  );
  const [centralIntro, centralCare] = splitBefore(central, "observar sítio");
  const [swanIntro, swanCare] = splitBefore(
    swanGanz,
    "Observar curvas/valores",
  );
  const [balloonIntro, balloonCare] = splitBefore(
    balloon,
    "Observar perfusão distal",
  );
  const [pacerIntro, pacerNotes] = splitBefore(pacers, "Captura elétrica");
  const [pacerCare, defibrillator] = splitBefore(pacerNotes, "CDI pode");
  const [defibrillatorIntro, defibrillatorCare] = splitBefore(
    defibrillator,
    "observar sintomas",
  );
  const [ecmoIntro, impella] = splitBefore(support, "Impella é");
  const [impellaIntro, supportCare] = splitBefore(
    impella,
    "Observar sangramento",
  );
  const [transcutaneous, transvenous, epicardial] = pacerIntro.split("; ");
  if (
    ![
      arterialIntro,
      arterialCare,
      centralIntro,
      centralCare,
      swanIntro,
      swanCare,
      balloonIntro,
      balloonCare,
      pacerCare,
      defibrillatorIntro,
      defibrillatorCare,
      ecmoIntro,
      impellaIntro,
      supportCare,
      transcutaneous,
      transvenous,
      epicardial,
    ].every(Boolean)
  )
    return null;

  const pacerReferences =
    defibrillatorCare.match(/\s+(\[[\d, ]+\])$/)?.[0] ?? "";
  const sharedPacerCare = pacerCare + pacerReferences;
  return [
    {
      title: "PAI · Pressão arterial invasiva",
      steps: [
        "Acesso arterial",
        "Sistema de transdução",
        "Monitorização contínua",
      ],
      introduction: arterialIntro,
      care: arterialCare,
    },
    {
      title: "CVC e PVC",
      steps: [
        "Cateter venoso central",
        "Monitorização quando aplicável",
        "Pressão venosa central",
      ],
      introduction: centralIntro.replace(/;$/, "."),
      care: centralCare.replace(/^o/, "O"),
    },
    {
      title: "Cateter de Swan-Ganz",
      steps: [
        "Cateter de artéria pulmonar",
        "Pressões pulmonares, DC e saturação venosa mista conforme o modelo",
      ],
      introduction: swanIntro,
      care: swanCare,
    },
    {
      title: "BIA · Balão intra-aórtico",
      steps: [
        "Balão intra-aórtico",
        "Contrapulsação",
        "Suporte em situações selecionadas",
      ],
      introduction: balloonIntro,
      care: balloonCare,
    },
    {
      title: "Marcapasso transcutâneo",
      steps: [
        "Estímulo externo",
        "Resposta elétrica",
        "Resposta circulatória correspondente",
      ],
      introduction: `${transcutaneous}.`,
      care: sharedPacerCare,
    },
    {
      title: "Marcapasso transvenoso",
      steps: [
        "Eletrodo intracardíaco",
        "Resposta elétrica",
        "Resposta circulatória correspondente",
      ],
      introduction: `${transvenous[0].toUpperCase()}${transvenous.slice(1)}.`,
      care: sharedPacerCare,
    },
    {
      title: "Marcapasso epicárdico",
      steps: [
        "Fios no epicárdio",
        "Resposta elétrica",
        "Resposta circulatória correspondente",
      ],
      introduction: `${epicardial[0].toUpperCase()}${epicardial.slice(1)}`,
      care: sharedPacerCare,
    },
    {
      title: "CDI · Cardiodesfibrilador implantável",
      steps: [
        "Ritmo ventricular",
        "Dispositivo implantável",
        "Detecção e tratamento de arritmias ventriculares",
      ],
      introduction: defibrillatorIntro.replace(/;$/, "."),
      care: defibrillatorCare.replace(/^o/, "O"),
    },
    {
      title: "ECMO VA",
      steps: ["Suporte extracorpóreo", "Suporte circulatório e troca gasosa"],
      introduction: ecmoIntro.replace(/;$/, "."),
      care: supportCare,
    },
    {
      title: "Impella",
      steps: ["Bomba microaxial", "Suporte ventricular"],
      introduction: impellaIntro,
      care: supportCare,
    },
    {
      title: "Drenos mediastinais",
      steps: ["Mediastino", "Dreno", "Coletor"],
      introduction:
        "Dreno cirúrgico com coletor para acompanhar o débito do mediastino.",
      care: drains,
    },
    {
      title: "Drenos pleurais",
      steps: ["Espaço pleural", "Dreno", "Coletor"],
      introduction:
        "Dreno cirúrgico com coletor para acompanhar o débito do espaço pleural.",
      care: drains,
    },
  ];
}

export function CardioDevices({
  markdown,
  renderMarkdown,
}: {
  markdown: string;
  renderMarkdown: (markdown: string) => ReactNode;
}) {
  const devices = deviceCards(markdown);
  if (!devices) return renderMarkdown(markdown);

  return (
    <div className="cardio-device-list">
      <p>
        Os esquemas mostram a relação entre os componentes dos dispositivos.
      </p>
      {devices.map(({ title, steps, introduction, care }) => (
        <details className="cardio-device" key={title}>
          <summary>{title}</summary>
          <div className="cardio-device-content">
            <figure className="cardio-device-figure">
              <figcaption>Esquema educacional</figcaption>
              <ol
                className="cardio-device-flow"
                role="list"
                aria-label={`Componentes de ${title}`}
              >
                {steps.map((step, index) => (
                  <li key={step}>
                    <span className="cardio-device-node">{step}</span>
                    {index < steps.length - 1 && (
                      <span className="cardio-device-arrow" aria-hidden="true">
                        →
                      </span>
                    )}
                  </li>
                ))}
              </ol>
            </figure>
            <h3>Definição e finalidade</h3>
            {renderMarkdown(introduction)}
            <h3>Cuidados, complicações, alertas e limites de atuação</h3>
            {renderMarkdown(care)}
          </div>
        </details>
      ))}
    </div>
  );
}
