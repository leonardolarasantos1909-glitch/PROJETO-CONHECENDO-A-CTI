import { devices, expect, test, type Page } from "@playwright/test";

const dockOf = (page: Page) => page.locator("nav.v2-dock");
const tab = (page: Page, name: string) =>
  dockOf(page).getByRole("link", { name, exact: true });

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-install-hint-v1", "shown");
  });
});

test("início reformulado mantém os atalhos clínicos e oferece PCR no centro do dock", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("searchbox", { name: "Pesquisar no app" })).toBeVisible();
  const quick = page.getByRole("region", { name: "Acessos rápidos" });
  for (const [label, href] of [
    ["Escalas", "#escalas"],
    ["Medicamentos", "#biblioteca?categoria=medicamentos"],
    ["Diluições", "#diluicao"],
    ["Procedimentos", "#biblioteca?categoria=procedimentos"],
    ["Tipos de acesso", "#acessos-vasculares"],
    ["Dicionário de Patologias", "#clinica"],
    ["Glossário", "#glossario"],
  ]) {
    await expect(
      quick.getByRole("link", { name: new RegExp(label, "i") }),
    ).toHaveAttribute("href", href);
  }
  await expect(quick.getByRole("button", { name: "Calculadoras" })).toBeVisible();
  const featured = page.getByRole("region", { name: "Conteúdos em destaque" });
  for (const item of ["CTI Adulto", "CTI Área 3", "CTI Neuro", "CTI Cardio", "Rotinas", "Segurança"]) {
    await expect(featured.getByRole("link", { name: new RegExp(item) })).toBeVisible();
  }

  const dock = dockOf(page);
  await expect(dock).toBeVisible();
  await expect(dock).toHaveCSS("position", "fixed");
  const destinations = [["Início", "#inicio"], ["Estudar", "#estudos"], ["Plantão", "#plantao"], ["Simular", "#simular"], ["Perfil", "#perfil"], ["PCR", "#rcp"]];
  await expect(dock.getByRole("link")).toHaveText(destinations.map(([name]) => name));
  for (const [name, href] of destinations) {
    await expect(tab(page, name)).toHaveAttribute("href", href);
  }
  await expect(tab(page, "Início")).toHaveAttribute("aria-current", "page");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
    page.viewportSize()!.width,
  );
  const skipLink = page.getByRole("link", { name: "Pular para o conteúdo" });
  await skipLink.focus();
  await expect(skipLink).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  const pcr = tab(page, "PCR");
  const pcrIcon = pcr.locator(".v2-dock-icon");
  const dockBounds = await dock.boundingBox();
  const iconBounds = await pcrIcon.boundingBox();
  if (!dockBounds || !iconBounds) throw new Error("A barra e o ícone de PCR precisam estar visíveis.");
  const dockCenter = dockBounds.x + dockBounds.width / 2;
  const iconCenter = iconBounds.x + iconBounds.width / 2;
  expect(Math.abs(dockCenter - iconCenter)).toBeLessThan(2);
  expect(iconBounds.y).toBeLessThan(dockBounds.y);
  expect(iconBounds.width).toBeGreaterThanOrEqual(44);
  const calculator = page.getByRole("button", { name: "Calculadora", exact: true });
  const calculatorBounds = await calculator.boundingBox();
  if (!calculatorBounds) throw new Error("A calculadora flutuante precisa estar visível.");
  expect(calculatorBounds.y + calculatorBounds.height).toBeLessThanOrEqual(dockBounds.y);
  expect(calculatorBounds.x >= iconBounds.x + iconBounds.width || calculatorBounds.y + calculatorBounds.height <= iconBounds.y).toBe(true);
  await pcr.click();
  await expect(page).toHaveURL(/#rcp$/);
  await expect(page.getByRole("heading", { name: "RCP", exact: true })).toBeVisible();
  await expect(page.getByRole("button", { name: /iniciar compressões/i })).toBeVisible();
  await expect(tab(page, "PCR")).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await expect(calculator).toBeHidden();
});

