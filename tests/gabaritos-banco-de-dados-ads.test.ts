/* gabaritos-banco-de-dados-ads.test.ts — Banco de Dados (ADS): o SQL das páginas roda no SQLite, e a tela de baixo tem de sair igual. */
import fs from "node:fs";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import { describe, expect, it } from "vitest";
import { blocosSql, br, conferir, exercicio, rodarSql, type Caso } from "./gabaritos";

const BD = "banco-de-dados-ads";
const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas", BD);
const ler = (capitulo: string, arquivo: string) => fs.readFileSync(path.join(PASTA, capitulo, arquivo), "utf8").replaceAll("\r", "");
const confere = (capitulo: string, casos: Caso[]) => conferir(BD, capitulo, casos);

/* O banco como o resumo o deixa. Com `antesDe`, para antes do primeiro bloco que tem esse trecho. */
function bancoDo(capitulo: string, antesDe?: string) {
  const banco = new DatabaseSync(":memory:");
  banco.exec("PRAGMA foreign_keys = ON");
  for (const { sql } of blocosSql(ler(capitulo, "resumo.md"))) {
    if (antesDe && sql.includes(antesDe)) return banco;
    rodarSql(banco, sql);
  }
  if (antesDe) throw new Error(`${capitulo}: o resumo não tem ${antesDe}`);
  return banco;
}
/* Quando o enunciado diz de onde parte, o leitor refaz o banco até ali. */
const CONSERTO_4 = "INSERT INTO conserto VALUES (4,";
function partida(capitulo: string, trecho: string) {
  if (/antes do conserto 4/i.test(trecho)) return bancoDo(capitulo, CONSERTO_4);
  return /depois do conserto 4/i.test(trecho) ? bancoDo(capitulo) : undefined;
}
/* A página nem sempre mostra quantas linhas um UPDATE mudou. */
const telaIgual = (saida: string[], tela: string) =>
  [saida, saida.filter((l) => !l.startsWith("linhas alteradas"))].some((linhas) => linhas.join("\n") === tela);

