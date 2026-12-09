import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
import { conferenceQuestions } from "../../src/features/crash-cart/cart-training";

const cartTitle = "Carrinho de Parada — Adulto";
const root = "/#rcp/carrinho";
const { compartimentos: compartments } = JSON.parse(
  readFileSync(
    new URL(
      "../../src/features/crash-cart/carrinho-parada-adulto.json",
      import.meta.url,
    ),
    "utf8",
  ),
) as typeof import("../../src/features/crash-cart/carrinho-parada-adulto.json");

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-install-hint-v1", "shown");
  });
});

test("abre o carrinho pela consulta rápida e pelas opções de RCP", async ({
  page,
}) => {
  await page.goto("/#inicio");
  const featured = page.locator(".module-card h3");
  await expect(featured.nth(0)).toHaveText("CTI Neuro");
  await expect(featured.nth(1)).toHaveText("CTI Cardio");
  await expect(featured.nth(2)).toHaveText("CTI Área 3");
  const shortcuts = page.getByRole("region", { name: "Consulta rápida" });
  await shortcuts.getByRole("link", { name: /Carrinho de Parada/ }).click();
  await expect(
    page.getByRole("heading", { name: cartTitle, exact: true }),
  ).toBeVisible();
  await expect(
    page
      .getByRole("navigation", { name: "Navegação do Carrinho de Parada" })
      .getByRole("link"),
  ).toHaveCount(7);
  await page.getByRole("link", { name: "Voltar à RCP" }).click();
  await page.getByRole("button", { name: "Informações", exact: true }).click();
  await page.getByRole("link", { name: cartTitle, exact: true }).click();
  await expect(page).toHaveURL(/#rcp\/carrinho$/);

  await page.goto("/#isolamento-contato");
  await expect(
    page.getByRole("heading", { name: "Isolamento de Contato", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Ampliar cartaz" }),
  ).toBeVisible();
});

test("ilustra 11 compartimentos e consulta o inventário, o código e a fonte PDF", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(root);
  const views = page.getByRole("group", { name: "Vista do carrinho" });
  for (const label of ["Frontal", "Lateral esquerda", "Perspectiva"]) {
    const option = views.getByRole("button", { name: label, exact: true });
    await option.click();
    await expect(option).toHaveAttribute("aria-pressed", "true");
  }
  await expect(page.locator(".cart-diagram-figure svg")).toBeVisible();
  const buttons = page
    .getByRole("group", { name: "Compartimentos do carrinho" })
    .getByRole("button");
  await expect(buttons).toHaveCount(11);
  for (const [index, compartment] of compartments.entries()) {
    await buttons.nth(index).click();
    await expect(page.locator(".crash-cart-contents h2")).toHaveText(
      compartment.nome,
    );
    await expect(page.locator(".crash-cart-content-list li")).toHaveCount(
      compartment.itens.length,
    );
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page
    .getByRole("link", { name: /Filtrar atlas neste compartimento/ })
    .click();
  const inventory = page.getByRole("region", { name: "Atlas e inventário" });
  await expect(inventory.getByRole("status")).toHaveText("2 de 108 registros");
  await inventory.getByLabel("Compartimento").selectOption("");
  await expect(inventory.getByRole("status")).toHaveText(
    "108 de 108 registros",
  );
  await inventory
    .getByRole("searchbox", { name: "Buscar por nome ou código" })
    .fill("4254");
  await expect(inventory.getByRole("status")).toHaveText("3 de 108 registros");

  await page.goto(`${root}/atlas/gaveta-3-09`);
  await page.getByLabel("Unidade para consulta").selectOption("bl16");
  await page.getByLabel("Número do carrinho", { exact: true }).fill("5");
  await expect(
    page.getByText("Aplicável conforme a nota da planilha"),
  ).toBeVisible();
  await page.getByLabel("Número do carrinho", { exact: true }).fill("6");
  await expect(
    page.getByText("Não previsto para esta unidade ou carrinho"),
  ).toBeVisible();

  await page.goto("/#pdf/planilha-carro-de-parada-adulto?page=4");
  await expect(
    page.getByRole("spinbutton", { name: "Página do PDF" }),
  ).toHaveValue("4");
  await expect(
    page.getByRole("button", { name: "Próxima", exact: true }),
  ).toBeDisabled();
  await expect(page.getByText("Carregando página…")).toBeHidden();
  await expect(page.locator(".pdf-canvas canvas")).toBeVisible();
  await expect(page.getByRole("alert")).toHaveCount(0);
});

test("checklist bloqueia campos da planilha e imprime relatório demonstrativo", async ({
  page,
}) => {
  await page.goto(`${root}/checklist`);
  const search = page.getByRole("searchbox", {
    name: "Buscar item por nome ou código",
  });
  await search.fill("cloreto de sodio 0,9% 250ml");
  const restricted = page
    .locator("details.cart-checklist-item")
    .filter({ hasText: "Cloreto de sódio 0,9% 250ML" })
    .first();
  await restricted.locator("summary").click();
  await expect(restricted.locator("input[disabled]")).toHaveCount(6);
  await expect(restricted.getByLabel("Quantidade conferida")).toHaveValue("#");

  await search.fill("torpedo");
  const oxygen = page
    .locator("details.cart-checklist-item")
    .filter({ hasText: "Torpedo de Oxig." });
  await oxygen.locator("summary").click();
  const quantity = oxygen.getByLabel("Quantidade conferida");
  await quantity.fill("100");
  await expect(
    oxygen.getByText("100 L · critério >100 L não atendido"),
  ).toBeVisible();
  await quantity.fill("100,5");
  await expect(oxygen.getByText("Sem divergência de quantidade")).toBeVisible();

  await page
    .getByRole("button", { name: "Gerar relatório demonstrativo" })
    .click();
  const report = page.getByRole("dialog", {
    name: "Relatório demonstrativo do carrinho de parada adulto",
  });
  await expect(
    report.locator("tbody tr:not(.cart-checklist-part)"),
  ).toHaveCount(108);
  await page.evaluate(() => {
    window.print = () => {
      document.body.dataset.cartPrintCalled = "true";
    };
  });
  await report.getByRole("button", { name: "Imprimir ou salvar PDF" }).click();
  await expect(page.locator("body")).toHaveAttribute(
    "data-cart-print-called",
    "true",
  );
  await page.emulateMedia({ media: "print" });
  await expect(report).toBeVisible();
  await expect(page.locator(".crash-cart")).toBeHidden();
  await page.emulateMedia({ media: "screen" });
  await report.getByRole("button", { name: "Fechar relatório" }).click();
  await expect(report).toBeHidden();
});

test("simuladores usam os compartimentos e códigos e os kits remetem ao inventário", async ({
  page,
}) => {
  await page.goto(`${root}/localizacao`);
  await page.getByRole("button", { name: "Iniciar jogo" }).click();
  const material = await page
    .locator(".cart-training-round h3")
    .first()
    .textContent();
  const location = compartments.find((compartment) =>
    compartment.itens.some(({ item }) => item === material),
  );
  expect(location).toBeDefined();
  await page
    .getByRole("group", { name: "Compartimentos do carrinho" })
    .getByRole("button")
    .filter({ has: page.getByText(location!.nome, { exact: true }) })
    .click();
  await expect(
    page.getByRole("heading", { name: "Resposta correta" }),
  ).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Consultar ficha no atlas" }),
  ).toHaveAttribute("href", /^#rcp\/carrinho\/atlas\//);

  await page.goto(`${root}/conferencia`);
  for (const [index, { divergence, code }] of conferenceQuestions.entries()) {
    await page.getByLabel("Divergência identificada").selectOption(divergence);
    await page.getByLabel("Código de ação da planilha").selectOption(code);
    await page.getByRole("button", { name: "Conferir resposta" }).click();
    await expect(
      page.getByRole("heading", { name: "Resposta correta" }),
    ).toBeVisible();
    await page
      .getByRole("button", {
        name:
          index === conferenceQuestions.length - 1
            ? "Ver resultado"
            : "Próximo caso",
      })
      .click();
  }
  await expect(
    page.getByRole("heading", { name: "Resultado da conferência simulada" }),
  ).toBeVisible();
  await page.goto(`${root}/medicamentos`);
  await expect(
    page.locator('a[href="#rcp/carrinho/atlas/gaveta-1-01"]'),
  ).toBeVisible();
  await expect(page.locator('a[href^="#diluicao?q="]').first()).toBeVisible();
  await page.goto(`${root}/revisao`);
  await expect(page.locator('.cart-study a[href="#rcp"]').first()).toBeVisible();
  await expect(
    page.getByRole("link", { name: /checklist/i }).last(),
  ).toBeVisible();
});
