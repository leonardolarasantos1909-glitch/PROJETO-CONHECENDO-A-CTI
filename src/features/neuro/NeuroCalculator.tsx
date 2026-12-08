import { useState } from "react";
import { numberInput } from "../calculator/calculations";
import "./neuro-calculator.css";

const emptyFields = { pam: "", pas: "", pad: "", pic: "" };
type Fields = typeof emptyFields;
type Result = {
  pam: number;
  pic: number;
  ppc: number;
  checkReadings: boolean;
};
type Outcome =
  | { kind: "empty" }
  | { kind: "error"; message: string }
  | { kind: "result"; result: Result };

const decimal = new Intl.NumberFormat("pt-BR", { maximumSignificantDigits: 12 });
const scientific = new Intl.NumberFormat("pt-BR", {
  notation: "scientific",
  maximumSignificantDigits: 6,
});

function format(value: number) {
  const magnitude = Math.abs(value);
  return (magnitude >= 1e9 || (magnitude > 0 && magnitude < 1e-6)
    ? scientific
    : decimal
  ).format(value);
}

function calculatePpc(fields: Fields, estimated: boolean): Outcome {
  const arterialFields = estimated ? [fields.pas, fields.pad] : [fields.pam];
  if ([...arterialFields, fields.pic].some((field) => !field.trim()))
    return { kind: "empty" };

  try {
    const read = (field: string) => numberInput(field.trim().replace(/^−/, "-"));
    const arterialReadings = arterialFields.map(read);
    const [first, second] = arterialReadings;
    if (estimated && first < second)
      throw new Error("A PAS deve ser maior ou igual à PAD.");
    const pam = estimated ? first / 3 + (second / 3) * 2 : first;
    const pic = read(fields.pic);
    const ppc = pam - pic;
    if (!Number.isFinite(ppc))
      throw new Error("Resultado fora do intervalo numérico. Confira os valores.");

    // Limites amplos para sinalizar possíveis erros de entrada.
    const checkReadings =
      arterialReadings.some((pressure) => pressure <= 0 || pressure > 300) ||
      Math.abs(pic) > 100;
    return { kind: "result", result: { pam, pic, ppc, checkReadings } };
  } catch (reason) {
    return { kind: "error", message: (reason as Error).message };
  }
}

function PressureChart({ pam, pic, ppc }: Result) {
  const pressures = [
    { label: "PAM", value: pam },
    { label: "PIC", value: pic },
    { label: "PPC", value: ppc },
  ];
  // Normaliza primeiro para manter o intervalo finito com entradas extremas.
  const scale = Math.max(1, Math.abs(pam), Math.abs(pic), Math.abs(ppc));
  const lower = Math.min(0, pam / scale, pic / scale, ppc / scale);
  const upper = Math.max(0, pam / scale, pic / scale, ppc / scale);
  const span = upper - lower || 1;
  const position = (value: number) => ((value / scale - lower) / span) * 100;
  const zero = position(0);

  return (
    <figure className="neuro-pressure-chart">
      <figcaption>Comparação das pressões em mmHg</figcaption>
      <p>A linha vertical marca zero. À esquerda ficam os valores negativos.</p>
      <dl>
        {pressures.map(({ label, value }) => {
          const point = position(value);
          return (
            <div key={label}>
              <dt>{label}</dt>
              <dd>
                <span className="neuro-pressure-track" aria-hidden="true">
                  <span
                    className="neuro-pressure-bar"
                    style={{
                      insetInlineStart: `${Math.min(zero, point)}%`,
                      inlineSize: `${Math.abs(point - zero)}%`,
                    }}
                  />
                  <span
                    className="neuro-pressure-zero"
                    style={{ insetInlineStart: `${zero}%` }}
                  />
                </span>
                <span className="neuro-pressure-value">{format(value)} mmHg</span>
              </dd>
            </div>
          );
        })}
      </dl>
    </figure>
  );
}

export function NeuroCalculator() {
  const [estimated, setEstimated] = useState(false);
  const [fields, setFields] = useState(emptyFields);
  const outcome = calculatePpc(fields, estimated);
  const result = outcome.kind === "result" ? outcome.result : null;

  return (
    <form
      className="tool-form neuro-calculator"
      autoComplete="off"
      noValidate
      onSubmit={(event) => event.preventDefault()}
    >
      <label>
        Origem da PAM
        <select
          value={estimated ? "estimated" : "measured"}
          onChange={(event) => {
            setEstimated(event.target.value === "estimated");
            setFields((previous) => ({ ...emptyFields, pic: previous.pic }));
          }}
        >
          <option value="measured">PAM medida</option>
          <option value="estimated">PAM estimada por PAS/PAD</option>
        </select>
      </label>
      {(estimated
        ? ([["pas", "PAS"], ["pad", "PAD"]] as const)
        : ([["pam", "PAM medida"]] as const)
      ).map(([name, label]) => (
        <label key={name}>
          {label} (mmHg)
          <input
            name={name}
            inputMode="decimal"
            required
            value={fields[name]}
            onChange={(event) => setFields({ ...fields, [name]: event.target.value })}
          />
        </label>
      ))}
      <label>
        PIC (mmHg)
        <input
          name="pic"
          required
          value={fields.pic}
          onChange={(event) => setFields({ ...fields, pic: event.target.value })}
        />
      </label>
      <output
        aria-live={outcome.kind === "error" ? "off" : "polite"}
        aria-atomic="true"
      >
        {outcome.kind === "empty" && "Preencha as pressões para calcular a PPC."}
        {outcome.kind === "error" && <span role="alert">{outcome.message}</span>}
        {result && (
          <>
            <strong>PPC calculada de {format(result.ppc)} mmHg</strong>
            <span>
              {estimated ? "PAM estimada" : "PAM medida"} de {format(result.pam)} mmHg
              e PIC de {format(result.pic)} mmHg.
            </span>
            {result.checkReadings && (
              <span>Valores incomuns. Confira as medidas e as unidades informadas.</span>
            )}
          </>
        )}
      </output>
      <p>
        PPC = PAM − PIC.
        {estimated && <> PAM estimada = (PAS + 2 × PAD) ÷ 3.</>}
      </p>
      {result && <PressureChart {...result} />}
      <p className="neuro-pressure-reference">
        A Brain Trauma Foundation recomenda PPC de 60 a 70 mmHg no traumatismo
        cranioencefálico grave em adultos. A equipe individualiza a meta conforme
        o quadro clínico.{" "}
        <a href="https://braintrauma.org/coma/guidelines/severe-tbi">
          Diretriz de TCE grave
        </a>
      </p>
    </form>
  );
}
