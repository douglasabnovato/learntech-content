// O clique repetido numa tela muda, a ordem dos consertos, os três nomes e as listas de quem inspeciona. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    muda: {
      titulo: "Oito segundos sem resposta",
      codigo: ["clicou: o pedido segue", "a tela mostra que recebeu?", "resposta depois de 8 segundos"],
      rodar(foto) {
        const DEMORA = 8;
        const cena = (avisa) => { const cliques = []; const criados = () => (avisa ? Math.min(1, cliques.length) : cliques.length); return (linha, texto, t, clica) => { if (clica) cliques.push(t); const chegou = cliques.length > 0 && t >= cliques[0] + DEMORA; foto(linha, texto, [{ nome: "A tela", itens: [item("botão", avisa && cliques.length && !chegou ? "desligado" : "ligado", clica ? "atual" : ""), item("aviso", chegou ? "enviado" : avisa && cliques.length ? "enviando…" : "nada", "")] }], [conta("Segundos", t), conta("Pedidos criados", criados())]); }; };
        const a = cena(false);
        a(0, "A pessoa clica em Processar. O servidor leva 8 segundos, e a tela não muda. O que ela vai fazer?", 0, true);
        a(1, "Passaram 4 segundos, e nada mudou. Ela clica de novo: outro pedido sai.", 4, true);
        a(2, "A resposta chega. Há dois pedidos da mesma viagem.", 8, false);
        const b = cena(true);
        b(1, "Outra tela: no clique, o botão desliga e aparece “enviando”.", 0, true);
        b(1, "Aos 4 segundos, ela sabe o que está acontecendo. E o botão não aceita outro clique.", 4, false);
        b(2, "Um pedido só. O servidor continua lento; a dúvida é que sumiu.", 8, false);
      },
    },
    ordem: {
      titulo: "Por onde começar?",
      codigo: ["dar a gravidade, de 1 a 4", "pôr em ordem", "consertar 3 e 4 primeiro"],
      rodar(foto) {
        const DEFEITOS = [["título SV-02", 1], ["botão Processar", 2], ["C.C. sem ajuda", 3], ["Limpar ao lado", 3], ["8 segundos muda", 4]];
        const ver = (linha, texto, lista, sabe, primeiros = false) => foto(linha, texto, [{ nome: "Defeitos", itens: lista.map(([nome, g]) => item(nome, sabe ? `gravidade ${g}` : "?", primeiros && g >= 3 ? "atual" : "")) }], [conta("Para consertar já", primeiros ? lista.filter((d) => d[1] >= 3).length : "…")]);
        ver(0, "Cinco defeitos, na ordem em que saltam à vista. Qual você conserta primeiro?", DEFEITOS, false);
        ver(0, "Com a gravidade: o título, que todos notam, vale 1.", DEFEITOS, true);
        const emOrdem = [...DEFEITOS].sort((a, b) => b[1] - a[1]);
        ver(1, "Em ordem, o último vira o primeiro: a tela muda, que cria pedido em dobro.", emOrdem, true);
        ver(2, "Três para já. O título feio espera.", emOrdem, true, true);
      },
    },
    nomes: {
      titulo: "Três nomes, uma coisa",
      codigo: ["que nome cada lugar usa?", "nomes diferentes = dúvidas", "um nome só"],
      rodar(foto) {
        const usa = { menu: "Cliente", tela: "Conta", "e-mail": "Titular" };
        const ver = (linha, texto, mudou = [], sabe = true) => foto(linha, texto, [{ nome: "O nome em cada lugar", itens: Object.entries(usa).map(([onde, nome]) => item(onde, nome, mudou.includes(onde) ? "atual" : "")) }], [conta("Nomes diferentes", sabe ? new Set(Object.values(usa)).size : "…")]);
        ver(0, "O mesmo cadastro aparece em três lugares. A pessoa sabe que é a mesma coisa?", [], false);
        ver(1, "Três nomes: pode achar que são três cadastros. Falhou a pergunta 4.");
        usa.tela = usa.menu;
        ver(2, "A tela passa a dizer Cliente. Faltou algum lugar?", ["tela"]);
        usa["e-mail"] = usa.menu;
        ver(2, "O e-mail também. Um nome só, em toda parte.", ["e-mail"]);
      },
    },
    listas: {
      titulo: "Juntar as listas",
      codigo: ["cada pessoa inspeciona sozinha", "junta o que é diferente", "o que só uma viu"],
      rodar(foto) {
        const LISTAS = { Ana: [1, 3, 5, 6], Beto: [2, 3, 6, 8], Caio: [3, 7] };
        const TODOS = [1, 2, 3, 4, 5, 6, 7, 8];
        const ver = (linha, texto, quem, novos = []) => { const vezes = (d) => quem.filter((q) => LISTAS[q].includes(d)).length; foto(linha, texto, [{ nome: "Defeitos da tela", itens: TODOS.map((d) => item(`${d}`, ["ninguém", "uma pessoa", "duas", "três"][vezes(d)], novos.includes(d) ? "atual" : "")) }], [conta("Achados", `${TODOS.filter((d) => vezes(d) > 0).length} de ${TODOS.length}`)]); };
        ver(0, "Uma tela inventada, com 8 defeitos. Três pessoas vão olhar, cada uma sozinha. Acham todos?", []);
        ver(0, "Ana achou 4. Parece uma boa lista.", ["Ana"], LISTAS.Ana);
        ver(1, "Beto também achou 4, e dois eram outros. Juntos, 6.", ["Ana", "Beto"], [2, 8]);
        ver(1, "Caio achou só 2. Mas um deles ninguém tinha visto.", ["Ana", "Beto", "Caio"], [7]);
        ver(2, "Sete de oito. O 4 ninguém viu: para esse, só o teste com gente.", ["Ana", "Beto", "Caio"], [4]);
      },
    },
  });
})();
