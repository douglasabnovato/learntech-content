// A janela que sobe devagar e cai depressa, e o cano dividido entre dois. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;

  // Dobra até o limiar e depois soma 1. Perda leve corta à metade. Perda grave volta a 1.
  function serra(rodadas, limiar, perdas) {
    let janela = 1;
    return Array.from({ length: rodadas }, (_, i) => {
      const foto = { janela, limiar, perda: perdas[i + 1] };
      if (foto.perda) {
        limiar = Math.max(2, Math.floor(janela / 2));
        janela = foto.perda === "grave" ? 1 : limiar;
      } else janela = janela < limiar ? Math.min(limiar, janela * 2) : janela + 1;
      return foto;
    });
  }
  const SERRA = serra(16, 8, { 8: "leve", 13: "grave" });

  function dividir(rodadas) {
    let [a, b] = [1, 40];
    for (let i = 0; i < rodadas; i++) [a, b] = a + b > 50 ? [a / 2, b / 2] : [a + 1, b + 1];
    return [a, b];
  }

  return motor({
    serra: {
      titulo: "Os dentes da serra",
      controle: "Ida e volta",
      legenda: "Linha cheia: a janela, em pacotes. Linha tracejada: o limiar.",
      valores: faixa(1, 16, 1),
      inicio: 1,
      mostrar: (n) => `Ida e volta ${n} de 16`,
      foto(n) {
        const { janela, limiar, perda } = SERRA[n - 1];
        const dobra = janela < limiar;
        return {
          texto:
            perda === "leve"
              ? "Confirmações repetidas: um pacote sumiu. A janela vai cair à metade."
              : perda === "grave"
                ? "O relógio tocou, e nada passa. A janela vai voltar a 1."
                : dobra
                  ? "Abaixo do limiar: a próxima dobra."
                  : "Do limiar em diante: a próxima soma 1.",
          conta: [
            perda === "leve"
              ? `${janela} ÷ 2 = ${janela / 2}`
              : perda === "grave"
                ? `limiar: ${janela} ÷ 2 = ${janela / 2}`
                : dobra
                  ? `${janela} × 2 = ${janela * 2}${janela * 2 > limiar ? `, e para em ${limiar}` : ""}`
                  : `${janela} + 1 = ${janela + 1}`,
          ],
          barras: [barra("Janela", janela, 12, String(janela)), barra("Limiar", limiar, 12, String(limiar))],
          ys: [janela, limiar],
        };
      },
    },
    dividir: {
      titulo: "Dois no mesmo cano",
      controle: "Rodadas",
      legenda: "Linha cheia: quem começou com 1. Linha tracejada: quem começou com 40. No cano cabem 50.",
      valores: faixa(0, 300, 10),
      inicio: 0,
      mostrar: (n) => `${n} rodadas`,
      foto(n) {
        const [a, b] = dividir(n);
        const distancia = b - a;
        return {
          texto:
            n === 0
              ? "Um começa quase sem nada, e o outro toma quase tudo."
              : distancia > 1
                ? "Somar mantém a distância. Cada corte a divide por dois."
                : "Ficaram quase iguais, e ninguém combinou nada.",
          conta: [`distância: ${numero(distancia, 2)}`],
          barras: [barra("Primeira", a, 50, numero(a, 1)), barra("Segunda", b, 50, numero(b, 1))],
          ys: [a, b],
        };
      },
    },
    conexoes: {
      titulo: "Quem abre mais, leva mais",
      controle: "Conexões do outro programa",
      legenda: "Sua parte do cano, em %, com uma conexão só.",
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 conexão" : `${n} conexões`),
      foto(n) {
        const sua = 100 / (n + 1);
        return {
          texto: n === 1 ? "Um para cada: metade e metade." : "A divisão é por conexão, e não por pessoa.",
          conta: [`1 ÷ (1 + ${n}) = ${numero(sua)}%`],
          barras: [barra("Você", sua, 100, `${numero(sua)}%`), barra("O outro", 100 - sua, 100, `${100 - Math.round(sua)}%`)],
          ys: [sua],
        };
      },
    },
    fila: {
      titulo: "A fila comprida",
      controle: "Bytes na fila do roteador",
      legenda: "Espera de quem entra no fim da fila, em milissegundos. A saída é de 8 megabits por segundo.",
      valores: faixa(0, 1000, 100),
      inicio: 0,
      mostrar: (n) => `${n} mil bytes`,
      foto(mil) {
        const espera = (mil * 1000 * 8) / 8000;
        return {
          texto:
            espera === 0
              ? "Sem fila, ninguém espera."
              : espera <= 200
                ? "Uma videochamada ainda aguenta."
                : "Nada se perdeu, e a conversa já ficou ruim para todos.",
          conta: [`${mil} mil × 8 ÷ 8 milhões = ${numero(espera / 1000, 1)} s`],
          barras: [barra("Espera", espera, 1000, `${numero(espera)} ms`)],
          ys: [espera],
        };
      },
    },
  });
})();
