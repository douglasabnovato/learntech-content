// Tamanho da senha, senha repetida e o que cada cópia protege. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const algarismos = (opcoes, tamanho) => Math.floor(tamanho * Math.log10(opcoes)) + 1;
  const oito = algarismos(95, 8);

  const copias = [
    ["Outra pasta, mesmo disco", [1, 0, 0], "Se o disco quebra, as duas somem juntas."],
    ["Pasta sincronizada", [0, 1, 1], "Está em outro lugar, mas repete tudo: apagou aqui, apaga lá."],
    ["Disco externo em casa", [1, 1, 0], "Fica fora do computador, mas no mesmo endereço."],
    ["Nuvem com versões", [1, 1, 1], "Está longe e guarda o que havia antes do erro."],
  ];
  const perigos = ["Apagou", "Disco quebrou", "Roubo na casa"];
  const gradeCopias = {
    regras: perigos.map((rotulo, r) => ({ rotulo, casas: copias.map(([, casas]) => casas[r]) })),
    separa: copias.map(() => false),
  };

  const [porHora, aceita] = [20, 25];

  return motor({
    palavras: {
      titulo: "Comprida ou complicada?",
      controle: "Palavras sorteadas na senha",
      legenda: "Algarismos do número de combinações. Linha cheia: palavras. Tracejada: 8 caracteres com símbolos.",
      valores: faixa(1, 7, 1),
      inicio: 4,
      mostrar: (n) => (n === 1 ? "1 palavra" : `${n} palavras`),
      foto(n) {
        const d = algarismos(7776, n);
        const vezes = 7776 ** n / 95 ** 8;
        return {
          texto: n < 4 ? "É mais fácil de adivinhar que os oito caracteres." : n === 4 ? "Quase empata com os oito caracteres, e fica um pouco atrás." : n === 5 ? `São ${numero(Math.round(vezes / 100) * 100)} vezes as combinações dos oito caracteres.` : "Cada palavra a mais multiplica por 7.776.",
          conta: [`palavras: ${d} algarismos`, `8 caracteres: ${oito}`],
          barras: [barra("Palavras", d, 28, String(d)), barra("8 caracteres", oito, 28, String(oito))],
          ys: [d, oito],
          degraus: true,
        };
      },
    },
    repetida: {
      titulo: "Um site vazou",
      controle: "Sites em que você tem conta",
      legenda: "Contas em risco. Linha cheia: a mesma senha em todos. Linha tracejada: uma senha para cada.",
      valores: faixa(1, 20, 1),
      inicio: 8,
      mostrar: (n) => (n === 1 ? "1 site" : `${n} sites`),
      foto(n) {
        return {
          texto: n === 1 ? "Com um site só, repetir não faz diferença." : "Com a senha repetida, o site mais fraco abre todos os outros.",
          conta: [`repetida: ${n} ${n === 1 ? "conta" : "contas"}`, "única: 1 conta"],
          barras: [barra("Repetida", n, 20, String(n)), barra("Única", 1, 20, "1")],
          ys: [n, 1],
          degraus: true,
        };
      },
    },
    frequencia: {
      titulo: "Quanto você aceita perder?",
      controle: "Tempo entre as cópias",
      legenda: "Pedidos perdidos no pior caso. Linha tracejada: os 25 que a padaria aceita.",
      valores: faixa(15, 180, 15),
      inicio: 60,
      mostrar: (m) => `${m} minutos`,
      foto(m) {
        const perde = (porHora * m) / 60;
        return {
          texto: perde < aceita ? "O disco pode quebrar na pior hora, e a perda ainda é aceita." : perde === aceita ? "É o limite. Qualquer atraso passa dele." : "Passa do que a padaria aceita. Copie mais vezes.",
          conta: [`20 por hora × ${numero(m / 60, 2)} h`, `perde até ${perde} pedidos`],
          barras: [barra("Perde até", perde, 60, String(perde)), barra("Aceita", aceita, 60, String(aceita))],
          ys: [perde, aceita],
        };
      },
    },
    copias: {
      titulo: "Esta cópia protege de quê?",
      controle: "Onde está a cópia",
      legenda: "1 é proteger. Nenhuma sozinha basta: a regra pede três, em dois tipos de lugar.",
      valores: faixa(0, copias.length - 1, 1),
      inicio: 0,
      mostrar: (i) => copias[i][0],
      foto(i) {
        const [, casas, texto] = copias[i];
        return {
          texto,
          conta: [`protege de ${casas.reduce((s, c) => s + c, 0)} em 3 perigos`],
          barras: perigos.map((p, r) => sim(p, casas[r])),
          grade: gradeCopias,
        };
      },
    },
  });
})();
