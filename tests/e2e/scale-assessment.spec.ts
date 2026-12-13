import { expect, test, type Page } from "@playwright/test";
import { coreAssessments } from "../../src/features/scale-assessment/core-assessments";
import { neuroAssessments } from "../../src/features/scale-assessment/neuro-assessments";
import { cardioAssessments } from "../../src/features/scale-assessment/cardio-assessments";
import { scaleConsultationHref } from "../../src/features/scale-assessment/assessment-route";

const base = "/#escalas";
const assessments = [
  ...coreAssessments,
  ...neuroAssessments,
  ...cardioAssessments,
];

function select(page: Page, field: string, value: string) {
  return page
    .getByRole("group", { name: field, exact: true })
    .locator(`input[value="${value}"]`)
    .check();
}

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-install-hint-v1", "shown");
    Object.defineProperty(navigator, "clipboard", {
      configurable: true,
      value: {
        writeText: async (value: string) => {
          Reflect.set(window, "testClipboard", value);
        },
      },
    });
  });
});

test("a central apresenta consulta e avaliação para as 14 escalas", async ({
  page,
}) => {
  await page.goto("/#inicio");
  await page
    .getByRole("region", { name: "Acessos rápidos" })
    .getByRole("link", { name: "Escalas", exact: true })
    .click();
  await page
    .getByRole("navigation", { name: "Central de escalas clínicas" })
    .getByRole("link", { name: "Avaliar paciente", exact: true })
    .click();
  await expect(page).toHaveURL(/#escalas\/avaliar$/);
  await expect(page.locator(".assessment-instrument")).toHaveCount(14);
  await page.getByRole("link", { name: "Todas as escalas" }).click();
  await expect(page.locator(".assessment-instrument")).toHaveCount(14);
  for (const assessment of assessments) {
    const card = page
      .locator(".assessment-instrument")
      .filter({
        has: page.getByRole("heading", { name: assessment.label, exact: true }),
      });
    await expect(
      card.getByRole("link", { name: "Consultar escala" }),
    ).toHaveAttribute("href", scaleConsultationHref(assessment.id));
    await expect(
      card.getByRole("link", { name: "Avaliar paciente" }),
    ).toHaveAttribute("href", `#escalas/avaliar/${assessment.id}`);
  }
  await page.goto(`${base}/rass`);
  await expect(
    page.getByRole("tabpanel").getByText("Pontuações descritas na escala"),
  ).toBeVisible();
  await page
    .getByRole("tabpanel")
    .getByRole("link", { name: "Avaliar paciente" })
    .click();
  await expect(page.locator(".assessment-editor")).toBeVisible();
  await page.goto(`${base}/escala-de-coma-de-glasgow`);
  await expect(
    page.getByRole("heading", {
      name: "Escala de Coma de Glasgow",
      exact: true,
    }),
  ).toBeVisible();
  await expect(page.getByRole("dialog")).toHaveCount(0);
});

test("Glasgow registra NT, atualiza a soma e permite revisar e copiar a anotação", async ({
  page,
}) => {
  await page.goto(`${base}/avaliar/glasgow`);
  const editor = page.locator(".assessment-editor");
  const result = editor.locator(".assessment-result");
  const score = result.locator(".assessment-score");
  await expect(editor.locator('input[type="radio"]:checked')).toHaveCount(0);
  await expect(editor.getByRole("progressbar")).toHaveAttribute("value", "0");
  await expect(score).toHaveCount(0);
  await select(page, "Abertura ocular", "4");
  await select(page, "Resposta verbal", "nt");
  await expect(score).toHaveCount(0);
  await select(page, "Resposta motora", "6");
  await expect(result).toContainText("Sem total");
  await expect(score).toHaveCount(0);
  const annotation = editor.getByLabel("Anotação de enfermagem");
  await expect(annotation).toHaveValue(/Resposta verbal · NT/);
  await select(page, "Resposta verbal", "5");
  await expect(score).toHaveText("15/15");
  await select(page, "Resposta motora", "4");
  await expect(score).toHaveText("13/15");
  await editor
    .getByLabel("Observações opcionais")
    .fill("Reavaliação demonstrativa.");
  await expect(annotation).toHaveValue(
    /Observações · Reavaliação demonstrativa/,
  );
  await expect(annotation).not.toHaveValue(
    /enfermeiro comunicado|mantida monitorização/i,
  );
  await annotation.fill("Anotação demonstrativa revisada.");
  await editor
    .getByRole("button", { name: "Copiar avaliação", exact: true })
    .click();
  await expect
    .poll(() => page.evaluate(() => Reflect.get(window, "testClipboard")))
    .toBe("Anotação demonstrativa revisada.");
  await editor.getByRole("button", { name: "Nova avaliação" }).click();
  await expect(score).toHaveCount(0);
  await expect(annotation).toHaveCount(0);
  await expect(editor.getByLabel("Observações opcionais")).toHaveValue("");
});

test("a avaliação completa preserva respostas das escalas selecionadas e permite limpar tudo", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 760 });
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto(`${base}/avaliacao-completa`);
  const picker = page.getByLabel("Escolher escala para a avaliação completa");
  const score = page.locator(".assessment-score");
  const summary = page.getByRole("region", {
    name: "Resumo da avaliação completa",
  });
  await picker.selectOption("glasgow");
  await select(page, "Abertura ocular", "4");
  await select(page, "Resposta verbal", "5");
  await select(page, "Resposta motora", "6");
  await picker.selectOption("rass");
  await select(page, "Nível de RASS observado", "-3");
  await expect(score).toHaveText("−3");
  await select(page, "Nível de RASS observado", "0");
  await expect(score).toHaveText("0");
  await picker.selectOption("evn");
  await select(page, "Intensidade referida", "4");
  await expect(score).toHaveText("4/10");
  await picker.selectOption("glasgow");
  await expect(score).toHaveText("15/15");
  await expect(summary.locator("li")).toHaveCount(3);
  await expect(summary.getByLabel("Anotação consolidada")).toHaveValue(
    /15\/15[\s\S]+RASS[\s\S]+4\/10/,
  );
  await summary
    .getByRole("button", { name: "Copiar avaliação completa" })
    .click();
  await expect
    .poll(() =>
      page.evaluate(() => String(Reflect.get(window, "testClipboard"))),
    )
    .toContain("15/15");
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(320);
  await page.getByRole("button", { name: "Limpar avaliação completa" }).click();
  await expect(summary.locator("li")).toHaveCount(0);
  await expect(score).toHaveCount(0);
  await picker.selectOption("rass");
  await expect(score).toHaveCount(0);
  await select(page, "Nível de RASS observado", "0");
  await page.reload();
  await expect(score).toHaveCount(0);
});

