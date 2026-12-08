import { test, expect } from "@playwright/test";
test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-install-hint-v1", "shown");
  });
});
test("início, identidade, menu e rotas diretas", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/CTI Conecta/);
  await expect(
    page.getByText("Sua jornada de aprendizado", { exact: true }),
  ).toHaveCount(0);
  await expect(
    page.getByText("Selecione seu perfil", { exact: true }),
  ).toHaveCount(0);
  await page.getByRole("button", { name: "Calculadora", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Cálculo", exact: true })
    .selectOption("drip");
  await page.getByLabel("Volume (mL)", { exact: true }).fill("500");
  await page.getByLabel("Tempo", { exact: true }).fill("2");
  await page.getByRole("button", { name: "Calcular", exact: true }).click();
  await expect(page.locator("output")).toContainText("83,333");
  await page.getByRole("button", { name: "Fechar calculadora" }).click();
  await page.getByRole("button", { name: "Calculadora", exact: true }).click();
  await page
    .getByRole("combobox", { name: "Cálculo", exact: true })
    .selectOption("drip");
  await expect(page.getByLabel("Volume (mL)", { exact: true })).toHaveValue("");
  await page.keyboard.press("Escape");
  for (const [route, title] of [
    ["clinica", "Enciclopédia clínica"],
    ["diluicao", "Tabela institucional de diluição"],
    ["integracao", "Checklist de integração"],
    ["cti-virtual", "CTI virtual educativo"],
    ["projeto", "Conhecimento que aproxima."],
  ]) {
    await page.goto(`/#${route}`);
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
    await page.reload();
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
    await page.goto("/" + route);
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeVisible();
  }
});
test("CTI Neuro navega pelas 12 categorias e integra fontes e Diluição", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", {
      name: /CTI Neuro.*Assistência de Enfermagem Neurointensiva/,
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "CTI Neuro", exact: true }),
  ).toBeVisible();
  await expect(
    page.getByText("Material educacional com validação clínica pendente."),
  ).toBeVisible();
  const dashboard = page.getByRole("navigation", {
    name: "Categorias do CTI Neuro",
  });
  await expect(dashboard.getByRole("link")).toHaveCount(12);
  const search = page.getByRole("searchbox", { name: "Buscar no CTI Neuro" });
  await search.fill("aneurisma");
  await page
    .getByRole("combobox", { name: "Categoria", exact: true })
    .selectOption("patologias");
  await expect(dashboard.getByRole("link")).toHaveCount(1);
  await dashboard.getByRole("link").click();
  await expect(page).toHaveURL(/#neuro\/patologias$/);
  await expect(page.getByRole("table")).toBeVisible();
  await page.getByRole("link", { name: /Categorias do CTI Neuro/ }).click();
  await expect(search).toHaveValue("aneurisma");

  for (const [id, title] of [
    ["avaliacao", "Avaliação neurológica"],
    ["dispositivos", "Dispositivos e monitorização"],
    ["escalas", "Escalas neurológicas interativas"],
    ["patologias", "Patologias neurológicas"],
    ["cuidados", "Cuidados de enfermagem"],
    ["medicamentos", "Medicamentos neurointensivos"],
    ["alertas", "Emergências neurológicas"],
    ["ppc", "Calculadora neurointensiva"],
    ["checklist", "Checklist de plantão"],
    ["registros", "Laboratório de anotações de enfermagem"],
    ["casos", "Simulador de casos clínicos"],
    ["referencias", "Referências científicas"],
  ]) {
    await page.goto("/#neuro/" + id);
    await expect(
      page.getByRole("heading", { name: title, exact: true }),
    ).toBeFocused();
    await expect(page.locator(".neuro-section")).toHaveCount(1);
  }
  await expect(page.locator(".neuro-reference-list > li")).toHaveCount(19);
  await expect(page.locator(".neuro-section a[href^='https://']")).toHaveCount(
    24,
  );

  await page.goto("/#neuro/avaliacao");
  await page.getByRole("link", { name: "[1]", exact: true }).click();
  await expect(page.locator("#neuro-reference-1")).toBeFocused();
  await expect(page.locator("#neuro-reference-1")).toContainText(
    "Brain Trauma Foundation",
  );

  await page.goto("/#neuro/dispositivos");
  await expect(
    page.getByRole("region", {
      name: "Esquemas de dispositivos e monitorização",
    }),
  ).toBeVisible();
  await page
    .getByText("DVE — Derivação Ventricular Externa", { exact: true })
    .last()
    .click();
  await expect(page.getByText(/Por que o nivelamento importa/)).toBeVisible();

  await page.goto("/#neuro/medicamentos");
  await page.getByRole("link", { name: "Levetiracetam", exact: true }).click();
  await expect(
    page.locator(".dilution-panel input[type='search']"),
  ).toHaveValue("levetiracetam");
  await expect(page.locator(".dilution-card").first()).toContainText(
    /levetiracetam/i,
  );
});

