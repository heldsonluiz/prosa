import { defineConfig } from "eslint/config";
import base from "@prosa/tooling/eslint";

export default defineConfig([
  ...base,
  {
    // O pacote visual não tem rotas Next.js; navegação depende da aplicação.
    rules: { "@next/next/no-html-link-for-pages": "off" },
  },
]);
