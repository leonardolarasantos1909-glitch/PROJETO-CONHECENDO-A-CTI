import { expect, test } from "vitest";
import { buildWoundHandoff } from "./wound-observation";

test("includes only selected scenario observations", () => {
  const result = buildWoundHandoff(["mark", "unknown-id", "mark"]);
  expect(result.count).toBe(1);
  expect(result.text).toMatch(/marca avermelhada/);
  expect(result.text).not.toMatch(/dor|íntegra|tempo/i);
  expect(result.missing).toHaveLength(3);
});
test("unknown symptoms and timing are never represented as absent", () => {
  const result = buildWoundHandoff(["pain", "onset"]);
  expect(result.text).toContain("dor não fornecida");
  expect(result.text).toContain("Tempo de aparecimento não informado");
  expect(result.text).not.toMatch(/sem dor|ausência de dor/i);
});
test("reset and full selection", () => {
  expect(buildWoundHandoff([])).toMatchObject({ text: "", count: 0 });
  expect(buildWoundHandoff(["mark", "skin", "pain", "onset"])).toMatchObject({ count: 4, missing: [] });
});
