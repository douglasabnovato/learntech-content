/* Testes da aula React e Redux: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas } from "./apoio/conferir.mjs";
import { botao, campo, digitar, documento } from "./apoio/dom-de-teste.mjs";
import "../../content/learn-tech/fundamentos-da-web/comum/jsx.js";
import "../../content/learn-tech/fundamentos-da-web/comum/mini-react.js";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/react-e-redux/demonstracao/loja.js";
import "../../content/learn-tech/fundamentos-da-web/react-e-redux/demonstracao/exemplos.js";
import "../../content/learn-tech/fundamentos-da-web/react-e-redux/demonstracao/cenas-da-aula.js";
import "../../content/learn-tech/fundamentos-da-web/react-e-redux/exemplo/tarefas.js";
import "../../content/learn-tech/fundamentos-da-web/react-e-redux/exemplo/montar.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/react-e-redux/", import.meta.url);

const { Analise, EXEMPLOS, Laboratorio, Loja, criarMiniReact, montarTarefas, transformarJsx } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const CODIGO = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```jsx?\n([\s\S]*?)```/g)].map((m) => m[1]).join("\n")]));
const pegar = (n, nome) => new Function(`"use strict"; ${CODIGO[n]}; return ${nome};`)();

// Monta o componente App de um código e devolve a tela.
function abrir(codigo) {
  const mini = criarMiniReact(documento);
  const linhas = [];
  const nomes = { ...mini.React, React: mini.React, ...Loja, ...Loja.ligar(mini.React), console: { log: (...v) => linhas.push(v.join(" ")) } };
  const App = new Function(...Object.keys(nomes), `"use strict";\n${transformarJsx(codigo)}\nreturn App;`)(...Object.values(nomes));
  const tela = documento.createElement("div");
  mini.createRoot(tela).render(mini.React.createElement(App));
  return { tela, mini, linhas, clicar: (texto) => botao(tela, texto).disparar("click") };
}
const js = (codigo) => transformarJsx(codigo).replaceAll("React.createElement", "h").replaceAll("React.Fragment", "F");

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("o código das cenas com App termina na mesma tela", () => {
  const ultima = (nome, painel) => Object.fromEntries(Laboratorio.rodar(nome).fotos.at(-1).paineis.find((p) => p.nome === painel).itens.map((i) => [i.chave, i.valor]));
  const da = (nome) => abrir(Laboratorio.rodar(nome).codigo.join("\n"));
  for (const nome of ["props", "filhos"]) assert.equal(da(nome).tela.innerHTML, ultima(nome, "Na tela").html, nome);
  const estado = da("estado");
  assert.equal(estado.tela.innerHTML, "<button>0</button>");
  estado.clicar("0");
  assert.equal(estado.tela.innerHTML, ultima("estado", "Na tela").html);
  const digitado = da("campo");
  digitar(campo(digitado.tela), "b");
  assert.equal(campo(digitado.tela).value, "B");
  const elevar = da("elevar");
  assert.match(elevar.tela.innerHTML, /Agradável/);
  digitar(campo(elevar.tela), "35");
  assert.match(elevar.tela.innerHTML, /<p>Quente<\/p>/);
});

test("somar duas vezes, zero na tela e texto no lugar de número", () => {
  const { tela, clicar } = abrir(`function App() { const [n, setN] = useState(0);
    return <div><button onClick={() => { setN(n + 1); setN(n + 1); }}>errado</button><button onClick={() => { setN((x) => x + 1); setN((x) => x + 1); }}>certo</button><p>{n}</p></div>; }`);
  clicar("errado");
  assert.match(tela.innerHTML, /<p>1<\/p>/);
  clicar("certo");
  assert.match(tela.innerHTML, /<p>3<\/p>/);
  assert.equal(abrir("function App() { return <p>{[].length && <b>x</b>}{false}{null}{undefined}{true}</p>; }").tela.innerHTML, "<p>0</p>");
  assert.equal(1 + "2", "12");
});

test("os exemplos do editor rodam e reagem", () => {
  const abertos = Object.fromEntries(Object.entries(EXEMPLOS).map(([nome, codigo]) => [nome, abrir(codigo)]));
  abertos.Contador.clicar("Mais um");
  assert.match(abertos.Contador.tela.textContent, /Cliques: 1/);
  assert.match(abertos["Componentes e props"].tela.textContent, /Duda, cidade: não informada/);
  const lista = abertos["Lista e campo"];
  digitar(campo(lista.tela), "leite");
  lista.tela.childNodes[0].disparar("submit");
  assert.match(lista.tela.innerHTML, /<li>pão<\/li><li>leite<\/li>/);
  assert.equal(campo(lista.tela).value, "");
  // Com a posição como key, a marca de Bia passa para Ana. Com o id, fica com Bia.
  const marcadas = (codigo) => {
    const { tela, clicar } = abrir(codigo);
    campo(tela).disparar("input");
    clicar("Pôr Ana");
    return tela.procurar((e) => e.nome === "li").map((li) => `${li.textContent.trim()} ${campo(li).checked}`);
  };
  assert.deepEqual(marcadas(EXEMPLOS["A key errada"]), ["Ana true", "Bia false", "Caio false"]);
  assert.deepEqual(marcadas(EXEMPLOS["A key errada"].replace("<Linha key={i}", "<Linha key={p.id}")), ["Ana false", "Bia true", "Caio false"]);
  abertos.Redux.clicar("+5");
  abertos.Redux.clicar("+1");
  assert.match(abertos.Redux.tela.textContent, /Total: 6/);
  const erro = abertos["Ache o erro"];
  erro.clicar("Pôr leite");
  erro.clicar("Pôr leite");
  assert.deepEqual([erro.linhas, erro.tela.procurar((e) => e.nome === "li").length], [["2 itens no estado", "3 itens no estado"], 1]);
  for (const [nome, { mini }] of Object.entries(abertos)) assert.deepEqual(mini.avisos, [], nome);
});

test("exercícios 3 a 8", () => {
  assert.equal(abrir(CODIGO[3]).tela.innerHTML, "<ul><li>Bia, 30</li><li>Caio, 12 (menor)</li></ul>");
  assert.equal(abrir(CODIGO[3].replace(/pessoas=\{\[.*\]\}/, "pessoas={[]}")).tela.innerHTML, "<p>Ninguém</p>");
  const conta = abrir(CODIGO[4]);
  assert.equal(botao(conta.tela, "Menos").getAttribute("disabled"), "");
  for (let i = 0; i < 3; i++) conta.clicar("Mais");
  assert.equal(botao(conta.tela, "Mais").getAttribute("disabled"), "");
  assert.match(conta.tela.innerHTML, /<output>3<\/output>/);
  const painel = abrir(CODIGO[5]);
  assert.equal(painel.tela.innerHTML, '<section><button aria-expanded="false">Horário</button></section>');
  painel.clicar("Horário");
  assert.match(painel.tela.innerHTML, /aria-expanded="true".*<p>Das 9h às 18h\.<\/p>/);
  const busca = abrir(CODIGO[6]);
  digitar(campo(busca.tela), "AN");
  assert.match(busca.tela.innerHTML, /<ul><li>Banana<\/li><\/ul>/);
  const graus = abrir(CODIGO[7]);
  const campos = () => [campo(graus.tela, 0).value, campo(graus.tela, 1).value];
  assert.deepEqual(campos(), ["20", "68"]);
  digitar(campo(graus.tela, 1), "212");
  assert.deepEqual(campos(), ["100", "212"]);
  digitar(campo(graus.tela, 0), "-");
  assert.deepEqual(campos(), ["-", ""]);
  const tarefa = abrir(CODIGO[8]);
  tarefa.clicar("Ler: aberta");
  assert.equal(tarefa.tela.textContent, "Ler: feita");
});

test("exercícios 9 e 10", () => {
  const contador = pegar(9, "contador");
  const rodar = (redutor, tipos) => tipos.reduce((e, a) => redutor(e, typeof a === "string" ? { type: a } : a), undefined);
  assert.deepEqual(rodar(contador, ["mais", { type: "passo", payload: "5" }, "mais", "menos", "mais"]), { passo: 5, numero: 6 });
  const e = contador(undefined, { type: "" });
  assert.equal(contador(e, { type: "passo", payload: "abc" }), e);
  const comDesfazer = pegar(10, "comDesfazer")(contador);
  assert.deepEqual(rodar(comDesfazer, ["mais", "mais", "nada", "desfazer"]).agora, { passo: 1, numero: 1 });
  assert.deepEqual(rodar(comDesfazer, ["desfazer", "mais", "desfazer", "desfazer"]), { antes: [], agora: { passo: 1, numero: 0 } });
});

test("a loja: ouvintes, middleware e recusas", async () => {
  const { applyMiddleware, combineReducers, createStore, thunk } = Loja;
  const livros = (estado = { situacao: "parada", itens: [] }, acao) => (acao.type === "livros/pedidos" ? { ...estado, situacao: "carregando" } : acao.type === "livros/chegaram" ? { situacao: "pronta", itens: acao.payload } : estado);
  const vistas = [];
  const espiar = () => (proximo) => (acao) => (vistas.push(acao.type), proximo(acao));
  const loja = createStore(combineReducers({ livros }), undefined, applyMiddleware(thunk, espiar));
  const situacoes = [];
  const sair = loja.subscribe(() => situacoes.push(loja.getState().livros.situacao));
  await loja.dispatch(async (dispatch) => {
    dispatch({ type: "livros/pedidos" });
    await null;
    dispatch({ type: "livros/chegaram", payload: ["Contos"] });
  });
  assert.deepEqual([vistas, situacoes, loja.getState().livros.itens], [["livros/pedidos", "livros/chegaram"], ["carregando", "pronta"], ["Contos"]]);
  sair();
  const antes = loja.getState();
  loja.dispatch({ type: "nada" });
  assert.equal(loja.getState(), antes, "sem mudança, o mesmo objeto");
  assert.equal(situacoes.length, 2);
  assert.throws(() => createStore(livros).dispatch(() => {}), /campo type/);
  assert.throws(() => createStore(combineReducers({ x: () => undefined })), /undefined/);
});

test("a lista de tarefas", () => {
  const tela = documento.createElement("div");
  montarTarefas(documento, tela);
  const criar = (texto) => {
    digitar(campo(tela), texto);
    tela.procurar((e) => e.nome === "form")[0].disparar("submit");
  };
  const itens = () => tela.procurar((e) => e.nome === "li").map((li) => li.procurar((e) => e.nome === "label")[0].textContent.trim());
  assert.match(tela.textContent, /Nada por aqui/);
  ["pão", "   ", "<img src=x onerror=alert(1)>", "leite"].forEach(criar);
  assert.deepEqual(itens(), ["pão", "<img src=x onerror=alert(1)>", "leite"]);
  assert.equal(tela.procurar((e) => e.nome === "img").length, 0);
  campo(tela, 1).disparar("input");
  assert.match(tela.textContent, /2 abertas/);
  botao(tela, "feitas").disparar("click");
  assert.deepEqual(itens(), ["pão"]);
  botao(tela, "Apagar").disparar("click");
  assert.deepEqual(itens(), []);
  botao(tela, "todas").disparar("click");
  assert.equal(itens().length, 2);
});

test("a troca de JSX", () => {
  const CASOS = [
    ["<a/>", 'h("a", null)'], ["<Aa.B x />", 'h(Aa.B, { "x": true })'], ["<>oi</>", 'h(F, null, "oi")'],
    ["<p>\n  um\n  dois {x}\n</p>", 'h("p", null, "um dois ", x)'], ['<p a="1 &amp; 2" {...r}>a &lt; b</p>', 'h("p", { "a": "1 & 2", ...r }, "a < b")'],
    ["a < b && c > d", "a < b && c > d"], ["x = n < 3 ? <b/> : <i/>", 'x = n < 3 ? h("b", null) : h("i", null)'], ["f(a)<b", "f(a)<b"],
    ['"<b>" + `<i>${<u/>}</i>`', '"<b>" + `<i>${h("u", null)}</i>`'], ["// <b>\n<b/>", '// <b>\nh("b", null)'], ["/<b>/.test(x)", "/<b>/.test(x)"], ["return <b/>", 'return h("b", null)'],
    ["<ul>{xs.map((x) => <li key={x}>{x}</li>)}</ul>", 'h("ul", null, xs.map((x) => h("li", { "key": x }, x)))'], ["<p>{/* nada */}</p>", 'h("p", null)'], ["<p style={{ a: 1 }}/>", 'h("p", { "style": { a: 1 } })'],
  ];
  for (const [de, para] of CASOS) assert.equal(js(de), para, de);
  for (const [errado, motivo] of [["<p>", /falta fechar <p>/], ["<p></b>", /esperava <\/p>/], ["<p a=1/>", /entre aspas ou chaves/], ["<p>{x</p>", /./], ["'abc", /falta fechar '/], ["\n<p>a > b</p>", /linha 2/]]) assert.throws(() => js(errado), motivo, errado);
});

test("o mini-react avisa e recusa com uma explicação", () => {
  assert.throws(() => abrir("function App() { return { a: 1 }; }"), /um objeto não aparece na tela/);
  assert.throws(() => abrir("function App() { return <p>{App}</p>; }"), /Faltou chamar/);
  assert.throws(() => abrir("function App() { const [n, setN] = useState(0); setN(n + 1); return n; }"), /desenhos demais/);
  assert.throws(() => abrir("const X = undefined; function App() { return <X />; }"), /não sei desenhar/);
  assert.deepEqual(abrir("function App() { return <ul>{[1, 2].map((x) => <li>{x}</li>)}</ul>; }").mini.avisos, ["cada item de uma lista precisa de uma key"]);
  // Filhos escritos um a um não pedem key, nem quando passam por children.
  assert.deepEqual(abrir("const Caixa = ({ children }) => <div>{children}</div>; function App() { return <Caixa><p>a</p><p>b</p></Caixa>; }").mini.avisos, []);
});

test("as páginas não têm avisos, e os links existem", () => {
  for (const pagina of ["demonstracao/index.html", "exemplo/index.html"]) {
    const { raiz, problemas } = Analise.analisar(ler(pagina));
    assert.deepEqual(problemas, [], pagina);
    for (const { atributos } of Analise.todos(raiz)) {
      const alvo = atributos.href ?? atributos.src;
      if (alvo) assert.ok(existsSync(new URL(alvo, new URL(pagina, AQUI))), alvo);
    }
  }
});
