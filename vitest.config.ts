import { defineConfig, mergeConfig } from "vitest/config";
import viteConfig from "./vite.config.ts";

export default mergeConfig(
  viteConfig,
  defineConfig({
    test: {
      environment: "jsdom",
      globals: true,
      setupFiles: ["./src/test/setup.ts"],
      env: {
        // Valeur par défaut pour que src/lib/env.ts ne fasse pas échouer
        // les tests quand aucun .env n'est présent (ex. en CI).
        VITE_API_URL: "http://localhost:8000",
      },
    },
  })
);
