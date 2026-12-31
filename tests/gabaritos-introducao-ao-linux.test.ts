/* gabaritos-introducao-ao-linux.test.ts — as respostas com conta de Introdução ao Linux refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, numeros } from "./gabaritos";

const DISCIPLINA = "introducao-ao-linux";
const ler = (capitulo: string, arquivo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/${arquivo}.md`), "utf8");
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);

describe("Os gabaritos de Introdução ao Linux", () => {
  it("as fórmulas da planilha da festa", () => {
    const PLANILHA = "documento-planilha-e-apresentacao";
    const tabela = Object.fromEntries(
      [...ler(PLANILHA, "resumo").matchAll(/^\| \*\*([2-5])\*\* \| [^|]+ \| (\d+) \| ([\d,]+) \| ([\d,]+) \|$/gm)].map((m) => {
        const [quantidade, preco, total] = [m[2]!, m[3]!, m[4]!].map((c) => numeros(c)[0]!) as [number, number, number];
        expect(quantidade * preco).toBeCloseTo(total, 6);
        return [m[1]!, { B: quantidade, C: preco, D: total }];
      }),
    ) as Record<string, Record<string, number>>;
    expect(Object.keys(tabela)).toEqual(["2", "3", "4", "5"]);
    /* Arrasta a fórmula: o que tem cifrão não anda. */
    const arrastar = (formula: string, colunas: number, linhas: number) =>
      formula.replace(/(\$?)([A-Z])(\$?)(\d+)/g, (_, presaC: string, c: string, presaL: string, l: string) => {
        const coluna = presaC ? c : String.fromCharCode(c.charCodeAt(0) + colunas);
        return `${presaC}${coluna}${presaL}${presaL ? l : Number(l) + linhas}`;
      });
    const produto = (formula: string) => formula.match(/[A-Z]\$?\d/g)!.reduce((p, c) => p * tabela[c.at(-1)!]![c[0]!]!, 1);
    const totais = Object.values(tabela).map((l) => l.D!);
    conferir(DISCIPLINA, PLANILHA, [
      [2, () => [`dá **${br(soma(totais) / totais.length)}**`]],
      [
        3,
        () => {
          const f = arrastar("=B2*C2", 0, 3);
          return [`Vira \`${f}\`, que dá **${produto(f)}**`];
        },
      ],
      [
        4,
        (_, texto) => {
          const f = arrastar(texto.match(/`(=[^`]+)`/)![1]!, 0, 1);
          return [`Vira \`${f}\`, que dá **${br(produto(f))}**`];
        },
      ],
      [
        5,
        () => {
          const f = arrastar("=$A2*B$1", 2, 3);
          const [linha, coluna] = [5 - 1, 4 - 1]; // na linha 5 está o 4; na coluna D, o 3
          return [`Em D5, ela vira \`${f}\`: ${linha} vezes ${coluna}, **${linha * coluna}**.`];
        },
      ],
    ]);
  });
});
