// Mostra quem é desenhado de novo, com e sem memo e useCallback.
globalThis.criarQuemDesenha = (React, { comMemo, comCallback }, anotar) => {
  const h = React.createElement;
  const memo = comMemo ? React.memo : (c) => c;
  const Titulo = memo(function Titulo() {
    anotar("Titulo");
    return null;
  });
  const Lista = memo(function Lista({ itens }) {
    anotar("Lista");
    return itens.map((nome) => h(Item, { key: nome, nome }));
  });
  const Item = memo(function Item({ nome }) {
    anotar(`Item ${nome}`);
    return null;
  });
  const acoes = {};
  function App() {
    anotar("App");
    const [, setTexto] = React.useState("");
    const [itens, setItens] = React.useState(["pão", "leite"]);
    const estavel = React.useCallback(() => {}, []);
    acoes.digitar = () => setTexto((t) => `${t}a`);
    acoes.criar = () => setItens((x) => [...x, `n${x.length + 1}`]);
    return h("div", null, h(Titulo), h(Lista, { itens, aoApagar: comCallback ? estavel : () => {} }));
  }
  return { App, acoes };
};
