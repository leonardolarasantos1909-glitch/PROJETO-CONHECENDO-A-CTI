import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("cti-install-hint-v1", "shown"));
});

test("a Biblioteca oferece texto nativo, ilustração ampliável e PDF da mesma página", async ({ page }) => {
  await page.goto("/#biblioteca");
  const card = page.getByRole("article", { name: "Curativos e Cuidados com Feridas" });
  await card.getByRole("link", { name: "Ler no app" }).click();
  await expect(page.getByRole("heading", { name: "Índice da apostila" })).toBeVisible();
  await page.getByRole("searchbox", { name: "Pesquisar nesta apostila" }).fill("anatomia da pele");
  await expect(page.getByRole("status").filter({ hasText: /páginas encontradas/ })).toBeVisible();
  await page.locator('a[href^="#apostilas/curativos-feridas/4?q="]').click();
  await expect(page.getByText("Página 4 de 33", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Consultar PDF", exact: true })).toHaveAttribute("href", "#pdf/curativos-feridas?page=4");
  await page.getByRole("button", { name: "Ampliar ilustração" }).click();
  const illustration = page.getByRole("dialog", { name: "Ilustração ampliada" });
  await expect(illustration.getByRole("img")).toBeVisible();
  await expect(illustration.getByRole("img")).toHaveJSProperty("complete", true);
  await illustration.getByRole("button", { name: "Fechar" }).click();
  await expect(page.locator(".pocket-book-page__article iframe, .pocket-book-page__article canvas")).toHaveCount(0);
});

test("o catálogo farmacológico distingue cetamina de escetamina e vincula a diluição cadastrada", async ({ page }) => {
  await page.goto("/#farmacologia");
  await expect(page.getByText("16 fichas farmacológicas", { exact: true })).toBeVisible();
  await page.getByRole("searchbox", { name: "Pesquisar medicamento" }).fill("norepinefrina");
  await page.getByRole("link", { name: /^Noradrenalina/ }).click();
  await expect(page.getByRole("heading", { name: "Mecanismo de ação" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Ver registros na tabela de diluição" })).toHaveAttribute("href", "#diluicao?q=norepinefrina");
  await expect(page.getByRole("link", { name: /Medicações e Bombas de Infusão/ })).toHaveAttribute("href", "#apostilas/medicacoes-bombas-infusao/8");

  await page.goto("/#farmacologia/cetamina");
  await expect(page.getByText(/não discrimina uma apresentação de cetamina racêmica/)).toBeVisible();
  await expect(page.getByRole("link", { name: "Entrada de escetamina no acervo" })).toHaveAttribute("href", "#diluicao?q=escetamina");
});

test("as cinco apostilas nativas e a Farmacologia funcionam na primeira abertura offline", async ({ page, context }) => {
  test.setTimeout(65_000);
  await page.goto("/");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller), undefined, { timeout: 45_000 });
  await context.setOffline(true);
  try {
    await page.goto("/#apostilas/monitorizacao-equipamentos/16");
    await expect(page.getByText("Página 16 de 24", { exact: true })).toBeVisible();
    const picture = page.locator(".pocket-book-page__article").getByRole("img");
    await expect.poll(() => picture.evaluate((img: HTMLImageElement) => img.naturalWidth)).toBeGreaterThan(0);
    const pages = await page.evaluate(async () => {
      const names = ["cuidados-paciente-critico", "curativos-feridas", "evolucao-anotacao-enfermagem", "medicacoes-bombas-infusao", "monitorizacao-equipamentos"];
      return Promise.all(names.map(async (name) => (await fetch(`/apostilas/nativo/${name}.json`).then(response => response.json())).pages.length));
    });
    expect(pages).toEqual([26, 33, 22, 42, 24]);
    await page.goto("/#farmacologia/fentanil");
    await expect(page.getByRole("heading", { name: "Fentanil", exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { name: "Monitorização", exact: true })).toBeVisible();
  } finally {
    await context.setOffline(false);
  }
});
