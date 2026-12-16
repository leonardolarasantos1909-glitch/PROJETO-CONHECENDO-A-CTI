import { expect, test } from "@playwright/test";
import {
  iotChecklist,
  iotMaterials,
  iotTrayCases,
} from "../../src/features/emergency/iot-content";
import {
  pcrCases,
  pcrRestockChecklist,
  pcrRhythms,
} from "../../src/features/emergency/pcr-content";

const emergency = "/#urgencia-emergencia";
const iotTitle = "Intubação Orotraqueal (IOT)";
const pcrTitle = "Parada Cardiorrespiratória (PCR)";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("cti-install-hint-v1", "shown"));
});

test("abre a seção pelo hub de estudos e mantém o atalho de registro de PCR", async ({ page }) => {
  await page.goto("/");
  const featured = page.getByRole("region", { name: "Conteúdos em destaque" });
  await expect(featured.getByRole("link", { name: /^Urgência e Emergência/ }))
    .toHaveAttribute("href", "#urgencia-emergencia");
  await page.goto("/#estudos");
  await page.getByRole("link", { name: "Urgência e emergência", exact: true }).click();
  await expect(page).toHaveURL(/#urgencia-emergencia$/);
  await expect(page.getByRole("heading", { name: "Urgência e Emergência", exact: true })).toBeVisible();
  await page.getByRole("link", { name: /^Intubação Orotraqueal \(IOT\)/ }).click();
  await expect(page).toHaveURL(/#urgencia-emergencia\/iot$/);
  await expect(page.getByRole("heading", { name: iotTitle, exact: true })).toBeVisible();

  const complete = page.getByRole("button", { name: "Marcar como concluído", exact: true });
  await complete.click();
  await expect(page.getByRole("button", { name: "Conteúdo concluído", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await page.reload();
  await expect(page.getByRole("button", { name: "Conteúdo concluído", exact: true })).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await page.getByRole("navigation", { name: "Navegação principal" })
    .getByRole("link", { name: "PCR", exact: true }).click();
  await expect(page).toHaveURL(/#rcp$/);
  await expect(page.getByRole("heading", { name: "RCP", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /iniciar compressões/i })).toBeEnabled();
});

test("consulta a IOT e treina a identificação de materiais e a preparação", async ({ page }) => {
  await page.goto(`${emergency}/iot`);
  await expect(page.getByRole("heading", { name: iotTitle, exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: /capnografia/i }).first()).toBeVisible();
  await expect(page.locator(".emergency-material-illustration").first()).toBeVisible();
  const resources = page.getByRole("navigation", { name: "Recursos relacionados", exact: true });
  await expect(resources.getByRole("link", { name: "Siglário", exact: true })).toHaveAttribute("href", "#glossario");
  const medicines = page.getByRole("region", { name: "Medicamentos", exact: true });
  await medicines.locator("summary").filter({ hasText: /^Analgésicos/ }).click();
  await expect(medicines.getByRole("link", { name: "Buscar na Diluição", exact: true }).first()).toHaveAttribute(
    "href",
    /^#diluicao\?q=/,
  );

  const checklist = page.getByRole("region", { name: "Preparação para IOT", exact: true });
  await expect(checklist.getByRole("checkbox")).toHaveCount(iotChecklist.length);
  const firstItem = checklist.getByRole("checkbox", { name: iotChecklist[0].text, exact: true });
  await firstItem.check();
  await expect(firstItem).toBeChecked();
  await checklist.getByRole("button", { name: "Limpar checklist", exact: true }).click();
  await expect(firstItem).not.toBeChecked();

  const tray = page.getByRole("region", { name: "Bandeja virtual", exact: true });
  const question = iotTrayCases[0];
  const answer = iotMaterials.find((material) => material.id === question.answer);
  if (!answer) throw new Error("O gabarito da bandeja deve corresponder a uma ficha de material.");
  await expect(tray.getByText(question.prompt, { exact: true })).toBeVisible();
  const confirm = tray.getByRole("button", { name: "Conferir resposta", exact: true });
  await expect(confirm).toBeDisabled();
  await tray.getByRole("radio", { name: answer.title, exact: true }).check();
  await confirm.click();
  await expect(tray.getByText(question.explanation, { exact: true })).toBeVisible();
  await tray.getByRole("button", { name: "Próxima pergunta", exact: true }).click();
  await expect(tray.getByText(iotTrayCases[1].prompt, { exact: true })).toBeVisible();
});

test("estuda ritmos, confere reposição e registra uma resposta educacional de PCR", async ({ page }) => {
  await page.goto(emergency);
  await page.getByRole("link", { name: /^Parada Cardiorrespiratória \(PCR\)/ }).click();
  await expect(page).toHaveURL(/#urgencia-emergencia\/pcr$/);
  await expect(page.getByRole("heading", { name: pcrTitle, exact: true })).toBeVisible();
  await expect(page.locator(".emergency-rhythm-trace")).toHaveCount(pcrRhythms.length);
  await expect(page.locator('a[href^="#rcp/carrinho"]').first()).toBeVisible();

  const restock = page.getByRole("region", { name: "Reposição do carrinho", exact: true });
  await expect(restock.getByRole("checkbox")).toHaveCount(pcrRestockChecklist.length);
  const replacement = restock.getByRole("checkbox", { name: pcrRestockChecklist[0].text, exact: true });
  await replacement.check();
  await expect(replacement).toBeChecked();

  const simulator = page.getByRole("region", { name: "Simulador de casos", exact: true });
  const secondCase = pcrCases[1];
  await simulator.getByLabel("Caso para estudo", { exact: true }).selectOption(secondCase.id);
  const question = secondCase.questions[0];
  await expect(simulator.getByText(question.prompt, { exact: true })).toBeVisible();
  await simulator.getByRole("radio", { name: question.options[question.correct], exact: true }).check();
  await simulator.getByRole("button", { name: "Conferir resposta", exact: true }).click();
  await expect(simulator.getByText(question.explanation, { exact: true })).toBeVisible();
  await simulator.getByRole("button", { name: "Próxima pergunta", exact: true }).click();
  const next = secondCase.questions[1];
  const wrongOption = next.options.find((_, index) => index !== next.correct);
  if (!wrongOption) throw new Error("A questão de PCR deve ter uma alternativa incorreta.");
  await simulator.getByRole("radio", { name: wrongOption, exact: true }).check();
  await simulator.getByRole("button", { name: "Conferir resposta", exact: true }).click();
  await expect(simulator.getByText(next.explanation, { exact: true })).toBeVisible();
  await simulator.getByRole("button", { name: "Ver resultado", exact: true }).click();
  await expect(simulator.getByRole("status")).toContainText("1 de 2 respostas corretas.");
  await simulator.getByRole("button", { name: "Recomeçar exercício", exact: true }).click();
  await expect(simulator.getByText(question.prompt, { exact: true })).toBeVisible();

  await page.goto("/#evolucao");
  const metrics = page.locator(".v2-study-metrics");
  await expect(metrics.locator("div").filter({ hasText: "Questões respondidas" }).locator("dd")).toHaveText("2");
  await expect(metrics.locator("div").filter({ hasText: "Percentual de acertos" }).locator("dd")).toHaveText("50%");
});

test("abre os dois módulos e seus exercícios offline em um dispositivo visitante", async ({ page, context }) => {
  test.setTimeout(45_000);
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Acessos rápidos" })).toBeVisible();
  await page.waitForFunction(() => Boolean(navigator.serviceWorker?.controller), undefined, { timeout: 25_000 });
  await context.setOffline(true);
  try {
    await page.goto(`${emergency}/iot`);
    await page.reload();
    await expect(page.getByRole("heading", { name: iotTitle, exact: true })).toBeVisible();
    await expect(page.getByRole("region", { name: "Bandeja virtual", exact: true })).toBeVisible();
    await page.goto(`${emergency}/pcr`);
    await page.reload();
    await expect(page.getByRole("heading", { name: pcrTitle, exact: true })).toBeVisible();
    await expect(page.locator(".emergency-rhythm-trace")).toHaveCount(pcrRhythms.length);
    await expect(page.getByRole("region", { name: "Simulador de casos", exact: true })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      page.viewportSize()!.width,
    );
  } finally {
    await context.setOffline(false);
  }
});
