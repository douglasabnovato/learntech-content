/* Testes da aula Orientação a objetos: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import vm from "node:vm";
import { conferirCenas, fim } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import { Carrinho } from "../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/exemplo/carrinho.mjs";
import { Cupom } from "../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/exemplo/cupom.mjs";
import { Livro } from "../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/exemplo/livro.mjs";
import { Produto } from "../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/exemplo/produto.mjs";
import "../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/demonstracao/cadeia.js";
import "../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/orientacao-a-objetos/", import.meta.url);

const { Analise, Cadeia, Laboratorio } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
// A última parte de código de cada exercício é a resposta. No 3, é o próprio enunciado.
const CODIGO = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```js\n([\s\S]*?)```/g)].map((m) => m[1])]));
const pegar = (n, ...nomes) => new Function(`"use strict"; ${CODIGO[n].at(-1)}; return [${nomes}];`)();
function mensagem(codigo) {
  try {
    vm.runInNewContext(codigo, { console: { log() {} } });
  } catch (e) {
    return `${e.name}: ${e.message}`;
  }
  return "";
}

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  assert.deepEqual(fim(Laboratorio, "metodo"), { ana: { saldo: "50" }, rui: { saldo: "15" }, saida: [] });
  assert.deepEqual(fim(Laboratorio, "referencia").saida, ["true"]);
  assert.deepEqual(fim(Laboratorio, "estatico").saida, ["1 undefined", "3:10"]);
  assert.deepEqual(fim(Laboratorio, "acesso").saida, ["10", "Precisa de 1 lugar ou mais"]);
  assert.deepEqual(fim(Laboratorio, "formas").saida, ["9", "10", "0"]);
  assert.deepEqual(fim(Laboratorio, "composicao").saida, ["75"]);
});

test("o código das cenas roda e mostra o mesmo no console", () => {
  for (const nome of ["referencia", "estatico", "heranca", "acesso", "formas", "composicao"]) {
    const { codigo, fotos } = Laboratorio.rodar(nome);
    const saida = [];
    vm.runInNewContext(codigo.join("\n"), { console: { log: (...v) => saida.push(v.map(String).join(" ")) } });
    assert.deepEqual(saida, fotos.at(-1).saida, nome);
  }
  const ultima = (cena) => Laboratorio.rodar(cena).fotos.at(-1).saida.at(-1);
  for (const cena of ["estrito", "privado", "perdido"]) assert.equal(mensagem(Laboratorio.rodar(cena).codigo.join("\n")), ultima(cena), cena);
  assert.equal(mensagem(`class Produto {}\n${Laboratorio.rodar("antes").codigo.join("\n")}`), ultima("antes"));
});

test("exercícios 2 a 5", () => {
  const [Retangulo] = pegar(2, "Retangulo");
  assert.deepEqual([new Retangulo(2, 3).area(), new Retangulo(2, 3).ehQuadrado(), new Retangulo(3, 3).ehQuadrado()], [6, false, true]);
  const linhas = [];
  new Function("console", CODIGO[3][0])({ log: (...v) => linhas.push(v.join(" ")) });
  assert.deepEqual(linhas, ["9 1 true false"]);
  const [Termometro] = pegar(4, "Termometro");
  const t = new Termometro();
  t.fahrenheit = 212;
  assert.equal(t.celsius, 100);
  for (const ruim of [-274, NaN]) assert.throws(() => (t.celsius = ruim), RangeError);
  assert.throws(() => (t.fahrenheit = -1000), RangeError);
  assert.equal(t.fahrenheit, 212);
  const [Conta] = pegar(5, "Conta");
  const c = new Conta();
  c.depositar(500);
  c.sacar(200);
  for (const ruim of [0, -1, 1.5, "10", NaN]) assert.throws(() => c.depositar(ruim), RangeError);
  assert.throws(() => c.sacar(301), /insuficiente/);
  assert.throws(() => (c.saldo = 999), TypeError);
  assert.equal(c.saldo, 300);
});

test("exercícios 6 a 8", () => {
  const [Funcionario, Gerente] = pegar(6, "Funcionario", "Gerente");
  assert.deepEqual([new Funcionario("Ana", 1000), new Gerente("Rui", 1000)].map((f) => `${f.nome} ${f.pagamento()}`), ["Ana 1000", "Rui 1200"]);
  assert.match(mensagem(`${CODIGO[7][0]}; new Moto("X")`), /Must call super/);
  const [Moto] = pegar(7, "Moto");
  assert.deepEqual({ ...new Moto("X") }, { rodas: 2, marca: "X" });
  const [som] = [new Function(`${CODIGO[8][0]}; return som;`)()];
  const [Bicho, Gato, Pato] = pegar(8, "Bicho", "Gato", "Pato");
  assert.deepEqual([new Gato(), new Pato(), new Bicho()].map((b) => b.som()), ["gato", "pato", "peixe"].map((tipo) => som({ tipo })));
});

test("exercícios 9 a 11", () => {
  const [Pedido] = pegar(9, "Pedido");
  assert.deepEqual([new Pedido().numero, new Pedido().numero, Pedido.quantos], [1, 2, 2]);
  const [Playlist] = pegar(10, "Playlist");
  assert.equal(new Playlist().incluir({ segundos: 190 }, { segundos: 60 }).incluir({ segundos: 5 }).duracao, 255);
  assert.equal(new Playlist().duracao, 0);
  assert.match(mensagem(`${CODIGO[11][0]}; depois(c.somar)`), /undefined/);
  assert.equal(pegar(11, "c")[0].valor, 1);
});

test("as correções do material", () => {
  assert.equal(mensagem('"use strict;"; nome1 = 1;'), "");
  assert.match(mensagem('"use strict"; nome1 = 1;'), /not defined/);
  class A {
    static fixo = 1;
    x = 5;
    constructor(v) {
      this.v = v;
    }
    oi() {
      return "oi";
    }
  }
  class B extends A {
    ver() {
      return [super.x, super.oi(), this.x];
    }
  }
  assert.deepEqual(new B(7).ver(), [undefined, "oi", 5]);
  assert.deepEqual([new B(7).v, B.fixo, new B().fixo], [7, 1, undefined]);
  assert.match(mensagem("class L {}; L()"), /without 'new'/);
  assert.match(mensagem("new M(); class M {}"), /before initialization/);
  assert.equal(structuredClone(new B(1)).oi, undefined);
});

test("a busca de um nome segue as regras do JavaScript", () => {
  for (const [nome, o] of Object.entries(Cadeia.OBJETOS)) {
    for (const n of Cadeia.NOMES) {
      const { passos, dono } = Cadeia.procurar(o, n);
      assert.equal(Boolean(dono), n in o, `${nome}.${n}`);
      assert.equal(passos.filter((p) => p.achou).length, dono ? 1 : 0);
    }
  }
  assert.deepEqual(Cadeia.procurar(Cadeia.OBJETOS.guia, "descrever").passos.map((p) => p.lugar), ["No próprio objeto", "Na classe Ebook", "Na classe Livro"]);
});

test("exemplo: o carrinho", () => {
  const montar = (...centavos) => centavos.reduce((c, v) => c.incluir(new Produto("x", v)), new Carrinho());
  assert.deepEqual([49_999, 50_000, 99_999, 100_000].map((v) => montar(v).desconto), [0, 10, 10, 15]);
  assert.equal(new Carrinho().total, 0);
  assert.equal(new Carrinho(new (class extends Cupom { descontoPara() { return 50; } })()).incluir(new Produto("x", 101)).total, 51);
  assert.equal(new Livro("Contos", 4500, "Ana").dados(), "Contos: R$ 45,00 (de Ana)");
  for (const ruim of [-1, 1.5, "10", NaN, undefined]) assert.throws(() => new Produto("x", ruim), RangeError);
  assert.throws(() => new Carrinho().incluir({ centavos: 1 }), TypeError);
});

test("exemplo: o servidor entrega só os arquivos dele", async () => {
  const processo = spawn(process.execPath, ["exemplo/servir.mjs"], { cwd: new URL(".", AQUI), env: { ...process.env, PORT: "0" } });
  try {
    const endereco = await new Promise((certo, errado) => {
      processo.stdout.on("data", (d) => certo(/http:\S+/.exec(d)[0]));
      processo.stderr.on("data", (d) => errado(new Error(d)));
    });
    const pagina = await fetch(endereco);
    assert.match(await pagina.text(), /type="module"/);
    const modulo = await fetch(`${endereco}/livro.mjs`);
    assert.match(modulo.headers.get("content-type"), /^text\/javascript/);
    for (const fora of ["/servir.mjs", "/../README.md", "/%2e%2e/README.md", "/constructor", "/nada"]) assert.equal((await fetch(endereco + fora)).status, 404, fora);
  } finally {
    processo.kill();
  }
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
