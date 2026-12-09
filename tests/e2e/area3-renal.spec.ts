import { expect, test } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem("cti-install-hint-v1", "shown");
  });
});

test("CTI Área 3 navega entre os oito temas de nefrologia", async ({
  page,
}) => {
  await page.goto("/#area-3/nefrologia");
  const menu = page.getByRole("navigation", {
    name: "Temas de nefrologia intensiva",
  });
  await expect(menu.getByRole("link")).toHaveCount(8);

  for (const [id, title] of [
    ["anatomia", "Anatomia e fisiologia renal"],
    ["lra", "Lesão renal aguda e classificação KDIGO"],
    ["drc", "Doença renal crônica e classificação CGA"],
    ["sindromes", "Síndromes cardiorrenal e hepatorrenal"],
    ["volume", "Oligúria, anúria e sobrecarga hídrica"],
    ["eletrolitos", "Hipercalemia, hipocalemia e outros eletrólitos"],
    ["acidose-uremia", "Acidose metabólica e uremia"],
    ["trs", "Indicações de terapia renal substitutiva"],
  ]) {
    await menu.getByRole("link", { name: title, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`#area-3/nefrologia/${id}$`));
    const article = page.getByRole("article", { name: title });
    await expect(article).toBeVisible();
    await expect(article.locator("p").first()).not.toBeEmpty();
    await page
      .getByRole("link", { name: "Todos os temas de nefrologia" })
      .click();
  }
  await expect(menu).toBeVisible();
});

test("CTI Área 3 mantém diagrama e classificação KDIGO legíveis", async ({
  page,
}, testInfo) => {
  const mobile = testInfo.project.name === "mobile";
  if (mobile) await page.setViewportSize({ width: 320, height: 740 });

  await page.goto("/#area-3/nefrologia/anatomia");
  await expect(
    page.getByRole("img", { name: /Trajeto do filtrado/ }),
  ).toBeVisible();
  await expect(page.locator(".area3-nephron li")).toHaveCount(5);

  await page.goto("/#area-3/nefrologia/lra");
  const region = page.getByRole("region", {
    name: /Tabela.*classificação KDIGO/,
  });
  await expect(
    region.getByRole("columnheader", { name: "Estágio" }),
  ).toBeVisible();
  await expect(region.getByRole("row")).toHaveCount(4);
  await expect(
    region.getByRole("cell", { name: /anúria por ≥ 12 h/ }),
  ).toBeAttached();
  await region.focus();
  await expect(region).toBeFocused();

  if (mobile) {
    const overflowsPage = await page.evaluate(
      () =>
        document.documentElement.scrollWidth >
        document.documentElement.clientWidth,
    );
    expect(overflowsPage).toBe(false);
    const tableCanScroll = await region.evaluate(
      (el) => el.scrollWidth > el.clientWidth,
    );
    expect(tableCanScroll).toBe(true);
  }

  await page.getByRole("link", { name: "KDIGO — LRA", exact: true }).click();
  await expect(page.locator("#area3-reference-kdigo-aki")).toBeFocused();
});
