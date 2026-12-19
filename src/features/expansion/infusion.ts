import { numberInput } from "../calculator/calculations";

export const infusionUnits = {
  "mL/h": { dimension: "volume", perKg: false, factor: 1 },
  "mg/h": { dimension: "mass", perKg: false, factor: 1 },
  "mcg/h": { dimension: "mass", perKg: false, factor: 0.001 },
  "mcg/min": { dimension: "mass", perKg: false, factor: 0.06 },
  "mg/kg/h": { dimension: "mass", perKg: true, factor: 1 },
  "mcg/kg/h": { dimension: "mass", perKg: true, factor: 0.001 },
  "mcg/kg/min": { dimension: "mass", perKg: true, factor: 0.06 },
  "unidades/h": { dimension: "biological", perKg: false, factor: 1 },
  "unidades/min": { dimension: "biological", perKg: false, factor: 60 },
} as const;
export type InfusionUnit = keyof typeof infusionUnits;
export type StrengthUnit = "mg" | "mcg" | "unidades";

export function positiveNumber(value: string, label: string) {
  const number = numberInput(value);
  if (number <= 0) throw new Error(`${label} deve ser maior que zero.`);
  return number;
}

export function convertInfusion(input: {
  rate: string; from: InfusionUnit; to: InfusionUnit; weight: string;
  strength: string; strengthUnit: StrengthUnit; finalVolume: string; directConcentration?: boolean;
}) {
  const from = infusionUnits[input.from];
  const to = infusionUnits[input.to];
  if (!from || !to) throw new Error("Selecione unidades válidas.");
  const rate = numberInput(input.rate);
  if (rate < 0) throw new Error("A taxa não pode ser negativa.");
  const usesVolume = from.dimension !== to.dimension && [from.dimension, to.dimension].includes("volume");
  const usesWeight = from.perKg !== to.perKg;
  const weight = usesWeight ? positiveNumber(input.weight, "O peso") : 1;
  const concentrationUnit = input.strengthUnit === "unidades" ? "unidades/mL" : "mg/mL";
  const densityDimension = input.strengthUnit === "unidades" ? "biological" : "mass";
  const concentration = usesVolume
    ? positiveNumber(input.strength, input.directConcentration ? "A concentração" : "A quantidade")
      * (input.strengthUnit === "mcg" ? 0.001 : 1)
      / (input.directConcentration ? 1 : positiveNumber(input.finalVolume, "O volume final"))
    : 1;
  if (usesVolume && (!Number.isFinite(concentration) || concentration <= 0)) {
    throw new Error("Concentração fora do intervalo numérico. Confira os valores.");
  }
  const fromDimension = from.dimension === "volume" && usesVolume ? densityDimension : from.dimension;
  const toDimension = to.dimension === "volume" && usesVolume ? densityDimension : to.dimension;
  if (fromDimension !== toDimension) throw new Error("A conversão exige a mesma dimensão. Unidades biológicas não equivalem a massa.");
  const multiplier = from.factor * (from.perKg ? weight : 1) * (from.dimension === "volume" && usesVolume ? concentration : 1);
  const divider = to.factor * (to.perKg ? weight : 1) * (to.dimension === "volume" && usesVolume ? concentration : 1);
  const value = rate * multiplier / divider;
  if (!Number.isFinite(value) || (rate > 0 && value === 0)) throw new Error("Resultado fora do intervalo numérico. Confira os valores e as unidades.");
  return { value, concentration: usesVolume ? concentration : null, concentrationUnit, multiplier, divider };
}
