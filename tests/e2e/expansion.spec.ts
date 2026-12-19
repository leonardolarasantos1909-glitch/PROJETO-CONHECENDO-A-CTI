import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("cti-install-hint-v1", "shown"));
});

test("abre os três ambientes e conserva atalhos clínicos e personalização", async ({ page }) => {
  await page.goto("/");
  const areas = page.getByRole("region", { name: "Ambientes CTI Conecta" });
  await expect(areas.getByRole("link", { name: /^Study/ })).toHaveAttribute("href", "#estudos");
  await expect(areas.getByRole("link", { name: /^Simulator/ })).toHaveAttribute("href", "#simular");
  await areas.getByRole("link", { name: /^Plantão/ }).click();
  const quick = page.getByRole("region", { name: "Atalhos do plantão" });
  await expect(quick.getByRole("link", { name: "Acesso rápido à PCR" })).toHaveAttribute("href", "#rcp");
  await quick.getByText("Personalizar atalhos", { exact: true }).click();
  await quick.getByRole("checkbox", { name: "Central de Exames" }).check();
  await page.reload();
  await expect(quick.getByRole("link", { name: /^Central de Exames/ })).toBeVisible();
});

test("monta uma anotação com múltiplos acessos e revisão explícita", async ({ page }) => {
  await page.goto("/#plantao/anotacoes");
  await page.getByText("Acessos vasculares", { exact: true }).click();
  await page.getByRole("button", { name: "Adicionar acesso" }).click();
  await page.getByRole("button", { name: "Adicionar acesso" }).click();
  await page.getByRole("group", { name: "Acesso 1" }).getByLabel("Tipo de acesso").selectOption("CVC");
  await page.getByRole("group", { name: "Acesso 2" }).getByLabel("Tipo de acesso").selectOption("AVP");
  const preview = page.getByRole("region", { name: "Prévia do registro" });
  await expect(preview).toContainText("Tipo de acesso: CVC");
  await expect(preview).toContainText("Tipo de acesso: AVP");
  await expect(preview.getByRole("button", { name: "Copiar texto" })).toBeDisabled();
  await preview.getByRole("checkbox", { name: /Revisei o texto/ }).check();
  await expect(preview.getByRole("button", { name: "Copiar texto" })).toBeEnabled();
  await page.getByRole("link", { name: "Revisor de anotações", exact: true }).click();
  await page.getByRole("textbox", { name: "Anotação fictícia" }).fill("Paciente tá com tubo.");
  await page.getByRole("checkbox", { name: /tá.*está/ }).check();
  await expect(preview).toContainText("Paciente está com tubo.");
  await expect(page.getByRole("region", { name: "Informações a esclarecer" })).toContainText("tipo de tubo");
});

test("admissão registra pendências e a calculadora converte unidades informadas", async ({ page }) => {
  await page.goto("/#plantao/admissao");
  await page.getByLabel("Cenário fictício").selectOption("Cirurgia cardíaca");
  await page.getByLabel("Ventilador e materiais previstos").selectOption("Pendente");
  await expect(page.getByRole("heading", { name: "Pendências", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Reiniciar checklist" }).click();
  await expect(page.getByRole("heading", { name: "Pendências", exact: true })).toHaveCount(0);

  await page.goto("/#plantao/dva");
  await page.getByLabel("Taxa informada").fill("24");
  await page.getByLabel("Peso de referência (kg)").fill("80");
  await page.getByLabel("Quantidade de princípio ativo").fill("4");
  await page.getByLabel("Volume final da solução (mL)").fill("50");
  await page.getByRole("button", { name: "Calcular conversão" }).click();
  await expect(page.getByRole("heading", { name: "0,4 mcg/kg/min" })).toBeVisible();
});

test("os exercícios carregam offline e registram uma resposta educacional", async ({ page, context }) => {
  await page.goto("/");
  await page.waitForFunction(() => Boolean(navigator.serviceWorker.controller));
  await context.setOffline(true);
  try {
    await page.goto("/#simular");
    await expect(page.getByRole("heading", { name: "CTI Conecta Simulator" })).toBeVisible();
    await page.getByRole("radio", { name: /Confirmar a informação/ }).check();
    await page.getByRole("button", { name: "Conferir resposta" }).click();
    await expect(page.getByText("Resposta correta.", { exact: true })).toBeVisible();
    await page.goto("/#plantao/sbar");
    await page.getByRole("textbox", { name: "S — Situação" }).fill("Mudança respiratória no cenário fictício.");
    await expect(page.getByRole("region", { name: "Prévia do registro" })).toContainText("Mudança respiratória no cenário fictício.");
  } finally {
    await context.setOffline(false);
  }
});

test("abre um exame pela busca, calcula tendência e acessa o cálculo de oxigenação", async ({ page }) => {
  await page.goto("/#pesquisa");
  await page.getByRole("searchbox", { name: "Pesquisar pelo nome ou assunto" }).fill("PaO2 exames");
  const link = page.locator('a[href="#plantao/exames/pao2"]').first();
  await expect(link).toBeVisible();
  await link.click();
  await expect(page.getByRole("region", { name: "Exame selecionado" }).getByRole("heading", { name: "PaO₂" })).toBeVisible();
  for (const [label, value] of [["Valor atual", "80"], ["Limite inferior", "75"], ["Limite superior", "100"], ["Valor anterior (opcional)", "70"], ["Unidade do laudo", "mmHg"]]) {
    await page.getByLabel(label, { exact: true }).fill(value);
  }
  await page.getByRole("button", { name: "Comparar intervalo" }).click();
  await expect(page.getByRole("img", { name: "Tendência de 70 para 80 mmHg" })).toBeVisible();
  await page.getByRole("link", { name: "Relação PaO₂/FiO₂" }).click();
  await page.getByRole("button", { name: "Abrir calculadora" }).click();
  const dialog = page.getByRole("dialog");
  await dialog.getByLabel("PaO₂ do cenário (mmHg)").fill("80");
  await dialog.getByLabel("FiO₂ do cenário (%)").fill("40");
  await dialog.getByRole("button", { name: "Calcular", exact: true }).click();
  await expect(dialog).toContainText("200 mmHg");
});
