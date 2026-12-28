// O corte no meio do código e as três regras de aprovação, visitadas em todas as ordens. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  const escapar = (t) => t.replace(/[&<>"']/g, (c) => TROCAS[c]);
  const vale = (html) => /^(?:[^&<>]|&(?:amp|lt|gt|quot|#39);)*$/.test(html);

  // O mesmo modelo do capítulo: um estado, as ações possíveis e a busca pela ordem mais curta que quebra a regra.
  const acoes = (regra) => ({
    "Dalva abre": (e) => ({ ...e, visto: e.texto, lidos: e.lidos.includes(e.texto) ? e.lidos : e.lidos + e.texto }),
    "Dalva aprova": (e) => (e.visto ? { ...e, ok: regra === "versao" ? e.visto : "sim" } : null),
    "ouvinte corrige": (e) => (e.texto === "A" ? { ...e, texto: "B", ok: regra === "nada" ? e.ok : "" } : null),
    "vai ao ar": (e) => ((regra === "versao" ? e.ok === e.texto : e.ok) ? { ...e, noAr: e.texto } : null),
  });
  const INICIO = { texto: "A", visto: "", lidos: "", ok: "", noAr: "" };
  function procurar(regra) {
    const vistos = new Set([JSON.stringify(INICIO)]);
    const fila = [[INICIO, []]];
    while (fila.length) {
      const [estado, passos] = fila.shift();
      if (estado.noAr && !estado.lidos.includes(estado.noAr)) return { passos, estados: vistos.size };
      for (const [nome, acao] of Object.entries(acoes(regra))) {
        const novo = acao(estado);
        if (novo && !vistos.has(JSON.stringify(novo))) { vistos.add(JSON.stringify(novo)); fila.push([novo, [...passos, nome]]); }
      }
    }
    return { passos: null, estados: vistos.size };
  }
  const CODIGO = ["Dalva abre: lê o texto de agora", "Dalva aprova", "o ouvinte corrige", "vai ao ar"];
  const LINHA = { "Dalva abre": 0, "Dalva aprova": 1, "ouvinte corrige": 2, "vai ao ar": 3 };
  // Refaz, passo a passo, uma ordem de ações.
  const contar = (foto, regra, ordem, abertura, frases) => {
    let e = INICIO;
    const mostrar = (linha, texto, final = false) => foto(linha, texto, [
      { nome: "O recado", itens: [item("texto agora", e.texto, linha === 2 && !final ? "atual" : ""), item("a Dalva leu", e.lidos ? [...e.lidos].join(" e ") : "nada", linha === 0 && e.visto && !final ? "atual" : "")] },
      { nome: "A decisão", itens: [item("aprovado", e.ok === "sim" ? "sim" : e.ok ? `só a ${e.ok}` : "não", linha === 1 ? "atual" : ""), item("no ar", e.noAr || "nada", e.noAr ? (e.lidos.includes(e.noAr) ? "pronto" : "marcado") : "")] },
    ], [conta("Só vai ao ar o que ela leu?", e.noAr && !e.lidos.includes(e.noAr) ? "não" : "sim")]);
    mostrar(0, abertura);
    ordem.forEach((acao, i) => {
      const novo = acoes(regra)[acao](e);
      if (novo) e = novo;
      mostrar(LINHA[acao], frases[i]);
    });
  };
  return motor({
    corte: {
      titulo: "O corte no lugar errado",
      codigo: ["escapa e depois corta em 20", "ou corta em 20 e depois escapa", "sobrou código pela metade?"],
      rodar(foto) {
        const ver = (linha, texto, veio, saiu) => foto(linha, texto, [{ nome: "O recado que chegou", itens: [item(veio)] }, { nome: "O que foi para a página", itens: saiu === null ? [] : [item(saiu, "", linha === 2 ? (vale(saiu) ? "pronto" : "marcado") : "atual")] }], []);
        const antes = (t) => escapar(t).slice(0, 20);
        const certo = (t) => escapar(t.slice(0, 20));
        ver(0, "A página mostra só o começo do recado, já escapado. A regra que vale sempre: nenhum código pela metade.", "bom dia", null);
        ver(2, "Com “bom dia”, tudo certo. Com “oi” e “parabéns” também: os testes educados passam.", "bom dia", antes("bom dia"));
        ver(0, "Uma criança bate no teclado: um apóstrofo, um & e duas aspas. Cada sinal vira um código comprido.", "'&\"\"", antes("'&\"\""));
        ver(2, "O corte caiu no meio do último código, e a página ficou com um pedaço solto.", "'&\"\"", antes("'&\"\""));
        ver(1, "Trocando a ordem, corta-se o recado, e não o código.", "'&\"\"", certo("'&\"\""));
        ver(2, "Nenhum código pela metade. A menor entrada que quebrou vira um teste, para sempre.", "'&\"\"", certo("'&\"\""));
      },
    },
    nada: {
      titulo: "1ª regra: aprovou, valeu",
      codigo: CODIGO,
      rodar(foto) {
        contar(foto, "nada", procurar("nada").passos, "A regra: só vai ao ar o texto que a Dalva leu. O programa tenta todas as ordens. Esta é uma das mais curtas que quebram.", ["A Dalva abre e lê o texto A.", "Aprova. Até aqui, tudo bem.", "O ouvinte corrige, e o texto vira B. A aprovação continua valendo.", "Vai ao ar o B, que ela nunca leu."]);
      },
    },
    limpar: {
      titulo: "2ª: corrigiu, desaprova",
      codigo: CODIGO,
      rodar(foto) {
        contar(foto, "limpar", procurar("limpar").passos, "O conserto óbvio: cada correção apaga a aprovação. O programa tenta todas as ordens de novo, e acha outra.", ["A Dalva abre e lê o texto A.", "Antes de ela aprovar, o ouvinte corrige. Agora é B, e a tela dela ainda mostra o A.", "Ela aprova, pensando no A.", "Vai ao ar o B. Quase ninguém pensaria em testar esta ordem."]);
      },
    },
    versao: {
      titulo: "3ª: aprova uma versão",
      codigo: CODIGO,
      rodar(foto) {
        const { estados } = procurar("versao");
        contar(foto, "versao", ["Dalva abre", "ouvinte corrige", "Dalva aprova", "vai ao ar", "Dalva abre", "Dalva aprova", "vai ao ar"], "Agora ela aprova uma versão, e só essa versão vai ao ar. A mesma ordem de antes:", ["A Dalva abre e lê o texto A.", "O ouvinte corrige: o texto vira B.", "Ela aprova. Mas a aprovação é só da versão A.", "O texto de agora é B: não vai ao ar.", "Ela abre de novo e lê o B.", "Aprova a versão B.", `Vai ao ar o que ela leu. O programa visitou os ${estados} estados deste modelo, e nenhum quebra a regra.`]);
      },
    },
  });
})();
