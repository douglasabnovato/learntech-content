// Avisos vezes meios, e mil peças com seis modelos. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const ponte = (avisos, meios, maior, texto) => {
    const juntas = avisos * meios, separadas = avisos + meios;
    return { texto, conta: [`juntas: ${avisos} × ${meios} = ${juntas}`, `separadas: ${avisos} + ${meios} = ${separadas}`].map(inteira), barras: [barra("Classes juntas", juntas, maior, numero(juntas)), barra("Peças separadas", separadas, maior, numero(separadas))], ys: [juntas, separadas] };
  };
  return motor({
    meios: {
      titulo: "Chegou mais um meio",
      controle: "Meios de mandar os três avisos",
      legenda: "Classes. Tracejada: peças separadas pela ponte.",
      valores: faixa(1, 10, 1),
      inicio: 2,
      mostrar: (v) => `${v} ${v === 1 ? "meio" : "meios"}`,
      foto: (v) => ponte(3, v, 30, v === 1 ? "Com um meio só, separar custa uma peça a mais. Ainda não compensa." : v === 2 ? "Seis contra cinco. A diferença ainda é pequena." : "Cada meio novo pede três classes juntas, ou uma peça separada."),
    },
    juntos: {
      titulo: "Os dois crescem",
      controle: "Tipos de aviso, e o mesmo número de meios",
      legenda: "Classes. Tracejada: peças separadas pela ponte.",
      valores: faixa(1, 10, 1),
      inicio: 2,
      mostrar: (v) => `${v} e ${v}`,
      foto: (v) => ponte(v, v, 100, v === 1 ? "Um tipo e um meio: basta uma classe." : v === 2 ? "Empate: quatro de cada lado." : "Quando os dois crescem, multiplicar dispara, e somar vai devagar."),
    },
    modelos: {
      titulo: "Mil peças, seis modelos",
      controle: "Peças no tabuleiro",
      legenda: "Desenhos guardados. Tracejada: com modelos compartilhados.",
      valores: [1, 2, 3, 4, 5, 6, 12, 50, 100, 200, 400, 600, 800, 1000, 1200],
      inicio: 5,
      mostrar: (v) => `${numero(v)} ${v === 1 ? "peça" : "peças"}`,
      foto(v) {
        const modelos = new Set(Array.from({ length: v }, (_, i) => `${i % 2}|${i % 3}`)).size;
        return {
          texto: v < 6 ? "Cada peça até aqui é uma mistura nova de forma e cor. Nada se repete." : v === 6 ? "Duas formas e três cores: os seis modelos já apareceram." : v <= 50 ? "Os modelos continuam seis. Com poucas peças, o ganho não paga a atenção." : "As peças crescem, os modelos não. Cada peça guarda a posição e aponta para o seu modelo.",
          conta: [`sem compartilhar: ${numero(v)} ${v === 1 ? "desenho" : "desenhos"}`, `compartilhando: ${modelos} ${modelos === 1 ? "desenho" : "desenhos"}`],
          barras: [barra("Sem compartilhar", v, 1200, numero(v)), barra("Compartilhando", modelos, 1200, numero(modelos))],
          ys: [v, modelos],
        };
      },
    },
  });
})();
