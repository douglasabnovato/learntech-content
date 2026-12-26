/* Testes da aula React Hooks: rodam o código do texto, das cenas e do exemplo. */
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { test } from "vitest";
import { conferirCenas } from "./apoio/conferir.mjs";
import { botao, campo, comFoco, digitar, documento } from "./apoio/dom-de-teste.mjs";
import "../../content/learn-tech/fundamentos-da-web/comum/jsx.js";
import "../../content/learn-tech/fundamentos-da-web/comum/mini-react.js";
import "../../content/learn-tech/fundamentos-da-web/html/demonstracao/analise.js";
import "../../content/learn-tech/fundamentos-da-web/react-hooks/demonstracao/quem-desenha.js";
import "../../content/learn-tech/fundamentos-da-web/react-hooks/demonstracao/exemplos.js";
import "../../content/learn-tech/fundamentos-da-web/react-hooks/demonstracao/cenas-da-aula.js";
import "../../content/learn-tech/fundamentos-da-web/react-hooks/exemplo/notas.js";
import "../../content/learn-tech/fundamentos-da-web/react-hooks/exemplo/montar.js";

const AQUI = new URL("../../content/learn-tech/fundamentos-da-web/react-hooks/", import.meta.url);

const { Analise, EXEMPLOS, Laboratorio, criarMiniReact, criarQuemDesenha, montarNotas, transformarJsx } = globalThis;
const ler = (arquivo) => readFileSync(new URL(arquivo, AQUI)).toString().replaceAll("\r\n", "\n");
const CODIGO = Object.fromEntries(ler("exercicios.md").split(/^## /m).slice(1).map((p) => [parseInt(p, 10), [...p.matchAll(/```jsx\n([\s\S]*?)```/g)].map((m) => m[1]).join("\n")]));

// Um relógio que só anda quando o teste manda.
function relogio() {
  let [agora, serie] = [0, 0];
  const vivos = new Map();
  const ligar = (repete) => (f, ms) => (vivos.set(++serie, { f, ms, quando: agora + ms, repete }), serie);
  const parar = (id) => vivos.delete(id);
  return {
    vivos,
    nomes: { setTimeout: ligar(false), setInterval: ligar(true), clearTimeout: parar, clearInterval: parar },
    passar(ms) {
      const fim = agora + ms;
      for (;;) {
        const [id, t] = [...vivos].filter(([, x]) => x.quando <= fim).sort((a, b) => a[1].quando - b[1].quando)[0] ?? [];
        if (!t) break;
        agora = t.quando;
        if (t.repete) t.quando += t.ms;
        else vivos.delete(id);
        t.f();
      }
      agora = fim;
    },
  };
}
function abrir(codigo, extras = {}) {
  const mini = criarMiniReact(documento);
  const linhas = [];
  const nomes = { ...mini.React, React: mini.React, console: { log: (...v) => linhas.push(v.join(" ")) }, ...extras };
  const App = new Function(...Object.keys(nomes), `"use strict";\n${transformarJsx(codigo)}\nreturn App;`)(...Object.values(nomes));
  const tela = documento.createElement("div");
  const raiz = mini.createRoot(tela);
  raiz.render(mini.React.createElement(App));
  return { tela, mini, linhas, fechar: () => raiz.unmount(), clicar: (texto) => botao(tela, texto).disparar("click") };
}

test("as cenas estão coerentes", () => conferirCenas(Laboratorio));

test("as cenas com App fazem o que dizem", () => {
  const ultima = (nome, painel) => Object.fromEntries(Laboratorio.rodar(nome).fotos.at(-1).paineis.find((p) => p.nome === painel).itens.map((i) => [i.chave, i.valor]));
  const da = (nome) => abrir(Laboratorio.rodar(nome).codigo.join("\n"));
  const registro = (nome, { linhas }) => assert.equal(linhas.join(", "), ultima(nome, "Registro").linhas, nome);
  const efeito = da("efeito");
  efeito.clicar("0");
  registro("efeito", efeito);
  assert.equal(efeito.tela.innerHTML, ultima("efeito", "Na tela").html);
  const limpeza = da("limpeza");
  limpeza.clicar("B");
  limpeza.clicar("Fechar");
  registro("limpeza", limpeza);
  assert.equal(da("contexto").tela.innerHTML, ultima("contexto", "Na tela").html);
  const memoria = da("memoria");
  digitar(campo(memoria.tela), "a");
  registro("memoria", memoria);
  const caixa = da("referencia");
  caixa.clicar("Contar");
  caixa.clicar("Contar");
  assert.match(caixa.tela.innerHTML, /<p>0<\/p>/);
  caixa.clicar("Desenhar");
  assert.match(caixa.tela.innerHTML, /<p>2<\/p>/);
  registro("antes", da("antes"));
  const proprio = da("proprio");
  proprio.clicar("Som: não");
  assert.equal(proprio.tela.innerHTML, ultima("proprio", "Na tela").html);
});

test("os erros das cenas acontecem mesmo", () => {
  const PESSOA = `function Pessoa({ mostrarNome }) { if (mostrarNome) { const [nome] = useState("Bia"); } const [idade] = useState(30); return idade; }
    function App() { const [v, setV] = useState(true); return <div><button onClick={() => setV(false)}>trocar</button><Pessoa mostrarNome={v} /></div>; }`;
  assert.throws(() => abrir(PESSOA).clicar("trocar"), /menos hooks/);
  for (const [f, fim] of [["setN(n + 1)", "1"], ["setN((x) => x + 1)", "3"]]) {
    const r = relogio();
    const aberto = abrir(`function App() { const [n, setN] = useState(0); useEffect(() => { const id = setInterval(() => ${f}, 1000); return () => clearInterval(id); }, []); return <p>{n}</p>; }`, r.nomes);
    for (let k = 0; k < 3; k++) {
      r.passar(1000);
      aberto.mini.descarregar();
    }
    assert.equal(aberto.tela.textContent, fim, f);
  }
  let contas = 0;
  const calcular = () => ++contas;
  const dois = (forma) => {
    contas = 0;
    abrir(`function App() { const [a] = useState(${forma}); const [, d] = useState(0); return <button onClick={() => d(1)}>x</button>; }`, { calcular }).clicar("x");
    return contas;
  };
  assert.deepEqual([dois("calcular()"), dois("() => calcular()")], [2, 1]);
});

test("os exemplos do editor", () => {
  const r = relogio();
  const relogios = abrir(EXEMPLOS["Efeito e limpeza"], r.nomes);
  r.passar(2000);
  relogios.mini.descarregar();
  assert.match(relogios.tela.textContent, /2 s/);
  relogios.clicar("Tirar");
  assert.deepEqual([relogios.linhas, r.vivos.size], [["liga o relógio", "desliga o relógio"], 0]);
  const foco = abrir(EXEMPLOS["Foco com useRef"]);
  foco.clicar("Ir para o campo");
  assert.equal(comFoco(), campo(foco.tela));
  const tema = abrir(EXEMPLOS.Contexto);
  tema.clicar("Trocar");
  assert.match(tema.tela.innerHTML, /background: #222.*Tema escuro/);
  const redutor = abrir(EXEMPLOS.useReducer);
  redutor.clicar("Dobrar o passo");
  redutor.clicar("Mais");
  assert.match(redutor.tela.textContent, /^2, de 2 em 2/);
  const tecla = abrir(EXEMPLOS["Um hook seu"]);
  campo(tecla.tela).disparar("keydown", { key: "Enter" });
  assert.match(tecla.tela.textContent, /Última tecla: Enter/);
  assert.throws(() => abrir(EXEMPLOS["Ache o erro"]), /mudanças sem fim/);
  assert.equal(abrir(EXEMPLOS["Ache o erro"].replace("  });\n  return", "  }, []);\n  return")).tela.textContent, "1");
});

test("exercícios 3 a 8", () => {
  let vezes = 0;
  const cara = abrir(CODIGO[3], { montarLista: () => (vezes++, [1, 2]) });
  cara.clicar("0 de 2");
  cara.clicar("1 de 2");
  assert.equal(vezes, 1);
  const pagina = {};
  const titulo = abrir(CODIGO[4], { document: pagina });
  assert.equal(pagina.title, "Mensagens");
  titulo.clicar("Chegou uma");
  assert.equal(pagina.title, "(1) Mensagens");
  const r = relogio();
  const conta = abrir(CODIGO[5], r.nomes);
  const vistos = [conta.tela.textContent];
  for (let k = 0; k < 5; k++) {
    r.passar(1000);
    conta.mini.descarregar();
    vistos.push(conta.tela.textContent);
  }
  assert.deepEqual([vistos, r.vivos.size], [["3", "2", "1", "Já!", "Já!", "Já!"], 0]);
  const busca = abrir(CODIGO[6]);
  busca.clicar("Abrir a busca");
  assert.equal(comFoco(), campo(busca.tela));
  const carrinho = abrir(CODIGO[7]);
  const total = () => carrinho.tela.procurar((e) => e.nome === "output")[0].textContent;
  ["Tirar café", "Pôr café", "Pôr café", "Pôr chá", "Tirar café"].forEach(carrinho.clicar);
  assert.equal(total(), "18");
  carrinho.clicar("Esvaziar");
  assert.equal(total(), "0");
  const idioma = abrir(CODIGO[8]);
  idioma.clicar("Trocar");
  assert.match(idioma.tela.innerHTML, /<main><section><p>Hello<\/p>/);
});

test("exercícios 9 a 12", async () => {
  const r = relogio();
  const atraso = abrir(CODIGO[9], r.nomes);
  const visto = () => (atraso.mini.descarregar(), atraso.tela.procurar((e) => e.nome === "p")[0].textContent);
  digitar(campo(atraso.tela), "a");
  r.passar(200);
  digitar(campo(atraso.tela), "ab");
  r.passar(200);
  assert.equal(visto(), "");
  r.passar(100);
  assert.equal(visto(), "ab");
  const pedidos = {};
  const buscar = (id) => new Promise((ok, falha) => (pedidos[id] = { ok, falha }));
  const busca = abrir(CODIGO[10], { buscar });
  const tela = async () => (await new Promise(setImmediate), busca.tela.procurar((e) => e.nome === "p")[0].textContent);
  assert.equal(await tela(), "Carregando");
  busca.clicar("Próximo");
  pedidos[2].ok("item 2");
  assert.equal(await tela(), "item 2");
  pedidos[1].ok("item 1");
  assert.equal(await tela(), "item 2", "a resposta velha é ignorada");
  busca.clicar("Próximo");
  pedidos[3].falha(new Error("Sem rede"));
  assert.equal(await tela(), "Sem rede");
  const filhos = abrir(CODIGO[11]);
  filhos.clicar("Mudar");
  assert.deepEqual(filhos.linhas, ["nova", "guardada", "nova"]);
  const comando = abrir(CODIGO[12]);
  digitar(campo(comando.tela), "Bia");
  assert.equal(campo(comando.tela).value, "Bia");
  comando.clicar("Limpar");
  assert.equal(campo(comando.tela).value, "");
  for (const x of [atraso, busca, filhos, comando]) assert.deepEqual(x.mini.avisos, []);
});

test("quem é desenhado de novo", () => {
  const contar = (comMemo, comCallback) => {
    const mini = criarMiniReact(documento);
    const nomes = [];
    const { App, acoes } = criarQuemDesenha(mini.React, { comMemo, comCallback }, (n) => nomes.push(n));
    mini.createRoot(documento.createElement("div")).render(mini.React.createElement(App));
    const vezes = [nomes.splice(0).join(" ")];
    for (const a of ["digitar", "criar"]) {
      acoes[a]();
      mini.descarregar();
      vezes.push(nomes.splice(0).join(" "));
    }
    return vezes;
  };
  const tudo = "App Titulo Lista Item pão Item leite";
  assert.deepEqual(contar(false, false), [tudo, tudo, `${tudo} Item n3`]);
  assert.deepEqual(contar(false, true), [tudo, tudo, `${tudo} Item n3`]);
  assert.deepEqual(contar(true, false), [tudo, "App Lista", "App Lista Item n3"]);
  assert.deepEqual(contar(true, true), [tudo, "App", "App Lista Item n3"]);
});

test("as notas ficam guardadas", () => {
  const guardado = new Map();
  const caixa = { getItem: (k) => guardado.get(k) ?? null, setItem: (k, v) => guardado.set(k, v) };
  const abrirNotas = (armazenamento) => {
    const tela = documento.createElement("div");
    montarNotas(documento, tela, armazenamento);
    return tela;
  };
  const criar = (tela, texto) => {
    digitar(campo(tela), texto);
    tela.procurar((e) => e.nome === "form")[0].disparar("submit");
  };
  const textos = (tela) => tela.procurar((e) => e.nome === "span").map((e) => e.textContent);
  const tela = abrirNotas(caixa);
  ["um", "  ", "<b>dois</b>"].forEach((t) => criar(tela, t));
  botao(tela, "Letra grande").disparar("click");
  assert.deepEqual(textos(tela), ["<b>dois</b>", "um"]);
  assert.match(tela.innerHTML, /2 notas\./);
  const outra = abrirNotas(caixa);
  assert.deepEqual(textos(outra), ["<b>dois</b>", "um"]);
  assert.match(outra.innerHTML, /<span class="grande">um/);
  botao(outra, "Apagar").disparar("click");
  assert.deepEqual([textos(outra), comFoco() === campo(outra)], [["um"], true]);
  const bloqueado = () => {
    throw new Error("bloqueado");
  };
  const semCaixa = abrirNotas({ getItem: bloqueado, setItem: bloqueado });
  criar(semCaixa, "vale agora");
  assert.deepEqual(textos(semCaixa), ["vale agora"]);
  assert.deepEqual(textos(abrirNotas({ getItem: () => "{quebrado", setItem() {} })), []);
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
