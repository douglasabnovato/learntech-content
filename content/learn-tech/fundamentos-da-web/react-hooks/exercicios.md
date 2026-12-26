# Exercícios resolvidos

> O código das respostas 3 a 12 é lido desta página e executado em testes automáticos. As respostas 1 e 2 foram conferidas à mão.

# Ideias

## 1. Pode ou não pode?
**Enunciado.** a) `useState` depois de `if (!pessoa) return null`; b) `useEffect` dentro de `useBusca`; c) `useState` num `onClick`; d) `useRef` dentro de um `for`.

**Resposta.** a) Não: às vezes ele não é chamado; b) sim: um hook pode usar outro; c) não: não é o desenho do componente; d) não.

## 2. Que lista?
**Enunciado.** a) Pôr o nome da pessoa no título da página; b) ouvir a tecla Esc para chamar `fechar`, que vem das props; c) mostrar a soma dos itens. E mais: d) como um componente lia um contexto antes dos hooks?

**Resposta.** a) `[nome]`; b) `[fechar]`; c) nenhuma: não é um efeito, some no próprio componente; d) com `<Contexto.Consumer>`.

# Estado e efeito

## 3. Conta cara
**Enunciado.** `App` começa com uma lista que demora para montar. Faça montar uma vez só.

**Resposta.**
```jsx
function App() {
  const [lista] = useState(() => montarLista());
  const [n, setN] = useState(0);
  return <button onClick={() => setN(n + 1)}>{n} de {lista.length}</button>;
}
```

## 4. Título da página
**Enunciado.** Mostre o número de mensagens no título da aba.

**Resposta.**
```jsx
function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    document.title = n === 0 ? "Mensagens" : `(${n}) Mensagens`;
  }, [n]);
  return <button onClick={() => setN(n + 1)}>Chegou uma</button>;
}
```

## 5. Contagem regressiva
**Enunciado.** Conte de 3 a 0 e pare. Sem relógio esquecido.

**Resposta.**
```jsx
function App() {
  const [resta, setResta] = useState(3);
  const acabou = resta === 0;
  useEffect(() => {
    if (acabou) return;
    const id = setInterval(() => setResta((x) => x - 1), 1000);
    return () => clearInterval(id);
  }, [acabou]);
  return <p>{acabou ? "Já!" : resta}</p>;
}
```
A lista tem `acabou`, e não `resta`: assim é um relógio só, e não um novo a cada segundo.

# Referência, contexto e redutor

## 6. Foco ao abrir
**Enunciado.** Ao abrir a busca, o campo já recebe o foco. `Campo` é um componente seu.

**Resposta.**
```jsx
function Campo({ rotulo, ref }) {
  return <label>{rotulo} <input ref={ref} /></label>;
}
function Busca() {
  const campo = useRef(null);
  useEffect(() => campo.current.focus(), []);
  return <Campo rotulo="Buscar" ref={campo} />;
}
function App() {
  const [aberta, setAberta] = useState(false);
  return aberta ? <Busca /> : <button onClick={() => setAberta(true)}>Abrir a busca</button>;
}
```

## 7. Carrinho com useReducer
**Enunciado.** Ações: pôr um item, tirar um, esvaziar. Mostre o total.

**Resposta.**
```jsx
const PRECOS = { café: 10, chá: 8 };
function redutor(itens, acao) {
  switch (acao.type) {
    case "pôr": return { ...itens, [acao.nome]: (itens[acao.nome] ?? 0) + 1 };
    case "tirar": return { ...itens, [acao.nome]: Math.max(0, (itens[acao.nome] ?? 0) - 1) };
    case "esvaziar": return {};
    default: return itens;
  }
}
function App() {
  const [itens, dispatch] = useReducer(redutor, {});
  const total = Object.entries(itens).reduce((soma, [nome, n]) => soma + n * PRECOS[nome], 0);
  return (
    <div>
      <button onClick={() => dispatch({ type: "pôr", nome: "café" })}>Pôr café</button>
      <button onClick={() => dispatch({ type: "pôr", nome: "chá" })}>Pôr chá</button>
      <button onClick={() => dispatch({ type: "tirar", nome: "café" })}>Tirar café</button>
      <button onClick={() => dispatch({ type: "esvaziar" })}>Esvaziar</button>
      <output>{total}</output>
    </div>
  );
}
```

