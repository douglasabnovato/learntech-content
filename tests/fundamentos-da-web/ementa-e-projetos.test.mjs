/* Testes da aula Ementa e projetos: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/ementa-e-projetos/demonstracao/trilha.js";
import "../../content/learn-tech/fundamentos-da-web/ementa-e-projetos/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/ementa-e-projetos/", import.meta.url);

const { Analise, Laboratorio, Trilha: T } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const CODIGO = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```js\n([\s\S]*?)```/g)].map((m) => m[1]).join("\n")]));
const pegar = (n, nome) => new Function(`"use strict"; ${CODIGO[n]}; return ${nome};`)();
const temas = (texto) => T.lerVaga(texto).map((t) => t.nome);

test("as cenas estão coerentes", () => {
  conferirCenas(Laboratorio);
  assert.equal(Number(fim(Laboratorio, "prazo").Conta.semanas), 12);
  assert.equal(Object.keys(fim(Laboratorio, "caminho").Caminho).length, T.caminho(["react-hooks"]).length);
});

test("o mapa tem as outras 14 aulas, com o nome certo e página", () => {
  assert.equal(Object.keys(T.AULAS).length, 14);
  for (const id of Object.keys(T.AULAS)) {
    assert.ok(existsSync(new URL(`../${id}/demonstracao/index.html`, AQUI)), id);
    assert.ok(ler("resumo.md").includes(`(/fundamentos-da-web/${id})`), id);
  }
});

test("no caminho, cada aula vem depois das que precisa", () => {
  const conferir = (ordem, feitas = []) => ordem.forEach((id, i) => T.AULAS[id].precisa.forEach((antes) => assert.ok(feitas.includes(antes) || ordem.slice(0, i).includes(antes), `${antes} antes de ${id}`)));
  const ids = Object.keys(T.AULAS);
  const r = sorteio(5);
  for (let k = 0; k < 300; k++) {
    const objetivos = ids.filter(() => r(3) === 0);
    const feitas = ids.filter(() => r(4) === 0);
    const ordem = T.caminho(objetivos, feitas);
    conferir(ordem, feitas);
    assert.equal(new Set(ordem).size, ordem.length);
    assert.ok(!ordem.some((id) => feitas.includes(id)));
    assert.ok(objetivos.every((id) => ordem.includes(id) || feitas.includes(id)));
  }
  assert.equal(T.caminho(ids).length, 14);
  assert.deepEqual(T.caminho(["banco-de-dados-e-sql"]), ["sistemas-e-aplicacoes", "linguagens-e-algoritmos", "banco-de-dados-e-sql"]); // exercício 1
  assert.throws(() => T.caminho(["A"], [], { A: { precisa: ["B"] }, B: { precisa: ["A"] } }), /depende dela mesma/);
});

test("os links Próxima respeitam o mapa e passam por todas", () => {
  const vistas = [];
  for (let id = "sistemas-e-aplicacoes"; id !== "ementa-e-projetos"; id = ler(`../${id}/demonstracao/index.html`).match(/([\w-]+)\/demonstracao\/index\.html">Próxima/)[1]) {
    assert.ok(T.AULAS[id].precisa.every((antes) => vistas.includes(antes)), id);
    assert.ok(!vistas.includes(id), `${id} de novo`);
    vistas.push(id);
  }
  assert.equal(vistas.length, 14);
});

test("o plano acerta as datas, com os exercícios 2 e 3", () => {
  const base = { aulas: ["a", "b", "c"], horasPorAula: 6, horasPorSemana: 6, inicio: "2027-01-04" };
  assert.deepEqual(T.plano(base).map((p) => p.fim), ["2027-01-10", "2027-01-17", "2027-01-24"]);
  assert.equal(T.plano({ ...base, horasPorSemana: 3 }).at(-1).fim, "2027-02-14");
  assert.deepEqual(T.plano(base)[2].revisar, ["2027-01-25", "2027-01-31", "2027-02-23"]);
  assert.equal(T.somarDias("2028-02-28", 1), "2028-02-29");
  assert.throws(() => T.plano({ ...base, horasPorSemana: 0 }), /maiores que zero/);
  assert.deepEqual(T.plano({ ...base, aulas: [] }), []);
});

test("o leitor de vagas não confunde nomes parecidos", () => {
  assert.deepEqual(temas("Prática com JavaScript"), ["JavaScript"]);
  assert.deepEqual(temas("Java 17"), ["Java"]);
  assert.deepEqual(temas("NODE.JS, ReactJS e React.js"), ["React", "Node.js"]);
  assert.deepEqual(temas("MySQL ou PostgreSQL"), ["SQL"]);
  assert.deepEqual(temas("Estar digitando com restrições, expressão e capim"), []);
  assert.deepEqual(temas("CI/CD, testes unitários (Jest) e orientação a objetos."), ["Orientação a objetos", "Testes automáticos", "Entrega contínua"]);
  assert.deepEqual(temas(""), []);
  for (const { nome, aulas } of T.TEMAS) for (const id of aulas) assert.ok(T.AULAS[id], `${nome}: ${id}`);
});

test("o texto do README sai em Markdown", () => {
  const texto = T.leiame(" Tarefas ", { readme: { feito: true, como: "com\n imagem" } });
  assert.ok(texto.startsWith("# Tarefas\n"));
  assert.match(texto, /^- \[x\] O README diz o que é e como rodar: com imagem$/m);
  assert.deepEqual(pegar(7, "progresso")(texto), { feitos: 1, total: T.LISTA.length });
  assert.match(T.leiame("", {}), /^# Nome do projeto/);
});

test("exercícios 4, 7, 9 e 10", () => {
  const temCirculo = pegar(4, "temCirculo");
  const precisa = Object.fromEntries(Object.entries(T.AULAS).map(([id, a]) => [id, a.precisa]));
  assert.equal(temCirculo(precisa), false);
  assert.equal(temCirculo({ ...precisa, "sistemas-e-aplicacoes": ["react-hooks"] }), true);
  assert.equal(temCirculo({ a: ["a"] }), true);
  assert.deepEqual(pegar(7, "progresso")("- [x] a\n* [X] b\n- [ ] c\ntexto [x] d"), { feitos: 2, total: 3 });
  const suspeitas = pegar(9, "suspeitas");
  assert.deepEqual(suspeitas('const a = 1;\nconst API_KEY = "abc12345";\nsenha: \'segredo1\'\nconst token = process.env.TOKEN;\nconst senha = "";'), [2, 3]);
  assert.deepEqual(pegar(10, "maisPedidas")([["React", "Git", "React"], ["Git"], ["CSS"]]), [["Git", 2], ["CSS", 1], ["React", 1]]);
});

test("a página não tem avisos, e os links existem", () => {
  const { raiz, problemas } = Analise.analisar(ler("demonstracao/index.html"));
  assert.deepEqual(problemas, []);
  for (const { atributos } of Analise.todos(raiz)) {
    const alvo = atributos.href ?? atributos.src;
    if (alvo) assert.ok(existsSync(new URL(alvo, new URL("demonstracao/index.html", AQUI))), alvo);
  }
});
