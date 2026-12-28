// Uma entrega ou várias: a chance de engano, quantas entregas, o custo de mostrar e quando já dá para usar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Vinte dias de trabalho, divididos em entregas iguais. O engano na base custa refazer uma entrega.
  const uma = (entregas, mostrar) => 20 / entregas + mostrar;
  const sem = (entregas, mostrar = 1) => entregas * uma(entregas, mostrar);
  const com = (entregas, mostrar = 1) => sem(entregas, mostrar) + uma(entregas, mostrar);
  const ENTREGAS = [1, 2, 4, 5, 10, 20];
  const diz = (v) => `${v} ${v === 1 ? "entrega" : "entregas"}`;
  return motor({
    chance: {
      titulo: "Você confia no pedido?",
      controle: "Chance de ter entendido errado",
      legenda: "Dias, em média. Linha cheia: quatro entregas. Tracejada: uma entrega no fim.",
      valores: faixa(0, 100, 5),
      inicio: 5,
      mostrar: (v) => `${v}% de chance`,
      foto(v) {
        const [a, b] = [21 + (21 * v) / 100, 24 + (6 * v) / 100];
        return { texto: v < 20 ? "Pedido claro: mostrar no meio custa um pouco mais do que ajuda." : v === 20 ? "Empate. Com 20% de dúvida, os dois caminhos custam o mesmo." : "Com essa dúvida, mostrar cedo sai mais barato.", conta: [`uma: 21 + 21 × ${numero(v / 100, 2)} = ${numero(a, 2)}`, `quatro: 24 + 6 × ${numero(v / 100, 2)} = ${numero(b, 2)}`].map(inteira), barras: [barra("Quatro", b, 42, numero(b, 1)), barra("Uma", a, 42, numero(a, 1))], ys: [b, a] };
      },
    },
    entregas: {
      titulo: "Quantas entregas?",
      controle: "Em quantas partes entregar",
      legenda: "Dias no total. Linha cheia: com engano na base. Tracejada: sem engano.",
      valores: ENTREGAS,
      inicio: 1,
      mostrar: diz,
      foto(v) {
        return { texto: v === 1 ? "Uma só: o engano aparece no fim, e refaz-se tudo." : v < 4 ? "Já melhorou: o engano estraga só a primeira metade." : v <= 5 ? "O ponto bom desta conta: o engano custa pouco, e mostrar ainda não pesa." : "Mostrar vezes demais também custa. O total volta a subir.", conta: [`sem engano: ${v} × (${20 / v} + 1) = ${sem(v)}`, `com engano: ${sem(v)} + ${20 / v} + 1 = ${com(v)}`].map(inteira), barras: [barra("Com engano", com(v), 42, String(com(v))), barra("Sem engano", sem(v), 42, String(sem(v)))], ys: [com(v), sem(v)] };
      },
    },
    mostrar: {
      titulo: "E se mostrar for caro?",
      controle: "Dias para mostrar e ouvir",
      legenda: "Dias com engano na base. Linha cheia: quatro entregas. Tracejada: uma só.",
      valores: faixa(0, 8, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"} por vez`,
      foto(v) {
        const [a, b] = [com(1, v), com(4, v)];
        return { texto: v < 5 ? "Mostrar é barato: quatro entregas ganham, mesmo parando mais vezes." : v === 5 ? "Empate. Mostrar custa o mesmo que construir uma parte." : "Aqui mostrar pesa demais. Antes de desistir das voltas, barateie a conversa.", conta: [`quatro: 5 × (5 + ${v}) = ${b}`, `uma: 2 × (20 + ${v}) = ${a}`].map(inteira), barras: [barra("Quatro", b, 65, String(b)), barra("Uma", a, 65, String(a))], ys: [b, a] };
      },
    },
    uso: {
      titulo: "Quando já dá para usar?",
      controle: "Em quantas partes entregar",
      legenda: "Dias, sem engano. Linha cheia: a primeira parte em uso. Tracejada: tudo pronto.",
      valores: ENTREGAS,
      inicio: 1,
      mostrar: diz,
      foto(v) {
        return { texto: v === 1 ? "Ninguém usa nada antes do dia 21." : v < 10 ? "O fim atrasa um pouco, e a oficina usa a primeira parte muito antes." : "A primeira parte sai logo, mas é tão pequena que talvez não sirva sozinha.", conta: [`primeira: ${20 / v} + 1 = ${uma(v, 1)}`, `tudo: ${v} × ${uma(v, 1)} = ${sem(v)}`].map(inteira), barras: [barra("Primeira", uma(v, 1), 40, `dia ${uma(v, 1)}`), barra("Tudo", sem(v), 40, `dia ${sem(v)}`)], ys: [uma(v, 1), sem(v)] };
      },
    },
  });
})();
