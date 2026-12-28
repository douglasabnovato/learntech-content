// A busca pelo meio, a beirada das faixas e o preço de entrar no meio. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Abre no meio e joga metade fora. "depois" põe o valor à direita dos iguais.
  const abrir = (lista, x, depois) => {
    let [a, b] = [0, lista.length];
    while (a < b) {
      const meio = Math.floor((a + b) / 2);
      if (depois ? x < lista[meio] : x <= lista[meio]) b = meio;
      else a = meio + 1;
    }
    return a;
  };
  const LIMITES = [1, 4, 12, 24];
  const PRECOS = [5, 12, 20, 30];
  const CHEGADAS = [605, 610, 642, 700, 700, 731, 815];
  const relogio = (h) => `${Math.floor(h / 100)}h${String(h % 100).padStart(2, "0")}`;
  return motor({
    preco: {
      titulo: "Cinco horas custam?",
      controle: "Horas no armário",
      legenda: "Reais. Linha cheia: com bisect_left, a certa. Tracejada: com bisect_right. Em zero: fora da tabela.",
      valores: faixa(1, 25, 1),
      inicio: 5,
      mostrar: (v) => `${v} ${v === 1 ? "hora" : "horas"}`,
      foto(v) {
        const [certa, outra] = [abrir(LIMITES, v, false), abrir(LIMITES, v, true)];
        const preco = (p) => PRECOS[p] ?? 0;
        const diz = (p) => (p < 4 ? `R$ ${PRECOS[p]}` : "balcão");
        return { texto: v > 24 ? "Depois da última faixa não há preço. As duas mandam falar no balcão." : v === 24 ? "Na última borda, a função errada diz que não há preço, e manda falar no balcão." : certa !== outra ? "Bem na borda: “até” inclui este valor, e a função errada cobra a faixa de cima." : "Fora da borda, as duas concordam. Este teste não acharia o erro.", conta: [`limites 1, 4, 12, 24: posição ${certa}`, `com a outra função: posição ${outra}`], barras: [barra("Certo", preco(certa), 30, diz(certa)), barra("Trocado", preco(outra), 30, diz(outra))], ys: [preco(certa), preco(outra)] };
      },
    },
    sobra: {
      titulo: "Jogar metade fora",
      controle: "Olhadas até agora",
      legenda: "Itens que ainda podem ser o certo. Cheia: pelo meio. Tracejada: um por um.",
      valores: faixa(0, 20, 1),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "olhada" : "olhadas"}`,
      foto(v) {
        const [meio, um] = [Math.floor(2 ** 20 / 2 ** v), 2 ** 20 - v];
        return { texto: v === 0 ? "Pouco mais de um milhão de etiquetas em ordem. Falta achar uma." : v < 10 ? "Cada olhada no meio elimina metade do que restava." : v < 20 ? "De mais de um milhão, restam 1.024 ou menos. Um por um, quase nada mudou." : "Sobrou uma. Um por um, ainda faltaria mais de um milhão.", conta: [`1.048.576 ÷ 2^${v} = ${numero(meio, 0)}`].map(inteira), barras: [barra("Pelo meio", meio, 2 ** 20, numero(meio, 0)), barra("Um por um", um, 2 ** 20, numero(um, 0))], ys: [meio, um] };
      },
    },
    entre: {
      titulo: "Quantos chegaram até?",
      controle: "Até que hora, contando desde 6h10",
      legenda: "Chegadas. Linha cheia: incluindo a hora escolhida. Tracejada: sem incluir.",
      valores: [610, 620, 642, 650, 700, 710, 731, 800, 815],
      inicio: 700,
      mostrar: (v) => `Até ${relogio(v)}`,
      foto(v) {
        const de = abrir(CHEGADAS, 610, false);
        const [com, sem] = [abrir(CHEGADAS, v, true) - de, abrir(CHEGADAS, v, false) - de];
        return { texto: com - sem === 2 ? "Duas pessoas chegaram às 7h em ponto. Incluir ou não muda a conta em duas." : com - sem === 1 ? "Uma chegada bem nessa hora: as duas contas diferem em uma." : "Ninguém chegou nessa hora exata. As duas contas concordam.", conta: [`incluindo: ${com + de} − ${de} = ${com}`, `sem incluir: ${sem + de} − ${de} = ${sem}`].map(inteira), barras: [barra("Incluindo", com, 6, String(com)), barra("Sem", sem, 6, String(sem))], ys: [com, sem] };
      },
    },
    empurrar: {
      titulo: "Achar é fácil, entrar não",
      controle: "Posição onde o novo item cabe",
      legenda: "Numa lista em ordem, com mil itens. Cheia: os empurrados. Tracejada: olhadas.",
      valores: faixa(0, 1000, 100),
      inicio: 500,
      mostrar: (v) => `Posição ${numero(v, 0)}`,
      foto(v) {
        const empurra = 1000 - v;
        return { texto: v === 0 ? "Cabe no começo: achou depressa, e os mil andaram uma casa." : v === 1000 ? "Cabe no fim: ninguém anda. É o melhor caso." : "Achar o lugar pede dez olhadas, no máximo. O resto do custo é empurrar.", conta: [`1.000 − ${numero(v, 0)} = ${numero(empurra, 0)} empurrados`, "olhadas: no máximo 10"].map(inteira), barras: [barra("Empurra", empurra, 1000, numero(empurra, 0)), barra("Olhadas", 10, 1000, "10")], ys: [empurra, 10] };
      },
    },
  });
})();
