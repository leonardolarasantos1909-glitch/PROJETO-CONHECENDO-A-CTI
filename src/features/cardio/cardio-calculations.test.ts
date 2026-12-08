import { describe, expect, it } from "vitest";
import {
  calculateCardio,
  cardioFormulas,
  cardioResultText,
} from "./cardio-calculations";

describe("Calculadoras educacionais do CTI Cardio", () => {
  it.each([
    ["pam", 80, "80 mmHg"],
    ["pulsePressure", 60, "60 mmHg"],
    ["cardiacOutput", 5.6, "5,6 L/min"],
    ["cardiacIndex", 5.6 / 1.8, "3,11 L/min/m²"],
    ["bodySurface", 2, "2,00 m²"],
    ["shockIndex", 110 / 90, "1,22 adimensional"],
    ["urine", 0.5, "0,50 mL/kg/h"],
    ["balance", 400, "+400 mL"],
    ["regularRate", 75, "75 bpm"],
    ["irregularRate", 72, "72 bpm"],
  ] as const)("reproduz o exemplo de %s", (kind, expected, display) => {
    const result = calculateCardio(kind, cardioFormulas[kind].example);
    expect(result.value).toBeCloseTo(expected);
    expect(cardioResultText(kind, result.value, result.unit)).toBe(display);
  });

  it("aceita vírgula decimal, balanços negativos e volumes iguais a zero", () => {
    expect(calculateCardio("regularRate", ["2,5"]).value).toBe(120);
    expect(calculateCardio("balance", ["0", "100"]).value).toBe(-100);
    expect(calculateCardio("balance", ["0", "0"]).value).toBe(0);
    expect(calculateCardio("urine", ["0", "80", "3"]).value).toBe(0);
    expect(calculateCardio("pulsePressure", ["80", "80"]).value).toBe(0);
  });

  it.each([
    ["pam", ["0", "60"]],
    ["pam", ["60", "120"]],
    ["pulsePressure", ["60", "120"]],
    ["cardiacOutput", ["80", ""]],
    ["cardiacOutput", ["80", "9".repeat(309)]],
    ["cardiacOutput", ["9".repeat(308), "9".repeat(308)]],
    ["cardiacIndex", ["5,6", "0"]],
    ["bodySurface", ["180", "-1"]],
    ["shockIndex", ["110", "Infinity"]],
    ["urine", ["120", "80", "0"]],
    ["urine", ["120", "80"]],
    ["balance", ["1,2,3", "100"]],
    ["balance", ["0", "-100"]],
    ["regularRate", ["0"]],
    ["irregularRate", ["3,5", "10"]],
    ["irregularRate", ["12", "0"]],
  ] as const)("rejeita entrada inválida em %s", (kind, values) => {
    expect(() => calculateCardio(kind, [...values])).toThrow();
  });
});
