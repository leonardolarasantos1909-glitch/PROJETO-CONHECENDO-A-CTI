import { useState } from "react";
import {
  calculateCardio,
  cardioFormulas,
  cardioResultText,
  type CardioCalculation,
} from "./cardio-calculations";
import "./cardio-calculators.css";

const kinds = Object.keys(cardioFormulas) as CardioCalculation[];

function CardioCalculator({ kind }: { kind: CardioCalculation }) {
  const tool = cardioFormulas[kind];
  const empty = () => tool.fields.map(() => "");
  const [values, setValues] = useState(empty);
  let result = "";
  let error = "";

  if (values.every((value) => value.trim() !== "")) {
    try {
      const { value, unit } = calculateCardio(kind, values);
      result = cardioResultText(kind, value, unit);
    } catch (reason) {
      error = (reason as Error).message;
    }
  }

  return (
    <details className="neuro-disclosure cardio-calculator">
      <summary>{tool.title}</summary>
      <form
        className="tool-form cardio-calculator-form"
        aria-label={tool.title}
        autoComplete="off"
        onSubmit={(event) => event.preventDefault()}
      >
        <p>{tool.formula}</p>
        {"note" in tool && <p>{tool.note}</p>}
        <div className="cardio-calculator-fields">
          {tool.fields.map(({ label }, index) => (
            <label key={label}>
              {label}
              <input
                inputMode={
                  "integer" in tool.fields[index] ? "numeric" : "decimal"
                }
                value={values[index]}
                onChange={(event) =>
                  setValues(
                    values.map((value, position) =>
                      position === index ? event.target.value : value,
                    ),
                  )
                }
              />
            </label>
          ))}
        </div>
        {error && <p role="alert">{error}</p>}
        {result && <output aria-live="polite">{result}</output>}
        <div className="cardio-calculator-actions">
          <button
            type="button"
            className="secondary"
            onClick={() => setValues([...tool.example])}
          >
            Usar exemplo
          </button>
          <button
            type="button"
            className="secondary"
            onClick={() => setValues(empty())}
            disabled={values.every((value) => value === "")}
          >
            Limpar
          </button>
        </div>
      </form>
    </details>
  );
}

export function CardioCalculators() {
  return (
    <div className="cardio-calculators">
      <p>
        Informe valores de casos fictícios nas unidades dos campos. O resultado
        é calculado conforme você digita.
      </p>
      {kinds.map((kind) => (
        <CardioCalculator key={kind} kind={kind} />
      ))}
    </div>
  );
}
