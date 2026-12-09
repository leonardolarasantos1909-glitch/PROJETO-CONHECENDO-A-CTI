import { Calculator } from "lucide-react";

export type Area3Calculation = "balance" | "crrt" | "fluid-removal";

const calculations: {
  kind: Area3Calculation;
  label: string;
  formula: string;
  example: string;
}[] = [
  {
    kind: "balance",
    label: "Balanço hídrico",
    formula: "Entradas menos saídas, em mL, no mesmo período.",
    example: "1.200 mL de entradas − 950 mL de saídas = 250 mL.",
  },
  {
    kind: "crrt",
    label: "Dose educacional de CRRT",
    formula: "Vazão de efluente dividida pelo peso, em mL/kg/h.",
    example: "1.600 mL/h ÷ 80 kg = 20 mL/kg/h de efluente normalizado.",
  },
  {
    kind: "fluid-removal",
    label: "Remoção líquida estimada",
    formula: "Taxa média de remoção líquida multiplicada pelo tempo efetivo.",
    example: "70 mL/h × 4 h = 280 mL de remoção estimada.",
  },
];

export function Area3Calculators({
  openCalculator,
}: {
  openCalculator: (kind: Area3Calculation) => void;
}) {
  return (
    <div className="area3-calculations">
      <p>
        Abra a calculadora do CTI Conecta com a operação selecionada. Use os
        exemplos fictícios para conferir as unidades.
      </p>
      {calculations.map(({ kind, label, formula, example }) => (
        <section key={kind} className="area3-calculation">
          <h3>{label}</h3>
          <p>{formula}</p>
          <p>Exemplo fictício · {example}</p>
          <button
            className="secondary"
            type="button"
            onClick={() => openCalculator(kind)}
          >
            <Calculator size={16} aria-hidden="true" /> {label}
          </button>
        </section>
      ))}
    </div>
  );
}
