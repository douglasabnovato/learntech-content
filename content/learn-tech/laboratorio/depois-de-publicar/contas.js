// O tempo até saber, a fila de defeitos, a primeira leva e as versões velhas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  return motor({
    saber: {
      titulo: "O aviso na caixa errada",
      controle: "Dias até alguém ler o aviso",
      legenda: "Horas em que o defeito ficou aberto depois do aviso. Cheia: até saber. Tracejada: de saber até consertar.",
      valores: faixa(0, 11, 1),
      inicio: 11,
      mostrar: (v) => `${v} ${v === 1 ? "dia" : "dias"}`,
      foto(v) {
        const antes = 24 * v;
        return {
          texto: v === 0 ? "Lido na hora, sobra só o conserto. É para isso que serve a porta para avisos." : v < 11 ? "A equipe conserta em 6 horas. O resto foi espera na caixa." : "Onze dias entre pedidos de música. Consertar em 3 horas, em vez de 6, quase não mudaria o total.",
          conta: [`${v} × 24 = ${antes} horas até saber`, `${antes} + 6 = ${antes + 6} horas abertas`].map(inteira),
          barras: [barra("Até saber", antes, 264, `${antes} h`), barra("Consertar", 6, 264, "6 h")],
          ys: [antes, 6],
        };
      },
    },
    fila: {
      titulo: "O prazo e a pilha",
      controle: "Prazo para consertar, em semanas",
      legenda: "Defeitos abertos ao mesmo tempo. Cheia: 3 novos por semana. Tracejada: 1 por semana.",
      valores: [1, 2, 4, 8, 13],
      inicio: 4,
      mostrar: (v) => `${v} ${v === 1 ? "semana" : "semanas"}`,
      foto(v) {
        return {
          texto: v === 13 ? "Treze semanas são perto de 90 dias. Se todos esperam até o fim, a pilha é esta." : v === 1 ? "Prazo curto, pilha pequena, e muita interrupção. Guarde-o para o que já é usado em ataques." : "Se cada um leva o prazo inteiro, a pilha é o prazo vezes os que chegam.",
          conta: [`3 × ${v} = ${3 * v} abertos`, `1 × ${v} = ${v} ${v === 1 ? "aberto" : "abertos"}`].map(inteira),
          barras: [barra("3 por semana", 3 * v, 39, `${3 * v}`), barra("1 por semana", v, 39, `${v}`)],
          ys: [3 * v, v],
        };
      },
    },
    leva: {
      titulo: "Publicar aos poucos",
      controle: "Tamanho da primeira leva",
      legenda: "De 2.000 ouvintes. Cheia: quem recebe a correção na primeira hora. Tracejada: quem espera.",
      valores: [1, 5, 10, 25, 50, 100],
      inicio: 100,
      mostrar: (v) => `${v}%`,
      foto(v) {
        const pegos = 20 * v;
        return {
          texto: v === 100 ? "Todos de uma vez: se a correção tiver um erro, os 2.000 o encontram juntos." : v === 1 ? "Só 20 pessoas: um erro que atinge uma em cada cem pode nem aparecer." : `Um erro na correção pega ${numero(pegos)} pessoas, e quem espera segue com o defeito. Já há ataques? Encurte a espera.`,
          conta: [`2.000 × ${v} ÷ 100 = ${numero(pegos)} na primeira leva`, `2.000 − ${numero(pegos)} = ${numero(2000 - pegos)} esperam`].map(inteira),
          barras: [barra("Recebem já", pegos, 2000, numero(pegos)), barra("Esperam", 2000 - pegos, 2000, numero(2000 - pegos))],
          ys: [pegos, 2000 - pegos],
        };
      },
    },
    velhas: {
      titulo: "A versão que não morre",
      controle: "Meses desde a correção",
      legenda: "Em cada cem ouvintes, quantos ainda usam a versão com defeito. Cheia: sem data. Tracejada: data no mês 3.",
      valores: faixa(0, 6, 1),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "mês" : "meses"}`,
      foto(v) {
        // Exemplo inventado: a cada mês, metade de quem ainda pode trocar troca; 8 em cada cem nunca trocam sozinhos.
        const sem = 8 + 92 / 2 ** v;
        const com = v >= 3 ? 0 : sem;
        return {
          texto: v === 0 ? "A correção saiu, e todos ainda usam a versão velha. Publicar não é o fim." : v < 3 ? "A cada mês, metade de quem trocaria sozinho troca. O aviso da data já está na tela." : v === 3 ? "Chegou a data: a versão velha para de ser aceita. Sem data, ainda sobra gente." : "Sem data, a barra não chega a zero: 8 em cada cem nunca trocam sozinhos.",
          conta: [`8 + 92 ÷ ${2 ** v} ${Number.isInteger(92 / 2 ** v) ? "=" : "≈"} ${numero(sem, Number.isInteger(sem) ? 0 : 1)} sem data`, `com data no mês 3: ${numero(com, Number.isInteger(com) ? 0 : 1)}`].map(inteira),
          barras: [barra("Sem data", sem, 100, numero(sem, Number.isInteger(sem) ? 0 : 1)), barra("Com data", com, 100, numero(com, Number.isInteger(com) ? 0 : 1))],
          ys: [sem, com],
        };
      },
    },
  });
})();
