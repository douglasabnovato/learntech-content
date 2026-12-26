// Notas guardadas no navegador, com um hook para cada tarefa. O texto é JSX: montar.js o transforma.
// Num projeto com Vite, copie o conteúdo para src/App.jsx.
globalThis.NOTAS = String.raw`
const Tamanho = createContext("normal");

// Um estado que continua lá depois de fechar a página.
function useGuardado(chave, inicial) {
  const [valor, setValor] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(chave)) ?? inicial;
    } catch {
      return inicial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(chave, JSON.stringify(valor));
    } catch {
      // Sem espaço ou sem permissão: a nota vale só enquanto a página estiver aberta.
    }
  }, [chave, valor]);
  return [valor, setValor];
}

function redutor(notas, acao) {
  switch (acao.type) {
    case "criou": return [{ id: acao.id, texto: acao.texto }, ...notas];
    case "apagou": return notas.filter((n) => n.id !== acao.id);
    default: return notas;
  }
}

const Nota = memo(function Nota({ nota, aoApagar }) {
  const tamanho = useContext(Tamanho);
  return (
    <li>
      <span className={tamanho}>{nota.texto}</span>
      <button onClick={() => aoApagar(nota.id)} aria-label={"Apagar " + nota.texto}>Apagar</button>
    </li>
  );
});

function App() {
  const [notas, setNotas] = useGuardado("aula-notas", []);
  const [tamanho, setTamanho] = useGuardado("aula-tamanho", "normal");
  const [texto, setTexto] = useState("");
  const campo = useRef(null);
  const dispatch = useCallback((acao) => setNotas((atuais) => redutor(atuais, acao)), [setNotas]);
  const apagar = useCallback((id) => {
    dispatch({ type: "apagou", id });
    campo.current.focus();
  }, [dispatch]);

  function criar(evento) {
    evento.preventDefault();
    if (texto.trim() === "") return;
    dispatch({ type: "criou", id: crypto.randomUUID(), texto: texto.trim() });
    setTexto("");
    campo.current.focus();
  }

  return (
    <Tamanho.Provider value={tamanho}>
      <form onSubmit={criar}>
        <label>Nova nota <input ref={campo} value={texto} onChange={(e) => setTexto(e.target.value)} maxLength={200} autoComplete="off" /></label>
        <button>Guardar</button>
      </form>
      <button aria-pressed={tamanho === "grande"} onClick={() => setTamanho(tamanho === "grande" ? "normal" : "grande")}>Letra grande</button>
      <p role="status">{notas.length === 0 ? "Nenhuma nota." : notas.length === 1 ? "1 nota." : notas.length + " notas."}</p>
      <ul>{notas.map((n) => <Nota key={n.id} nota={n} aoApagar={apagar} />)}</ul>
    </Tamanho.Provider>
  );
}
`;
