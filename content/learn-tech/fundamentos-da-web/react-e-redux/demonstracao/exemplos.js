// Os exemplos do editor. O teste roda todos.
globalThis.EXEMPLOS = {
  "Contador": `function App() {
  const [n, setN] = useState(0);
  return (
    <div>
      <p>Cliques: {n}</p>
      <button onClick={() => setN(n + 1)}>Mais um</button>
    </div>
  );
}`,
  "Componentes e props": `function Pessoa({ nome, cidade = "não informada" }) {
  return <li><strong>{nome}</strong>, cidade: {cidade}</li>;
}

function App() {
  return (
    <ul>
      <Pessoa nome="Bia" cidade="Recife" />
      <Pessoa nome="Duda" />
    </ul>
  );
}`,
  "Lista e campo": `function App() {
  const [texto, setTexto] = useState("");
  const [itens, setItens] = useState([{ id: 1, nome: "pão" }]);
  function criar(e) {
    e.preventDefault();
    if (!texto.trim()) return;
    setItens([...itens, { id: itens.length + 1, nome: texto }]);
    setTexto("");
  }
  return (
    <form onSubmit={criar}>
      <label>Item <input value={texto} onChange={(e) => setTexto(e.target.value)} /></label>
      <button>Pôr</button>
      <ul>{itens.map((i) => <li key={i.id}>{i.nome}</li>)}</ul>
    </form>
  );
}`,
  "A key errada": `// Marque Bia e depois ponha Ana. Troque key={i} por key={p.id} e repita.
function Linha({ nome }) {
  const [vai, setVai] = useState(false);
  return <li><label><input type="checkbox" checked={vai} onChange={() => setVai(!vai)} /> {nome}</label></li>;
}

function App() {
  const [pessoas, setPessoas] = useState([{ id: 1, nome: "Bia" }, { id: 2, nome: "Caio" }]);
  return (
    <div>
      <button onClick={() => setPessoas([{ id: 3, nome: "Ana" }, ...pessoas])} disabled={pessoas.length > 2}>Pôr Ana</button>
      <ul>{pessoas.map((p, i) => <Linha key={i} nome={p.nome} />)}</ul>
    </div>
  );
}`,
  "Redux": `function conta(estado = 0, acao) {
  return acao.type === "conta/somou" ? estado + acao.payload : estado;
}
const store = createStore(combineReducers({ conta }));

function Total() {
  const conta = useSelector((estado) => estado.conta);
  return <p>Total: {conta}</p>;
}
function Botao({ valor }) {
  const dispatch = useDispatch();
  return <button onClick={() => dispatch({ type: "conta/somou", payload: valor })}>+{valor}</button>;
}
function App() {
  return <Provider store={store}><Total /><Botao valor={1} /> <Botao valor={5} /></Provider>;
}`,
  "Ache o erro": `// Clique duas vezes. Por que a lista não cresce?
function App() {
  const [itens, setItens] = useState(["pão"]);
  function criar() {
    itens.push("leite");
    setItens(itens);
    console.log(itens.length, "itens no estado");
  }
  return <div><button onClick={criar}>Pôr leite</button><ul>{itens.map((t, i) => <li key={i}>{t}</li>)}</ul></div>;
}`,
};
