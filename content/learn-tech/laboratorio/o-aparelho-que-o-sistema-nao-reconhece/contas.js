// O código do aparelho, a peça ou o driver, um por vez, e o que tirar do relatório. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const grade = (regras, itens) => ({
    regras: regras.map((rotulo, r) => ({ rotulo, casas: itens.map(([, casas]) => casas[r]) })),
    separa: itens.map(() => false),
  });

  function ler(codigo) {
    const [, fabricante, aparelho] = /^VEN_([0-9A-F]{4})&DEV_([0-9A-F]{4})$/.exec(codigo);
    return { fabricante, aparelho };
  }
  const meu = ler("VEN_1234&DEV_ABCD");
  const drivers = [
    ["VEN_1234&DEV_ABCD", "Os dois pedaços são iguais. É este."],
    ["VEN_1234&DEV_ABCE", "É do mesmo fabricante, mas de outro aparelho."],
    ["VEN_5678&DEV_ABCD", "O número do aparelho é igual, mas o fabricante é outro. É outra peça."],
    ["VEN_5678&DEV_00FF", "Nada é igual."],
  ].map(([codigo, texto]) => {
    const d = ler(codigo);
    const [f, a] = [d.fabricante === meu.fabricante, d.aparelho === meu.aparelho];
    return [codigo, [Number(f), Number(a), Number(f && a)], texto];
  });
  const pedacos = ["Fabricante", "Aparelho", "Serve"];

  const situacoes = [
    ["Não aparece na lista", [0, 0], "Suspeite da peça ou do encaixe.", "o encaixe"],
    ["Dispositivo desconhecido", [1, 1], "O sistema viu a peça e não sabe falar com ela.", "o código"],
    ["Aparece com sinal amarelo", [1, 1], "O sistema viu a peça, e há problema no driver. Leia o aviso em Propriedades.", "o aviso"],
    ["Aparece normal, mas mudo", [1, 0], "Peça e driver parecem bem. Veja o volume e a saída de som escolhida.", "o volume"],
  ];
  const vistas = ["O sistema vê", "Olhe o driver"];

  const linhas = [
    ["Modelo da peça", [1, 0], "Sem ele, ninguém consegue ajudar."],
    ["Código VEN e DEV", [1, 0], "Diz o modelo, igual em todas as peças desse tipo."],
    ["Versão do driver", [1, 0], "É o que muda entre funcionar e não funcionar."],
    ["Nome do computador", [0, 1], "Muitas vezes traz o nome da pessoa. Apague."],
    ["Número de série", [0, 1], "É só daquela máquina. Apague."],
    ["Chave do sistema", [0, 1], "Outra pessoa poderia usar. Apague."],
    ["Endereço de rede", [0, 1], "Aponta para o seu aparelho. Apague."],
  ];
  const lados = ["Ajuda", "Identifica"];

  return motor({
    codigo: {
      titulo: "Qual driver serve?",
      controle: "Driver que você achou",
      legenda: "1 é igual ao do aparelho. O driver só serve quando os dois pedaços combinam.",
      valores: faixa(0, drivers.length - 1, 1),
      inicio: 1,
      mostrar: (i) => `Driver ${i + 1} de ${drivers.length}`,
      foto(i) {
        const [codigo, casas, texto] = drivers[i];
        return {
          texto,
          conta: ["peça: VEN_1234&DEV_ABCD", `driver: ${codigo}`],
          barras: pedacos.map((p, r) => sim(p, casas[r])),
          grade: grade(pedacos, drivers),
        };
      },
    },
    peca: {
      titulo: "É a peça ou o driver?",
      controle: "O que o sistema mostra",
      legenda: "1 é sim. Quando o sistema não vê o aparelho, trocar o driver não adianta.",
      valores: faixa(0, situacoes.length - 1, 1),
      inicio: 0,
      mostrar: (i) => situacoes[i][0],
      foto(i) {
        const [, casas, texto, comece] = situacoes[i];
        return {
          texto,
          conta: [`comece por: ${comece}`],
          barras: vistas.map((v, r) => sim(v, casas[r])),
          grade: grade(vistas, situacoes),
        };
      },
    },
    vez: {
      titulo: "Vários de uma vez",
      controle: "Drivers instalados, e a tela pisca",
      legenda: "Drivers suspeitos. Linha cheia: todos de uma vez. Linha tracejada: um por vez, com teste.",
      valores: faixa(1, 8, 1),
      inicio: 4,
      mostrar: (n) => (n === 1 ? "1 driver" : `${n} drivers`),
      foto(n) {
        return {
          texto: n === 1 ? "Só um mudou, e só um é suspeito." : "De uma vez, qualquer um pode ser o culpado. Um por vez, é o último que entrou.",
          conta: [`de uma vez: ${n} ${n === 1 ? "suspeito" : "suspeitos"}`, "um por vez: 1 suspeito"],
          barras: [barra("De uma vez", n, 8, String(n)), barra("Um por vez", 1, 8, "1")],
          ys: [n, 1],
          degraus: true,
        };
      },
    },
    relatorio: {
      titulo: "O que tirar do relatório?",
      controle: "Linha do relatório automático",
      legenda: "1 é sim. Antes de publicar, apague o que identifica a pessoa ou a máquina.",
      valores: faixa(0, linhas.length - 1, 1),
      inicio: 3,
      mostrar: (i) => linhas[i][0],
      foto(i) {
        const [, casas, texto] = linhas[i];
        return {
          texto,
          conta: [casas[1] ? "apague" : "pode ficar"],
          barras: lados.map((p, r) => sim(p, casas[r])),
          grade: grade(lados, linhas),
        };
      },
    },
  });
})();
