// Um editor de componentes, com o mini-react. O código roda na página: um laço sem fim trava a aba.
globalThis.criarEditorReact = (raiz, exemplos, extras = () => ({})) => {
  const rotulo = (texto, controle) => {
    const l = criar("label", `${texto} `);
    l.append(controle);
    return l;
  };
  const escolha = document.createElement("select");
  for (const nome of Object.keys(exemplos)) escolha.add(new Option(nome));
  const codigo = document.createElement("textarea");
  codigo.rows = 14;
  codigo.spellcheck = false;
  codigo.setAttribute("autocapitalize", "off");
  const rodar = criar("button", "Rodar", "principal");
  rodar.type = "button";
  const recado = criar("p", "", "recado");
  recado.setAttribute("role", "status");
  const tela = criar("div", undefined, "tela");
  const saida = criar("pre", "", "saida");
  const virou = criar("pre", "", "saida");
  for (const [e, nome] of [[saida, "Console"], [virou, "O JavaScript gerado"]]) {
    e.tabIndex = 0;
    e.setAttribute("role", "region");
    e.setAttribute("aria-label", nome);
  }
  const detalhes = document.createElement("details");
  detalhes.append(criar("summary", "Ver no que o JSX virou"), virou);
  const botoes = criar("div", undefined, "botoes");
  botoes.append(rodar);
  raiz.classList.add("editor-react");
  raiz.append(rotulo("Começar de um exemplo", escolha), rotulo("Código. A página mostra o componente App", codigo), botoes, recado, criar("h3", "Na tela"), tela, criar("h3", "Console"), saida, detalhes);

  let parar = () => {};
  function executar() {
    parar();
    saida.textContent = virou.textContent = recado.textContent = "";
    const mini = criarMiniReact(document);
    const relogios = new Set();
    let linhas = 0;
    const escrever = (...v) => {
      if (linhas++ < 200) saida.textContent += `${v.map((x) => (typeof x === "string" ? x : mostrarValor(x))).join(" ")}\n`;
    };
    const falhou = (erro) => (recado.textContent = `Erro: ${erro.message}.`);
    // Um erro fora do desenho, como num clique, também aparece no recado.
    const cuidar = (f) => (...v) => {
      try {
        return f(...v);
      } catch (erro) {
        falhou(erro);
      }
    };
    const relogio = (criarRelogio) => (f, ms, ...v) => {
      const id = criarRelogio(cuidar(f), ms, ...v);
      relogios.add(id);
      return id;
    };
    const { useState, useReducer, useEffect, useLayoutEffect, useImperativeHandle, useDebugValue, useRef, useMemo, useCallback, useContext, createContext, memo } = mini.React;
    const nomes = { React: mini.React, useState, useReducer, useEffect, useLayoutEffect, useImperativeHandle, useDebugValue, useRef, useMemo, useCallback, useContext, createContext, memo, console: { log: escrever, error: escrever, warn: escrever }, setTimeout: relogio(setTimeout), setInterval: relogio(setInterval), ...extras(mini.React) };
    let raizReact;
    parar = () => {
      for (const id of relogios) clearInterval(id);
      raizReact?.unmount();
    };
    const pronto = () => {
      if (!recado.textContent.startsWith("Erro")) recado.textContent = mini.avisos.length ? `Aviso: ${mini.avisos.join("; ")}.` : "Na tela.";
    };
    tela.replaceChildren();
    try {
      const js = transformarJsx(codigo.value);
      virou.textContent = js;
      const App = new Function(...Object.keys(nomes), `"use strict";\n${js}\nreturn App;`)(...Object.values(nomes));
      raizReact = mini.createRoot(tela, { aoErro: falhou });
      raizReact.render(mini.React.createElement(App));
      pronto();
    } catch (erro) {
      falhou(erro);
    }
  }
  const carregar = () => {
    codigo.value = exemplos[escolha.value];
    executar();
  };
  escolha.addEventListener("change", carregar);
  rodar.addEventListener("click", executar);
  carregar();
};
