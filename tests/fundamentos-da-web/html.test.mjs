/* Testes da aula HTML e elementos: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas, fim, sorteio } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/html/", import.meta.url);

const { Analise, Laboratorio } = globalThis;
const { analisar, linhas, lerCelula, todos } = Analise;
const problemas = (html) => analisar(html).problemas;
const desenho = (html) => linhas(analisar(html).raiz).map((l) => "  ".repeat(l.nivel) + l.texto).join("\n");
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI), "utf8").replaceAll("\r\n", "\n");
// Os trechos de código de um exercício, como estão no arquivo.
const exercicio = (numero) => {
  const parte = ler("exercicios.md").split(/^## /m).find((p) => p.startsWith(`${numero}. `));
  return [...parte.matchAll(/```html\r?\n([\s\S]*?)```/g)].map((m) => m[1]);
};

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o fim das cenas", () => {
  assert.deepEqual(Object.keys(fim(Laboratorio, "ler")["Árvore"]).map((k) => k.replace(/^\d+\. /, "")), ["<main>", "  <h1>", '    "Cantina"', "  <p>", '    "Sopa"', "    <strong>", '      "quente"']);
  assert.deepEqual(Laboratorio.rodar("charset").fotos.map((f) => f.saida[0]), [undefined, "PÃ£o", "Pão"]);
  assert.equal(Laboratorio.rodar("caminhos").fotos.map((f) => f.paineis[1].itens[0].valor).join("\n"), `https://cantina.example/receitas/doces/torta.html
https://cantina.example/receitas/doces/fotos/bolo.jpg
https://cantina.example/receitas/index.html
https://cantina.example/contato.html
https://cantina.example/receitas/doces/bolo.html#preparo
https://horta.example/`);
  assert.equal(Laboratorio.rodar("tabela").fotos[0].paineis[0].itens[1].valor, "9");
  assert.equal(fim(Laboratorio, "tabela")["Célula do preço da torta"]["quem ouve"], "Torta, Preço, 9");
  assert.equal(Object.keys(fim(Laboratorio, "semantica")["Regiões para pular"]).length, 4);
  assert.match(Laboratorio.rodar("ids").fotos.at(-1).falha, /"preco" aparece mais de uma vez/);
  assert.match(Laboratorio.rodar("cruzadas").fotos[1].falha, /<\/p> veio antes de <\/strong>/);
});

test("500 árvores sorteadas, escritas e lidas de volta", () => {
  const s = sorteio(17);
  const nomes = ["div", "section", "article", "span", "em"];
  const criar = (nivel) => {
    const nome = nomes[s(nomes.length)];
    const filhos = nivel > 3 ? [] : Array.from({ length: s(4) }, () => criar(nivel + 1));
    return filhos.length ? { nome, filhos } : { nome, filhos: [{ texto: `t${s(99)}` }] };
  };
  const escrever = (no) => no.texto ?? `<${no.nome} class="a > b">${no.filhos.map(escrever).join("\n")}</${no.nome}>`;
  const limpar = (no) => (no.texto !== undefined ? { texto: no.texto } : { nome: no.nome, filhos: no.filhos.map(limpar) });
  for (let i = 0; i < 500; i++) {
    const arvore = criar(0);
    const html = escrever(arvore);
    const { raiz, problemas: avisos } = analisar(html);
    assert.deepEqual(avisos, []);
    assert.deepEqual(limpar(raiz.filhos[0]), arvore);
    const fechos = [...html.matchAll(/<\/\w+>/g)];
    const tirado = fechos[s(fechos.length)];
    assert.ok(problemas(html.slice(0, tirado.index) + html.slice(tirado.index + tirado[0].length)).length > 0);
  }
});

test("cada aviso, um a um", () => {
  const casos = [
    ["<p>a<div>b</div></p>", /<div> não cabe dentro de <p>/],
    ["<p>a<div>b</div></p>", /Este <\/p> não fecha nada/],
    ["<li>a</li>", /<li> precisa estar direto em <ul> ou <ol>/],
    ["<img src=a>", /sem o atributo alt/],
    ["<a>b</a>", /sem href/],
    ["<h2>a</h2>", /primeiro título é <h2>/],
    ["<br></br>", /<br> não tem fechamento/],
    ["a</p>", /<\/p> não tem abertura/],
    ["<ul><li>a</ul>", /Faltou <\/li>/],
    ["<strong>a", /Faltou <\/strong>/],
    ["<table><td>a</td></table>", /<td> precisa estar direto em <tr>/],
  ];
  for (const [html, aviso] of casos) assert.ok(problemas(html).some((p) => aviso.test(p)), html);
  for (const certo of ['<img src="a" alt="">', "<!-- <p> -->", "<script>if (a < b) '<p>'</script>", "<P>a</P>", "<h1>a</h1><h2>b</h2><h3>c</h3><h2>d</h2>", "a < b", ""]) assert.deepEqual(problemas(certo), [], certo);
});

test("sem o fechamento, a árvore é a mesma do navegador", () => {
  const FALTOU = (n) => `Faltou </${n}>. O navegador aceita, mas feche sempre.`;
  const casos = [
    ["<ul><li>a<li>b</ul>", "<ul><li>a</li><li>b</li></ul>", ["li", "li"]],
    ["<dl><dt>a<dd>b<dt>c</dl>", "<dl><dt>a</dt><dd>b</dd><dt>c</dt></dl>", ["dt", "dd", "dt"]],
    ["<table><tr><th>a<td>b<tr><td>c</table>", "<table><tr><th>a</th><td>b</td></tr><tr><td>c</td></tr></table>", ["th", "td", "tr", "td", "tr"]],
    ["<ul><li>a<ul><li>b</li></ul><li>c</li></ul>", "<ul><li>a<ul><li>b</li></ul></li><li>c</li></ul>", ["li"]],
  ];
  for (const [aberto, fechado, faltas] of casos) {
    assert.deepEqual(problemas(aberto), faltas.map(FALTOU), aberto);
    assert.deepEqual(problemas(fechado), [], fechado);
    assert.equal(desenho(aberto), desenho(fechado));
  }
  assert.equal(desenho("<p>a<div>b</div>"), desenho("<p>a</p><div>b</div>"));
  // O </p> do fim já não fecha nada: o navegador cria um parágrafo vazio, e o aviso diz isso.
  assert.equal(problemas("<p>a<div>b</div></p>").length, 2);
  assert.equal(desenho("<p>a<div>b</div></p>"), desenho("<p>a</p><div>b</div><p></p>"));
});

test("o exemplo da página tem os três erros anunciados", () => {
  const html = /<textarea[^>]*>([\s\S]*?)<\/textarea>/.exec(ler("demonstracao/index.html"))[1].replaceAll("&lt;", "<").replaceAll("&gt;", ">");
  assert.equal(problemas(html).length, 3);
});

test("as páginas da aula não têm avisos, e os links existem", () => {
  for (const [pasta, arquivo] of [["exemplo/", "index.html"], ["exemplo/", "contato.html"], ["demonstracao/", "index.html"]]) {
    const { raiz, problemas: avisos } = analisar(ler(pasta + arquivo));
    assert.deepEqual(avisos, [], arquivo);
    for (const { atributos } of todos(raiz)) {
      const alvo = atributos.href ?? atributos.src;
      if (!alvo || /^[a-z]+:/.test(alvo)) continue;
      const [caminho, ancora] = alvo.split("#");
      const destino = pasta + (caminho || arquivo);
      assert.ok(existsSync(new URL(destino, AQUI)), `${arquivo}: ${alvo}`);
      if (ancora) assert.ok(todos(analisar(ler(destino)).raiz).some((e) => e.atributos.id === ancora), alvo);
    }
  }
});

test("exercício 2: a árvore", () => {
  assert.equal(desenho(exercicio(2)[0]), /```\r?\n(<main>[\s\S]*?)\r?\n```/.exec(ler("exercicios.md"))[1].replaceAll("\r", ""));
});

test("exercícios 3 e 4: os erros e o conserto", () => {
  const [errado, certo] = exercicio(3);
  assert.equal(problemas(errado).length, 4);
  assert.deepEqual(problemas(certo), []);
  assert.deepEqual(problemas("<ul><p>Pão</p><li>Leite</li></ul><li>Café</li>"), ["<li> precisa estar direto em <ul> ou <ol> ou <menu>."]);
  assert.deepEqual(problemas("<ul><li>Pão</li><li>Leite</li><li>Café</li></ul>"), []);
});

test("exercícios 5 e 6: endereços", () => {
  const ir = (alvo) => new URL(alvo, "https://loja.example/roupas/inverno/casaco.html").href;
  const texto = ler("exercicios.md");
  for (const alvo of ["luva.html", "../verao/bone.html", "/ajuda.html", "#medidas"]) assert.ok(texto.includes(`) \`${ir(alvo)}\``), alvo);
  assert.equal(new URL("http://loja.example/busca?q=meia:80").searchParams.get("q"), "meia:80");
  assert.equal(new URL("http://loja.example:80/busca?q=meia").searchParams.get("q"), "meia");
});

test("exercícios 8 e 9: tabela e semântica", () => {
  const { raiz, problemas: avisos } = analisar(exercicio(8)[0]);
  assert.deepEqual(avisos, []);
  assert.equal(lerCelula(raiz, 2, 2), "terça, tarde, 2");
  const certo = analisar(exercicio(9)[1]);
  assert.deepEqual(certo.problemas, []);
  assert.deepEqual(todos(certo.raiz).map((e) => e.nome), ["header", "nav", "a", "main", "h1", "footer"]);
});
