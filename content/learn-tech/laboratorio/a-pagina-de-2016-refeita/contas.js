// Os consertos da página de 2016, com as medidas feitas no navegador. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");

  // [conserto, sobra em 320 px, sobra em 1.280 px, letra do título, título à vista, o que mudou]. Medido no Edge, um conserto depois do outro.
  const consertos = [
    ["Como era", 76, 52, 30, false, "A página passa da tela nas duas larguras, e o menu tampa o título."],
    ["Mais o doctype", 76, 52, 16, false, "A sobra não muda, e o título encolhe: a regra dele não tinha unidade."],
    ["Mais a unidade", 76, 52, 30, false, "Com a unidade escrita, o título volta ao tamanho de antes."],
    ["Mais o grid", 0, 0, 30, false, "Sai a tabela, e com ela a sobra. O título continua tampado."],
    ["Mais a galeria", 0, 0, 30, false, "A foto cabe no cartão. Em 768 px, ainda sobravam 2 px, e agora não."],
    ["Mais o menu", 0, 0, 30, true, "Com sticky, o menu ocupa o lugar dele, e o título aparece."],
    ["Mais a gaveta", 0, 0, 30, true, "Nada muda na medida, mas agora o teclado chega às turmas."],
  ];

  const cartao = 180 + 2 * 5 + 2 * 1;
  const cabem = (largura) => Math.floor(largura / cartao);

  const colunas = [..."abcdefgh"];
  const clara = (linha, coluna) => (linha + coluna) % 2 === 0;
  const gradeTabuleiro = {
    regras: [0, 1, 7].map((linha) => ({ rotulo: `Linha ${8 - linha}`, casas: colunas.map((_, c) => (clara(linha, c) ? 1 : 0)) })),
    separa: colunas.map(() => false),
  };

  return motor({
    consertos: {
      titulo: "Um conserto de cada vez",
      controle: "Conserto feito",
      legenda: "Linha cheia: pixels que sobram para o lado em 320 px. Linha tracejada: em 1.280 px.",
      valores: faixa(0, consertos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => consertos[v][0],
      foto(v) {
        const [, estreita, larga, letra, visivel, texto] = consertos[v];
        return {
          texto,
          conta: [`título: ${letra} px, ${visivel ? "à vista" : "tampado"}`],
          barras: [barra("Em 320 px", estreita, 76, `${estreita} px`), barra("Em 1.280 px", larga, 76, `${larga} px`)],
          ys: [estreita, larga],
          degraus: true,
        };
      },
    },
    galeria: {
      titulo: "O buraco no fim da linha",
      controle: "Largura da galeria",
      legenda: "Linha cheia: pixels que sobram à direita com float. Linha tracejada: com grid.",
      valores: faixa(200, 600, 8),
      inicio: 400,
      mostrar: (w) => `${w} px`,
      foto(w) {
        const n = cabem(w);
        const sobra = w - n * cartao;
        return {
          texto: sobra ? "Com float, a sobra vira um buraco à direita. Com grid, ela é dividida entre os cartões." : "Conta exata: aqui os dois jeitos ficam iguais.",
          conta: [`${w} ÷ ${cartao}: cabem ${n}`, `${w} − ${n} × ${cartao} = ${sobra} px`],
          barras: [barra("Com float", sobra, cartao, `${sobra} px`), barra("Com grid", 0, cartao, "0 px")],
          ys: [sobra, 0],
        };
      },
    },
    menu: {
      titulo: "O menu que tampa",
      controle: "Linhas do menu",
      legenda: "Linha cheia: pixels tampados com fixed e margem de 48 px. Linha tracejada: com sticky.",
      valores: faixa(1, 5, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 linha" : `${n} linhas`),
      foto(n) {
        const tampa = 48 * (n - 1);
        return {
          texto: tampa ? "Numa tela estreita, o menu quebra e cresce. A margem ficou do tamanho antigo." : "Com uma linha só, a margem de 48 px dá conta.",
          conta: [`menu: ${n} × 48 = ${48 * n} px`, `${48 * n} − 48 = ${tampa} px tampados`],
          barras: [barra("Com fixed", tampa, 192, `${tampa} px`), barra("Com sticky", 0, 192, "0 px")],
          ys: [tampa, 0],
        };
      },
    },
    tabuleiro: {
      titulo: "A cor da casa",
      controle: "Coluna",
      legenda: "1 é casa clara, e 0 é escura. São três das oito linhas do tabuleiro.",
      valores: faixa(0, 7, 1),
      inicio: 0,
      mostrar: (c) => `Coluna ${colunas[c]}`,
      foto(c) {
        const cor = (linha) => `${colunas[c]}${8 - linha}: ${linha} + ${c} = ${linha + c}, ${clara(linha, c) ? "clara" : "escura"}`;
        return {
          texto: c === 7 ? "A h1, no canto direito de quem joga de brancas, é clara. A regra confere com o jogo." : "Linha mais coluna: se a soma é par, a casa é clara.",
          conta: [cor(0), cor(7)],
          barras: [0, 1, 7].map((linha) => sim(`${colunas[c]}${8 - linha} é clara`, clara(linha, c))),
          grade: gradeTabuleiro,
        };
      },
    },
  });
})();
