import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("cti-install-hint-v1", "shown"));
});

test("a Biblioteca abre o caderno nativo e a busca ignora maiúsculas e acentos", async ({ page }) => {
  await page.goto("/#biblioteca");
  await page.getByRole("link", { name: "Ler caderno digital como livro" }).click();

  await expect(page.getByRole("heading", { name: "Caderno de Bolso", exact: true })).toBeVisible();
  await expect(page.getByRole("region", { name: "Índice completo" })).toContainText("96 páginas");
  await expect(page.getByRole("link", { name: "Consultar PDF original" })).toHaveAttribute(
    "href",
    "/materiais/caderno-cti-adulto-digital.pdf",
  );

  await page.getByRole("searchbox", { name: "Pesquisar em todo o caderno" }).fill("PERFUSAO");
  const result = page.getByRole("region", { name: "Resultados da busca" })
    .getByRole("link", { name: /Página 5.*Perfusão e pressão/ });
  await expect(result.locator("mark").first()).toHaveText("Perfusão");
  await result.click();

  await expect(page).toHaveURL(/#caderno\/5\?q=PERFUSAO$/);
  const reader = page.locator(".pocket-book-page");
  await expect(reader.getByRole("heading", { name: "Perfusão e pressão", exact: true })).toBeVisible();
  const article = reader.getByRole("article");
  await expect(article.locator("mark").filter({ hasText: /^perfusão$/i }).first()).toBeVisible();
  await expect(reader.getByRole("link", { name: "Consultar PDF original" })).toHaveAttribute(
    "href",
    "/materiais/caderno-cti-adulto-digital.pdf#page=5",
  );
  await expect(reader.locator('iframe, canvas, img[src^="/caderno/pagina-"]')).toHaveCount(0);
});

test("a leitura segue referências internas e exibe tabelas nativas sem transbordar a tela", async ({ page }) => {
  await page.goto("/#caderno/4");
  const reader = page.locator(".pocket-book-page");
  await expect(reader.getByRole("heading", { name: "Referências e metas", exact: true })).toBeVisible();
  const sources = reader.getByRole("navigation", { name: "Links do documento" });
  await sources.getByRole("link", { name: "página 6", exact: true }).click();

  await expect(page).toHaveURL(/#caderno\/6$/);
  await expect(reader.getByRole("heading", { name: "Gasometria arterial", exact: true })).toBeVisible();
  const table = reader.getByRole("table").filter({ hasText: "Referência didática" });
  await expect(table.getByRole("columnheader", { name: "Dado", exact: true })).toBeVisible();
  await expect(table.getByRole("cell", { name: "7,35 a 7,45", exact: true })).toBeVisible();
  expect(await page.evaluate(() => {
    const { scrollWidth, clientWidth } = document.documentElement;
    return scrollWidth <= clientWidth + 1;
  })).toBe(true);

  await reader.getByRole("link", { name: "Página anterior" }).click();
  await expect(page).toHaveURL(/#caderno\/5$/);
  await reader.getByRole("link", { name: "Próxima página" }).click();
  await expect(page).toHaveURL(/#caderno\/6$/);
});

test("o visitante retoma a leitura e conserva as preferências e anotações após recarregar", async ({ page }) => {
  await page.goto("/#caderno/6");
  const reader = page.locator(".pocket-book-page");

  await reader.getByRole("combobox", { name: "Tamanho da letra" }).selectOption("large");
  await reader.getByRole("button", { name: "Marcar como lida", exact: true }).click();
  await reader.getByRole("button", { name: "Marcar página", exact: true }).click();
  await reader.getByRole("button", { name: "Favoritar capítulo", exact: true }).click();

  await reader.getByText("Anotação de estudo", { exact: true }).click();
  await reader.getByRole("textbox", { name: "Título da anotação" }).fill("Revisão teórica");
  const note = reader.getByRole("textbox", { name: "Anotação", exact: true });
  const saveNote = reader.getByRole("button", { name: "Salvar anotação" });
  await note.fill("Prontuário: 000000");
  await reader.getByRole("checkbox", { name: /Confirmo que a anotação não contém dados identificáveis/ }).check();
  await saveNote.click();
  await expect(reader.getByText(/Não foi possível salvar/)).toBeVisible();

  const noteText = "Rever a sequência de leitura no próximo estudo.";
  await note.fill(noteText);
  await saveNote.click();
  await expect(reader.getByText("Anotação salva.", { exact: true })).toBeVisible();

  await page.goto("/#caderno");
  await expect(page.getByRole("region", { name: "Progresso de leitura" })).toContainText("1 de 96 páginas concluídas");
  const bookmarks = page.getByRole("region", { name: "Marcadores de leitura" });
  await expect(bookmarks.getByRole("link", { name: /Gasometria arterial/ })).toHaveAttribute("href", "#caderno/6");
  await expect(page.getByRole("region", { name: "Capítulos favoritos" }).getByRole("link")).toHaveCount(1);
  const resume = page.getByRole("link", { name: "Retomar leitura" });
  await expect(resume).toHaveAttribute("href", "#caderno/6");
  await resume.click();
  await page.reload();

  await expect(reader.getByRole("combobox", { name: "Tamanho da letra" })).toHaveValue("large");
  await expect(reader.getByRole("button", { name: "Desmarcar leitura", exact: true })).toBeVisible();
  await expect(reader.getByRole("button", { name: "Remover marcador", exact: true })).toBeVisible();
  await expect(reader.getByRole("button", { name: "Remover favorito", exact: true })).toBeVisible();
  await reader.getByText("Anotação de estudo", { exact: true }).click();
  await expect(reader.getByRole("textbox", { name: "Título da anotação" })).toHaveValue("Revisão teórica");
  await expect(note).toHaveValue(noteText);
});
