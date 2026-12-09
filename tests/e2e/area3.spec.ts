import { expect, test } from "@playwright/test";
import { area3AtlasEntries } from "../../src/features/area3/area3-atlas-index";
import {
  area3SearchEntries,
  area3Sections,
} from "../../src/features/area3/area3-index";
import { area3References } from "../../src/features/area3/area3-references";

const root = "/#area-3";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-install-hint-v1", "shown");
  });
});

test("CTI Área 3 tem sete categorias e abre fichas pela busca integrada", async ({
  page,
}) => {
  await page.goto("/#modulos");
  await page.locator('a[href="#area-3"]').first().click();
  const guide = page.locator(".area3-guide");
  await expect(
    guide
      .getByRole("navigation", { name: "Categorias do CTI Área 3" })
      .getByRole("link"),
  ).toHaveCount(7);
  const query = guide.getByRole("searchbox", { name: "Buscar no CTI Área 3" });
  await query.fill("candidA auris");
  await guide.getByRole("link", { name: "Candida auris", exact: true }).click();
  await expect(page).toHaveURL(/#area-3\/atlas\/candida-auris$/);
  await expect(
    guide.getByRole("heading", { name: "Candida auris", exact: true }),
  ).toBeVisible();
  await expect(
    guide.getByText("Diagnóstico laboratorial", { exact: true }),
  ).toBeVisible();

  await page.goto(root);
  await query.fill("alarmes de diálise");
  await guide
    .getByRole("combobox", { name: "Categoria" })
    .selectOption("atlas");
  await expect(guide.getByText("0 assuntos encontrados")).toBeVisible();
  await guide
    .getByRole("combobox", { name: "Categoria" })
    .selectOption("ferramentas");
  await guide
    .getByRole("link", { name: "Simulador de alarmes de diálise" })
    .click();
  await expect(page).toHaveURL(/#area-3\/ferramentas\/alarmes$/);
  await guide.getByRole("radio").first().check();
  await guide.getByRole("button", { name: "Conferir resposta" }).click();
  await expect(guide.locator(".neuro-case-result")).toBeVisible();
});

test("CTI Área 3 abre todas as categorias, atlas e referências citadas", async ({
  page,
}) => {
  for (const { id } of area3Sections) {
    await page.goto(`${root}/${id}`);
    await expect(
      page.locator(`.area3-nav a[href="#area-3/${id}"]`),
    ).toHaveAttribute("aria-current", "location");
    await expect(page.locator(".area3-guide h2").first()).toBeVisible();
  }
  for (const { id, title } of area3AtlasEntries) {
    await page.goto(`${root}/atlas/${id}`);
    await expect(
      page
        .locator(".area3-guide")
        .getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
  for (const { id } of area3References) {
    await page.goto(`${root}/referencias?ref=${id}`);
    const item = page.locator(`#area3-reference-${id}`);
    await expect(item).toBeFocused();
    await expect(item.getByRole("link")).toHaveAttribute("href", /^https:\/\//);
  }
});

test("Atlas distingue resistência, espécies e doenças e aceita acentos na busca", async ({
  page,
}) => {
  await page.goto(`${root}/atlas`);
  const atlas = page.getByRole("region", { name: "Atlas de microbiologia" });
  await expect(atlas.getByRole("status")).toHaveText("28 fichas encontradas");
  const classification = atlas.getByLabel("Classificação");
  await classification.selectOption("Resistência");
  await expect(atlas.getByRole("status")).toHaveText("5 fichas encontradas");
  await expect(atlas.getByRole("link", { name: /^KPC/ })).toBeVisible();
  await expect(
    atlas.getByRole("link", { name: /^Klebsiella pneumoniae/ }),
  ).toHaveCount(0);
  await classification.selectOption("");
  await atlas.getByLabel("Buscar no atlas").fill("NOROVIRUS");
  await expect(atlas.getByRole("status")).toHaveText("1 ficha encontrada");
  await atlas.getByRole("link", { name: /^Norovírus/ }).click();
  await expect(atlas.getByRole("heading", { name: "Norovírus" })).toBeVisible();
  await atlas.locator('a[href="#area-3/atlas?q=NOROVIRUS"]').click();
  await expect(atlas.getByLabel("Buscar no atlas")).toHaveValue("NOROVIRUS");
});

test("CTI Área 3 abre as modalidades, precauções e ferramentas por link direto", async ({
  page,
}) => {
  for (const entry of area3SearchEntries) {
    const [, section, item] = entry.href.slice(1).split("/");
    if (!item || section === "atlas" || section === "nefrologia") continue;
    await page.goto(`/${entry.href}`);
    if (section === "terapias") {
      await expect(
        page.getByRole("navigation", { name: "Navegação de terapias" }),
      ).toBeVisible();
    } else if (section === "precaucoes") {
      await expect(
        page.getByRole("button", { name: "Ampliar cartaz" }),
      ).toBeVisible();
    } else {
      await expect(page.locator(`#area3-tool-${item}`)).toBeVisible();
    }
  }
});

test("CTI Área 3 ilustra terapia, vias de transmissão e cartaz em A4", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 740 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(`${root}/terapias/conceitos`);
  await page.getByRole("button", { name: "Convecção", exact: true }).click();
  const stage = page.getByRole("slider", { name: "Etapa da demonstração" });
  await stage.press("End");
  await expect(stage).toHaveValue("3");
  await expect(
    page.getByRole("img", { name: /esquemática de convecção/i }),
  ).toBeVisible();

  await page.goto(`${root}/biosseguranca`);
  await page.getByRole("radio", { name: "Gotículas", exact: true }).check();
  await page
    .getByRole("radio", { name: "Pressão positiva", exact: true })
    .check();
  const figures = page.locator(".area3-bio-diagram figure svg");
  await expect(figures).toHaveCount(2);
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);

  await page.goto(`${root}/precaucoes/contato`);
  await page.getByRole("button", { name: "Ampliar cartaz" }).click();
  const poster = page.getByRole("dialog", { name: "Precaução de contato" });
  await expect(poster.getByRole("img")).toBeVisible();
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.printCalled = "true";
    };
  });
  await poster.getByRole("button", { name: "Imprimir em A4" }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-print-called",
    "true",
  );
  await page.emulateMedia({ media: "print" });
  await expect(poster).toBeVisible();
  await expect(page.locator(".area3-guide")).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await poster.getByRole("button", { name: "Fechar cartaz" }).click();
  await expect(poster).toBeHidden();
});

