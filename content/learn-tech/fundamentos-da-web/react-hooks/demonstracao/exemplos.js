// Os exemplos do editor. O teste roda todos.
globalThis.EXEMPLOS = {
  "Efeito e limpeza": `function Relogio() {
  const [s, setS] = useState(0);
  useEffect(() => {
    console.log("liga o relógio");
    const id = setInterval(() => setS((x) => x + 1), 1000);
    return () => {
      console.log("desliga o relógio");
      clearInterval(id);
    };
  }, []);
  return <p>{s} s</p>;
}

function App() {
  const [ligado, setLigado] = useState(true);
  return (
    <div>
      <button onClick={() => setLigado(!ligado)}>{ligado ? "Tirar" : "Pôr"}</button>
      {ligado && <Relogio />}
    </div>
  );
}`,
  "Foco com useRef": `function App() {
  const campo = useRef(null);
  return (
    <div>
      <label>Nome <input ref={campo} /></label>
      <button onClick={() => campo.current.focus()}>Ir para o campo</button>
    </div>
  );
}`,
  "Contexto": `const Tema = createContext("claro");

function Aviso() {
  const tema = useContext(Tema);
  const cores = tema === "escuro" ? { background: "#222", color: "#fff" } : { background: "#fff", color: "#222" };
  return <p style={{ ...cores, padding: 12 }}>Tema {tema}</p>;
}

function App() {
  const [tema, setTema] = useState("claro");
  return (
    <Tema.Provider value={tema}>
      <button onClick={() => setTema(tema === "claro" ? "escuro" : "claro")}>Trocar</button>
      <Aviso />
    </Tema.Provider>
  );
}`,
  "useReducer": `function redutor(estado, acao) {
  switch (acao.type) {
    case "mais": return { ...estado, n: estado.n + estado.passo };
    case "passo": return { ...estado, passo: acao.passo };
    default: return estado;
  }
}

function App() {
  const [estado, dispatch] = useReducer(redutor, { n: 0, passo: 1 });
  return (
    <div>
      <p>{estado.n}, de {estado.passo} em {estado.passo}</p>
      <button onClick={() => dispatch({ type: "mais" })}>Mais</button>{" "}
      <button onClick={() => dispatch({ type: "passo", passo: estado.passo * 2 })}>Dobrar o passo</button>
    </div>
  );
}`,
  "Um hook seu": `function useTecla() {
  const [tecla, setTecla] = useState("nenhuma");
  const ouvir = (e) => setTecla(e.key);
  return [tecla, ouvir];
}

function App() {
  const [tecla, ouvir] = useTecla();
  return <label>Digite aqui <input onKeyDown={ouvir} /> Última tecla: {tecla}</label>;
}`,
  "Ache o erro": `// O efeito muda o estado, que roda o efeito. O React para com um erro.
// Qual mudança pequena resolve?
function App() {
  const [n, setN] = useState(0);
  useEffect(() => {
    setN(n + 1);
  });
  return <p>{n}</p>;
}`,
};
