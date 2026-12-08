import "./neuro-diagrams.css";

function Flow({ label, steps }: { label: string; steps: string[] }) {
  return (
    <ol className="neuro-diagram-flow" aria-label={label}>
      {steps.map((step, index) => (
        <li key={step}>
          <span className="neuro-diagram-node">{step}</span>
          {index < steps.length - 1 && (
            <span className="neuro-diagram-arrow" aria-hidden="true">
              →
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}

export function NeuroDiagrams() {
  return (
    <section
      className="neuro-diagrams"
      aria-labelledby="neuro-diagrams-heading"
    >
      <h3 id="neuro-diagrams-heading">
        Esquemas de dispositivos e monitorização
      </h3>
      <p>
        O manejo dos dispositivos segue a prescrição e o protocolo da unidade.
      </p>

      <div className="neuro-diagram-grid">
        <figure className="neuro-diagram">
          <figcaption>DVE · Derivação Ventricular Externa</figcaption>
          <Flow
            label="Trajeto do líquido cefalorraquidiano na DVE"
            steps={[
              "Ventrículo cerebral",
              "Cateter ventricular",
              "Coletor externo",
            ]}
          />
          <p>
            O sistema drena líquido cefalorraquidiano (LCR) e pode permitir a
            monitorização da PIC conforme sua configuração.
          </p>
        </figure>

        <figure className="neuro-diagram">
          <figcaption>DVP · Derivação Ventriculoperitoneal</figcaption>
          <Flow
            label="Trajeto do líquido cefalorraquidiano na DVP"
            steps={["Ventrículo cerebral", "Cateter com válvula", "Peritônio"]}
          />
          <p>A derivação é interna e conduz o LCR para o peritônio.</p>
        </figure>

        <figure className="neuro-diagram">
          <figcaption>PIC e PPC · Relação entre pressões</figcaption>
          <div className="neuro-diagram-equation">
            <strong className="neuro-diagram-node">PAM</strong>
            <span className="neuro-diagram-operator">−</span>
            <strong className="neuro-diagram-node">PIC</strong>
            <span className="neuro-diagram-operator">=</span>
            <strong className="neuro-diagram-node">PPC</strong>
          </div>
          <p>
            A pressão de perfusão cerebral (PPC) é a diferença entre a pressão
            arterial média (PAM) e a pressão intracraniana (PIC), em mmHg. A PIC
            pode ser medida por cateter ventricular ou sensor
            intraparenquimatoso, entre outros.
          </p>
        </figure>

        <figure className="neuro-diagram">
          <figcaption>EEG e EEG contínuo (cEEG)</figcaption>
          <Flow
            label="Registro da atividade elétrica cerebral"
            steps={[
              "Atividade elétrica cerebral",
              "Eletrodos",
              "Registro do EEG",
            ]}
          />
          <p>
            A monitorização ajuda a equipe a investigar crises não convulsivas e
            a avaliar a resposta ao tratamento.
          </p>
        </figure>
      </div>
    </section>
  );
}
