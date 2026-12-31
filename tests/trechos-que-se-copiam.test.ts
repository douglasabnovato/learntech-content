/* trechos-que-se-copiam.test.ts — o código do resumo que alguém copia aguenta a entrada comum que o exemplo não mostra. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas");

/* Roda o bloco do resumo que contém a marca, com trocas na entrada, e devolve o que ele mostra. */
function rodar(onde: string, marca: string, trocas: [string, string][], fim = ""): string[] {
  const texto = fs.readFileSync(path.join(PASTA, onde, "resumo.md"), "utf8").replace(/\r\n/g, "\n");
  let codigo = [...texto.matchAll(/^```js\n([\s\S]*?)^```$/gm)].map((m) => m[1]!).find((c) => c.includes(marca));
  if (!codigo) throw new Error(`${onde}: não achei "${marca}"`);
  for (const [de, para] of trocas) {
    if (!codigo.includes(de)) throw new Error(`${onde}: não achei "${de}"`);
    codigo = codigo.replace(de, () => para);
  }
  const saida: string[] = [];
  const mostrar = (...x: unknown[]) => void saida.push(x.map((v) => (typeof v === "string" ? v : JSON.stringify(v))).join(" "));
  vm.runInContext(`${codigo}\n${fim}`, vm.createContext({ console: { log: mostrar } }));
  return saida;
}

describe("trechos que se copiam", () => {
  it("a corrente da FAT para no fim do arquivo", () => {
    const saida = rodar(
      "sistemas-operacionais-ads/onde-o-arquivo-mora",
      "function seguir(primeiro",
      [],
      "console.log(seguir(12, 5).bloco, seguir(12, 6).bloco, seguir(12, 9).bloco)",
    );
    expect(saida.at(-1)).toBe("17 -1 -1");
  });

  it("o escalonador espera quando ninguém está pronto", () => {
    const saida = rodar("sistemas-operacionais-ads/quem-passa-na-frente", "function simular(escolher", [
      ["chega: 3, dura: 1", "chega: 12, dura: 1"],
    ]);
    expect(saida).toEqual(["rrrrrrrrff..b  tempos 8, 9, 1  média 6.00", "rffrrrrrrr..b  tempos 10, 2, 1  média 4.33"]);
  });

  it("o leitor do lago recusa o que é JSON e não é registro", () => {
    const saida = rodar(
      "big-data-em-python/o-lago-e-o-deposito",
      "const ler = (texto)",
      [],
      "for (const t of ['null', '7', '[]', '{}']) console.log(ler(t).erro)",
    );
    expect(saida.slice(-4)).toEqual(["não é um registro", "não é um registro", "sem casa", "sem casa"]);
  });

  it("a linha cortada do caderno vai para as dúvidas, e não derruba o programa", () => {
    const saida = rodar("analise-de-dados/o-caderno-da-papelaria", "const caderno = [", [["'04/02;caneta;3;;cartão'", "'04/02;caneta;3'"]]);
    expect(saida).toContain("linha 4: faltam ou sobram colunas");
    expect(saida[0]).toBe("limpas: 4 | soma: 71.70");
  });
});
