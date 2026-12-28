// A busca da fronteira, olhada por olhada, e o preço de não jogar nada fora. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const PRATELEIRA = [3, 10, 10, 25, 60, 88, 91, 91, 120, 200];
  const olhadas = (n) => `${numero(n)} ${n === 1 ? "olhada" : "olhadas"}`;
  const caixas = (n) => `${numero(n)} ${n === 1 ? "caixa" : "caixas"}`;

  function primeiraQueServe(quantas, serve) {
    let ini = 0;
    let fim = quantas;
    const vistas = [];
    while (ini < fim) {
      const meio = Math.floor((ini + fim) / 2);
      const sim = serve(meio);
      vistas.push({ meio, sim });
      if (sim) fim = meio;
      else ini = meio + 1;
    }
    return { posicao: ini, vistas };
  }
  // O caso que mais custa, medido em cada fronteira possível quando são poucas, e nas pontas quando são muitas.
  function pior(n) {
    const alvos = n <= 1024 ? faixa(0, n, 1) : [0, 1, Math.floor(n / 3), n - 1, n];
    return Math.max(...alvos.map((alvo) => primeiraQueServe(n, (i) => i >= alvo).vistas.length));
  }
  function nosDois(ini, fim) {
    if (ini === fim) return 1;
    const meio = Math.floor((ini + fim) / 2);
    return 1 + nosDois(ini, meio) + nosDois(meio + 1, fim);
  }
  const dobrando = (de, vezes) => Array.from({ length: vezes }, (_, i) => de * 2 ** i);

  return motor({
    fronteira: {
      titulo: "Ache a fronteira",
      controle: "Prazo mínimo até vencer",
      legenda: "Linha cheia: olhadas pela metade, sempre 3 ou 4. Linha tracejada: olhando uma a uma.",
      valores: faixa(0, 210, 10),
      inicio: 90,
      mostrar: (v) => `${v} dias`,
      foto(v) {
        const { posicao, vistas } = primeiraQueServe(PRATELEIRA.length, (i) => PRATELEIRA[i] >= v);
        const umaAUma = Math.min(posicao + 1, PRATELEIRA.length);
        const linhas = vistas.map(({ meio, sim }, i) => `${i + 1}ª: posição ${meio}, ${PRATELEIRA[meio]} dias, ${sim ? "serve" : "não serve"}`);
        while (linhas.length < 4) linhas.push("pronto: não falta olhar nada");
        return {
          texto: posicao < PRATELEIRA.length ? `A resposta é a posição ${posicao}, que vence em ${PRATELEIRA[posicao]} dias. Foram ${olhadas(vistas.length)}.` : `Nenhuma serve. A resposta é 10, uma casa depois da última. Foram ${olhadas(vistas.length)}.`,
          conta: linhas,
          barras: [barra("Pela metade", vistas.length, 10, olhadas(vistas.length)), barra("Uma a uma", umaAUma, 10, olhadas(umaAUma))],
          ys: [vistas.length, umaAUma],
        };
      },
    },
    tamanho: {
      titulo: "A prateleira que dobra",
      controle: "Caixas na prateleira, dobrando a cada passo",
      legenda: "Linha cheia: olhadas no pior caso. A cada dobra, vem só uma a mais.",
      valores: dobrando(1, 21),
      inicio: 16,
      mostrar: caixas,
      foto(v) {
        const n = pior(v);
        return {
          texto: `No pior caso, ${n === 1 ? "basta 1 olhada" : `bastam ${n} olhadas`}. Uma a uma, seriam até ${numero(v)}.`,
          conta: [`metade de ${numero(v)}, metade da metade…`, `até não sobrar nada: ${olhadas(n)}`],
          barras: [barra("Pela metade", n, 21, olhadas(n))],
          ys: [n],
        };
      },
    },
    ladosDois: {
      titulo: "Dividir sem jogar fora",
      controle: "Caixas na prateleira, dobrando a cada passo",
      legenda: "Linha cheia: olhando os dois lados. Linha tracejada: uma a uma.",
      valores: dobrando(1, 11),
      inicio: 16,
      mostrar: caixas,
      foto(v) {
        const n = nosDois(0, v - 1);
        return {
          texto: n > v ? `Cortar ao meio e olhar os dois lados dá ${numero(n)} chamadas: pior do que ver uma a uma.` : "Com uma caixa só, não há o que cortar. Todos os jeitos empatam.",
          conta: [`os dois lados: ${numero(n)}`, `uma a uma: ${numero(v)}`, `jogando metade fora: ${numero(pior(v))}`],
          barras: [barra("Os dois lados", n, 2047, `${numero(n)} ${n === 1 ? "chamada" : "chamadas"}`), barra("Uma a uma", v, 2047, olhadas(v)), barra("Jogando metade fora", pior(v), 2047, olhadas(pior(v)))],
          ys: [n, v],
        };
      },
    },
  });
})();