test("CTI Neuro calcula PPC em tempo real e não soma Glasgow não testável", async ({
  page,
}) => {
  await page.goto("/#neuro/ppc");
  await page.getByLabel("PAM medida (mmHg)").fill("75");
  const pic = page.getByLabel("PIC (mmHg)", { exact: true });
  await pic.fill("25");
  await expect(page.locator("output")).toContainText("50 mmHg");
  await expect(page.getByText("Comparação das pressões em mmHg")).toBeVisible();
  await pic.fill("-2,5");
  await expect(page.locator("output")).toContainText("77,5 mmHg");
  await page
    .getByRole("combobox", { name: /Origem da PAM/ })
    .selectOption("estimated");
  await page.getByLabel("PAS (mmHg)", { exact: true }).fill("120");
  const pad = page.getByLabel("PAD (mmHg)", { exact: true });
  await pad.fill("75");
  await pic.fill("25");
  await expect(page.locator("output")).toContainText("PAM estimada de 90 mmHg");
  await pad.fill("125");
  await expect(page.getByRole("alert")).toContainText("PAS");
  await expect(page.getByText("Comparação das pressões em mmHg")).toHaveCount(
    0,
  );

  await page.goto("/#neuro/escalas");
  await expect(page.locator(".neuro-scale")).toHaveCount(6);
  await page
    .locator(".neuro-scale > summary")
    .getByText("Glasgow (GCS)", { exact: true })
    .click();
  await page
    .getByRole("combobox", { name: /Abertura ocular/ })
    .selectOption("4");
  await page
    .getByRole("combobox", { name: /Resposta motora/ })
    .selectOption("6");
  const verbal = page.getByRole("combobox", { name: /Resposta verbal/ });
  await verbal.selectOption("5");
  await expect(page.locator(".neuro-scale[open] output")).toContainText(
    "15/15",
  );
  await verbal.selectOption("nt");
  await expect(page.locator(".neuro-scale[open] output")).toContainText(
    "Sem total",
  );
});

