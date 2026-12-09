import { describe, expect, it } from "vitest";
import {
  applicability,
  cartActionCodes,
  cartItems,
  cartQuantityUnit,
  compartments,
} from "./cart-data";

function itemById(id: string) {
  const item = cartItems.find((entry) => entry.id === id);
  if (!item) throw new Error(`Registro ausente: ${id}`);
  return item;
}

describe("inventário institucional do carrinho adulto", () => {
  it("mantém os 108 registros dos 11 compartimentos nas páginas de origem", () => {
    expect(cartItems).toHaveLength(108);
    expect(new Set(cartItems.map(({ id }) => id)).size).toBe(108);
    expect(compartments.map(({ id, itens }) => [id, itens.length])).toEqual([
      ["externa", 10],
      ["superior", 20],
      ["gaveta-1", 1],
      ["gaveta-2", 18],
      ["gaveta-3", 10],
      ["gaveta-3-kit", 10],
      ["gaveta-4", 26],
      ["lateral-1", 3],
      ["lateral-2", 3],
      ["lateral-3", 5],
      ["frente", 2],
    ]);
    expect(
      [1, 2, 3, 4].map(
        (page) =>
          cartItems.filter(({ pagina_fonte }) => pagina_fonte === page).length,
      ),
    ).toEqual([31, 38, 37, 2]);

    const syringes = cartItems.filter(({ codigo }) => codigo === "4254");
    expect(
      syringes.map(({ compartmentId, quantidade_padrao }) => [
        compartmentId,
        quantidade_padrao,
      ]),
    ).toEqual([
      ["superior", "1"],
      ["gaveta-3-kit", "1"],
      ["lateral-1", "15"],
    ]);
    expect(
      cartItems
        .filter(({ codigo }) => codigo === "116770")
        .map(({ quantidade_padrao }) => quantidade_padrao),
    ).toEqual(["2", "4"]);
  });

  it("preserva as unidades de medida especiais e o limite textual de oxigênio", () => {
    for (const [id, quantity, unit] of [
      ["gaveta-2-08", "1 caixa", "caixa"],
      ["gaveta-4-24", "1 par", "par"],
      ["frente-01", ">100L", "L"],
      ["externa-01", "1", "unidade"],
    ]) {
      const item = itemById(id);
      expect(item.quantidade_padrao).toBe(quantity);
      expect(cartQuantityUnit(item)).toBe(unit);
    }
  });

  it("distingue os campos de conferência bloqueados dos códigos institucionais com #", () => {
    expect(
      cartItems
        .filter(({ campos_marcados_com_hash }) => campos_marcados_com_hash)
        .map(({ id }) => id),
    ).toEqual([
      "superior-11",
      "gaveta-2-01",
      "gaveta-2-13",
      "gaveta-2-16",
      "gaveta-3-kit-03",
      "gaveta-3-kit-08",
      "gaveta-4-19",
      "gaveta-4-20",
      "gaveta-4-21",
      "gaveta-4-22",
      "gaveta-4-23",
    ]);
    expect(itemById("externa-02")).toMatchObject({
      codigo: "#",
      campos_marcados_com_hash: false,
    });
    expect(itemById("superior-11")).toMatchObject({
      codigo: "2646",
      item: "Xilocaína 2% 10G geléia seringa (KIT MED)",
      campos_marcados_com_hash: true,
    });
  });

  it("mantém os seis códigos de ação e os textos da página 4", () => {
    expect(cartActionCodes).toEqual([
      { code: "1", label: "Aguardando reposição da prescrição via Farmácia" },
      { code: "2", label: "Aguardando reposição do item via CME" },
      {
        code: "3",
        label: "Aguardando reposição item vencido via Farmácia/Almoxarifado",
      },
      {
        code: "4",
        label: "Aguardando reposição item quebrado via Farmácia/Almoxarifado",
      },
      {
        code: "5",
        label:
          "Aguardando reposição item à vencer em 90 dias via Farmácia/Almoxarifado",
      },
      { code: "6", label: "Aguardando prescrição médica/enfermeiro" },
    ]);
  });
});

describe("regras de aplicabilidade da página 4", () => {
  it.each([
    ["externa-10", "tomografia", "", "applies"],
    ["externa-10", "maternidade-9", "", "applies"],
    ["externa-10", "maternidade-10", "", "not-applicable"],
    ["superior-04", "ctia", "", "applies"],
    ["superior-05", "emergencia", "", "not-applicable"],
    ["gaveta-3-01", "emergencia", "", "applies"],
    ["gaveta-3-07", "ctia", "", "applies"],
    ["gaveta-3-08", "bl16", "5", "not-applicable"],
    ["gaveta-3-09", "ctia", "", "verify"],
    ["gaveta-3-09", "ctia-a1", "", "applies"],
    ["gaveta-3-09", "ctia-a2", "", "applies"],
    ["gaveta-3-09", "emergencia", "", "not-applicable"],
    ["gaveta-3-09", "bl16", "", "verify"],
    ["gaveta-3-09", "bl16", "5", "applies"],
    ["gaveta-3-09", "bl16", "6", "not-applicable"],
    ["gaveta-3-10", "emergencia", "", "applies"],
    ["gaveta-4-10", "co", "", "applies"],
    ["gaveta-4-10", "emergencia", "", "not-applicable"],
    ["gaveta-4-18", "cti-area-2", "", "applies"],
    ["gaveta-4-18", "cc-2", "", "applies"],
    ["gaveta-4-18", "centro-recuperacao", "", "applies"],
    ["gaveta-4-18", "unidades-externas", "", "applies"],
    ["gaveta-4-18", "ctia-a2", "", "verify"],
    ["superior-20", "ctia-a2", "", "applies"],
    ["superior-20", "ctia-a1", "", "not-applicable"],
    ["superior-20", "cti-area-2", "", "verify"],
    ["superior-20", "cti-3a", "", "verify"],
    ["superior-20", "", "", "verify"],
    ["externa-02", "cti-3a", "", "applies"],
  ])("%s, unidade '%s', carrinho '%s' → %s", (id, unit, number, expected) => {
    expect(applicability(itemById(id), unit, number)).toBe(expected);
  });
});
