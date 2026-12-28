// O caminho mais longo das sete tarefas: telas, banco, cartaz e quantas pessoas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const tarefas = (mudou) => ({ conversar: [2, []], desenhar: [3, ["conversar"]], banco: [4, ["desenhar"]], telas: [6, ["desenhar"]], testar: [3, ["banco", "telas"]], cartaz: [2, ["conversar"]], abrir: [1, ["testar", "cartaz"]], ...mudou });
  const fim = (t, nome) => t[nome][0] + Math.max(0, ...t[nome][1].map((n) => fim(t, n)));
  const soma = (t) => Object.values(t).reduce((s, [dias]) => s + dias, 0);
  // Dia a dia: quem está livre pega a tarefa liberada que tem mais trabalho depois dela.
  const comGente = (t, pessoas) => {
    const depois = (nome) => t[nome][0] + Math.max(0, ...Object.keys(t).filter((n) => t[n][1].includes(nome)).map(depois));
    const falta = Object.fromEntries(Object.entries(t).map(([n, [dias]]) => [n, dias]));
    let fazendo = [];
    let dia = 0;
    while (Object.values(falta).some((d) => d > 0)) {
      const livres = Object.keys(t).filter((n) => falta[n] > 0 && !fazendo.includes(n) && t[n][1].every((e) => falta[e] === 0));
      livres.sort((a, b) => depois(b) - depois(a));
      while (fazendo.length < pessoas && livres.length) fazendo.push(livres.shift());
      for (const n of fazendo) falta[n] -= 1;
      fazendo = fazendo.filter((n) => falta[n] > 0);
      dia += 1;
    }
    return dia;
  };
  const cena = (nome, titulo, controle, valores, inicio, texto, conta, legenda = "Dias. Linha cheia: o prazo. Tracejada: a soma de todas as tarefas.") => ({
    titulo,
    controle,
    legenda,
    valores,
    inicio,
    mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"}`,
    foto(v) {
      const base = tarefas({});
      const t = tarefas({ [nome]: [v, base[nome][1]] });
      const prazo = fim(t, "abrir");
      return { texto: texto(v), conta: conta(v, prazo).map(inteira), barras: [barra("Prazo", prazo, 36, String(prazo)), barra("Soma", soma(t), 36, String(soma(t)))], ys: [prazo, soma(t)] };
    },
  });
  return motor({
    telas: cena("telas", "As telas demoram mais", "Dias para fazer as telas", faixa(1, 12, 1), 6, (v) => (v < 4 ? "O banco virou o mais longo. Encurtar as telas já não adianta nada." : v === 4 ? "Empate com o banco: os dois caminhos têm o mesmo tamanho." : "As telas estão no caminho mais longo: cada dia aqui é um dia no prazo."), (v, prazo) => [`o maior entre telas ${v} e banco 4: ${Math.max(v, 4)}`, `2 + 3 + ${Math.max(v, 4)} + 3 + 1 = ${prazo}`]),
    banco: cena("banco", "O banco atrasa", "Dias para montar o banco", faixa(1, 12, 1), 4, (v) => (v < 6 ? `O banco tem folga de ${6 - v} ${v === 5 ? "dia" : "dias"}: pode atrasar isso sem mexer no prazo.` : v === 6 ? "A folga acabou. Mais um dia, e o prazo sente." : "Passou da folga. Agora é o banco que manda no prazo."), (v, prazo) => [`o maior entre telas 6 e banco ${v}: ${Math.max(6, v)}`, `2 + 3 + ${Math.max(6, v)} + 3 + 1 = ${prazo}`]),
    cartaz: cena("cartaz", "O cartaz sem pressa", "Dias para imprimir o cartaz", faixa(1, 16, 1), 2, (v) => (v < 12 ? `O cartaz só é preciso no fim do dia 14. Folga de ${12 - v} ${v === 11 ? "dia" : "dias"}.` : v === 12 ? "Chegou no limite: o cartaz fica pronto junto com os testes." : "Até um cartaz atrasa o projeto, se demorar bastante."), (v, prazo) => [`cartaz pronto no dia 2 + ${v} = ${2 + v}`, `o maior entre 14 e ${2 + v}, mais 1 = ${prazo}`], "Dias, com uma pessoa só para o cartaz. Cheia: o prazo. Tracejada: a soma."),
    pessoas: {
      titulo: "Quantas pessoas?",
      controle: "Pessoas trabalhando",
      legenda: "Dias até abrir. Linha cheia: com essa gente. Tracejada: o caminho mais longo.",
      valores: [1, 2, 3, 4],
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "pessoa" : "pessoas"}`,
      foto(v) {
        const t = tarefas({});
        const dias = comGente(t, v);
        return {
          texto: v === 1 ? "Sozinha, a Rita faz uma tarefa por vez: o prazo é a soma." : v === 2 ? "Uma desenha enquanto a outra cuida do cartaz. Depois, telas e banco juntos." : "Mais gente não encurta o caminho mais longo. Alguém fica esperando.",
          conta: [v === 1 ? `soma das tarefas = ${numero(soma(t))}` : `caminho mais longo = ${fim(t, "abrir")}`].map(inteira),
          barras: [barra("Prazo", dias, 21, String(dias)), barra("O mais curto", fim(t, "abrir"), 21, String(fim(t, "abrir")))],
          ys: [dias, fim(t, "abrir")],
        };
      },
    },
  });
})();
