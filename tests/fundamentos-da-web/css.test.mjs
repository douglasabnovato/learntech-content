/* Testes da aula CSS: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/css/demonstracao/contas.js";
import "../../content/learn-tech/fundamentos-da-web/css/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/css/", import.meta.url);

const { Analise, Contas: C, Laboratorio } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const peso = (s) => C.especificidade(s).join("-");
const valores = (cena, passo, painel) => Object.fromEntries(Laboratorio.rodar(cena).fotos[passo].paineis.find((p) => p.nome === painel).itens.map((i) => [i.chave, i.valor]));

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  assert.equal(fim(Laboratorio, "cascata")["O parágrafo"].cor, "preta");
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((i) => valores("cascata", i, "O parágrafo").cor), ["verde", "azul", "laranja", "vermelha", "roxa", "preta"]);
  assert.equal(fim(Laboratorio, "colunas")["Cor final"].menu, "vermelha");
  assert.deepEqual(Object.values(fim(Laboratorio, "caixa")["De um lado ao outro"]), ["250px", "300px", "320px"]);
  assert.deepEqual(Object.values(valores("caixa", 3, "De um lado ao outro")), ["300px", "350px", "370px"]);
  assert.deepEqual([0, 1, 2, 3].map((i) => valores("margens", i, "Entre o título e o texto")["distância"]), ["30px", "30px", "20px", "50px"]);
  assert.deepEqual(valores("atalho", 2, "Margem"), { topo: "10px", direita: "20px", base: "30px", esquerda: "20px" });
  assert.equal(valores("unidades", 2, "Letra")["lista dentro da lista"], "36px");
  assert.equal(valores("cores", 1, "Em hexadecimal").valor, "#cc6600");
  assert.deepEqual(valores("cores", 3, "Em HSL"), { matiz: "30 graus", "saturação": "100%", luminosidade: "40%" });
  assert.equal(valores("contraste", 1, "Contraste")["o nosso"], "2,3");
  assert.equal(fim(Laboratorio, "contraste").Contraste["o nosso"], "7,0");
  assert.equal(valores("fundo", 3, "Imagem").altura, "750px");
});

test("a tabela de pesos do resumo", () => {
  const linhas = [...ler("resumo.md").matchAll(/^\| (`.+`) \| (\d+-\d+-\d+) \|$/gm)];
  assert.equal(linhas.length, 6);
  for (const [, seletores, esperado] of linhas) for (const [, s] of seletores.matchAll(/`([^`]+)`/g)) assert.equal(peso(s), esperado, s);
});

test("especificidade: casos difíceis e erros", () => {
  const casos = { ":is(#a, .b) p": "1-0-1", ":where(#a) p": "0-0-1", 'a[href="x, #y .z"]': "0-1-1", "a:before": "0-0-2", ":has(> #a)": "1-0-0", "ul > li + li ~ li": "0-0-4", ".é": "0-1-0", ":nth-child(2n + 1)": "0-1-0" };
  for (const [s, esperado] of Object.entries(casos)) assert.equal(peso(s), esperado, s);
  for (const s of ["", "a, b", "p:not(.x", "%", "#"]) assert.throws(() => C.especificidade(s), Error, s);
});

test("exercício 3: pesos", () => {
  const casos = ["ul li a", ".menu a:hover", "#topo .menu a", 'input[type="text"]:focus', "p::first-line", ":not(#x) p"];
  assert.deepEqual(casos.map(peso), ["0-0-3", "0-2-1", "1-1-1", "0-2-1", "0-0-2", "1-0-1"]);
});

test("exercício 4: a cor do link", () => {
  const regras = (primeiro) => [{ seletor: primeiro, valor: "preto" }, { seletor: "nav a.ativo", valor: "vermelho" }, { seletor: ".ativo", valor: "verde" }];
  assert.equal(C.vencedora(regras("#menu a")).valor, "preto");
  assert.equal(C.vencedora(regras(".menu a")).valor, "vermelho");
});

test("exercícios 6 a 9", () => {
  const caixa = { largura: 240, padding: 16, borda: 2, margem: 12 };
  assert.deepEqual(C.caixa(caixa), { conteudo: 240, visivel: 276, espaco: 300 });
  assert.deepEqual(C.caixa({ ...caixa, modo: "border-box" }), { conteudo: 204, visivel: 240, espaco: 264 });
  assert.equal(2 * C.caixa({ largura: 300, padding: 10 }).visivel, 640);
  assert.deepEqual([C.juntar(24, 40), C.juntar(24, -10), C.juntar(-5, -10)], [40, 14, -10]);
  const secao = 1.25 * 16;
  assert.deepEqual([2 * secao, 0.5 * 2 * secao], [40, 20]);
});

test("exercícios 10 e 12", () => {
  assert.deepEqual(C.deHex("#36c"), [51, 102, 204]);
  assert.equal(C.paraHex([255, 0, 128]), "#ff0080");
  assert.deepEqual(C.deHsl([0, 100, 50]), [255, 0, 0]);
  assert.deepEqual(C.deHsl([200, 0, 50]), [128, 128, 128]);
  assert.deepEqual(C.fundo(400, 400, 800, 400, "cover"), [800, 400]);
  assert.deepEqual(C.fundo(400, 400, 800, 400, "contain"), [400, 200]);
});

test("2.000 cores vão e voltam", () => {
  const s = sorteio(12);
  for (let i = 0; i < 2000; i++) {
    const rgb = [s(256), s(256), s(256)];
    assert.deepEqual(C.deHsl(C.paraHsl(rgb)), rgb);
    assert.deepEqual(C.deHex(C.paraHex(rgb)), rgb);
  }
  assert.equal(C.deHex("#12"), null);
});

test("contraste: extremos, resumo e exemplo", () => {
  const conta = (a, b) => C.contraste(C.deHex(a), C.deHex(b));
  assert.equal(Math.round(conta("#000", "#fff")), 21);
  assert.equal(conta("#abc", "#abc"), 1);
  assert.equal(conta("#767676", "#fff").toFixed(2), "4.54");
  const temas = [...ler("exemplo/estilo.css").matchAll(/:root \{([^}]+)\}/g)].map(([, corpo]) => Object.fromEntries([...corpo.matchAll(/--(\w+): (#\w+)/g)].map((m) => [m[1], m[2]])));
  assert.equal(temas.length, 2);
  for (const t of temas) for (const texto of ["texto", "suave", "marca"]) for (const fundo of ["fundo", "cartao"]) assert.ok(conta(t[texto], t[fundo]) >= 4.5, `${texto} em ${fundo}`);
});

test("as páginas não têm avisos, e os links existem", () => {
  for (const pasta of ["exemplo/", "demonstracao/"]) {
    const { raiz, problemas } = Analise.analisar(ler(`${pasta}index.html`));
    assert.deepEqual(problemas, [], pasta);
    const elementos = Analise.todos(raiz);
    const ids = new Set(elementos.map((e) => e.atributos.id).filter(Boolean));
    for (const { atributos } of elementos) {
      const alvo = atributos.href ?? atributos.src;
      if (alvo?.length > 1 && alvo.startsWith("#")) assert.ok(ids.has(alvo.slice(1)), alvo);
      else if (alvo && alvo !== "#") assert.ok(existsSync(new URL(pasta + alvo, AQUI)), alvo);
    }
  }
});