test("EVA distingue a linha contínua e BPS respeita o perfil de aplicação", async ({
  page,
}) => {
  await page.goto(`${base}/avaliar/eva`);
  const marker = page.getByRole("slider", {
    name: "Marca na linha contínua da EVA",
  });
  const score = page.locator(".assessment-score");
  await expect(marker).toHaveAttribute("aria-valuetext", "Sem marca");
  await expect(score).toHaveCount(0);
  await marker.press("Home");
  await expect(score).toHaveText("0/100");
  await marker.press("End");
  await expect(score).toHaveText("100/100");

  await page.goto(`${base}/avaliar/bps`);
  await expect(
    page.getByRole("group", { name: "Adaptação à ventilação mecânica" }),
  ).toHaveCount(0);
  await select(page, "Aplicabilidade da BPS", "nao");
  await expect(score).toHaveCount(0);
  await select(page, "Aplicabilidade da BPS", "sim");
  for (const field of [
    "Expressão facial",
    "Movimentos dos membros superiores",
    "Adaptação à ventilação mecânica",
  ]) {
    await select(page, field, "4");
  }
  await expect(score).toHaveText("12/12");
  await select(page, "Aplicabilidade da BPS", "nao");
  await expect(score).toHaveCount(0);
  await select(page, "Aplicabilidade da BPS", "sim");
  await expect(score).toHaveCount(0);
});
