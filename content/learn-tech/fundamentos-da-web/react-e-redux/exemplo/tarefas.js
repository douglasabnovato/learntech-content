// O código da lista de tarefas, como texto: a página o transforma e roda.
// Num projeto com Vite, salve o conteúdo em src/App.jsx e acrescente os imports. Veja a aula.
globalThis.TAREFAS = String.raw`
// ---- Redux: o que pode acontecer e como o estado muda
const inicio = { proximo: 1, itens: [] };

function tarefas(estado = inicio, acao) {
  switch (acao.type) {
    case "tarefas/criada":
      return {
        proximo: estado.proximo + 1,
        itens: [...estado.itens, { id: estado.proximo, texto: acao.payload, feita: false }],
      };
    case "tarefas/marcada":
      return {
        ...estado,
        itens: estado.itens.map((t) => (t.id === acao.payload ? { ...t, feita: !t.feita } : t)),
      };
    case "tarefas/apagada":
      return { ...estado, itens: estado.itens.filter((t) => t.id !== acao.payload) };
    default:
      return estado;
  }
}

function filtro(estado = "todas", acao) {
  return acao.type === "filtro/trocado" ? acao.payload : estado;
}

const store = createStore(combineReducers({ tarefas, filtro }));

// ---- React: o que aparece
const FILTROS = {
  todas: () => true,
  abertas: (t) => !t.feita,
  feitas: (t) => t.feita,
};

function Nova() {
  const [texto, setTexto] = useState("");
  const dispatch = useDispatch();
  function criar(evento) {
    evento.preventDefault();
    const limpo = texto.trim();
    if (!limpo) return;
    dispatch({ type: "tarefas/criada", payload: limpo });
    setTexto("");
  }
  return (
    <form onSubmit={criar}>
      <label>
        Nova tarefa <input value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={80} autoComplete="off" />
      </label>
      <button>Criar</button>
    </form>
  );
}

function Tarefa({ tarefa }) {
  const dispatch = useDispatch();
  return (
    <li>
      <label>
        <input type="checkbox" checked={tarefa.feita} onChange={() => dispatch({ type: "tarefas/marcada", payload: tarefa.id })} />{" "}
        {tarefa.texto}
      </label>
      <button aria-label={"Apagar " + tarefa.texto} onClick={() => dispatch({ type: "tarefas/apagada", payload: tarefa.id })}>
        Apagar
      </button>
    </li>
  );
}

function Lista() {
  const itens = useSelector((estado) => estado.tarefas.itens);
  const filtro = useSelector((estado) => estado.filtro);
  const vistas = itens.filter(FILTROS[filtro]);
  if (vistas.length === 0) return <p>Nada por aqui.</p>;
  return <ul>{vistas.map((t) => <Tarefa key={t.id} tarefa={t} />)}</ul>;
}

function Filtros() {
  const atual = useSelector((estado) => estado.filtro);
  const abertas = useSelector((estado) => estado.tarefas.itens.filter((t) => !t.feita).length);
  const dispatch = useDispatch();
  return (
    <div className="filtros">
      {Object.keys(FILTROS).map((nome) => (
        <button key={nome} aria-pressed={nome === atual} onClick={() => dispatch({ type: "filtro/trocado", payload: nome })}>
          {nome}
        </button>
      ))}
      <p role="status">{abertas === 1 ? "1 aberta" : abertas + " abertas"}</p>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <Nova />
      <Filtros />
      <Lista />
    </Provider>
  );
}
`;