test("preferência de tema persiste e o modo automático respeita o sistema", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light", reducedMotion: "reduce" });
  await page.goto("/");
  const root = page.locator("html");
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.getByRole("button", { name: "Ativar tema escuro" }).click();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await expect(tab(page, "PCR").locator(".v2-dock-icon")).toHaveCSS(
    "transition-duration", "0s",
  );
  await page.reload();
  await expect(root).toHaveAttribute("data-theme", "dark");
  await tab(page, "Perfil").click();
  await page.getByRole("link", { name: "Configurações", exact: true }).click();
  const select = page.getByRole("combobox", { name: "Tema visual" });
  await expect(select).toHaveValue("dark");
  await select.selectOption("system");
  await expect(root).toHaveAttribute("data-theme", "light");
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await expect(root).toHaveAttribute("data-theme", "dark");
});

test("estudo concluído atualiza o progresso e é retomado depois de recarregar", async ({ page }) => {
  const resume = page.getByRole("region", { name: "Continue estudando" });
  const progress = resume
    .getByRole("progressbar", { name: "Conteúdos concluídos" });
  await page.goto("/");
  await expect(progress).toHaveJSProperty("value", 0);
  await tab(page, "Estudar").click();
  await expect(page.getByRole("heading", { name: "Estudos", exact: true })).toBeVisible();
  await page.getByRole("region", { name: "Áreas e conteúdos" })
    .getByRole("link", { name: /^CTI Neuro\b/ }).click();
  await expect(page.getByRole("heading", { name: "CTI Neuro", exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Marcar como concluído", exact: true }).click();
  const completed = page.getByRole("button", { name: "Conteúdo concluído", exact: true });
  await expect(completed).toHaveAttribute("aria-pressed", "true");
  await tab(page, "Início").click();
  await expect(progress).toHaveJSProperty("value", 1);
  await expect(resume.getByText("CTI Neuro", { exact: true }).first()).toBeVisible();
  await expect(resume.getByText(/100%/)).toBeVisible();
  await page.reload();
  await expect(progress).toHaveJSProperty("value", 1);
  await resume.getByRole("link", { name: "Continuar", exact: true }).click();
  await expect(page).toHaveURL(/#neuro$/);
  await expect(completed).toHaveAttribute("aria-pressed", "true");
});

test("visitante consulta arquivos públicos e continua sem cadastro", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("region", { name: "Acessos rápidos" }).getByRole("link", { name: "Biblioteca", exact: true }).click();
  await expect(page).toHaveURL(/#biblioteca$/);
  await expect(tab(page, "Estudar")).toHaveAttribute("aria-current", "page");
  await expect(page.getByRole("heading", { name: "Biblioteca", exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Meus arquivos", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Arquivos", exact: true })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Materiais privados da sua conta" })).toBeVisible();
  await expect(
    page.getByRole("link", { name: /Biblioteca científica e apostilas/ }),
  ).toHaveAttribute("href", "#biblioteca");
  await expect(page.locator('input[type="file"]')).toHaveCount(0);
  await tab(page, "Perfil").click();
  await expect(page.getByRole("heading", { name: "Perfil", exact: true })).toBeVisible();
  await expect(page.getByText("Visitante", { exact: true })).toBeVisible();
  await page.getByRole("link", { name: "Entrar", exact: true }).click();
  await expect(page.getByRole("button", { name: "Continuar sem cadastro" })).toBeVisible();
  const pending = page.getByText(/contas ficam disponíveis após a configuração/);
  if (await pending.isVisible()) {
    await expect(page.getByLabel("E-mail", { exact: true })).toHaveCount(0);
    await expect(page.getByRole("button", { name: "Entrar com Google" })).toHaveCount(0);
  } else {
    await expect(page.getByLabel("E-mail", { exact: true })).toBeVisible();
  }
  await page.getByRole("button", { name: "Continuar sem cadastro" }).click();
  await expect(page).toHaveURL(/#inicio$/);
  await expect(page.getByRole("region", { name: "Acessos rápidos" })).toBeVisible();
});

test("Biblioteca combina pesquisa, categoria e favoritos do visitante", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("region", { name: "Acessos rápidos" }).getByRole("link", { name: "Procedimentos", exact: true }).click();
  await expect(page).toHaveURL(/#biblioteca\?categoria=procedimentos$/);
  const search = page.getByRole("searchbox", { name: "Pesquisar na biblioteca" });
  const category = page.getByRole("combobox", { name: "Categoria", exact: true });
  await expect(category).toHaveValue("procedimentos");
  await page.getByRole("button", { name: "Limpar filtros", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Consultar por categoria" })).toBeVisible();
  await search.fill("PICC");
  await category.selectOption("acessos");
  const result = page.getByRole("link", { name: "PowerPICC®", exact: true });
  await expect(result).toHaveAttribute("href", "#acessos-vasculares/atlas/powerpicc");
  await page.getByRole("button", { name: "Adicionar aos favoritos: PowerPICC®", exact: true }).click();
  const favorites = page.getByRole("button", { name: "Favoritos", exact: true });
  await favorites.click();
  await expect(favorites).toHaveAttribute("aria-pressed", "true");
  await expect(result).toBeVisible();
  await expect(page.getByRole("link", { name: "PICC", exact: true })).toHaveCount(0);
  await page.getByLabel("Menu", { exact: true }).click();
  await page.getByRole("navigation", { name: "Mais atalhos" }).getByRole("link", { name: "Biblioteca", exact: true }).click();
  await expect(page).toHaveURL(/#biblioteca$/);
  await page.reload();
  await favorites.click();
  await expect(result).toBeVisible();
  await result.click();
  await expect(page).toHaveURL(/#acessos-vasculares\/atlas\/powerpicc$/);
});

test("pesquisa global liga um medicamento à apresentação registrada em Diluição", async ({ page }) => {
  await page.goto("/");
  const search = page.getByRole("searchbox", { name: "Pesquisar no app" });
  await search.fill("acido zoledronico");
  await search.press("Enter");
  await expect(page).toHaveURL(/#\/?pesquisa\?q=/);
  await expect(page.getByRole("searchbox", { name: "Pesquisar pelo nome ou assunto" })).toHaveValue("acido zoledronico");
  const category = page.getByRole("combobox", { name: "Categoria dos resultados" });
  await expect(category.getByRole("option", { name: "Medicamento", exact: true })).toHaveCount(1);
  await category.selectOption("Medicamento");
  await expect(page.getByRole("heading", { name: /Aclasta/ })).toBeVisible();
  await page.getByRole("link", { name: /Medicamento.*Zolibbs/ }).click();
  await expect(page).toHaveURL(/#diluicao\?q=/);
  await expect(page.getByRole("heading", { name: "Tabela institucional de diluição" })).toBeVisible();
  await expect(page.locator(".dilution-card")).toHaveCount(1);
  await expect(page.locator(".dilution-card")).toContainText("Zolibbs®");
});

test("PowerPICC está no atlas vascular e preserva a verificação por modelo", async ({ page }) => {
  await page.goto("/#acessos-vasculares/atlas/powerpicc");
  const powerPicc = page.getByRole("region", { name: "PowerPICC® da BD por modelo" });
  await expect(powerPicc).toBeVisible();
  await powerPicc.getByRole("combobox", { name: "Modelo PowerPICC" }).selectOption("solo-2");
  await expect(powerPicc.getByRole("heading", { name: "PowerPICC® SOLO 2" })).toBeVisible();
  await expect(powerPicc.getByText("Pendente de verificação.", { exact: true })).toHaveCount(2);
  await expect(
    powerPicc.getByRole("link", { name: /instrução de uso da BD pelo código REF/ }),
  ).toHaveAttribute("href", "https://eifu.bd.com/");
  await page.goto("/#acessos-vasculares/comparadores/picc-powerpicc");
  await expect(
    page.getByRole("combobox", { name: "Selecione uma comparação" }),
  ).toHaveValue("picc-powerpicc");
  await expect(
    page.getByRole("link", { name: /Abrir ficha de PowerPICC/ }),
  ).toHaveAttribute("href", "#acessos-vasculares/atlas/powerpicc");
});

test("mapa vascular e simulador registram uma resposta educacional na evolução", async ({ page }) => {
  await page.goto("/#acessos-vasculares/mapa");
  await expect(page.getByRole("heading", { name: "Mapa anatômico interativo" })).toBeVisible();
  await page.getByRole("button", { name: "Vista posterior", exact: true }).click();
  const structures = page.getByRole("group", { name: "Estruturas do mapa" });
  const superiorVenaCava = structures.getByRole("button", { name: "Veia cava superior", exact: true });
  await superiorVenaCava.click();
  await expect(superiorVenaCava).toHaveAttribute("aria-pressed", "true");
  await expect(page.getByRole("heading", { name: "Veia cava superior", exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: /PowerPICC/ })).toHaveAttribute("href", "#acessos-vasculares/atlas/powerpicc");

  await page.goto("/#acessos-vasculares/simulador");
  const quiz = page.getByRole("region", { name: "Que acesso é esse?" });
  await expect(quiz.getByRole("heading", { name: "Ponta na veia periférica" })).toBeVisible();
  await quiz.getByRole("radio", { name: "AVP", exact: true }).check();
  await quiz.getByRole("button", { name: "Conferir resposta" }).click();
  await expect(quiz.getByRole("status")).toContainText("1 acertos");
  await tab(page, "Perfil").click();
  await page.getByRole("link", { name: "Minha evolução", exact: true }).click();
  await expect(page.locator(".v2-study-metrics > div").filter({ hasText: "Questões respondidas" }).locator("dd")).toHaveText("1");
  await expect(page.locator(".v2-study-metrics > div").filter({ hasText: "Percentual de acertos" }).locator("dd")).toHaveText("100%");
});

test("PCR abre e recarrega offline pelo cache público, sem conta", async ({ page, context }) => {
  test.setTimeout(45_000);
  await page.goto("/");
  await expect(page.getByRole("region", { name: "Acessos rápidos" })).toBeVisible();
  await page.waitForFunction(
    () => Boolean(navigator.serviceWorker?.controller),
    undefined,
    { timeout: 25_000 },
  );
  await context.setOffline(true);
  try {
    await tab(page, "PCR").click();
    await expect(page).toHaveURL(/#rcp$/);
    await expect(page.getByRole("heading", { name: "RCP", exact: true })).toBeVisible();
    await page.reload();
    await expect(page.getByRole("heading", { name: "RCP", exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: /iniciar compressões/i })).toBeEnabled();
  } finally {
    await context.setOffline(false);
  }
});

test("Home e dock respeitam as seis larguras em celular, tablet e computador", async ({ browser, baseURL }) => {
  test.setTimeout(60_000);
  const viewports = [
    { device: devices["iPhone 13"], width: 375, height: 812 },
    { device: devices["iPhone 13"], width: 390, height: 844 },
    { device: devices["Pixel 7"], width: 430, height: 932 },
    { device: devices["iPad Mini"], width: 768, height: 1024 },
    { device: devices["iPad Mini"], width: 1024, height: 768 },
    { device: devices["Desktop Chrome"], width: 1440, height: 1000 },
  ];
  for (const { device, width, height } of viewports) {
    await test.step(`${device.defaultBrowserType} ${width} × ${height}`, async () => {
      const page = await browser.newPage({ ...device, baseURL, viewport: { width, height }, serviceWorkers: "block" });
      try {
        await page.addInitScript(() => localStorage.setItem("cti-install-hint-v1", "shown"));
        await page.goto("/");
        await expect(page.getByRole("searchbox", { name: "Pesquisar no app" })).toBeVisible();
        await expect(page.getByRole("region", { name: "Conteúdos em destaque" })).toBeVisible();
        await expect(dockOf(page)).toBeInViewport();
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
        const dock = await dockOf(page).boundingBox();
        const pcr = await tab(page, "PCR").locator(".v2-dock-icon").boundingBox();
        if (!dock || !pcr) throw new Error("O dock e o botão PCR precisam estar visíveis.");
        expect(Math.abs(dock.x + dock.width / 2 - pcr.x - pcr.width / 2)).toBeLessThan(2);
        expect(pcr.y).toBeLessThan(dock.y);
        for (const link of await dockOf(page).getByRole("link").all()) {
          const bounds = await link.boundingBox();
          if (!bounds) throw new Error("Todos os atalhos precisam estar visíveis.");
          expect(bounds.width, "largura de toque").toBeGreaterThanOrEqual(44);
          expect(bounds.height, "altura de toque").toBeGreaterThanOrEqual(44);
        }
      } finally {
        await page.close();
      }
    });
  }
});
