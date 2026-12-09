import sourceData from "./carrinho-parada-adulto.json";

export const cart = sourceData;
export const compartments = cart.compartimentos;
export type CartCompartment = (typeof compartments)[number];

export const cartItems = compartments.flatMap(({ id, nome, itens }) =>
  itens.map((item) => ({ ...item, compartmentId: id, compartmentName: nome })),
);
export type CartItem = (typeof cartItems)[number];

export const cartRoute = "#rcp/carrinho";
export const cartTitle = "Carrinho de Parada — Adulto";
export const cartSourceHref =
  "/materiais/carrinho/planilha-carro-de-parada-adulto.pdf";
export const cartPhotoHref = "/materiais/carrinho/carrinho-referencia.jpg";
export const cartActionCodes = Object.entries(cart.codigos_divergencia).map(
  ([code, label]) => ({ code, label }),
);
export const cartUnitNotes: Readonly<Record<string, string>> =
  cart.notas_itens_especificos;

export const cartUnits: readonly { id: string; label: string }[] = [
  { id: "cti-3a", label: "CTI Adulto 3A" },
  { id: "cti-3b", label: "CTI Adulto 3B" },
  { id: "cti-4a", label: "CTI Adulto 4A" },
  { id: "cti-5a", label: "CTI Adulto 5A" },
  { id: "cti-area-2", label: "CTI Adulto área 2 · como consta na nota" },
  { id: "ctia", label: "CTIA · área não informada" },
  { id: "ctia-a1", label: "CTIA A1 · nomenclatura da nota" },
  { id: "ctia-a2", label: "CTIA A2 · nomenclatura da nota" },
  { id: "cc-1", label: "Centro Cirúrgico · 1º andar" },
  { id: "cc-2", label: "Centro Cirúrgico · 2º andar" },
  { id: "centro-recuperacao", label: "Centro de Recuperação" },
  { id: "emergencia", label: "Emergência" },
  {
    id: "co",
    label: "CO · recuperação, emergência ou sala cirúrgica obstétrica",
  },
  { id: "maternidade-9", label: "Maternidade · 9º andar" },
  { id: "maternidade-10", label: "Maternidade · 10º andar" },
  { id: "tomografia", label: "Tomografia" },
  { id: "medicina-nuclear", label: "Medicina Nuclear" },
  { id: "ressonancia", label: "Ressonância" },
  { id: "neurofisiologia", label: "Neurofisiologia" },
  { id: "hemodialise", label: "Hemodiálise" },
  { id: "endoscopia", label: "Endoscopia" },
  { id: "hemodinamica", label: "Hemodinâmica" },
  { id: "oncologia", label: "Oncologia" },
  { id: "radioterapia", label: "Radioterapia" },
  { id: "bloco-b-5", label: "5º andar · Bloco B" },
  { id: "bl16", label: "BL16 · nomenclatura da nota" },
  { id: "unidades-externas", label: "Unidades Externas" },
  { id: "outra", label: "Outra unidade ou identificação a confirmar" },
];

export function cartQuantityUnit(item: CartItem) {
  const quantity = item.quantidade_padrao.toLowerCase();
  if (quantity.endsWith("caixa")) return "caixa";
  if (quantity.endsWith("par")) return "par";
  if (quantity.endsWith("l")) return "L";
  return "unidade";
}

const ctia = ["ctia", "ctia-a1", "ctia-a2"];
const ctiaSubunits = ["ctia-a1", "ctia-a2"];
const headerCtiUnits = ["cti-3a", "cti-3b", "cti-4a", "cti-5a"];

export function applicability(
  item: CartItem,
  unit: string,
  cartNumber = "",
): "applies" | "not-applicable" | "verify" {
  const note = item.nota_especifica;
  if (!note) return "applies";
  if (unit === "outra" || !cartUnits.some(({ id }) => id === unit))
    return "verify";

  if (note === "***" && item.id === "gaveta-3-09") {
    if (unit === "bl16") {
      if (!/^\d+$/.test(cartNumber.trim())) return "verify";
      return Number(cartNumber) === 5 ? "applies" : "not-applicable";
    }
    if (ctiaSubunits.includes(unit)) return "applies";
    return ["ctia", "cti-area-2", "bloco-b-5", ...headerCtiUnits].includes(unit)
      ? "verify"
      : "not-applicable";
  }

  if (note === "*****") {
    if (
      [
        "cti-area-2",
        "cc-1",
        "cc-2",
        "centro-recuperacao",
        "emergencia",
        "unidades-externas",
      ].includes(unit)
    )
      return "applies";
    return [...ctia, ...headerCtiUnits].includes(unit)
      ? "verify"
      : "not-applicable";
  }

  if (note === "****") return unit === "co" ? "applies" : "not-applicable";

  if (["cti-area-2", ...headerCtiUnits].includes(unit)) return "verify";
  if (note === "******") {
    if (unit === "ctia") return "verify";
    return unit === "ctia-a2" ? "applies" : "not-applicable";
  }
  if (note === "*")
    return [...ctia, "maternidade-9", "tomografia"].includes(unit)
      ? "applies"
      : "not-applicable";
  if (note === "**") return ctia.includes(unit) ? "applies" : "not-applicable";
  if (note === "***")
    return [...ctia, "emergencia"].includes(unit)
      ? "applies"
      : "not-applicable";
  return "verify";
}
