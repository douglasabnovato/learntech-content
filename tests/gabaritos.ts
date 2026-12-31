/* gabaritos.ts — ajuda dos testes de gabarito: lê os números do enunciado e escreve o resultado como na página. */
import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import vm from "node:vm";
import { expect } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas");
const POR_EXTENSO = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze"];
/* "Um" e "uma" ficam de fora: quase sempre são artigo, e não número. */
const NUMERO = new RegExp(
  `\\d{1,3}(?:\\.\\d{3})+(?:,\\d+)?|\\d+(?:,\\d+)?|(?<!\\p{L})(?:duas|${POR_EXTENSO.slice(2).join("|")})(?!\\p{L})`,
  "giu",
);

export function numeros(texto: string): number[] {
  return (texto.match(NUMERO) ?? []).map((x) => {
    if (/\d/.test(x)) return Number(x.replaceAll(".", "").replace(",", "."));
    return x.toLowerCase() === "duas" ? 2 : POR_EXTENSO.indexOf(x.toLowerCase());
  });
}

/* 1234.5 vira "1.234,5". `casas` arredonda; `fixas` mantém os zeros do fim, como em "52,50". */
export const br = (n: number, casas = 6, fixas = 0) =>
  n.toLocaleString("pt-BR", { maximumFractionDigits: casas, minimumFractionDigits: fixas }).replace("-", "−");

export function exercicio(disciplina: string, capitulo: string, n: number) {
  const texto = fs.readFileSync(path.join(PASTA, disciplina, capitulo, "exercicios.md"), "utf8").replaceAll("\r", "");
  const trecho = texto.split(/^### /m).find((t) => t.startsWith(`${n}. `));
  if (!trecho) throw new Error(`${disciplina}/${capitulo}: não há exercício ${n}`);
  const [antes, resposta] = trecho.split(/^\*\*Resposta:\*\* /m) as [string, string?];
  const [enunciado, resolucao] = antes.split("**Enunciado.** ")[1]!.split(/^\*\*Resolução\.\*\* */m) as [string, string];
  /* Nas disciplinas da UFJF, a resposta é a própria resolução. */
  return { enunciado, resposta: (resposta ?? resolucao).split(/^## /m)[0]!.trim() };
}

/* Cada caso recebe os números do enunciado, refaz a conta e devolve os trechos que a resposta precisa ter. */
export type Caso = [n: number, conta: (v: number[], enunciado: string) => string[]];
export function conferir(disciplina: string, capitulo: string, casos: Caso[]) {
  for (const [n, conta] of casos) {
    const { enunciado, resposta } = exercicio(disciplina, capitulo, n);
    for (const trecho of conta(numeros(enunciado), enunciado)) expect(resposta, `${capitulo}, exercício ${n}`).toContain(trecho);
  }
}

/* Roda os programas do resumo, na ordem da página, e devolve as variáveis pedidas. Dos módulos, só o de criptografia é entregue. */
export function programa(disciplina: string, capitulo: string, nomes: string[]) {
  const resumo = fs.readFileSync(path.join(PASTA, disciplina, capitulo, "resumo.md"), "utf8").replaceAll("\r", "");
  const codigo = [...resumo.matchAll(/^```js\n([\s\S]*?)^```/gm)].map((m) => m[1]).join("\n");
  return vm.runInNewContext(`${codigo}\n;({ ${nomes.join(", ")} })`, {
    console: { log() {} },
    require: (modulo: string) => ({ "node:crypto": crypto })[modulo],
  });
}

/* O SQL de um texto, com a tela escrita embaixo de cada bloco, quando há. */
export const blocosSql = (texto: string) =>
  [...texto.matchAll(/```sql\n([\s\S]*?)\n```(?:\n+```tela\n([\s\S]*?)\n```)?/g)].map((m) => ({ sql: m[1]!, tela: m[2] }));

/* Roda os comandos um a um e devolve as linhas como na página. Nenhum texto das páginas tem ponto e vírgula entre aspas. */
export function rodarSql(banco: DatabaseSync, sql: string): string[] {
  const comandos = sql.replace(/--[^\n]*/g, "").split(";");
  return comandos
    .filter((c) => c.trim())
    .flatMap((comando) => {
      try {
        const pronto = banco.prepare(comando);
        if (!pronto.columns().length) {
          const { changes } = pronto.run();
          return /^\s*(UPDATE|DELETE)/i.test(comando) ? [`linhas alteradas: ${changes}`] : [];
        }
        pronto.setReturnArrays(true); // em lista: duas colunas podem ter o mesmo nome
        return (pronto.all() as unknown as unknown[][]).map((linha) => linha.map((v) => v ?? "NULL").join(" | "));
      } catch (e) {
        return [`ERRO: ${(e as Error).message}`];
      }
    });
}
