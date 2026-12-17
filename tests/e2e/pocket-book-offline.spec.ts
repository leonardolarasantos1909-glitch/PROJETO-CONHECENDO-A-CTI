import { expect, test } from "@playwright/test";

test("Caderno de Bolso abre pela primeira vez offline com as 96 páginas nativas", async ({ page, context }) => {
  test.setTimeout(50_000);
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Acessos rápidos" })).toBeVisible();
  await page.waitForFunction(
    () => Boolean(navigator.serviceWorker?.controller),
    undefined,
    { timeout: 30_000 },
  );

  await context.setOffline(true);
  try {
    await page.goto("/#caderno");
    await expect(page.getByRole("heading", { name: "Caderno de Bolso", exact: true })).toBeVisible();
    const pages = await page.evaluate(async () => {
      const response = await fetch("/caderno/nativo/conteudo.json");
      const book: { pages: { number: number }[] } = await response.json();
      return book.pages.map((page) => page.number);
    });
    expect(pages).toEqual(Array.from({ length: 96 }, (_, index) => index + 1));

    await page.goto("/#caderno/96");
    const reader = page.locator(".pocket-book-page");
    await expect(reader).toContainText("Observações");
    await expect(reader.locator("canvas, iframe")).toHaveCount(0);
    await page.reload();
    await expect(reader).toContainText("Observações");
  } finally {
    await context.setOffline(false);
  }
});