test("CTI Neuro acompanha e reinicia checklist e casos", async ({ page }) => {
  await page.goto("/#neuro/checklist");
  const item = page.getByRole("checkbox", { name: /Confirmar diagnóstico/ });
  const checklist = page.getByRole("progressbar", {
    name: "Progresso do checklist",
  });
  await item.check();
  await expect(checklist).toHaveAttribute("value", "1");
  await page.getByRole("button", { name: "Reiniciar checklist" }).click();
  await expect(item).not.toBeChecked();
  await expect(checklist).toHaveAttribute("value", "0");

  await page.goto("/#neuro/casos");
  const progress = page.getByRole("progressbar", {
    name: "Progresso dos casos",
  });
  const caseForm = page.locator(".neuro-case");
  await expect(caseForm.getByRole("status")).toHaveCount(0);
  for (const [index, answer] of ["C", "B", "B", "B", "C"].entries()) {
    await caseForm.locator('input[value="' + answer + '"]').check();
    await caseForm.getByRole("button", { name: "Conferir resposta" }).click();
    await expect(caseForm.getByRole("status")).toContainText(
      "Resposta correta.",
    );
    await expect(progress).toHaveAttribute("value", String(index + 1));
    if (index < 4)
      await page.getByRole("button", { name: "Próximo caso" }).click();
  }
  await expect(page.getByText(/Pontuação final.*5 de 5 acertos/)).toBeVisible();
  await page.getByRole("button", { name: "Repetir treinamento" }).click();
  await expect(progress).toHaveAttribute("value", "0");
  await expect(caseForm.getByText(/Caso 1/)).toBeVisible();
});
test("Diluição preserva apresentações e filtra nomes, vias e riscos", async ({
  page,
}) => {
  await page.goto("/#diluicao");
  const catalog = page.locator(".dilution-panel");
  const cards = catalog.locator(".dilution-card");
  const search = catalog.getByRole("searchbox", {
    name: "Princípio ativo ou nome comercial",
  });
  const route = catalog.getByLabel("Via de administração", { exact: true });
  const risk = catalog.getByLabel("Vesicante ou irritante");
  const source = catalog.getByRole("link", {
    name: "Planilha sem título.xlsx",
    includeHidden: true,
  });
  const notices = catalog.getByText("Fonte e avisos", { exact: true });
  await expect(source).toBeHidden();
  await notices.click();
  await expect(source).toBeVisible();
  await notices.click();
  await expect(source).toBeHidden();
  await expect(
    page.getByRole("link", { name: "Abrir registro de RCP" }),
  ).toBeVisible();
  await expect(catalog.getByRole("status")).toContainText(
    "193 medicamentos cadastrados",
  );
  await expect(cards).toHaveCount(193);
  await expect(cards.first()).toContainText("ACETILCISTEÍNA");

  await search.fill("ÁcIdO ZOLEDRONICO");
  await expect(cards).toHaveCount(2);
  await expect(cards.nth(0)).toContainText("Aclasta®");
  await expect(cards.nth(1)).toContainText("Zolibbs®");
  await route.selectOption({ label: "Intramuscular (IM)" });
  await expect(cards).toHaveCount(0);
  await route.selectOption({ label: "IV em infusão" });
  await search.fill("ZOLIBBS");
  await expect(cards).toHaveCount(1);
  await cards.locator("summary").click();
  await expect(cards.locator("dt")).toHaveCount(7);
  await expect(cards.locator("dd").nth(1)).toHaveText("_");
  await expect(cards.locator("dd").nth(2)).toContainText("Padrão HMV:");

  await route.selectOption("");
  await search.fill("");
  await risk.selectOption("vesicante");
  await expect(cards).toHaveCount(28);
  await risk.selectOption("irritante");
  await expect(cards).toHaveCount(49);
  await risk.selectOption("");

  await search.fill("albumina humana");
  await cards.locator("summary").click();
  await expect(cards.getByText("Campo em branco na planilha")).toBeVisible();
  await search.fill("abelcet");
  await expect(cards.locator(".dilution-badge")).toHaveText("Alta vigilância");
  await search.fill("adenocard");
  await expect(cards.locator(".dilution-badge")).toHaveText("Uso restrito");
});
test("calcula a velocidade da bomba de infusão em mL/h", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Calculadora", exact: true }).click();
  const calculator = page.getByRole("dialog", { name: "Calculadora" });
  await calculator
    .getByRole("combobox", { name: "Cálculo", exact: true })
    .selectOption("infusion");
  await calculator.getByLabel("Volume total (mL)", { exact: true }).fill("250");
  const time = calculator.getByLabel("Tempo", { exact: true });
  await time.fill("5");
  const submit = calculator.getByRole("button", {
    name: "Calcular",
    exact: true,
  });
  await submit.click();
  await expect(calculator.locator("output")).toContainText("50 mL/h");
  await expect(calculator.getByLabel("Fator do equipo")).toHaveCount(0);

  await calculator
    .getByRole("combobox", { name: /Unidade do tempo/ })
    .selectOption("min");
  await expect(calculator.locator("output")).toHaveCount(0);
  await time.fill("300");
  await submit.click();
  await expect(calculator.locator("output")).toContainText("50 mL/h");

  await time.fill("0");
  await submit.click();
  await expect(calculator.getByRole("alert")).toBeVisible();
  await expect(calculator.locator("output")).toHaveCount(0);
});
test("favoritos, checklists, busca e armazenamento bloqueado", async ({
  page,
}) => {
  await page.goto("/#integracao");
  const check = page.getByRole("checkbox").first();
  await check.check();
  await page.reload();
  await expect(check).toBeChecked();
  await page.goto("/#primeiro-dia");
  const first = page.getByRole("checkbox").first();
  await first.check();
  await page.reload();
  await expect(first).toBeChecked();
  await page.goto("/");
  await page
    .getByRole("button", { name: /Adicionar aos favoritos:/ })
    .first()
    .click();
  await page.goto("/#favoritos");
  await expect(
    page.getByRole("button", { name: /Remover dos favoritos:/ }).first(),
  ).toBeVisible();
  await page.reload();
  await expect(
    page.getByRole("button", { name: /Remover dos favoritos:/ }).first(),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Meus favoritos", exact: true }),
  ).toBeVisible();
  await page.goto("/");
  await page.getByRole("searchbox").first().fill("RASS");
  await expect(page.getByText(/resultado.*encontrado/).first()).toBeVisible();
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new Error("blocked");
      },
    });
  });
  await page.goto("/#integracao");
  await page.getByRole("checkbox").first().check();
  await expect(page.getByRole("checkbox").first()).toBeChecked();
});
test("registro de RCP e nova sessão preservam histórico", async ({ page }) => {
  await page.goto("/#rcp");
  await page
    .getByRole("button", { name: "Iniciar deslocamento", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Cheguei — iniciar compressões", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Pausar compressões", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Retomar compressões", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Registrar choque", exact: false })
    .click();
  await page
    .getByRole("button", { name: "Encerrar sessão", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Gerar relatório", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Iniciar nova RCP", exact: true })
    .click();
  await expect(
    page.getByRole("button", { name: "Iniciar deslocamento", exact: true }),
  ).toBeVisible();
  await page
    .getByRole("button", { name: "Histórico (1)", exact: true })
    .click();
  await expect(page.getByRole("button", { name: /Relatório de/ })).toHaveCount(
    1,
  );
});

