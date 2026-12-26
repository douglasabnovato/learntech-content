/* Testes da aula JavaScript: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/javascript/demonstracao/valores.js";
import "../../content/learn-tech/fundamentos-da-web/javascript/exemplo/tarefas.js";
import "../../content/learn-tech/fundamentos-da-web/javascript/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/javascript/", import.meta.url);

const { Analise, Laboratorio, Tarefas: T, Valores } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const RESPOSTAS = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), /```js\n([\s\S]*?)```/.exec(p)?.[1]]));
const pegar = (n, nome) => new Function(`${RESPOSTAS[n]}; return ${nome};`)();
async function console_(codigo) {
  const linhas = [];
  new Function("console", codigo)({ log: (...v) => linhas.push(v.map((x) => Valores.mostrar(x)).join(" ")) });
  await new Promise((f) => setTimeout(f, 20));
  return linhas;
}

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", async () => {
  assert.deepEqual(Laboratorio.rodar("mais").fotos.map((f) => f.paineis[0].itens[0].valor), ["8", '"53"', "2", "8"]);
  assert.deepEqual(fim(Laboratorio, "objeto")["Cada nome mostra"], { ana: '{ nome: "Ana", idade: 31 }', outra: '{ nome: "Ana", idade: 31 }', copia: '{ nome: "Ana", idade: 40 }' });
  assert.equal(fim(Laboratorio, "funcao").Devolveu.valor, "180");
  assert.deepEqual(Laboratorio.rodar("igual").fotos.map((f) => f.paineis[1].itens[0].valor), ["true", "false", "true", "false", "false"]);
  assert.deepEqual(fim(Laboratorio, "listas").Valores, { precos: "[30, 8, 12, 50]", caros: "[30, 12]", dobro: "[60, 24]", total: "84" });
  assert.deepEqual(fim(Laboratorio, "tarefas").Listas, { antes: "vazia", lista: "Leite" });
  const { codigo, fotos } = Laboratorio.rodar("ordem");
  assert.deepEqual(await console_(codigo.join("\n")), fotos.at(-1).saida);
});

test("as mensagens de erro das cenas são as do JavaScript", () => {
  const mensagem = (codigo) => {
    try {
      new Function(codigo)();
    } catch (e) {
      return `${e.name}: ${e.message}`;
    }
    return "";
  };
  const ultima = (cena) => Laboratorio.rodar(cena).fotos.at(-1).saida.at(-1);
  assert.equal(mensagem(Laboratorio.rodar("declarar").codigo.join("\n")), ultima("declarar"));
  assert.equal(mensagem("console.log(caixa)"), ultima("escopo"));
  assert.equal(mensagem("null.remove()"), ultima("dom"));
});

test("exercícios 2, 3 e 9: o que aparece", async () => {
  assert.deepEqual(await console_(RESPOSTAS[2]), ["105", "5", "15", "false", "true", "object"]);
  assert.deepEqual(await console_(RESPOSTAS[3]), ["verde verde azul"]);
  assert.deepEqual(await console_(RESPOSTAS[9]), ["A", "D", "C", "B"]);
});

test("exercícios 4 a 6", () => {
  assert.deepEqual([4, 7, 0, -3].map(pegar(4, "parOuImpar")), ["par", "ímpar", "par", "ímpar"]);
  const maior = pegar(5, "maior");
  assert.deepEqual([maior([3, 9, 2]), maior([-5, -2]), maior([])], [9, -2, null]);
  const total = pegar(6, "total");
  assert.equal(total([{ preco: 150, quantidade: 2 }, { preco: 999, quantidade: 0 }, { preco: 30, quantidade: 1 }]), 330);
  assert.equal(total([]), 0);
});

test("exercícios 7 e 8", () => {
  const contar = pegar(7, "contarPalavras");
  assert.deepEqual(contar("O pão, o café e o PÃO."), { o: 3, "pão": 2, "café": 1, e: 1 });
  assert.deepEqual([contar("123"), contar("constructor")], [{}, { constructor: 1 }]);
  const antes = [{ id: 1, preco: 5 }, { id: 2, preco: 7 }];
  const depois = pegar(8, "trocarPreco")(antes, 2, 9);
  assert.deepEqual([antes[1].preco, depois[1].preco, depois[0] === antes[0]], [7, 9, true]);
});

test("afirmações do resumo", () => {
  assert.equal(`${"2" * "3"} ${"2" + "3"}`, "6 23");
  assert.notEqual(0.1 + 0.2, 0.3);
  assert.deepEqual([10, 9, 1].sort(), [1, 10, 9]);
  const x = ["Lake"];
  assert.deepEqual([x.concat("duck"), x], [["Lake", "duck"], ["Lake"]]);
  assert.deepEqual([false, 0, "", null, undefined, NaN, -0, 0n].filter(Boolean), []);
  assert.deepEqual(["0", [], {}, " ", "false"].every(Boolean), true);
});

test("mostrar valores", () => {
  // eslint-disable-next-line no-sparse-arrays
  const casos = [["a", "a"], [["a", 1, null], '["a", 1, null]'], [{ a: { "b c": -0 } }, '{ a: { "b c": -0 } }'], [{}, "{}"], [[], "[]"], [undefined, "undefined"], [5n, "5n"], [new TypeError("x"), "TypeError: x"], [new Map([["a", 1]]), 'Map {"a" => 1}'], [new Set([1]), "Set {1}"], [function soma() {}, "[função soma]"], [new Date(NaN), "data inválida"], [[, 1], "[undefined, 1]"]];
  for (const [v, esperado] of casos) assert.equal(Valores.mostrar(v), esperado);
  const eu = { nome: "x" };
  eu.eu = eu;
  assert.equal(Valores.mostrar(eu), '{ nome: "x", eu: [ele mesmo] }');
});

test("comparações da página", () => {
  assert.deepEqual(Valores.comparar('"0"', "false"), { frouxa: true, estrita: false });
  assert.deepEqual(Valores.comparar("null", "undefined"), { frouxa: true, estrita: false });
  assert.deepEqual(Valores.comparar("null", "0"), { frouxa: false, estrita: false });
  assert.deepEqual(Valores.comparar("[]", "[]"), { frouxa: false, estrita: false });
  assert.deepEqual(Valores.comparar("[]", "false"), { frouxa: true, estrita: false });
});

test("tarefas: 500 sequências sorteadas não mudam a lista recebida", () => {
  const s = sorteio(15);
  for (let i = 0; i < 500; i++) {
    let lista = [];
    for (let k = 0; k < 20; k++) {
      Object.freeze(lista);
      lista.forEach(Object.freeze);
      const id = 1 + s(8);
      const antes = JSON.stringify(lista);
      const nova = [() => T.adicionar(lista, `t${k}`), () => T.alternar(lista, id), () => T.remover(lista, id), () => T.limparFeitas(lista), () => T.adicionar(lista, "  ")][s(5)]();
      assert.equal(JSON.stringify(lista), antes);
      assert.equal(new Set(nova.map((t) => t.id)).size, nova.length);
      assert.equal(T.filtrar(nova, "abertas").length + T.filtrar(nova, "feitas").length, nova.length);
      assert.deepEqual(T.abrir(JSON.stringify(nova)), nova);
      lista = nova;
    }
  }
});

test("tarefas: frases e dados estragados", () => {
  const uma = T.adicionar([], "  Comprar   pão ");
  assert.deepEqual(uma, [{ id: 1, texto: "Comprar pão", feita: false }]);
  assert.deepEqual([[], uma, T.adicionar(uma, "x"), T.alternar(uma, 1)].map(T.resumir), ["Nenhuma tarefa ainda.", "Falta 1 tarefa.", "Faltam 2 tarefas.", "Tudo feito!"]);
  assert.equal(T.adicionar([], "a".repeat(300))[0].texto.length, T.LIMITE);
  assert.equal(T.adicionar([], `${"a".repeat(99)}😀😀`)[0].texto, `${"a".repeat(99)}😀`);
  assert.deepEqual(T.abrir(`[{"id":${Number.MAX_SAFE_INTEGER},"texto":"x"}]`), []);
  for (const ruim of [null, "", "{", "7", "null", '{"a":1}', "[null, 3, {}]", '[{"id":"1","texto":"x"}]', '[{"id":-1,"texto":"x"}]', '[{"id":1,"texto":" "}]']) assert.deepEqual(T.abrir(ruim), [], String(ruim));
  assert.deepEqual(T.abrir('[{"id":1,"texto":"a","feita":"sim"},{"id":1,"texto":"b"}]'), [{ id: 1, texto: "a", feita: false }]);
});

test("as páginas não têm avisos, e os links existem", () => {
  for (const pasta of ["exemplo/", "demonstracao/"]) {
    const { raiz, problemas } = Analise.analisar(ler(`${pasta}index.html`));
    assert.deepEqual(problemas, [], pasta);
    for (const { atributos } of Analise.todos(raiz)) {
      const alvo = atributos.href ?? atributos.src;
      if (alvo) assert.ok(existsSync(new URL(pasta + alvo, AQUI)), alvo);
    }
  }
});
