// As cenas da aula: React e Redux. O teste roda o código das cenas com App
// e confere que a tela final é a mesma daqui.
globalThis.Laboratorio = Cenas((() => {
  // passos: [linha, painéis, texto, falha]
  const roteiro = (titulo, codigo, passos) => ({
    titulo,
    codigo,
    rodar(m, foto) {
      for (const [linha, paineis, dito, falha] of passos) {
        m.paineis = paineis;
        foto(linha, dito, falha ? { falha } : {});
      }
    },
  });

  return {
    elemento: roteiro("JSX vira um objeto", ['const a = <h1 className="topo">Olá</h1>;', 'const b = React.createElement("h1", { className: "topo" }, "Olá");', 'createRoot(document.getElementById("app")).render(a);'], [
      [0, { a: { type: "h1", className: "topo", children: "Olá" } }, "Parece HTML, mas é JavaScript. O navegador não entende JSX: uma ferramenta o troca antes."],
      [1, { a: { type: "h1", className: "topo", children: "Olá" }, b: { type: "h1", className: "topo", children: "Olá" } }, "É nisto que ele vira. O resultado é um objeto que descreve a tela. Nada apareceu ainda."],
      [2, { "Na tela": { html: '<h1 class="topo">Olá</h1>' } }, "Só agora o React cria o elemento na página. Repare: className, porque class já é uma palavra do JavaScript."],
    ]),
    props: roteiro("Um componente é uma função", ["function Saudacao({ nome }) {", "  return <p>Olá, {nome}!</p>;", "}", "function App() {", '  return <><Saudacao nome="Bia" /><Saudacao nome="Caio" /></>;', "}"], [
      [3, { App: { desenhando: "sim" } }, "O React chama App para saber o que mostrar. Nome de componente começa com letra maiúscula."],
      [4, { App: { pede: "Saudacao, duas vezes" } }, "<> e </> formam um fragmento: juntam vários itens sem criar um elemento a mais."],
      [0, { props: { nome: "Bia" } }, "Os atributos chegam num objeto, as props. O componente só as lê: nunca muda."],
      [1, { props: { nome: "Bia" }, "Na tela": { html: "<p>Olá, Bia!</p>" } }, "Entre chaves cabe qualquer expressão de JavaScript."],
      [1, { props: { nome: "Caio" }, "Na tela": { html: "<p>Olá, Bia!</p><p>Olá, Caio!</p>" } }, "O mesmo componente, com outras props."],
    ]),
    filhos: roteiro("O que fica entre as tags", ["function Cartao({ titulo, children }) {", "  return <section><h2>{titulo}</h2>{children}</section>;", "}", "function App() {", '  return <Cartao titulo="Aviso"><p>Fechado hoje.</p></Cartao>;', "}"], [
      [4, { App: { pede: "Cartao, com um parágrafo dentro" } }, "O parágrafo está entre a abertura e o fecho de Cartao."],
      [0, { props: { titulo: "Aviso", children: "<p>Fechado hoje.</p>" } }, "Ele chega na prop children."],
      [1, { props: { titulo: "Aviso", children: "<p>Fechado hoje.</p>" }, "Na tela": { html: "<section><h2>Aviso</h2><p>Fechado hoje.</p></section>" } }, "O cartão decide onde pôr. Assim ele serve para qualquer conteúdo."],
    ]),
    estado: roteiro("Um valor que muda a tela", ["function App() {", "  const [n, setN] = useState(0);", "  return <button onClick={() => setN(n + 1)}>{n}</button>;", "}"], [
      [1, { Estado: { n: 0 } }, "useState guarda um valor entre um desenho e outro. O 0 só vale na primeira vez."],
      [2, { Estado: { n: 0 }, "Na tela": { html: "<button>0</button>" } }, "O botão mostra n. onClick recebe uma função, que ainda não rodou."],
      [2, { Estado: { n: 1 }, "Na tela": { html: "<button>0</button>" } }, "Clique. setN pede o valor 1. A tela ainda não mudou."],
      [0, { Estado: { n: 1 }, App: { desenhando: "de novo" }, "Na tela": { html: "<button>0</button>" } }, "O React chama App outra vez."],
      [2, { Estado: { n: 1 }, "Na tela": { html: "<button>1</button>" } }, "Ele compara com o que havia, e troca só o texto do botão."],
    ]),
    fila: roteiro("Somar duas vezes no mesmo clique", ["const [n, setN] = useState(0);", "function errado() {", "  setN(n + 1); setN(n + 1);", "}", "function certo() {", "  setN((x) => x + 1); setN((x) => x + 1);", "}"], [
      [0, { Estado: { n: 0 } }, "Queremos somar 2 num clique só."],
      [2, { Estado: { n: 0 }, Pedidos: { primeiro: 1, segundo: 1 } }, "Neste desenho, n é 0 até o fim da função. As duas linhas pedem 1."],
      [2, { Estado: { n: 1 } }, "O resultado é 1, não 2."],
      [5, { Estado: { n: 0 }, Pedidos: { primeiro: "0 + 1", segundo: "1 + 1" } }, "Começando de novo do 0: com uma função, cada pedido recebe o valor que o anterior deixou."],
      [5, { Estado: { n: 2 } }, "Agora sim, 2. Se o valor novo depende do antigo, use a função."],
    ]),
    mutar: roteiro("Erro: mudar a lista por dentro", ['const [itens, setItens] = useState(["pão"]);', 'itens.push("leite"); setItens(itens);', 'setItens([...itens, "leite"]);'], [
      [0, { Estado: { itens: "lista A: pão" }, "Na tela": { itens: "pão" } }, "O estado é uma lista."],
      [1, { Estado: { itens: "lista A: pão, leite" }, "Na tela": { itens: "pão" } }, "O React compara a lista de antes com a de agora. É a mesma lista A, e ele não desenha de novo.", "o estado mudou por dentro, e a tela não soube"],
      [2, { Estado: { itens: "lista B: pão, leite" }, "Na tela": { itens: "pão, leite" } }, "Voltando ao começo: com os três pontos, nasce a lista B. É outra, e a tela muda."],
    ]),
    chave: roteiro("Para que serve a key", ["{pessoas.map((p, i) => <Linha key={i} nome={p.nome} />)}", "setPessoas([{ id: 3, nome: \"Ana\" }, ...pessoas]);", "{pessoas.map((p) => <Linha key={p.id} nome={p.nome} />)}"], [
      [0, { Tela: { "key 0": "Bia, marcada", "key 1": "Caio" } }, "Cada Linha tem uma caixa de marcar, com estado próprio. Bia está marcada. A key é a posição."],
      [1, { Tela: { "key 0": "Ana, marcada", "key 1": "Bia", "key 2": "Caio" } }, "Ana entra no começo. Para o React, a key 0 continua lá, só mudou de nome. A marca passou para Ana."],
      [2, { Tela: { "key 1": "Bia, marcada", "key 2": "Caio" } }, "Voltando atrás, agora com o id como key."],
      [1, { Tela: { "key 3": "Ana", "key 1": "Bia, marcada", "key 2": "Caio" } }, "A key 3 é nova, e as outras mudaram de lugar com tudo o que tinham. A key diz quem é quem."],
    ]),
    condicao: roteiro("Mostrar só às vezes", ["{logado ? <Sair /> : <Entrar />}", "{erro && <p>{erro}</p>}", "{itens.length && <Lista />}", "{itens.length > 0 && <Lista />}"], [
      [0, { Valores: { logado: false }, "Na tela": { mostra: "Entrar" } }, "Um ou outro: use a condição com interrogação."],
      [1, { Valores: { erro: "null" }, "Na tela": { mostra: "nada" } }, "Um ou nada: use &&. null, undefined, true e false não aparecem."],
      [2, { Valores: { "itens.length": 0 }, "Na tela": { mostra: "0" } }, "Surpresa: aparece um 0. Zero é um número, e números aparecem."],
      [3, { Valores: { "itens.length > 0": false }, "Na tela": { mostra: "nada" } }, "Com a comparação, o resultado é false, que não aparece."],
    ]),
    campo: roteiro("O campo que obedece ao estado", ["function App() {", '  const [nome, setNome] = useState("");', "  return <input value={nome} onChange={(e) => setNome(e.target.value.toUpperCase())} />;", "}"], [
      [1, { Estado: { nome: "" }, Campo: { mostra: "" } }, "O estado começa com um texto vazio."],
      [2, { Estado: { nome: "" }, Campo: { mostra: "b" } }, "A pessoa digita b. O navegador avisa pelo onChange."],
      [2, { Estado: { nome: "B" }, Campo: { mostra: "b" } }, "O estado recebe a versão em maiúsculas."],
      [2, { Estado: { nome: "B" }, Campo: { mostra: "B" } }, "O campo mostra o que está no estado. É um campo controlado. Sem o onChange, ninguém conseguiria digitar."],
    ]),
    elevar: roteiro("Dois componentes, um só valor", ["function App() {", "  const [c, setC] = useState(20);", "  return <><Campo valor={c} aoMudar={setC} /><Aviso c={c} /></>;", "}", "function Campo({ valor, aoMudar }) {", "  return <input value={valor} onChange={(e) => aoMudar(Number(e.target.value))} />;", "}", 'function Aviso({ c }) {', '  return <p>{c > 30 ? "Quente" : "Agradável"}</p>;', "}"], [
      [1, { App: { c: 20 } }, "Campo e Aviso precisam da temperatura. O estado fica em App, que está acima dos dois."],
      [2, { App: { c: 20 }, Campo: { valor: 20 }, Aviso: { c: 20 } }, "O valor desce pelas props."],
      [5, { App: { c: 35 }, Campo: { valor: 20 }, Aviso: { c: 20 } }, "Alguém digita 35. O campo não muda nada sozinho: chama a função que recebeu, e o pedido sobe."],
      [8, { App: { c: 35 }, Campo: { valor: 35 }, Aviso: { c: 35, mostra: "Quente" } }, "App desenha de novo, e os dois recebem o valor novo. Os dados descem, e os pedidos sobem."],
    ]),
    fluxo: roteiro("A volta do Redux", ['dispatch({ type: "conta/somou", payload: 5 });', "function conta(estado = 0, acao) {", '  return acao.type === "conta/somou" ? estado + acao.payload : estado;', "}", "const total = useSelector((estado) => estado.conta);"], [
      [4, { Loja: { conta: 10 }, Tela: { total: 10 } }, "A loja guarda o estado do aplicativo. O componente escolhe o pedaço que lhe interessa."],
      [0, { Loja: { conta: 10 }, "Ação": { type: "conta/somou", payload: 5 }, Tela: { total: 10 } }, "O componente não muda a loja. Ele conta o que aconteceu, com uma ação."],
      [2, { Loja: { conta: 10 }, Redutor: { recebe: "10 e a ação", devolve: 15 }, Tela: { total: 10 } }, "O redutor recebe o estado e a ação, e devolve o próximo estado."],
      [4, { Loja: { conta: 15 }, Tela: { total: 15 } }, "A loja avisa, e só quem usa esse pedaço é desenhado de novo."],
    ]),
    texto: roteiro("Erro: o passo que virou texto", ["const passo = (e) => ({ type: \"passo\", payload: e.target.value });", "return { ...estado, numero: estado.numero + estado.passo };", "const passo = (e) => ({ type: \"passo\", payload: Number(e.target.value) });"], [
      [0, { Estado: { numero: 1, passo: '"2"' } }, "O campo diz 2. Mas o value de um campo é sempre texto, e o estado guardou \"2\"."],
      [1, { Estado: { numero: '"12"', passo: '"2"' } }, "1 mais um texto junta os dois. O contador foi de 1 para 12.", "1 + \"2\" dá \"12\""],
      [2, { Estado: { numero: 1, passo: 2 } }, "Voltando ao 1, com Number na entrada: o estado guarda o número."],
      [1, { Estado: { numero: 3, passo: 2 } }, "E a soma dá 3."],
    ]),
    espera: roteiro("Buscar dados com o Redux", ["const buscar = () => async (dispatch) => {", '  dispatch({ type: "livros/pedidos" });', '  const resposta = await fetch("/livros");', '  dispatch({ type: "livros/chegaram", payload: await resposta.json() });', "};"], [
      [0, { Loja: { situação: "parada", livros: 0 } }, "O redutor não pode esperar: ele só calcula. A espera fica numa função à parte, um thunk."],
      [1, { Loja: { situação: "carregando", livros: 0 } }, "Primeiro uma ação para a tela mostrar que está carregando."],
      [2, { Loja: { situação: "carregando", livros: 0 }, Rede: { pedido: "a caminho" } }, "A página continua viva durante a espera."],
      [3, { Loja: { situação: "pronta", livros: 2 } }, "Chegou: outra ação leva os dados. Falta tratar a falha: um catch com uma terceira ação."],
    ]),
  };
})());
