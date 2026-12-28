// Quanto uma pesquisa pode errar: pelo acaso, pelo jeito de escolher e por quem não responde. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // A loja inventada do capítulo: 5.000 clientes; 35,9% querem comprar pela internet. Na página, 80,8%.
  const [TODOS, NA_PAGINA, CERTO, PAGINA] = [5000, 1319, 35.9, 80.8];
  // Metade da faixa em que caem 95 de cada 100 sorteios, em pontos.
  const acaso = (p, n, grupo) => 1.96 * Math.sqrt(((p * (100 - p)) / n) * ((grupo - n) / (grupo - 1)));
  const pontos = (n) => `${numero(n, 1)} ${n < 2 ? "ponto" : "pontos"}`;
  const tamanhos = [20, 40, 60, 80, 100, 150, 200, 250, 300, 400, 500, 600, 800, 1000, 1200];
  const mostrar = (v) => `${numero(v)} pessoas`;
  return motor({
    sorteio: {
      titulo: "Com sorteio",
      controle: "Pessoas sorteadas entre os 5.000 clientes",
      legenda: "Entre as duas linhas caem 95 de cada 100 sorteios. A linha cinza é o valor certo, 35,9%.",
      valores: tamanhos,
      inicio: 20,
      mostrar,
      foto(v) {
        const e = acaso(CERTO, v, TODOS);
        return {
          texto: `Quase todo sorteio fica entre ${numero(CERTO - e)}% e ${numero(CERTO + e)}%. ${v < 400 ? "Quatro vezes mais gente corta o erro pela metade." : "Daqui em diante, cada pessoa a mais ajuda menos."}`,
          conta: [`em 95 de cada 100 sorteios,`, `o acaso erra até ${pontos(e)}`],
          barras: [barra("Erro do acaso, até", e, 50, pontos(e)), barra("Erro da página", PAGINA - CERTO, 50, pontos(PAGINA - CERTO))],
          // Distância até o valor certo: assim, a linha cinza do zero é ele.
          ys: [e, -e],
        };
      },
    },
    pagina: {
      titulo: "Só na página da loja",
      controle: "Respostas de quem segue a página",
      legenda: "As linhas se fecham em torno de 80,8%, longe da linha cinza, que é o valor certo: 35,9%.",
      valores: tamanhos,
      inicio: 20,
      mostrar,
      foto(v) {
        const e = acaso(PAGINA, v, NA_PAGINA);
        return {
          texto: `A pesquisa daria entre ${numero(PAGINA - e)}% e ${numero(PAGINA + e)}%. Mais respostas só dão mais certeza do número errado.`,
          conta: [`na página: ${numero(PAGINA, 1)}% querem`, `na loja toda: ${numero(CERTO, 1)}%`],
          barras: [barra("Erro do acaso, até", e, 50, pontos(e)), barra("Erro de escolha", PAGINA - CERTO, 50, pontos(PAGINA - CERTO))],
          ys: [PAGINA + e - CERTO, PAGINA - e - CERTO],
        };
      },
    },
    recusa: {
      titulo: "Quem não respondeu",
      controle: "Pessoas que responderam, de 200 sorteadas",
      legenda: "Linha cheia: o que a pesquisa mostra. Linha tracejada: as 200 juntas.",
      valores: faixa(20, 200, 10),
      inicio: 60,
      mostrar: (v) => `${v} de 200 responderam`,
      foto(v) {
        const certo = (60 * v + 30 * (200 - v)) / 200;
        return {
          texto: v === 200 ? "Todas responderam. A pesquisa mostra o valor certo das 200." : `A pesquisa mostra 60%. Mas quem calou pensa diferente: nas 200, o certo é ${numero(certo, 1)}%.`,
          conta: [`responderam: 60% de ${v} = ${numero(0.6 * v)}`, `calaram: 30% de ${200 - v} = ${numero(0.3 * (200 - v))}`],
          barras: [barra("Na pesquisa", 60, 100, "60%"), barra("As 200 juntas", certo, 100, `${numero(certo, 1)}%`)],
          ys: [60, certo],
        };
      },
    },
  });
})();
