// Colunas que cabem, letra maior, cartão numa tela estreita e a página que pula. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const px = (n) => `${numero(n)} px`;
  const colunas = (area, rem) => Math.max(1, Math.floor((area + rem) / (17 * rem)));
  return motor({
    colunas: {
      titulo: "Quantos cartões cabem?",
      controle: "Largura da área dos avisos",
      legenda: "Largura de cada cartão, em px. Tracejada: o mínimo de 256 px (16rem), se couber.",
      valores: faixa(200, 1360, 40),
      inicio: 200,
      mostrar: px,
      foto(v) {
        const n = colunas(v, 16);
        const largura = (v - 16 * (n - 1)) / n;
        return {
          texto: v < 256 ? "A área é menor que o mínimo. Fica uma coluna, do tamanho da área." : n === 1 ? "Ainda não cabem dois. O cartão cresce até caber outro." : `Cabem ${n} por linha. O que sobra é dividido entre eles, e nenhuma condição foi escrita.`,
          conta: [`(${numero(v)} + 16) ÷ 272 ${Number.isInteger((v + 16) / 272) ? "=" : "≈"} ${numero((v + 16) / 272, 2)}`, n === 1 ? `1 coluna de ${px(v)}` : `(${numero(v)} − ${16 * (n - 1)}) ÷ ${n} ${Number.isInteger(largura) ? "=" : "≈"} ${px(largura)}`].map(inteira),
          barras: [barra("Colunas", n, 5, String(n)), barra("Cada cartão", largura, 528, px(largura))],
          ys: [largura, 256],
        };
      },
    },
    letra: {
      titulo: "E se a letra crescer?",
      controle: "Tamanho da letra escolhido pela pessoa",
      legenda: "Colunas numa área de 1.000 px. O mínimo está em rem, e o rem cresce com a letra.",
      valores: faixa(100, 200, 25),
      inicio: 100,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const rem = (16 * v) / 100;
        const n = colunas(1000, rem);
        return {
          texto: v === 100 ? "Com a letra de sempre, cabem três cartões na linha." : v === 200 ? "Letra em dobro: uma coluna só, e nada fica espremido. O telão ficou como um celular." : "A tela é a mesma, mas o cartão pede mais espaço, porque a letra dele cresceu.",
          conta: [`16 × ${v}% = ${numero(rem)} px por rem`, `16 × ${numero(rem)} = ${px(16 * rem)} no mínimo`].map(inteira),
          barras: [barra("Colunas", n, 3, String(n)), barra("Mínimo do cartão", 16 * rem, 512, px(16 * rem))],
          ys: [n],
        };
      },
    },
    estreita: {
      titulo: "Para que serve o min?",
      controle: "Largura da área dos avisos",
      legenda: "Quanto o cartão passa da tela, em px. Linha cheia: só com 16rem. Tracejada: com min(100%, 16rem).",
      valores: faixa(160, 320, 16),
      inicio: 320,
      mostrar: px,
      foto(v) {
        const fora = Math.max(0, 256 - v);
        return {
          texto: v > 256 ? "Há espaço de sobra: os dois jeitos dão no mesmo." : v === 256 ? "No limite: o cartão ocupa a área inteira. Estreite mais." : "Só com 16rem, o cartão passa da borda, e a página rola para o lado. O min escolhe os 100%.",
          conta: [`mínimo comum: 256 px`, `com min: ${px(Math.min(v, 256))}`],
          barras: [barra("Sobra, só 16rem", fora, 96, px(fora)), barra("Sobra, com min", 0, 96, "0 px")],
          ys: [fora, 0],
        };
      },
    },
    pulo: {
      titulo: "A página que pula",
      controle: "Largura da foto na tela",
      legenda: "Quanto o texto desce quando a foto chega, em px. Linha cheia: sem width e height. Tracejada: com os dois.",
      valores: faixa(160, 800, 80),
      inicio: 160,
      mostrar: px,
      foto(v) {
        const alto = (v * 900) / 1200;
        return {
          texto: v === 160 ? "A foto tem 1.200 por 900. Sem as medidas no HTML, o navegador não sabe quanto espaço guardar." : v < 480 ? "A foto chega, e o texto que a pessoa lia desce. Com as medidas, o lugar já estava guardado." : "Foto maior, pulo maior. Quem ia tocar num botão acerta outro.",
          conta: [`${v} × 900 ÷ 1.200 = ${px(alto)} de altura`].map(inteira),
          barras: [barra("Sem as medidas", alto, 600, px(alto)), barra("Com as medidas", 0, 600, "0 px")],
          ys: [alto, 0],
        };
      },
    },
  });
})();
