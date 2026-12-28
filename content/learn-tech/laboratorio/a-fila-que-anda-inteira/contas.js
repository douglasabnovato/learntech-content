// Quantos andam quando alguém sai, e quantas cópias custa crescer. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Conta, item por item, as cópias e os lugares vagos no fim.
  const crescer = (n, regra) => {
    let [lugares, copias] = [1, 0];
    for (let usados = 0; usados < n; usados++)
      if (usados === lugares) {
        copias += usados;
        lugares = regra(lugares);
      }
    return { copias, vagos: Math.max(0, lugares - n) };
  };
  return motor({
    frente: {
      titulo: "Atender pela frente",
      controle: "Pessoas na fila",
      legenda: "Passos até esvaziar. Linha cheia: tirando da frente. Tracejada: uma saída por pessoa.",
      valores: faixa(10, 200, 10),
      inicio: 50,
      mostrar: (v) => `${v} pessoas`,
      foto(v) {
        const passos = (v * (v - 1)) / 2;
        return { texto: v <= 50 ? "Ninguém nota a demora. Dobre a fila e compare os passos." : v < 200 ? "A linha não sobe reta: quem chega anda uma casa por cada pessoa que estava à frente." : "Dobrou de 100 para 200, e os passos ficaram cerca de quatro vezes maiores.", conta: [`${v} × ${v - 1} ÷ 2 = ${numero(passos, 0)}`].map(inteira), barras: [barra("Passos", passos, 19900, numero(passos, 0)), barra("Saídas", v, 19900, String(v))], ys: [passos, v] };
      },
    },
    onde: {
      titulo: "De onde você tira?",
      controle: "Posição de quem sai",
      legenda: "Quantos mudam de lugar, numa lista de 20. Cheia: ao tirar. Tracejada: ao pôr ali.",
      valores: faixa(0, 19, 1),
      inicio: 0,
      mostrar: (v) => `Posição ${v}`,
      foto(v) {
        const [tirar, por] = [19 - v, 20 - v];
        return { texto: v === 0 ? "O primeiro saiu, e os outros 19 andaram uma casa." : v === 19 ? "O último saiu, e ninguém andou. O fim da lista é barato." : "Só anda quem estava atrás. Quem está na frente não se mexe.", conta: [`tirar: 20 − 1 − ${v} = ${tirar}`, `pôr: 20 − ${v} = ${por}`].map(inteira), barras: [barra("Tirar", tirar, 20, String(tirar)), barra("Pôr", por, 20, String(por))], ys: [tirar, por] };
      },
    },
    crescer: {
      titulo: "Quando acaba o lugar",
      controle: "Itens colocados no fim",
      legenda: "Itens copiados. Linha cheia: um lugar a mais por vez. Tracejada: dobrando.",
      valores: faixa(100, 1000, 100),
      inicio: 100,
      mostrar: (v) => `${numero(v, 0)} itens`,
      foto(v) {
        const [um, dobro] = [crescer(v, (c) => c + 1).copias, crescer(v, (c) => c * 2).copias];
        return { texto: v < 500 ? "De um em um, cada item novo faz todos mudarem de fileira." : v < 1000 ? "Dobrando, as mudanças são raras. Um item em muitos paga a conta." : "Quase 500 mil cópias contra 1.023. O segredo é crescer em proporção.", conta: [`um a um: ${v} × ${v - 1} ÷ 2 = ${numero(um, 0)}`, `dobrando: 1 + 2 + 4 + … = ${numero(dobro, 0)}`].map(inteira), barras: [barra("Um a um", um, 499500, numero(um, 0)), barra("Dobrando", dobro, 499500, numero(dobro, 0))], ys: [um, dobro] };
      },
    },
    folga: {
      titulo: "Quanta folga deixar?",
      controle: "Quanto a fileira cresce por vez",
      legenda: "Para mil itens. Linha cheia: cópias por item. Tracejada: lugares vagos por item.",
      valores: faixa(10, 100, 10),
      inicio: 10,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const r = crescer(1000, (c) => Math.max(c + 1, Math.ceil((c * (100 + v)) / 100)));
        const porItem = r.copias / 1000;
        return { texto: v < 50 ? "Folga pequena: copia mais vezes. Mesmo assim, está longe das quase 500 cópias por item." : v < 100 ? "Em geral, mais folga, menos cópia. Mas depende de onde a última troca caiu." : "Dobrando, cerca de uma cópia por item. Em troca, pode sobrar quase metade vazia.", conta: [`${numero(r.copias, 0)} cópias ÷ 1.000 ≈ ${numero(porItem, 1)}`, `lugares vagos no fim: ${r.vagos}`].map(inteira), barras: [barra("Cópias", porItem, 12, numero(porItem, 1)), barra("Vagos", r.vagos, 1000, String(r.vagos))], ys: [porItem, r.vagos / 1000] };
      },
    },
  });
})();
