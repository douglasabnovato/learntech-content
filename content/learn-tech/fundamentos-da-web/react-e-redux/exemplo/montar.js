// Junta as peças: o texto de tarefas.js, o mini-react e a loja.
globalThis.montarTarefas = (documento, alvo) => {
  const mini = criarMiniReact(documento);
  const nomes = { ...mini, ...mini.React, ...Loja, ...Loja.ligar(mini.React) };
  const App = new Function(...Object.keys(nomes), `"use strict";${transformarJsx(TAREFAS)}\nreturn App;`)(...Object.values(nomes));
  mini.createRoot(alvo).render(mini.React.createElement(App));
  return mini;
};
