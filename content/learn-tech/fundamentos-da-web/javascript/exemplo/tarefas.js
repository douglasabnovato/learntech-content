// As regras da lista de tarefas, sem nada de tela.
// Cada função recebe a lista e devolve outra: a original nunca muda.
globalThis.Tarefas = (() => {
  const LIMITE = 100;
  const ID_MAXIMO = 1e9;
  const cortar = (texto) => [...texto].slice(0, LIMITE).join(""); // por letras, para não partir um emoji

  function adicionar(lista, texto) {
    const limpo = cortar(texto.trim().replace(/\s+/g, " "));
    if (!limpo) return lista;
    const id = Math.max(0, ...lista.map((t) => t.id)) + 1;
    return [...lista, { id, texto: limpo, feita: false }];
  }
  const alternar = (lista, id) => lista.map((t) => (t.id === id ? { ...t, feita: !t.feita } : t));
  const remover = (lista, id) => lista.filter((t) => t.id !== id);
  const limparFeitas = (lista) => lista.filter((t) => !t.feita);

  const FILTROS = { todas: () => true, abertas: (t) => !t.feita, feitas: (t) => t.feita };
  const filtrar = (lista, filtro) => lista.filter(FILTROS[filtro]);

  function resumir(lista) {
    const faltam = filtrar(lista, "abertas").length;
    if (!lista.length) return "Nenhuma tarefa ainda.";
    if (!faltam) return "Tudo feito!";
    return faltam === 1 ? "Falta 1 tarefa." : `Faltam ${faltam} tarefas.`;
  }

  // O que estava guardado pode ter sido mexido ou estar estragado: só entra o que tem a forma certa.
  function abrir(texto) {
    try {
      const lista = JSON.parse(texto ?? "[]");
      if (!Array.isArray(lista)) return [];
      const vistos = new Set();
      return lista
        .filter((t) => Number.isSafeInteger(t?.id) && t.id > 0 && t.id < ID_MAXIMO && typeof t.texto === "string" && t.texto.trim() && !vistos.has(t.id) && vistos.add(t.id))
        .map(({ id, texto: nome, feita }) => ({ id, texto: cortar(nome), feita: feita === true }));
    } catch {
      return [];
    }
  }
  return { LIMITE, adicionar, alternar, remover, limparFeitas, filtrar, resumir, abrir };
})();
