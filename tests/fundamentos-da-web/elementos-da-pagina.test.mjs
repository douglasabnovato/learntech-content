/* Testes da aula Elementos da página: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/css/demonstracao/contas.js";
import "../../content/learn-tech/fundamentos-da-web/elementos-da-pagina/demonstracao/regras.js";
import "../../content/learn-tech/fundamentos-da-web/elementos-da-pagina/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/elementos-da-pagina/", import.meta.url);

const { Analise, Contas, Laboratorio, Regras: R } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const passos = (cena, painel, chave) => Laboratorio.rodar(cena).fotos.map((f) => f.paineis.find((p) => p.nome === painel)?.itens.find((i) => i.chave === chave)?.valor);

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("os passos das cenas", () => {
  assert.deepEqual(passos("media", "Fundo", "cor"), ["vermelho", "azul", "verde"]);
  assert.deepEqual(passos("grudar", "Título", "aparece em"), ["200px", "50px", "0px", "-30px"]);
  assert.deepEqual(Object.values(Laboratorio.rodar("pilha").fotos[2].paineis[0].itens.map((i) => i.valor)), ["página", "menu", "aviso", "foto"]);
  assert.deepEqual(Object.values(fim(Laboratorio, "pilha")["De trás para a frente"]), ["página", "foto", "menu", "aviso"]);
  assert.deepEqual(fim(Laboratorio, "grade")["Colunas ocupadas"], { todas: "1, 2, 3, 4", a: "1, 2", b: "3, 4", c: "1, 2, 3, 4" });
  assert.deepEqual(passos("cantos", "Raio de cada canto", "usado"), ["0px", "8px", "20px", "40px"]);
  assert.deepEqual(passos("envio", "Envio", "dados").slice(1), ["nome=Ana+Lima", "nome=Ana+Lima", "nome=Ana+Lima&aviso=sim", "nome=Ana+Lima&aviso=sim&turno=noite", "nome=Ana+Lima&aviso=sim&turno=noite", "nome=Ana+Lima&aviso=sim&turno=noite"]);
  assert.deepEqual(passos("validar", "Campo", "problema").slice(2), ["menor que o mínimo", "fora do passo", "nenhum"]);
});

test("exercício 1: media queries", () => {
  const cor = (largura) => [["(min-width: 1000px)", "preto"], ["(min-width: 500px)", "cinza"]].find(([c]) => R.media(c, { largura, altura: 800 }))?.[1] ?? "branco";
  assert.deepEqual([480, 720, 1100].map(cor), ["branco", "cinza", "preto"]);
});

test("media queries: bordas e erros", () => {
  const j = { largura: 600, altura: 600 };
  for (const c of ["(min-width: 600px)", "(max-width: 600px)", "(orientation: portrait)", "not print", "print, screen", "(width >= 37.5em)", "", "not (width < 600px)"]) assert.equal(R.media(c, j), true, c);
  for (const c of ["(width < 600px)", "print", "not all and (min-width: 1px)", "(300px < width < 600px)"]) assert.equal(R.media(c, j), false, c);
  for (const c of ["min-width: 600px", "(min-width: 600)", "(width > 1px) and (height > 1px) or (width > 2px)", "screen or (width > 1px)", "(cor: azul)", "screen and"]) assert.throws(() => R.media(c, j), Error, c);
});

test("exercícios 3 a 6", () => {
  const indice = { natural: 300, altura: 100, fimDoPai: 1200, topo: 20 };
  assert.deepEqual([100, 500, 1150].map((r) => R.grudar(indice, r)), [200, 20, -50]);
  const b = { nome: "B", posicionada: true, z: 50 };
  const caixas = [{ nome: "A", posicionada: true, z: 1, filhos: [b] }, { nome: "C" }, { nome: "D", posicionada: true, z: "auto" }];
  assert.deepEqual(R.pilha({ nome: "página", filhos: caixas }).slice(1), ["C", "D", "A", "B"]);
  assert.deepEqual(["2 / 5", "span 2 / 7", "2 / -1"].map((t) => R.ocupar(t, 6)), [[2, 3, 4], [5, 6], [2, 3, 4, 5, 6]]);
  for (const ruim of ["a / b", "span 2 / span 3", "0 / 3"]) assert.throws(() => R.ocupar(ruim, 6), ruim);
  assert.deepEqual(R.cantos(300, 60, [50, 50, 50, 50]), [30, 30, 30, 30]);
});

test("exercício 9: o envio", () => {
  const campos = [{ nome: "q", valor: "pão de queijo" }, { valor: "extra" }, { nome: "fresco", tipo: "checkbox", marcado: true }, { nome: "forno", valor: "lenha", tipo: "radio" }, { nome: "forno", valor: "gas", tipo: "radio", marcado: true }, { nome: "loja", valor: "3", desligado: true }];
  assert.equal(R.enviar(campos), "q=p%C3%A3o+de+queijo&fresco=on&forno=gas");
  assert.equal(R.enviar([{ nome: "idade" }]), "idade=");
});

test("exercício 10: o número", () => {
  assert.deepEqual([4, 7, 15, 27, 31].filter((n) => !R.numero(n, { min: 3, max: 30, passo: 4 })), [7, 15, 27]);
  assert.equal(R.numero(0.3, { passo: 0.1 }), "");
});

test("as páginas não têm avisos, e os links existem", () => {
  for (const pasta of ["exemplo/", "demonstracao/"]) {
    const { raiz, problemas } = Analise.analisar(ler(`${pasta}index.html`));
    assert.deepEqual(problemas, [], pasta);
    const elementos = Analise.todos(raiz);
    const ids = new Set(elementos.map((e) => e.atributos.id).filter(Boolean));
    for (const { atributos } of elementos) {
      const alvo = atributos.href ?? atributos.src;
      if (alvo?.startsWith("#")) assert.ok(ids.has(alvo.slice(1)), alvo);
      else if (alvo) assert.ok(existsSync(new URL(pasta + alvo, AQUI)), alvo);
      for (const nome of ["for", "list", "aria-labelledby", "aria-describedby"]) if (atributos[nome]) assert.ok(ids.has(atributos[nome]), `${nome}=${atributos[nome]}`);
    }
  }
});

test("o exemplo: rótulo, name e contraste", () => {
  const html = ler("exemplo/index.html");
  const campos = [...html.matchAll(/<(?:input|select|textarea)\b[^>]*>/g)].map(([t]) => t);
  assert.equal(campos.length, 10);
  for (const c of campos) {
    assert.match(c, / name="/);
    const id = / id="([^"]+)"/.exec(c)?.[1];
    assert.ok(id ? html.includes(`for="${id}"`) : html.includes(`<label>${c}`), c);
  }
  const conta = (a, b) => Contas.contraste(Contas.deHex(a), Contas.deHex(b));
  const temas = [...ler("exemplo/estilo.css").matchAll(/:root \{([^}]+)\}/g)].map(([, corpo]) => Object.fromEntries([...corpo.matchAll(/--(\w+): (#\w+)/g)].map((m) => [m[1], m[2]])));
  assert.equal(temas.length, 2);
  for (const t of temas) {
    for (const [texto, fundo] of [["texto", "fundo"], ["texto", "faixa"], ["suave", "fundo"], ["marca", "fundo"], ["sobre", "marca"]]) assert.ok(conta(t[texto], t[fundo]) >= 4.5, `${texto} em ${fundo}`);
    assert.ok(conta(t.linha, t.fundo) >= 3, "a borda dos campos");
  }
  for (const cor of ["#0b6b57", "#14507a"]) assert.ok(conta("#ffffff", cor) >= 4.5);
});
