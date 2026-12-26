/* Testes da aula Banco de dados e SQL: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { test } from "vitest";
import { conferirCenas, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import { abrir, emprestar, procurar } from "../../content/learn-tech/fundamentos-da-web/banco-de-dados-e-sql/exemplo/principal.mjs";
import "../../content/learn-tech/fundamentos-da-web/banco-de-dados-e-sql/demonstracao/sql.js";
import "../../content/learn-tech/fundamentos-da-web/banco-de-dados-e-sql/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/banco-de-dados-e-sql/", import.meta.url);

const { Analise, BIBLIOTECA, Laboratorio, RoteirosSql, Sql } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const blocos = (texto) => [...texto.matchAll(/```sql\n([\s\S]*?)```/g)].map((m) => m[1]);
const EXERCICIOS = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), blocos(p).join("\n")]));

// Um par de bancos com o mesmo começo: o da página e o SQLite.
function par(preparo) {
  const nosso = Sql.novo();
  assert.ok(!nosso.rodar(preparo).some((r) => r.erro), "preparo");
  const sqlite = new DatabaseSync(":memory:");
  sqlite.exec(preparo);
  const noSqlite = (sql) => {
    try {
      const pedido = sqlite.prepare(sql);
      if (!pedido.columns().length) return { mudou: Number(pedido.run().changes) };
      pedido.setReturnArrays(true);
      return { linhas: pedido.all() };
    } catch (erro) {
      return { erro: erro.message };
    }
  };
  return { nosso, noSqlite, sqlite };
}
const redondo = (linhas) => linhas.map((l) => l.map((v) => (typeof v === "number" ? Number(v.toPrecision(12)) : v)));
const solta = (linhas) => redondo(linhas).map((l) => JSON.stringify(l)).sort();
function mesmasTabelas({ nosso, noSqlite }, onde) {
  for (const t of nosso.tabelas()) assert.deepEqual(solta(t.linhas), solta(noSqlite(`SELECT * FROM ${t.nome}`).linhas), `${onde}: ${t.nome}`);
}
// Roda comando a comando nos dois. Devolve a última resposta.
function nosDois(p, sql, onde) {
  let r;
  for (const comando of sql.split(/;\s*(?:\n|$)/).filter((c) => c.trim())) {
    r = p.nosso.rodar(comando).at(-1);
    const s = p.noSqlite(comando);
    assert.equal(Boolean(r.erro), Boolean(s.erro), `${onde}: ${comando}: ${r.erro} | ${s.erro}`);
    if (r.linhas) assert.deepEqual(/ORDER BY/.test(comando) ? redondo(r.linhas) : solta(r.linhas), /ORDER BY/.test(comando) ? redondo(s.linhas) : solta(s.linhas), `${onde}: ${comando}`);
    if (r.mudou !== undefined) assert.equal(r.mudou, s.mudou, `${onde}: ${comando}`);
  }
  mesmasTabelas(p, onde);
  return r;
}

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("os comandos das cenas dão o mesmo no SQLite", () => {
  assert.deepEqual(Object.keys(RoteirosSql), Laboratorio.nomes);
  for (const [nome, { preparo, comandos }] of Object.entries(RoteirosSql)) {
    const p = par(preparo);
    for (const { sql, falha } of comandos) assert.equal(Boolean(nosDois(p, sql, nome).erro), falha, `${nome}: ${sql}`);
  }
});

test("consultas sorteadas dão o mesmo no SQLite", () => {
  const p = par(BIBLIOTECA);
  const r = sorteio(2026);
  const um = (itens) => itens[r(itens.length)];
  const COLUNAS = { livros: [["id", "ano", "copias"], ["titulo"]], leitores: [["id"], ["nome", "cidade"]], emprestimos: [["id", "livro_id", "leitor_id"], ["saida", "volta"]], autores: [["id"], ["nome"]] };
  let cheias = 0;
  for (let i = 0; i < 4000; i++) {
    const fontes = Array.from({ length: 1 + r(3) }, (_, k) => [`t${k}`, um(Object.keys(COLUNAS))]);
    const col = (tipo, de = fontes) => (([a, t]) => `${a}.${um(COLUNAS[t][tipo])}`)(um(de));
    const de = fontes.map(([a, t], k) => (k ? `${um(["JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN"])} ${t} ${a} ON ${col(0, fontes.slice(0, k))} ${um(["=", "=", "<"])} ${col(0, [fontes[k]])}` : `${t} AS ${a}`)).join(" ");
    const numero = (f = 2) => (f ? um([() => col(0), () => String(r(6)), () => `(${numero(f - 1)} ${um(["+", "-", "*"])} ${numero(f - 1)})`, () => `COALESCE(${col(0)}, 7)`, () => `LENGTH(${col(1)})`, () => `CASE WHEN ${condicao(f - 1)} THEN ${numero(f - 1)} ELSE ${numero(f - 1)} END`, () => `(SELECT ${um(["MAX", "MIN", "COUNT", "SUM"])}(z.id) FROM livros z WHERE z.id < ${col(0)})`])() : col(0));
    const condicao = (f = 2) => (f ? um([() => `${numero(f - 1)} ${um(["=", "<>", "<", ">", "<=", ">="])} ${numero(f - 1)}`, () => `${col(1)} LIKE '${um(["%a%", "C%", "_a%", "%o"])}'`, () => `${col(1)} IS ${um(["", "NOT "])}NULL`, () => `${numero(f - 1)} ${um(["", "NOT "])}IN (1, ${um(["2", "NULL"])})`, () => `(${condicao(f - 1)} ${um(["AND", "OR"])} ${condicao(f - 1)})`, () => `NOT (${condicao(f - 1)})`, () => `EXISTS (SELECT 1 FROM emprestimos z WHERE z.leitor_id = ${col(0)})`])() : `${col(0)} > ${r(4)}`);
    const onde = r(2) ? ` WHERE ${condicao()}` : "";
    const grupo = col(r(2));
    const sql = um([
      () => `SELECT ${um(["", "DISTINCT "])}${numero()}, ${col(1)}, ${col(0)} FROM ${de}${onde} ORDER BY 1 ${um(["", "DESC"])}, 2, 3 LIMIT ${1 + r(9)} OFFSET ${r(2)}`,
      () => `SELECT ${grupo}, COUNT(*), ${um(["SUM", "AVG", "MIN", "MAX", "COUNT"])}(${um(["", "DISTINCT "])}${numero()}) FROM ${de}${onde} GROUP BY ${grupo} HAVING COUNT(*) > ${r(3)} ORDER BY ${grupo}`,
      () => `SELECT ${col(0)} AS v FROM ${de}${onde} UNION ${um(["", "ALL "])}SELECT id FROM livros ORDER BY v`,
    ])();
    const [a, b] = [p.nosso.rodar(sql)[0], p.noSqlite(sql)];
    assert.ok(!a.erro && !b.erro, `${sql}\n${a.erro} | ${b.erro}`);
    assert.deepEqual(redondo(a.linhas), redondo(b.linhas), sql);
    cheias += a.linhas.length > 0;
  }
  assert.ok(cheias > 2000, String(cheias));
});

test("gravações sorteadas deixam as tabelas iguais às do SQLite", () => {
  const p = par(BIBLIOTECA);
  const r = sorteio(77);
  const um = (itens) => itens[r(itens.length)];
  const id = () => 1 + r(7);
  let recusadas = 0;
  for (let i = 0; i < 1500; i++) {
    const sql = um([
      () => `INSERT INTO livros (titulo, ano, copias) VALUES ('Livro ${i}', ${um(["NULL", "1999", "1400"])}, ${um(["1", "2", "0 - 1", "NULL"])})`,
      () => `INSERT INTO livros (id, titulo) VALUES (${id()}, ${um(["'x'", "NULL"])})`,
      () => `INSERT INTO autores (id, nome) VALUES (${id()}, 'Autor ${r(5)}'), (${id()}, 'Autor ${r(5)}')`,
      () => `INSERT INTO livro_autor VALUES (${id()}, ${id()})`,
      () => `INSERT INTO emprestimos (livro_id, leitor_id, saida) VALUES (${id()}, ${id()}, '2026-12-01')`,
      () => `UPDATE livros SET copias = copias - ${r(3)} WHERE id = ${id()}`,
      () => `UPDATE emprestimos SET volta = saida, livro_id = ${id()} WHERE id > ${id()}`,
      () => `DELETE FROM livros WHERE id = ${id()}`,
      () => `DELETE FROM autores WHERE id = ${id()}`,
      () => `DELETE FROM emprestimos WHERE id < ${id()} AND volta IS NOT NULL`,
    ])();
    recusadas += Boolean(nosDois(p, sql, `gravação ${i}`).erro);
  }
  assert.ok(recusadas > 200 && recusadas < 1300, String(recusadas));
});

test("SET NULL, transação e tabela nova", () => {
  const p = par("CREATE TABLE a (id INTEGER PRIMARY KEY); CREATE TABLE b (id INTEGER PRIMARY KEY, a_id INTEGER, FOREIGN KEY (a_id) REFERENCES a (id) ON DELETE SET NULL); INSERT INTO a VALUES (1), (2); INSERT INTO b VALUES (1, 1), (2, 2), (3, NULL);");
  nosDois(p, "DELETE FROM a WHERE id = 1;\nALTER TABLE b ADD COLUMN cor TEXT DEFAULT 'azul';\nBEGIN;\nDELETE FROM b;\nROLLBACK;\nBEGIN;\nUPDATE b SET cor = 'verde' WHERE id = 3;\nCOMMIT;", "roteiro");
  assert.deepEqual(p.nosso.tabelas()[1].linhas, [[1, null, "azul"], [2, 2, "azul"], [3, null, "verde"]]);
});

test("o banco da página recusa com uma explicação, e não muda nada", () => {
  const banco = Sql.novo();
  banco.rodar(BIBLIOTECA);
  const antes = JSON.stringify(banco.tabelas());
  const RECUSAS = [
    ["SELEC * FROM livros", /não conheço um comando/], ["SELECT", /acabou antes/], ["SELECT * FROM nada", /não existe a tabela nada/], ["SELECT preco FROM livros", /não existe a coluna preco/],
    ["SELECT id FROM livros l JOIN autores a ON a.id = l.id", /mais de uma coluna id/], ["SELECT * FROM livros JOIN autores", /falta o ON/], ["SELECT ano, titulo FROM livros GROUP BY ano", /titulo tem vários valores/],
    ["SELECT ano FROM livros WHERE COUNT(*) > 1", /use HAVING/], ["SELECT ano AS a FROM livros WHERE a > 1", /não existe a coluna a/], ["SELECT * FROM livros WHERE titulo = 1", /número com texto/],
    ["SELECT 'a", /falta fechar as aspas/], ["SELECT * FROM livros; lixo", /não conheço um comando/], ["SELECT 1 2", /não esperava 2/], ["INSERT INTO livros (titulo) VALUES (1)", /guarda texto/],
    ["INSERT INTO livros (titulo, ano) VALUES ('x', 2000.5)", /número inteiro/], ["INSERT INTO livros VALUES (1)", /4 colunas e 1 valores/], ["DROP TABLE livros", /chave estrangeira para livros/],
    ["UPDATE livros SET ano = 1400", /CHECK/], ["DELETE FROM livros", /ficaria apontando para/], ["ROLLBACK", /não há transação/], ["SELECT * FROM livros UNION SELECT 1", /mesmo número de colunas/],
    ["CREATE TABLE x (id INTEGER REFERENCES livros (id))", /no fim da tabela/], ["CREATE TABLE x (id INTEGER AUTO_INCREMENT)", /é do MySQL/], ["SELECT * FROM livros a, livros b, livros c, livros d, livros e, livros f, livros g, livros h", /linhas demais/],
  ];
  for (const [sql, motivo] of RECUSAS) {
    assert.match(banco.rodar(sql).at(-1).erro ?? "", motivo, sql);
    assert.equal(JSON.stringify(banco.tabelas()), antes, sql);
  }
  assert.deepEqual(banco.rodar(" -- só um comentário"), []);
});

test("exercícios 4 a 11", () => {
  const rodar = (n) => nosDois(par(BIBLIOTECA), EXERCICIOS[n], `exercício ${n}`);
  for (let n = 4; n <= 11; n++) assert.ok(EXERCICIOS[n] && !rodar(n).erro, String(n));
  const p = par(BIBLIOTECA);
  nosDois(p, EXERCICIOS[4], "4");
  for (const [sql, recusa] of [["INSERT INTO avaliacoes (livro_id, nota) VALUES (4, 5)", false], ["INSERT INTO avaliacoes (livro_id, nota) VALUES (4, 6)", true], ["INSERT INTO avaliacoes (livro_id, nota) VALUES (9, 5)", true]]) assert.equal(Boolean(nosDois(p, sql, "4").erro), recusa, sql);
  nosDois(p, "DELETE FROM livros WHERE id = 4", "4");
  assert.deepEqual(p.nosso.tabelas().at(-1).linhas, []);
  assert.equal(rodar(6).mudou, 1);
  assert.deepEqual(rodar(7).linhas, [["Cartas de Minas", 2005], ["O jardim de sal", 2005], ["Sem data", null]]);
  assert.deepEqual(rodar(8).linhas.at(-1), ["Sem data", null]);
  assert.deepEqual(rodar(9).linhas, [["O jardim de sal", 2], ["Cartas de Minas", 1], ["Contos do mar", 1], ["Sem data", 0]]);
  assert.deepEqual(rodar(10).linhas, [["Bia", 3]]);
  const cheia = par(BIBLIOTECA).nosso.rodar("SELECT p.nome, e.livro_id FROM leitores p FULL JOIN emprestimos e ON e.leitor_id = p.id")[0];
  assert.deepEqual(solta(rodar(11).linhas), solta(cheia.linhas));
});

test("os comandos do resumo e dos usos práticos rodam", () => {
  const p = par(BIBLIOTECA);
  for (const sql of [...blocos(ler("resumo.md")), ...blocos(ler("usos-praticos.md"))]) {
    if (/CREATE TABLE emprestimos|DROP TABLE|CREATE INDEX/.test(sql)) continue; // já existe, não existe aqui, e índice só no SQLite
    assert.ok(!nosDois(p, sql, "texto").erro, sql);
  }
  assert.ok(!p.noSqlite(blocos(ler("resumo.md")).find((s) => s.includes("CREATE INDEX"))).erro);
});

test("o exemplo empresta, recusa e não deixa injetar", () => {
  const banco = abrir();
  const total = () => banco.prepare("SELECT COUNT(*) AS n FROM emprestimos").get().n;
  assert.equal(emprestar(banco, { livro: 1, leitor: 2, dia: "2026-12-26" }), 5);
  assert.throws(() => emprestar(banco, { livro: 2, leitor: 3, dia: "2026-12-26" }), /todas as cópias/);
  assert.throws(() => emprestar(banco, { livro: 9, leitor: 3, dia: "2026-12-26" }), /não existe esse livro/);
  assert.throws(() => emprestar(banco, { livro: 3, leitor: 99, dia: "2026-12-26" }), /FOREIGN KEY/);
  assert.equal(total(), 5);
  assert.equal(emprestar(banco, { livro: 3, leitor: 3, dia: "2026-12-26" }), 6);
  assert.deepEqual(procurar(banco, "' OR 1 = 1 --"), []);
  assert.deepEqual(procurar(banco, "Minas"), [{ id: 2, titulo: "Cartas de Minas" }]);
  banco.close();
});

test("a página não tem avisos, e os links existem", () => {
  const { raiz, problemas } = Analise.analisar(ler("demonstracao/index.html"));
  assert.deepEqual(problemas, []);
  for (const { atributos } of Analise.todos(raiz)) {
    const alvo = atributos.href ?? atributos.src;
    if (alvo) assert.ok(existsSync(new URL(`demonstracao/${alvo}`, AQUI)), alvo);
  }
});
