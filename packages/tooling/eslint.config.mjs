import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores([".next/**", "next-env.d.ts", "dist/**"]),
  {
    files: ["**/*.{ts,tsx,js,mjs}"],
    rules: {
      // Aplicações conversam pelo núcleo compartilhado, nunca importando outra app.
      "no-restricted-imports": [
        "error",
        { patterns: ["**/apps/**", "@prosa/dex", "@prosa/admin"] },
      ],
    },
  },
]);