test("CTI Área 3 usa a Calculadora e permite praticar EPI e checklist", async ({
  page,
}) => {
  await page.goto(`${root}/ferramentas/calculadoras`);
  const calculations = [
    {
      label: "Balanço hídrico",
      kind: "balance",
      values: ["1200", "950"],
      result: "250 mL",
    },
    {
      label: "Dose educacional de CRRT",
      kind: "crrt",
      values: ["1600", "80"],
      result: "20 mL/kg/h",
    },
    {
      label: "Remoção líquida estimada",
      kind: "fluid-removal",
      values: ["70", "4"],
      result: "280 mL",
    },
  ];
  for (const { label, kind, values, result } of calculations) {
    const opener = page.getByRole("button", { name: label, exact: true });
    await opener.click();
    const calculator = page.getByRole("dialog", { name: "Calculadora" });
    await expect(calculator.getByLabel("Cálculo")).toHaveValue(kind);
    const fields = calculator.getByRole("textbox");
    await fields.nth(0).fill(values[0]);
    await fields.nth(1).fill(values[1]);
    await calculator
      .getByRole("button", { name: "Calcular", exact: true })
      .click();
    await expect(calculator.locator("output")).toContainText(result);
    await calculator
      .getByRole("button", { name: "Fechar calculadora" })
      .click();
    await expect(opener).toBeFocused();
  }

  await page.goto(`${root}/ferramentas/epis`);
  await page.getByLabel("Cenário de assistência").selectOption("aerossois");
  await expect(
    page.getByRole("link", { name: "Consultar cuidados e cartaz" }),
  ).toHaveAttribute("href", "#area-3/precaucoes/aerossois");
  await page.goto(`${root}/ferramentas/checklist-dialise`);
  const first = page.getByRole("checkbox").first();
  await first.check();
  await expect(first).toBeChecked();
  await page.getByRole("button", { name: "Reiniciar checklist" }).click();
  await expect(first).not.toBeChecked();
});
