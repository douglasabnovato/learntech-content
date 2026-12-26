/* vitest.config.ts — testes rodam em Node, sem Workers: a lógica do Worker recebe o repositório por injeção. */
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    include: ["tests/**/*.test.ts", "tests/fundamentos-da-web/*.test.mjs"],
    environment: "node",
    /* As aulas da trilha comparam milhares de sorteios com o SQLite e com o Git: numa máquina ocupada, passam de 5 s. */
    testTimeout: 60_000,
  },
});
/* Fim de vitest.config.ts */
