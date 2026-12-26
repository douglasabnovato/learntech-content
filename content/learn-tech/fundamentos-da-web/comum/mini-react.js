// Um React pequeno, só para aprender. Tem a mesma forma de usar, para o que as aulas mostram.
// Num projeto, use o React de verdade.
globalThis.criarMiniReact = (documento = globalThis.document) => {
  const FRAGMENTO = Symbol("Fragment");
  const LISTA = Symbol("lista");
  const TEXTO = Symbol("texto");
  const MEMO = Symbol("memo");
  const CONTEXTO = Symbol("contexto");

  // Filhos escritos um a um não precisam de key. Só uma lista precisa.
  const umAUm = new WeakSet();
  const createElement = (type, props, ...filhos) => {
    const { key = null, ...resto } = props ?? {};
    if (filhos.length) resto.children = filhos.length === 1 ? filhos[0] : filhos;
    if (filhos.length > 1) umAUm.add(filhos);
    return { type, key: key === null ? null : String(key), props: resto };
  };

  let atual = null; // o componente que está sendo desenhado agora
  let posicao = 0;
  let sujos = new Set();
  let marcado = false;
  let efeitos = []; // esperam a tela ficar pronta
  let seguidas = 0;
  const avisos = [];
  const avisar = (t) => avisos.includes(t) || avisos.push(t);

  // ---- Hooks: cada componente guarda uma lista, na ordem das chamadas
  function hook(tipo, criar) {
    if (!atual) throw new Error("um hook só pode ser chamado dentro de um componente");
    const { hooks, montado } = atual;
    if (posicao >= hooks.length) {
      if (montado) throw new Error("este componente chamou mais hooks do que da outra vez. Um hook não pode ficar dentro de um if");
      hooks.push(Object.assign(criar(), { tipo }));
    }
    const h = hooks[posicao++];
    if (h.tipo !== tipo) throw new Error("a ordem dos hooks mudou. Um hook não pode ficar dentro de um if");
    return h;
  }
  const mudou = (antes, agora) => !antes || !agora || antes.length !== agora.length || agora.some((v, k) => !Object.is(v, antes[k]));

  function useReducer(redutor, inicial, iniciar) {
    const dono = atual;
    const h = hook("estado", () => {
      const valor = iniciar ? iniciar(inicial) : inicial;
      const novo = { valor, proximo: valor };
      novo.enviar = (acao) => {
        novo.proximo = novo.redutor(novo.proximo, acao);
        if (Object.is(novo.proximo, novo.valor) || dono.saiu) return;
        if (atual === dono) dono.repetir = true;
        else sujar(dono);
      };
      return novo;
    });
    h.redutor = redutor;
    h.valor = h.proximo;
    return [h.valor, h.enviar];
  }
  const useState = (inicial) => useReducer((v, a) => (typeof a === "function" ? a(v) : a), undefined, () => (typeof inicial === "function" ? inicial() : inicial));
  const useRef = (valor) => hook("ref", () => ({ ref: { current: valor } })).ref;
  function useMemo(calcular, deps) {
    const h = hook("memo", () => ({}));
    if (mudou(h.deps, deps)) [h.valor, h.deps] = [calcular(), deps];
    return h.valor;
  }
  const useCallback = (f, deps) => useMemo(() => f, deps);
  const efeito = (antesDaTela) => (rodar, deps) => {
    const h = hook("efeito", () => ({ antesDaTela }));
    if (mudou(h.deps, deps)) [h.rodar, h.deps, h.pendente] = [rodar, deps, true];
  };
  const useLayoutEffect = efeito(true);
  // Entrega ao pai só o que o componente escolher, no lugar do elemento.
  const useImperativeHandle = (ref, criar, deps) => useLayoutEffect(() => {
    if (!ref) return;
    ligarRef(ref, criar());
    return () => ligarRef(ref, null);
  }, deps && [...deps, ref]);
  const useDebugValue = () => {};
  function useContext(contexto) {
    if (!atual) throw new Error("um hook só pode ser chamado dentro de um componente");
    atual.le.add(contexto);
    return valorDe(contexto, atual);
  }
  function valorDe(contexto, no) {
    for (let p = no.pai; p; p = p.pai) if (p.type?.[CONTEXTO] === contexto) return p.props.value;
    return contexto.padrao;
  }
  function createContext(padrao) {
    const contexto = { padrao };
    contexto[CONTEXTO] = contexto;
    contexto.Provider = contexto;
    contexto.Consumer = ({ children }) => children(useContext(contexto));
    return contexto;
  }
  const memo = (componente, iguais = rasas) => ({ [MEMO]: componente, iguais, nome: componente.name });
  const rasas = (a, b) => {
    const [ka, kb] = [Object.keys(a), Object.keys(b)];
    return ka.length === kb.length && ka.every((k) => Object.hasOwn(b, k) && Object.is(a[k], b[k]));
  };

  // ---- Atributos e eventos
  const LIGADOS = new Set(["disabled", "checked", "hidden", "required", "readOnly", "autoFocus", "open", "multiple", "selected"]);
  const NOMES = { className: "class", htmlFor: "for", tabIndex: "tabindex", readOnly: "readonly", autoComplete: "autocomplete", maxLength: "maxlength", colSpan: "colspan", inputMode: "inputmode" };
  const eventoDe = (nome, dom) => (nome === "onChange" && dom.tagName !== "SELECT" ? "input" : nome.slice(2).toLowerCase());
  function vestir(no, antes) {
    const { dom, props } = no;
    for (const nome of new Set([...Object.keys(antes), ...Object.keys(props)])) {
      const [a, b] = [antes[nome], props[nome]];
      if (nome === "children" || nome === "ref" || Object.is(a, b)) continue;
      if (/^on[A-Z]/.test(nome)) {
        if (!no.ouvintes) no.ouvintes = {};
        const evento = eventoDe(nome, dom);
        if (!no.ouvintes[evento]) {
          dom.addEventListener(evento, (e) => {
            no.ouvintes[evento].atual?.(e);
            descarregar();
            // Campo controlado: a tela mostra o que o estado diz.
            if (no.props.value !== undefined && dom.value !== String(no.props.value)) dom.value = no.props.value;
            if (no.props.checked !== undefined && dom.checked !== no.props.checked) dom.checked = no.props.checked;
          });
          no.ouvintes[evento] = {};
        }
        no.ouvintes[evento].atual = b;
      } else if (nome === "style") {
        for (const k of new Set([...Object.keys(a ?? {}), ...Object.keys(b ?? {})])) {
          const v = b?.[k];
          dom.style[k] = v === undefined || v === null ? "" : typeof v === "number" && v !== 0 && !/opacity|weight|flex|lineHeight|zIndex|order/i.test(k) ? `${v}px` : String(v);
        }
      } else if (nome === "value" && ["INPUT", "TEXTAREA", "SELECT"].includes(dom.tagName)) {
        const v = b === undefined || b === null ? "" : String(b);
        if (dom.tagName === "INPUT") dom.setAttribute("value", v);
        no.valorDepois = v;
      } else if (nome === "checked") {
        dom.checked = Boolean(b);
      } else {
        const atributo = NOMES[nome] ?? nome;
        const falaFalso = /^(aria|data)-/.test(nome);
        if (b === undefined || b === null || typeof b === "function" || (b === false && !falaFalso)) dom.removeAttribute(atributo);
        else dom.setAttribute(atributo, LIGADOS.has(nome) ? "" : String(b));
      }
    }
  }

  // ---- Desenhar: comparar o que havia com o que se pede agora
  const paraElemento = (v) => {
    if (v === null || v === undefined || typeof v === "boolean") return null;
    if (Array.isArray(v)) return { type: LISTA, key: null, props: { children: v } };
    if (typeof v === "string" || typeof v === "number") return { type: TEXTO, key: null, props: { texto: String(v) } };
    if (typeof v === "object" && "type" in v && "props" in v) return v;
    throw new Error(typeof v === "function" ? "uma função não aparece na tela. Faltou chamar, ou escrever <Nome />?" : `um objeto não aparece na tela. Mostre um campo dele: ${Object.keys(v).join(", ")}`);
  };
  const emLista = (children) => (Array.isArray(children) ? children : [children]);

  function casar(no, children) {
    const antigos = new Map(no.filhos.map((f) => [f.chave, f]));
    const novos = [];
    const usadas = new Set();
    const pedeKey = no.type !== RAIZ && Array.isArray(children) && children === no.props.children && !umAUm.has(children);
    emLista(children).forEach((v, k) => {
      const el = paraElemento(v);
      if (!el) return;
      if (pedeKey && el.key === null && el.type !== TEXTO && el.type !== LISTA) avisar("cada item de uma lista precisa de uma key");
      let chave = el.key === null ? `#${k}` : `$${el.key}`;
      if (usadas.has(chave)) {
        avisar(`há duas keys iguais: ${el.key}`);
        chave += `#${k}`;
      }
      usadas.add(chave);
      novos.push([chave, el]);
    });
    // Primeiro sai o que não está mais no pedido.
    const ficam = new Set(novos.filter(([chave, el]) => antigos.has(chave) && antigos.get(chave).type === el.type).map(([chave]) => chave));
    for (const [chave, f] of antigos) if (!ficam.has(chave)) sair(f, true);
    no.filhos = novos.map(([chave, el]) => {
      if (ficam.has(chave)) {
        const antigo = antigos.get(chave);
        atualizar(antigo, el);
        return antigo;
      }
      const novo = { type: el.type, chave, el, props: el.props, pai: no, filhos: [], hooks: [], le: new Set(), fundo: no.fundo + 1 };
      desenhar(novo, {});
      return novo;
    });
  }
  function atualizar(no, el) {
    const antes = no.props;
    const mesmo = no.el === el;
    no.el = el;
    if (!sujos.has(no) && (mesmo || (no.type?.[MEMO] && no.type.iguais(antes, el.props)))) return;
    no.props = el.props;
    if (no.type?.[CONTEXTO] && !Object.is(antes.value, el.props.value)) marcarLeitores(no, no.type);
    desenhar(no, antes);
  }
  function marcarLeitores(no, contexto) {
    for (const f of no.filhos) {
      if (f.le.has(contexto)) sujos.add(f);
      if (f.type?.[CONTEXTO] !== contexto) marcarLeitores(f, contexto);
    }
  }
  function desenhar(no, antes) {
    sujos.delete(no);
    const componente = no.type?.[MEMO] ?? no.type;
    if (typeof componente === "function") {
      let saida;
      let voltas = 0;
      do {
        if (voltas++ > 25) throw new Error("desenhos demais: o componente muda o próprio estado toda vez que é desenhado");
        no.repetir = false;
        [atual, posicao] = [no, 0];
        try {
          saida = componente(no.props);
          if (no.montado && posicao !== no.hooks.length) throw new Error("este componente chamou menos hooks do que da outra vez. Um hook não pode ficar dentro de um if");
        } finally {
          atual = null;
        }
      } while (no.repetir);
      no.montado = true;
      no.filhosDe = saida;
      casar(no, [saida]);
      for (const h of no.hooks) if (h.pendente) efeitos.push([no, h]);
      return;
    }
    if (no.type === TEXTO) {
      if (!no.dom) no.dom = documento.createTextNode(no.props.texto);
      else if (antes.texto !== no.props.texto) no.dom.nodeValue = no.props.texto;
      return;
    }
    if (typeof no.type === "string") {
      if (!no.dom) no.dom = documento.createElement(no.type);
      vestir(no, antes);
      casar(no, no.props.children);
      arrumar(no);
      if (no.valorDepois !== undefined && no.dom.value !== no.valorDepois) no.dom.value = no.valorDepois;
      if (no.props.ref && antes.ref !== no.props.ref) ligarRef(no.props.ref, no.dom);
      return;
    }
    if (no.type === FRAGMENTO || no.type === LISTA || no.type === RAIZ || no.type?.[CONTEXTO]) {
      casar(no, no.props.children);
      if (no.type === RAIZ) arrumar(no);
      return;
    }
    throw new Error("não sei desenhar isto. O componente foi exportado e importado com o nome certo?");
  }
  const RAIZ = Symbol("raiz");
  const ligarRef = (ref, dom) => (typeof ref === "function" ? ref(dom) : (ref.current = dom));
  const doms = (no) => no.filhos.flatMap((f) => (f.dom ? [f.dom] : doms(f)));
  // Põe os nós na ordem certa, mexendo só nos que estão fora do lugar.
  function arrumar(no) {
    doms(no).forEach((d, k) => {
      const ali = no.dom.childNodes[k] ?? null;
      if (ali !== d) no.dom.insertBefore(d, ali);
    });
  }
  function sair(no, tirar) {
    no.saiu = true;
    sujos.delete(no);
    for (const h of no.hooks) if (h.tipo === "efeito") efeitos.push([no, h]);
    if (no.dom && no.props.ref) ligarRef(no.props.ref, null);
    if (tirar && no.dom) {
      no.dom.parentNode?.removeChild(no.dom);
      tirar = false;
    }
    for (const f of no.filhos) sair(f, tirar);
  }

  // ---- A fila: várias mudanças seguidas viram um desenho só
  function sujar(no) {
    sujos.add(no);
    if (marcado) return;
    marcado = true;
    queueMicrotask(() => {
      try {
        descarregar();
      } catch {
        // já foi entregue a aoErro
      }
    });
  }
  const raizDe = (no) => (no.pai ? raizDe(no.pai) : no);
  function rodarEfeitos(antesDaTela) {
    const agora = efeitos.filter(([, h]) => h.antesDaTela === antesDaTela);
    efeitos = efeitos.filter(([, h]) => h.antesDaTela !== antesDaTela);
    // Todas as limpezas vêm antes de todos os efeitos novos.
    for (const [, h] of agora) {
      const { limpar } = h;
      h.limpar = undefined;
      limpar?.();
    }
    for (const [no, h] of agora) {
      if (no.saiu || !h.pendente) continue;
      h.pendente = false;
      const limpar = h.rodar();
      h.limpar = typeof limpar === "function" ? limpar : undefined;
    }
  }
  function descarregar() {
    marcado = false;
    let raiz;
    try {
      while (sujos.size || efeitos.length) {
        if (seguidas++ > 100) throw new Error("mudanças sem fim: um efeito muda o estado, que roda o efeito de novo. Confira a lista de dependências");
        while (sujos.size) {
          const no = [...sujos].reduce((a, b) => (b.fundo < a.fundo ? b : a));
          raiz = raizDe(no);
          desenhar(no, no.props);
          for (let p = no.pai; p; p = p.pai) if (p.dom) {
            arrumar(p);
            break;
          }
        }
        if (efeitos.length) raiz = raizDe(efeitos[0][0]);
        rodarEfeitos(true);
        if (!sujos.size) rodarEfeitos(false);
      }
    } catch (erro) {
      sujos.clear();
      efeitos = [];
      const { aoErro } = raiz ?? {};
      if (raiz) desmontar(raiz);
      aoErro?.(erro);
      throw erro;
    } finally {
      seguidas = 0;
    }
  }
  const desmontar = (raiz) => {
    const { filhos } = raiz;
    raiz.filhos = [];
    for (const f of filhos) sair(f, true);
    rodarEfeitos(true);
    rodarEfeitos(false);
  };
  const createRoot = (dom, { aoErro } = {}) => {
    const raiz = { type: RAIZ, dom, props: {}, filhos: [], hooks: [], le: new Set(), fundo: 0, aoErro };
    return {
      render(elemento) {
        raiz.props = { children: [elemento] };
        sujos.add(raiz);
        descarregar();
      },
      unmount: () => desmontar(raiz),
    };
  };
  const React = { createElement, Fragment: FRAGMENTO, createContext, memo, useState, useReducer, useRef, useMemo, useCallback, useContext, useEffect: efeito(false), useLayoutEffect, useImperativeHandle, useDebugValue };
  return { React, createRoot, descarregar, avisos };
};
