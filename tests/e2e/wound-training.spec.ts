import { expect, test } from "@playwright/test";

test("Plantão opens the wound learning case and generates only selected observations", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("cti-install-hint-v1", "shown"));
  await page.goto("/#plantao");
  await page.getByRole("link", { name: /^Feridas e curativos/ }).click();
  await expect(page.getByRole("heading", { name: "Feridas e curativos", exact: true })).toBeVisible();
  await expect(page.getByRole("button", {name:"Gerar passagem"})).toBeDisabled();
  await page.getByRole("checkbox", {name:"Marca avermelhada sob a fixação"}).check();
  await page.getByRole("button", {name:"Gerar passagem"}).click();
  const preview = page.getByRole("region", {name:"Prévia da passagem ao enfermeiro"});
  await expect(preview.locator(".expansion-output")).toHaveText("Observada marca avermelhada na pele sob a fixação de um dispositivo.");
  await page.getByRole("checkbox", {name:"Dor: não informada"}).check();
  await expect(preview).toHaveCount(0);
  await page.getByRole("button", {name:"Gerar passagem"}).click();
  await expect(preview.locator(".expansion-output")).toContainText("Informação sobre dor não fornecida no caso.");
  await page.getByRole("button", {name:"Recomeçar"}).click();
  await expect(page.getByText("0 de 4 informações selecionadas")).toBeVisible();
  await expect(preview).toHaveCount(0);
  for (const [title, p] of [["Avaliação sistemática da ferida",5], ["Lesão por pressão e prevenção",15], ["Feridas e dispositivos no CTI",18], ["Registros e comunicação",26]] as const) {
    await expect(page.getByRole("link", {name:title})).toHaveAttribute("href",`#apostilas/curativos-feridas/${p}`);
  }
  await page.getByRole("link", {name:"Avaliação sistemática da ferida"}).click();
  await expect(page.getByText("Página 5 de 33", {exact:true})).toBeVisible();
  await page.goBack();
  await expect(page.getByText("0 de 4 informações selecionadas")).toBeVisible();
});