test("RCP direta registra ampolas, reinicia o ciclo e permite corrigir o último registro", async ({
  page,
}) => {
  await page.clock.install({ time: new Date("2026-12-02T12:00:00Z") });
  await page.goto("/#rcp");
  await page
    .getByRole("button", { name: "Já estou no local — iniciar compressões" })
    .click();
  const metrics = page.locator(".rcp-metrics");
  await page.clock.fastForward(3000);
  await expect(metrics.getByText(/1:5[67]/)).toBeVisible();
  await page.getByRole("button", { name: "Próximo ciclo" }).click();
  await expect(metrics.getByText("2:00")).toBeVisible();

  const adrenaline = page.getByRole("button", { name: /Adrenalina/ });
  await adrenaline.click();
  await expect(adrenaline.getByText("1 registro")).toBeVisible();
  await page
    .getByRole("button", { name: "Registrar outra quantidade ou medicamento" })
    .click();
  await page.getByLabel("Medicamento registrado").fill("adrenalina");
  await page.getByLabel("Quantidade de ampolas (opcional)").fill("2");
  await page.getByRole("button", { name: "Registrar administração" }).click();
  await expect(adrenaline.getByText("2 registros")).toBeVisible();
  await expect(adrenaline.getByText("3", { exact: true })).toBeVisible();
  await page.getByText("Ver linha do tempo (4)").click();
  await expect(
    page.getByText("Medicamento registrado: Adrenalina · 2 ampolas"),
  ).toBeVisible();
  await page.getByText("Outros eventos e correções").click();
  await page.getByRole("button", { name: /Desfazer último registro/ }).click();
  await expect(adrenaline.getByText("1 registro")).toBeVisible();
  await expect(page.getByText("Ver linha do tempo (3)")).toBeVisible();
});
test("folder para visitantes no Início, na Biblioteca e em Acolhimento", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("link", {
      name: /Acolher também é cuidar.*Folder para familiares/,
    })
    .click();
  await expect(
    page.getByRole("heading", { name: "Acolher também é cuidar", exact: true }),
  ).toBeVisible();
  await expect(page.locator("canvas")).toBeVisible();
  const nextPage = page.getByRole("button", { name: "Próxima", exact: true });
  await nextPage.click();
  await expect(page.getByLabel("Página do PDF")).toHaveValue("2");
  await expect(nextPage).toBeDisabled();
  await expect(
    page.getByText("Carregando página…", { exact: true }),
  ).toHaveCount(0);
  const download = page.waitForEvent("download");
  await page.getByRole("link", { name: "Baixar PDF", exact: true }).click();
  expect((await download).suggestedFilename()).toBe(
    "Folder_Acolher_tambem_e_cuidar.pdf",
  );

  await page.goto("/#acolhimento");
  await expect(
    page.getByRole("link", { name: "Acolher também é cuidar", exact: true }),
  ).toHaveAttribute("href", "#pdf/acolher-tambem-e-cuidar");

  await page.goto("/#biblioteca/acolher-tambem-e-cuidar");
  const card = page.getByRole("article", {
    name: "Acolher também é cuidar",
    exact: true,
  });
  await expect(card.getByRole("link", { name: "Ler folder" })).toHaveAttribute(
    "href",
    "#pdf/acolher-tambem-e-cuidar",
  );
  await expect(card.getByRole("link", { name: "Baixar PDF" })).toHaveAttribute(
    "download",
    "Folder_Acolher_tambem_e_cuidar.pdf",
  );
});
test("PDF real, navegação, zoom e download", async ({ page }) => {
  await page.goto("/#biblioteca");
  const link = page.locator('a[href^="#pdf/"]').first();
  const href = await link.getAttribute("href");
  expect(href).toBeTruthy();
  await link.click();
  await expect(page.locator("canvas")).toBeVisible();
  await expect(
    page.getByText("Carregando página…", { exact: true }),
  ).toHaveCount(0, { timeout: 30000 });
  await expect(page.locator(".mobile-nav")).toBeHidden();
  await page.getByRole("button", { name: "Próxima", exact: true }).click();
  await expect(page.getByLabel("Página do PDF")).toHaveValue("2");
  await page.locator(".pdf-canvas").evaluate((el) => {
    const start = new Touch({
      identifier: 1,
      target: el,
      clientX: 280,
      clientY: 200,
    });
    el.dispatchEvent(
      new TouchEvent("touchstart", { bubbles: true, touches: [start] }),
    );
    const end = new Touch({
      identifier: 1,
      target: el,
      clientX: 80,
      clientY: 205,
    });
    el.dispatchEvent(
      new TouchEvent("touchend", { bubbles: true, changedTouches: [end] }),
    );
  });
  await expect(page.getByLabel("Página do PDF")).toHaveValue("3");
  await page.getByRole("button", { name: "Aumentar zoom" }).click();
  await expect(page.getByText("125%", { exact: true })).toBeVisible();
  await page.getByRole("searchbox", { name: "Buscar no PDF" }).fill("CTI");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  await expect(page.locator('.pdf-controls [role="status"]')).toContainText(
    /páginas encontradas/,
    {
      timeout: 30000,
    },
  );
  await expect(
    page.getByRole("button", { name: /^p\. / }).first(),
  ).toBeVisible();
  const file = page.getByRole("link", { name: "Baixar PDF", exact: true });
  const response = await page.request.get((await file.getAttribute("href"))!);
  expect(response.status()).toBe(200);
  expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
  await page.reload();
  await expect(page.locator("canvas")).toBeVisible();
});

test("migra somente perfil legado e preserva os dados existentes", async ({
  page,
}) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-profile", "estagiario");
    localStorage.setItem("cti-visited", '["acolhimento"]');
  });
  await page.goto("/");
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("cti-profile")))
    .toBe(null);
  expect(await page.evaluate(() => localStorage.getItem("cti-visited"))).toBe(
    '["acolhimento"]',
  );
  await page.goto("/#escalas");
  await expect(page.getByRole("tab", { name: /RASS/ })).toBeVisible();
  await page.getByRole("tab", { name: /RASS/ }).click();
  await expect(page.getByRole("tabpanel")).toContainText("RASS");
});
