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

  /* O trecho é C, e aqui não há compilador: as linhas da página viram JavaScript, e o resto por zero, que derruba o programa em C, vira erro. */
  it("a busca do hash perfeito responde no grupo vazio sem dividir por zero", () => {
    const texto = fs.readFileSync(path.join(PASTA, "laboratorio-de-programacao-1/hash-perfeito/resumo.md"), "utf8").replace(/\r\n/g, "\n");
    const codigo = [...texto.matchAll(/^```c\n([\s\S]*?)^```$/gm)].map((m) => m[1]!).filter((c) => c.includes("g[q].comeco"));
    expect(codigo).toHaveLength(1);
    /* Os grupos saem da tabela da página: quantas chaves há em cada um, quantos lugares ele tem e onde começa. */
    const linha = (nome: string) => {
      const m = new RegExp(`^\\| ${nome} \\|(.*)\\|$`, "m").exec(texto);
      return m![1]!.split("|").map(Number);
    };
    const [quantas, lugares, comeco] = [linha("Chaves no grupo"), linha("Lugares"), linha("Começa em")];
    expect(quantas).toContain(0);
    const g = quantas.map((q, i) => ({ quantas: q, lugares: lugares[i], comeco: comeco[i], a: 1 }));
    const posicao = (a: number, x: number, m: number) => {
      if (m === 0) throw new Error("divisão por zero");
      return ((a * x) % 10007) % m;
    };
    const buscar = vm.runInNewContext(`(a, x, n) => { ${codigo[0]!.replace(/\bint /g, "let ")} return h; }`, { g, posicao });
    /* Com a = 1 e 4 grupos, a chave x cai no grupo x % 4. */
    const respostas = [0, 1, 2, 3].map((x) => buscar(1, x, g.length) as number);
    expect(respostas[quantas.indexOf(0)]).toBe(-1);
    respostas.forEach((h, q) => {
      if (quantas[q] === 0) return;
      expect(h).toBeGreaterThanOrEqual(comeco[q]!);
      expect(h).toBeLessThan(comeco[q]! + lugares[q]!);
    });
  });
});
