import tailwindcss from "@tailwindcss/vite";
import { defineConfig, loadEnv } from "vite";
import { validAuthUrl, validPublishableKey } from "./src/features/v2/auth-config";

export default defineConfig(({ command, mode }) => {
  if (command === "build") {
    const env = loadEnv(mode, process.cwd());
    const url = (env.VITE_SUPABASE_URL ?? "").trim();
    const key = (env.VITE_SUPABASE_PUBLISHABLE_KEY ?? "").trim();
    const workersProduction =
      process.env.WORKERS_CI === "1" && process.env.WORKERS_CI_BRANCH === "main";

    if (workersProduction || url || key) {
      const invalidVariables = [];
      if (!validAuthUrl(url)) invalidVariables.push("VITE_SUPABASE_URL");
      if (!validPublishableKey(key)) {
        invalidVariables.push("VITE_SUPABASE_PUBLISHABLE_KEY");
      }
      if (invalidVariables.length) {
        throw new Error(
          `Configuração pública do Supabase ausente ou inválida (${invalidVariables.join(", ")}). ` +
          "Configure a URL do projeto e a chave publishable no ambiente de build.",
        );
      }
    }
  }

  return { plugins: [tailwindcss()], build: { outDir: "dist" } };
});
