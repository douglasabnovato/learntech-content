/* Testes da aula Node.js e APIs: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { mock } from "node:test";
import { test, vi } from "vitest";
import { promisify } from "node:util";
import { conferirCenas } from "./apoio/conferir.mjs";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/nodejs-e-apis/exemplo/api.js";
import { escapar, montarPagina } from "../../content/learn-tech/fundamentos-da-web/nodejs-e-apis/exemplo/pagina.mjs";
import { criarServidor } from "../../content/learn-tech/fundamentos-da-web/nodejs-e-apis/exemplo/servidor.mjs";
import "../../content/learn-tech/fundamentos-da-web/nodejs-e-apis/demonstracao/cenas-da-aula.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/nodejs-e-apis/", import.meta.url);

const { Analise, Laboratorio, criarApi } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const CODIGO = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```js\n([\s\S]*?)```/g)].map((m) => m[1])]));
const pegar = (n, nome) => new Function(`"use strict"; ${CODIGO[n].join("\n")}; return ${nome};`)();
const JSON_ = { "content-type": "application/json" };

// Roda o código de uma cena num Node à parte, numa pasta temporária que o teste cria e apaga.
async function noNode(codigo, arquivos = {}) {
  const pasta = mkdtempSync(path.join(tmpdir(), "aula-"));
  try {
    for (const [nome, texto] of Object.entries({ ...arquivos, "cena.mjs": codigo })) writeFileSync(path.join(pasta, nome), texto);
    return await new Promise((f) => execFile(process.execPath, ["cena.mjs"], { cwd: pasta }, (erro, saida, erros) => f({ codigo: erro?.code ?? 0, saida: saida.trim().split("\n"), erros })));
  } finally {
    rmSync(pasta, { recursive: true, force: true });
  }
}
const saidas = (cena) => Laboratorio.rodar(cena).fotos.map((f) => f.saida);
const fonte = (cena) => Laboratorio.rodar(cena).codigo.join("\n");

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o código das cenas mostra o mesmo no Node", async () => {
  for (const cena of ["lacos", "callback"]) assert.deepEqual((await noNode(fonte(cena))).saida, saidas(cena).at(-1), cena);
  assert.deepEqual((await noNode(fonte("erroprimeiro"), { "lista.txt": "pão, leite" })).saida, saidas("erroprimeiro")[2]);
  assert.deepEqual((await noNode(fonte("erroprimeiro"))).saida, saidas("erroprimeiro").at(-1));
  const aguardar = `import { readFile } from "node:fs/promises";\n${fonte("aguardar")}`;
  assert.deepEqual((await noNode(aguardar, { "preco.txt": "30" })).saida, ["30"]);
  assert.deepEqual((await noNode(aguardar)).saida, ["0"]);
  const caiu = await noNode(fonte("semcatch"));
  assert.deepEqual([caiu.saida, caiu.codigo], [["tudo certo?"], 1]);
  assert.match(caiu.erros, /Error: a rede caiu/);
});

test("juntos, o tempo é o da busca mais demorada", async () => {
  const buscar = (ms) => new Promise((certo) => setTimeout(certo, ms));
  // Relógio simulado: com o de verdade, uma máquina ocupada atrasava "juntos", e o teste caía sem erro nenhum na aula.
  vi.useFakeTimers();
  try {
    const medir = async (f) => {
      const inicio = Date.now();
      let fim;
      f().then(() => (fim = Date.now()));
      await vi.advanceTimersByTimeAsync(1000);
      return fim - inicio;
    };
    const separado = await medir(async () => {
      await buscar(300);
      await buscar(200);
    });
    const juntos = await medir(() => Promise.all([buscar(300), buscar(200)]));
    assert.deepEqual({ separado, juntos }, { separado: 500, juntos: 300 });
  } finally {
    vi.useRealTimers();
  }
});

test("exercícios 3 a 5", () => {
  const somarPrecos = pegar(3, "somarPrecos");
  assert.deepEqual([somarPrecos({ banana: 3, uva: 8 }), somarPrecos({})], [11, 0]);
  assert.deepEqual(pegar(4, "porInicial")(["ana", "Bia", "Ari"]), { A: ["ana", "Ari"], B: ["Bia"] });
  const vistos = [];
  pegar(5, "repetir")(3, (n) => vistos.push(n));
  assert.deepEqual(vistos, [1, 2, 3]);
});

test("exercícios 6 a 9", async () => {
  const somar = pegar(6, "somar");
  assert.equal(await somar(2, 3), 5);
  await assert.rejects(somar(2, NaN), /não são números/);
  assert.equal(await promisify(pegar(6, "somarDepois"))(2, 3), 5);
  const tentar = pegar(7, "tentar");
  let vezes = 0;
  const falha = (quantas) => async () => {
    if (++vezes <= quantas) throw new Error(`falha ${vezes}`);
    return "certo";
  };
  assert.equal(await tentar(falha(2), 3), "certo");
  vezes = 0;
  await assert.rejects(tentar(falha(9), 3), /falha 3/);
  assert.equal(vezes, 3);
  const buscar = async (id) => {
    if (id === 2) throw new Error("não");
    return `livro ${id}`;
  };
  assert.deepEqual(await pegar(8, "buscarTodos")([1, 2, 3], buscar), ["livro 1", "livro 3"]);
  const texto = `<a href="x" id='y'>&amp;</a>`;
  assert.equal(pegar(9, "escapar")(texto), escapar(texto));
  assert.equal(escapar(texto), "&lt;a href=&quot;x&quot; id=&#39;y&#39;&gt;&amp;amp;&lt;/a&gt;");
});

test("exercícios 2 e 10, na API", () => {
  const api = criarApi();
  const pedir = (metodo, url, corpo) => api.atender({ metodo, url, tipo: "application/json", corpo: corpo && JSON.stringify(corpo) });
  assert.deepEqual([pedir("GET", "/livros"), pedir("GET", "/livros/9"), pedir("POST", "/livros", { titulo: "x", paginas: 1 }), pedir("POST", "/livros", { paginas: 1 }), pedir("DELETE", "/livros/1"), pedir("DELETE", "/livros")].map((r) => r.status), [200, 404, 201, 400, 204, 405]);
  const outra = criarApi();
  const mandar = (metodo) => outra.atender({ metodo, url: "/livros/1", tipo: "application/json", corpo: '{"paginas":130}' });
  assert.equal(mandar("PUT").status, 400);
  assert.deepEqual(mandar("PATCH").corpo, { id: 1, titulo: "Contos do mar", paginas: 130 });
});

test("o servidor de verdade", async () => {
  const servidor = criarServidor();
  await new Promise((f) => servidor.listen(0, "127.0.0.1", f));
  const base = `http://127.0.0.1:${servidor.address().port}`;
  const pedir = async (metodo, url, corpo, headers = JSON_) => {
    const r = await fetch(base + url, { method: metodo, body: corpo, headers });
    const texto = await r.text();
    return { status: r.status, cabecalhos: r.headers, texto, dados: texto && r.headers.get("content-type")?.includes("json") ? JSON.parse(texto) : null };
  };
  try {
    const criado = await pedir("POST", "/livros", '{"titulo":"<script>alert(1)</script>","paginas":60}');
    assert.deepEqual([criado.status, criado.cabecalhos.get("location"), criado.dados.id], [201, "/livros/3", 3]);
    assert.equal((await pedir("GET", "/livros?busca=MINAS")).dados.length, 1);
    assert.equal((await pedir("PATCH", "/livros/3", '{"titulo":"  Poemas  "}')).dados.titulo, "Poemas");
    assert.equal((await pedir("PUT", "/livros/3", '{"titulo":"Ação & Reação","paginas":61}')).dados.titulo, "Ação & Reação");
    assert.match((await pedir("GET", "/")).texto, /<li>Ação &amp; Reação, 61 páginas<\/li>/);
    const cabeca = await pedir("HEAD", "/livros");
    assert.deepEqual([cabeca.status, cabeca.texto], [200, ""]);
    const opcoes = await pedir("OPTIONS", "/livros/3");
    assert.deepEqual([opcoes.status, opcoes.cabecalhos.get("allow")], [204, "DELETE, GET, HEAD, OPTIONS, PATCH, PUT"]);
    const apagado = await pedir("DELETE", "/livros/3");
    assert.deepEqual([apagado.status, apagado.texto], [204, ""]);

    const recusas = [
      ["POST", "/livros", "{", 400], ["POST", "/livros", "[]", 400], ["POST", "/livros", "null", 400], ["POST", "/livros", '{"titulo":"x","paginas":"9"}', 400],
      ["POST", "/livros", '{"titulo":"x","paginas":1,"id":9}', 400], ["POST", "/livros", '{"titulo":"x","paginas":1,"__proto__":{}}', 400], ["PATCH", "/livros/1", "{}", 400],
      ["GET", "/livros/01", undefined, 404], ["GET", "/livros/1e0", undefined, 404], ["GET", "/livros/1/x", undefined, 404], ["GET", "/constructor", undefined, 404], ["GET", "/../servidor.mjs", undefined, 404],
      ["PUT", "/livros", "{}", 405], ["POST", "/livros/1", "{}", 405], ["POST", "/livros", JSON.stringify({ titulo: "x".repeat(20_000), paginas: 1 }), 413],
    ];
    for (const [metodo, url, corpo, status] of recusas) {
      const r = await pedir(metodo, url, corpo);
      assert.equal(r.status, status, `${metodo} ${url} ${corpo?.slice(0, 40)}`);
      assert.equal(typeof r.dados.erro, "string");
    }
    assert.equal((await pedir("POST", "/livros", "titulo=x", { "content-type": "text/plain" })).status, 415);
    assert.equal((await pedir("GET", "/livros")).dados.length, 2);
  } finally {
    servidor.closeAllConnections();
    await new Promise((f) => servidor.close(f));
  }
});

test("um erro do servidor não mostra o detalhe a quem pediu", async () => {
  const registro = mock.method(console, "error", () => {});
  const servidor = criarServidor({ atender: () => { throw new Error("senha do banco"); }, livros: () => [] });
  await new Promise((f) => servidor.listen(0, "127.0.0.1", f));
  try {
    const r = await fetch(`http://127.0.0.1:${servidor.address().port}/livros`);
    assert.deepEqual([r.status, await r.json()], [500, { erro: "erro no servidor" }]);
    assert.equal(registro.mock.callCount(), 1);
  } finally {
    servidor.closeAllConnections();
    await new Promise((f) => servidor.close(f));
  }
});

test("as páginas não têm avisos, e os links existem", () => {
  for (const livros of [[], [{ titulo: '"<b>', paginas: 1 }]]) assert.deepEqual(Analise.analisar(montarPagina(livros)).problemas, []);
  const { raiz, problemas } = Analise.analisar(ler("demonstracao/index.html"));
  assert.deepEqual(problemas, []);
  for (const { atributos } of Analise.todos(raiz)) {
    const alvo = atributos.href ?? atributos.src;
    if (alvo) assert.ok(existsSync(new URL(`demonstracao/${alvo}`, AQUI)), alvo);
  }
});