## 8. Idioma para todos
**Enunciado.** Um botão no topo troca o idioma de uma saudação que está três níveis abaixo.

**Resposta.**
```jsx
const Idioma = createContext("pt");
const TEXTOS = { pt: "Olá", en: "Hello" };
const Saudacao = () => <p>{TEXTOS[useContext(Idioma)]}</p>;
const Miolo = () => <section><Saudacao /></section>;
const Pagina = () => <main><Miolo /></main>;
function App() {
  const [idioma, setIdioma] = useState("pt");
  return (
    <Idioma.Provider value={idioma}>
      <button onClick={() => setIdioma(idioma === "pt" ? "en" : "pt")}>Trocar</button>
      <Pagina />
    </Idioma.Provider>
  );
}
```

# Hooks seus

## 9. Esperar a pessoa parar de digitar
**Enunciado.** Escreva `useAtraso(valor, ms)`: só muda quando o valor fica parado por esse tempo.

**Resposta.**
```jsx
function useAtraso(valor, ms) {
  const [parado, setParado] = useState(valor);
  useEffect(() => {
    const id = setTimeout(() => setParado(valor), ms);
    return () => clearTimeout(id);
  }, [valor, ms]);
  return parado;
}
function App() {
  const [texto, setTexto] = useState("");
  const busca = useAtraso(texto, 300);
  return <div><label>Buscar <input value={texto} onChange={(e) => setTexto(e.target.value)} /></label><p>{busca}</p></div>;
}
```

## 10. Buscar sem confusão
**Enunciado.** Escreva `useBusca(id)`, que devolve a situação e os dados, e ignora respostas atrasadas. `buscar(id)` devolve uma promessa.

**Resposta.**
```jsx
function useBusca(id) {
  const [resultado, setResultado] = useState({ situacao: "carregando" });
  useEffect(() => {
    let vale = true;
    setResultado({ situacao: "carregando" });
    buscar(id).then(
      (dados) => vale && setResultado({ situacao: "pronto", dados }),
      (erro) => vale && setResultado({ situacao: "erro", erro: erro.message }),
    );
    return () => { vale = false; };
  }, [id]);
  return resultado;
}
function App() {
  const [id, setId] = useState(1);
  const { situacao, dados, erro } = useBusca(id);
  return <div><button onClick={() => setId(id + 1)}>Próximo</button><p>{situacao === "pronto" ? dados : erro ?? "Carregando"}</p></div>;
}
```

# Desempenho e comandos

## 11. Quem é desenhado?
**Enunciado.** `App` tem um `Filho` com `memo` e passa a ele `aoClicar={() => {}}`. App muda. Filho é desenhado? E com `useCallback`?

**Resposta.** Sim: a função é nova a cada desenho, e o `memo` vê uma prop diferente. Com `useCallback`, não.
```jsx
const Filho = memo(function Filho({ nome }) { console.log(nome); return null; });
function App() {
  const [n, setN] = useState(0);
  const estavel = useCallback(() => {}, []);
  return <div><button onClick={() => setN(n + 1)}>Mudar</button><Filho nome="nova" aoClicar={() => {}} /><Filho nome="guardada" aoClicar={estavel} /></div>;
}
```

## 12. Um comando para o pai
**Enunciado.** O pai tem um botão que limpa o campo do filho. O pai não deve receber o elemento inteiro.

**Resposta.**
```jsx
function Campo({ ref }) {
  const [texto, setTexto] = useState("");
  useImperativeHandle(ref, () => ({ limpar: () => setTexto("") }), []);
  return <input aria-label="Nome" value={texto} onChange={(e) => setTexto(e.target.value)} />;
}
function App() {
  const campo = useRef(null);
  return <div><Campo ref={campo} /><button onClick={() => campo.current.limpar()}>Limpar</button></div>;
}
```
Na maioria das vezes é melhor elevar o estado: o pai guarda o texto e o limpa sozinho.
