// Transforma o JSX e liga as notas à página, com o mini-react da aula.
globalThis.montarNotas = (documento, alvo, localStorage) => {
  const mini = criarMiniReact(documento);
  const nomes = { ...mini.React, React: mini.React, localStorage };
  const App = new Function(...Object.keys(nomes), `"use strict";${transformarJsx(NOTAS)}\nreturn App;`)(...Object.values(nomes));
  mini.createRoot(alvo).render(mini.React.createElement(App));
  return mini;
};
