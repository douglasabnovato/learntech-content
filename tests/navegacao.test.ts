/* navegacao.test.ts: o menu global do learn-tech leva às categorias (learn-tech#11). */
import fs from "node:fs";
import { expect, it } from "vitest";

const { itens } = JSON.parse(fs.readFileSync("content/learn-tech/paginas/navegacao.json", "utf8")) as {
  itens: { id: number; name: string; path: string }[];
};

it("o menu tem Categorias logo depois de Programas, sem id nem endereço repetido", () => {
  const nomes = itens.map((i) => i.name);
  expect(nomes[nomes.indexOf("Programas") + 1]).toBe("Categorias");
  expect(itens.find((i) => i.name === "Categorias")!.path).toBe("/category");
  expect(new Set(itens.map((i) => i.id)).size).toBe(itens.length);
  expect(new Set(itens.map((i) => i.path)).size).toBe(itens.length);
});

/* Sete é o que cabe no cabeçalho do site a 768 px. Para um oitavo item, meça de novo antes. */
it("o menu não passa de sete itens", () => {
  expect(itens.length).toBeLessThanOrEqual(7);
});
