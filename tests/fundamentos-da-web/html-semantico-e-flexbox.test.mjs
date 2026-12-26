/* Testes da aula HTML semântico e flexbox: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/html-semantico-e-flexbox/demonstracao/medidas.js";
import "../../content/learn-tech/fundamentos-da-web/html-semantico-e-flexbox/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/html-semantico-e-flexbox/", import.meta.url);

const { Analise, Laboratorio, Medidas } = globalThis;
const { repartir, quebrar, justificar, faixas } = Medidas;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const soma = (lista) => lista.reduce((t, n) => t + n, 0);
const item = (base, cresce = 0, encolhe = 1, minimo = 0) => ({ base, cresce, encolhe, minimo });
const quase = (real, esperado) => {
  assert.equal(real.length, esperado.length);
  real.forEach((r, i) => assert.ok(Math.abs(r - esperado[i]) < 0.06, `${real} != ${esperado}`));
};

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  const larguras = (nome) => Object.values(fim(Laboratorio, nome).Largura);
  assert.deepEqual(larguras("crescer"), ["100px", "200px", "300px"]);
  assert.deepEqual(Object.values(Laboratorio.rodar("encolher").fotos[1].paineis[0].itens.map((i) => i.valor)), ["160px", "160px", "80px"]);
  assert.deepEqual(larguras("encolher"), ["150px", "150px", "100px"]);
  assert.deepEqual(Laboratorio.rodar("umOuAuto").fotos[1].paineis[1].itens.map((i) => i.valor), ["120px", "180px", "300px"]);
  assert.deepEqual(larguras("umOuAuto"), ["180px", "180px", "240px"]);
  assert.deepEqual(larguras("quebrar"), ["153,3px", "153,3px", "153,3px", "500px"]);
  assert.deepEqual(larguras("minimo"), ["220px", "80px", "0px"]);
  assert.equal(Laboratorio.rodar("minimo").fotos[0].paineis.find((p) => p.nome === "Largura").itens[2].valor, "130px");
  assert.equal(fim(Laboratorio, "altura").Medidas["espaço em cima"], "360px");
  assert.deepEqual(Laboratorio.rodar("grid").fotos.map((f) => f.paineis[0].itens.map((i) => i.valor).join(" ")), ["800px", "600px 200px", "570px 190px", "200px 390px 130px"]);
  assert.equal(Object.keys(fim(Laboratorio, "regioes")["Regiões da página"]).length, 3);
});

test("a tabela do justify-content no resumo", () => {
  const linhas = [...ler("resumo.md").toString().matchAll(/^\| `([\w-]+)` \| (\d+), (\d+), (\d+), (\d+) \|/gm)];
  assert.equal(linhas.length, 6);
  for (const [, modo, ...espacos] of linhas) {
    const inicio = justificar(600, [100, 100, 100], modo);
    quase([inicio[0], inicio[1] - inicio[0] - 100, inicio[2] - inicio[1] - 100, 500 - inicio[2]], espacos.map(Number));
  }
});

test("500 caixas sorteadas", () => {
  const s = sorteio(31);
  for (let i = 0; i < 500; i++) {
    const largura = 200 + s(800);
    const vao = s(3) * 10;
    const itens = Array.from({ length: 1 + s(5) }, () => item(1 + s(300), 1 + s(3), 1 + s(3), s(2) ? s(200) : 0));
    const t = repartir(largura, itens, vao);
    const util = largura - vao * (itens.length - 1);
    const minimo = soma(itens.map((x) => x.minimo));
    t.forEach((v, k) => assert.ok(v >= itens[k].minimo - 1e-9));
    // Todos podem crescer e encolher: ocupam tudo, a não ser que os mínimos já passem da caixa.
    if (minimo <= util) assert.ok(Math.abs(soma(t) - util) < 1e-6);
    else assert.ok(soma(t) > util);
    assert.deepEqual(quebrar(largura, t, vao).flat(), [...itens.keys()]);
    const onde = justificar(largura, itens.map(() => 10), "space-between", vao);
    if (itens.length > 1) quase([onde.at(-1)], [largura - 10]);
  }
});

test("casos de borda", () => {
  assert.deepEqual(repartir(300, []), []);
  assert.deepEqual(repartir(300, [item(100)]), [100]);
  assert.deepEqual(justificar(300, [100], "space-between"), [0]);
  assert.deepEqual(justificar(100, [80, 80], "space-between"), [0, 80]);
  assert.deepEqual(justificar(100, [80, 80], "center"), [-30, 50]);
  assert.deepEqual(faixas(100, "300px 1fr"), [300, 0]);
  assert.throws(() => faixas(100, "1em"), /use só px e fr/);
});

test("exercícios 5 a 7: repartir", () => {
  quase(repartir(700, [item(100, 1), item(100, 1), item(100, 2)]), [200, 200, 300]);
  quase(repartir(620, [item(0, 1), item(0, 1), item(0, 1)], 10), [200, 200, 200]);
  quase(repartir(500, [item(400), item(200)]), [333.3, 166.7]);
});

test("exercícios 8 a 11", () => {
  quase(["space-between", "space-around", "space-evenly"].map((m) => justificar(500, [80, 80, 80, 80], m)[1]), [140, 147.5, 152]);
  assert.deepEqual(quebrar(640, Array(7).fill(200), 20).map((l) => l.length), [3, 3, 1]);
  quase(faixas(1000, "240px 1fr 2fr", 20), [240, 240, 480]);
  quase(repartir(400, [item(100, 0.5)]), [250]);
});

test("as páginas não têm avisos, e os links existem", () => {
  for (const [pasta, arquivo] of [["exemplo/", "index.html"], ["demonstracao/", "index.html"]]) {
    const { raiz, problemas } = Analise.analisar(ler(pasta + arquivo).toString());
    assert.deepEqual(problemas, [], arquivo);
    const elementos = Analise.todos(raiz);
    const ids = new Set(elementos.map((e) => e.atributos.id).filter(Boolean));
    for (const { atributos } of elementos) {
      const alvo = atributos.href ?? atributos.src;
      if (alvo?.startsWith("#")) assert.ok(ids.has(alvo.slice(1)), alvo);
      else if (alvo) assert.ok(existsSync(new URL(pasta + alvo, AQUI)), alvo);
      for (const nome of ["for", "list", "aria-labelledby"]) if (atributos[nome]) assert.ok(ids.has(atributos[nome]), `${nome}=${atributos[nome]}`);
    }
  }
});
