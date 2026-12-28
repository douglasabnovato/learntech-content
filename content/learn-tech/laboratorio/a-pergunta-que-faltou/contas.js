// As contas da oficina de placas, com cada pergunta respondida de dois jeitos. Dinheiro em centavos. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const reais = (c) => `R$ ${numero(c / 100, 2)}`;
  const FRASE = [..."Pão quente às 6h"];
  const MATERIAL = 3600;
  const contaComoLetra = (c) => /[\p{L}\p{N}]/u.test(c);
  const DIAS = ["segunda", "terça", "quarta", "quinta", "sexta", "sábado", "domingo"];

  // Quantos dias corridos até o terceiro dia de trabalho, com nove placas na fila e quatro por dia.
  function espera(hoje, fimDeSemanaConta) {
    let dia = hoje;
    for (let falta = 3; falta > 0; ) {
      dia++;
      if (fimDeSemanaConta || dia % 7 < 5) falta--;
    }
    return dia - hoje;
  }

  return motor({
    letra: {
      titulo: "O que é uma letra?",
      controle: "Quanto da frase já foi escrito",
      legenda: "Linha cheia: só letras e números. Linha tracejada: tudo, com os espaços.",
      valores: faixa(1, FRASE.length, 1),
      inicio: 1,
      mostrar: (v) => `“${FRASE.slice(0, v).join("")}”`,
      foto(v) {
        const so = FRASE.slice(0, v).filter(contaComoLetra).length;
        return {
          texto: so === v ? "Os dois jeitos dão o mesmo preço." : FRASE[v - 1] === " " ? "Entrou um espaço: só um dos preços subiu." : `Já há ${reais((v - so) * 40)} de diferença. Os dois jeitos estão certos: faltou perguntar.`,
          conta: [`só letras e números: ${reais(MATERIAL + so * 40)}`, `tudo, com espaços:   ${reais(MATERIAL + v * 40)}`],
          barras: [barra("Só letras", so, FRASE.length, String(so)), barra("Tudo", v, FRASE.length, String(v))],
          ys: [so, v],
        };
      },
    },
    fila: {
      titulo: "Quatro por dia, a partir de quando?",
      controle: "Placas já na fila",
      legenda: "Linha cheia: contando a fila. Linha tracejada: a promessa de quem não olha a fila.",
      valores: faixa(0, 16, 1),
      inicio: 0,
      mostrar: (v) => (v === 1 ? "1 placa na fila" : `${v} placas na fila`),
      foto(v) {
        const dia = Math.floor(v / 4) + 1;
        return {
          texto: dia === 1 ? "Ainda há vaga no primeiro dia." : `${dia === 2 ? "O primeiro dia está cheio." : `Os ${dia - 1} primeiros dias estão cheios.`} A sua sai no ${dia}º dia de trabalho.`,
          conta: [`${v} ÷ 4 = ${Math.floor(v / 4)}, resto ${v % 4}`, `dias cheios: ${Math.floor(v / 4)}`],
          barras: [barra("Com a fila", dia, 5, `${dia}º dia`), barra("Sem olhar", 1, 5, "1º dia")],
          ys: [dia, 1],
        };
      },
    },
    semana: {
      titulo: "Sábado e domingo contam?",
      controle: "Dia do pedido",
      legenda: "Linha cheia: só dias de trabalho. Linha tracejada: todos os dias.",
      valores: faixa(0, 6, 1),
      inicio: 0,
      mostrar: (v) => `Pedido no ${DIAS[v]}`.replace(/no (.*a)$/, "na $1"),
      foto(v) {
        const uteis = espera(v, false);
        const todos = espera(v, true);
        return {
          texto: uteis === todos ? "O prazo não passa pelo fim de semana. Aqui a pergunta não faz falta." : `Quem conta todos os dias promete ${DIAS[(v + todos) % 7]}. A placa sai só na ${DIAS[(v + uteis) % 7]}.`,
          conta: ["fila: 9 placas, 4 por dia", "sai no 3º dia de trabalho"],
          barras: [barra("Só dias úteis", uteis, 5, `${uteis} dias`), barra("Todos os dias", todos, 5, `${todos} dias`)],
          ys: [uteis, todos],
        };
      },
    },
    aumento: {
      titulo: "O material subiu. E a placa já pedida?",
      controle: "Preço do metro quadrado",
      legenda: "Linha cheia: o preço combinado. Linha tracejada: o preço refeito com a tabela nova.",
      valores: faixa(150, 200, 5),
      inicio: 150,
      mostrar: (v) => `${reais(v * 100)} por metro quadrado`,
      foto(v) {
        const novo = v * 24 + 13 * 40;
        return {
          texto: v === 150 ? "O preço do dia do pedido." : `Se o programa refizer a conta, cobra ${reais(novo - 4120)} a mais do que o combinado.`,
          conta: [`0,24 m² × ${v} + 13 letras`, `refeito: ${reais(novo)}`],
          barras: [barra("Combinado", 4120, 5320, reais(4120)), barra("Refeito", novo, 5320, reais(novo))],
          ys: [4120, novo],
        };
      },
    },
  });
})();