describe("Os gabaritos de Banco de Dados (ADS)", () => {
  it("cada tela das páginas é o que o SQLite responde", () => {
    let telas = 0;
    const confereTelas = (banco: DatabaseSync, texto: string, onde: string) => {
      for (const { sql, tela } of blocosSql(texto)) {
        const saida = rodarSql(banco, sql);
        if (tela === undefined) continue;
        if (!onde.endsWith("direto")) telas += 1; // cada tela da página conta uma vez
        expect(telaIgual(saida, tela), `${onde}: ${sql}\ndeu:\n${saida.join("\n")}\na página mostra:\n${tela}`).toBe(true);
      }
    };
    for (const capitulo of fs.readdirSync(PASTA)) {
      const novo = new DatabaseSync(":memory:");
      novo.exec("PRAGMA foreign_keys = ON");
      confereTelas(novo, ler(capitulo, "resumo.md"), `${capitulo}, resumo`);
      // Dois leitores: um segue a página de cima a baixo, no mesmo banco; o outro lê o resumo e vai direto ao exercício.
      let emOrdem = novo;
      for (const trecho of ler(capitulo, "exercicios.md").split(/^### /m).slice(1)) {
        const onde = `${capitulo}, exercício ${trecho.split(".")[0]}`;
        emOrdem = partida(capitulo, trecho) ?? emOrdem;
        confereTelas(emOrdem, trecho, `${onde}, em ordem`);
        if (trecho.includes("```tela")) confereTelas(partida(capitulo, trecho) ?? bancoDo(capitulo), trecho, `${onde}, direto`);
      }
    }
    expect(telas).toBe(57);
  });

  it("o gasto de cada cliente, escrito em frase no resumo, sai da consulta", () => {
    const resumo = ler("da-planilha-as-tabelas", "resumo.md");
    const consulta = blocosSql(resumo).find(({ sql }) => sql.includes("COALESCE(SUM(i.quantidade * i.preco_cobrado), 0) AS total"))!;
    const linhas = rodarSql(bancoDo("da-planilha-as-tabelas", consulta.sql), consulta.sql).map((l) => l.split(" | "));
    const [ana, beto, caio] = linhas.map(([quem, total]) => `${quem} ${br(Number(total))}`);
    expect(resumo).toContain(`Resposta: ${ana}, ${beto} e ${caio}, em centavos.`);
  });

  it("a corrente acabou: sem estoque, o conserto novo não fica gravado", () => {
    const oficina = "da-planilha-as-tabelas";
    const { enunciado, resposta } = exercicio(BD, oficina, 8);
    const banco = partida(oficina, enunciado) ?? new DatabaseSync(":memory:");
    const consertos = () => rodarSql(banco, "SELECT COUNT(*) FROM conserto")[0];
    expect(rodarSql(banco, "SELECT estoque FROM peca WHERE nome = 'corrente'")).toEqual([enunciado.match(/está em (\d+)/)![1]]);
    const antes = consertos();
    const [erro] = rodarSql(
      banco,
      "BEGIN; INSERT INTO conserto VALUES (5, 1, '2026-04-02'); UPDATE peca SET estoque = estoque - 1 WHERE id = 3",
    );
    expect(erro).toContain("CHECK constraint failed");
    expect(consertos()).not.toBe(antes);
    rodarSql(banco, "ROLLBACK");
    expect(consertos()).toBe(antes);
    expect(resposta).toContain("**nada fica gravado**");
  });

  it("os números das respostas saem das consultas", () => {
    const saida = (capitulo: string, n: number) => {
      const antes = ler(capitulo, "exercicios.md")
        .split(/^### /m)
        .find((t) => t.startsWith(`${n}. `))!;
      const banco = bancoDo(capitulo);
      return blocosSql(antes).flatMap(({ sql }) => rodarSql(banco, sql));
    };
    confere("da-planilha-as-tabelas", [[9, ([clientes, consertos]) => [`**${clientes! * consertos!} linhas**`]]]);
    const cuidado = "mudar-e-perguntar-com-cuidado";
    confere(cuidado, [
      [
        2,
        () => {
          const [alunos, telefones] = saida(cuidado, 2)[0]!.split(" | ");
          return [`são ${alunos} alunos, e ${telefones} informaram`];
        },
      ],
      [
        3,
        () => {
          const [ativas, outras] = saida(cuidado, 3)[0]!.split(" | ").map(Number);
          return [`**${ativas} ativas e ${outras} outras**`, `somam ${ativas! + outras!}`];
        },
      ],
      [6, () => [`aparecem ${saida(cuidado, 6)[1]} cursos`]],
    ]);
    const perto = "o-postgresql-de-perto";
    confere(perto, [
      [
        5,
        () => [
          `**${saida(perto, 5)[0]!
            .split(" | ")
            .map((n) => br(Number(n)))
            .join(" e ")}**`,
        ],
      ],
    ]);
    const dentro = "perguntas-dentro-de-perguntas";
    confere(dentro, [
      [3, () => [`dá **${br(Number(saida(dentro, 3)[0]))}**`]],
      [6, () => [`só a cliente ${saida(dentro, 6)[0]}, a Ana`]],
      [
        8,
        () => {
          const [mes, vendas] = saida(dentro, 8)[0]!.split(" | ");
          expect(mes).toBe("2026-01");
          return [`**janeiro de 2026, com ${vendas} vendas**`];
        },
      ],
      [
        9,
        () => [
          `**olhe as ${
            saida(dentro, 9)
              .find((l) => l.startsWith("linhas"))!
              .split(": ")[1]
          } linhas antes`,
        ],
      ],
    ]);
    expect(exercicio(BD, "da-planilha-as-tabelas", 7).resposta).toContain("Só a Ana aparece");
  });
});
