// A ideia do Redux em poucas linhas, para a aula. Num projeto, use o Redux Toolkit.
globalThis.Loja = (() => {
  function createStore(redutor, inicial, reforco) {
    if (reforco) return reforco(createStore)(redutor, inicial);
    let estado = inicial;
    let rodando = false;
    const ouvintes = new Set();
    const loja = {
      getState: () => estado,
      dispatch(acao) {
        if (typeof acao !== "object" || acao === null || typeof acao.type !== "string") throw new Error("a ação precisa ser um objeto com um campo type");
        if (rodando) throw new Error("o redutor não pode despachar ações");
        rodando = true;
        try {
          estado = redutor(estado, acao);
        } finally {
          rodando = false;
        }
        for (const f of [...ouvintes]) f();
        return acao;
      },
      subscribe(f) {
        const ouvinte = () => f();
        ouvintes.add(ouvinte);
        return () => ouvintes.delete(ouvinte);
      },
    };
    loja.dispatch({ type: "@@inicio" });
    return loja;
  }

  // Cada redutor cuida do seu pedaço do estado.
  const combineReducers = (redutores) => (estado = {}, acao) => {
    const novo = Object.fromEntries(Object.entries(redutores).map(([nome, r]) => {
      const parte = r(estado[nome], acao);
      if (parte === undefined) throw new Error(`o redutor ${nome} devolveu undefined. Faltou o default?`);
      return [nome, parte];
    }));
    return Object.keys(novo).some((nome) => novo[nome] !== estado[nome]) ? novo : estado;
  };

  // Um middleware fica no caminho entre o dispatch e o redutor.
  const applyMiddleware = (...meios) => (criarLoja) => (redutor, inicial) => {
    const loja = criarLoja(redutor, inicial);
    let dispatch = loja.dispatch;
    const acesso = { getState: loja.getState, dispatch: (acao) => dispatch(acao) };
    dispatch = meios.map((m) => m(acesso)).reduceRight((proximo, m) => m(proximo), loja.dispatch);
    return { ...loja, dispatch };
  };

  // Aceita uma função no lugar da ação. É onde cabem as esperas.
  const thunk = ({ dispatch, getState }) => (proximo) => (acao) => (typeof acao === "function" ? acao(dispatch, getState) : proximo(acao));

  // A ligação com o React, como faz o react-redux.
  function ligar(React) {
    const Contexto = React.createContext(null);
    const Provider = ({ store, children }) => React.createElement(Contexto.Provider, { value: store }, children);
    const useDispatch = () => React.useContext(Contexto).dispatch;
    function useSelector(escolher) {
      const loja = React.useContext(Contexto);
      const [, avisar] = React.useReducer((n) => n + 1, 0);
      const valor = escolher(loja.getState());
      const ultimo = React.useRef(null);
      ultimo.current = { escolher, valor };
      React.useLayoutEffect(() => {
        const conferir = () => {
          const { escolher: atual, valor: visto } = ultimo.current;
          if (!Object.is(atual(loja.getState()), visto)) avisar();
        };
        conferir();
        return loja.subscribe(conferir);
      }, [loja]);
      return valor;
    }
    return { Provider, useDispatch, useSelector };
  }
  return { createStore, combineReducers, applyMiddleware, thunk, ligar };
})();
