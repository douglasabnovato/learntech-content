// O miolo de um jogo de plataforma: ritmo, pulo, batida e vidas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const PULO = 600;
  const GRAVIDADE = 1200;
  const PLATAFORMA = 140;
  const altura = (t) => Math.max(0, PULO * t - (GRAVIDADE * t * t) / 2);

  // O herói ocupa de 0 a 10, na largura e na altura. A moeda tem o mesmo tamanho.
  const cruza = (inicio) => inicio < 10 && inicio + 10 > 0;
  const moedas = [
    [20, 20, "Longe nas duas medidas."],
    [5, 20, "Cruza só na largura: a moeda está acima da cabeça."],
    [20, 5, "Cruza só na altura: a moeda está mais à frente."],
    [10, 0, "As bordas se encostam, mas não se cruzam. Pela regra, não bateu."],
    [9, 0, "Um ponto para dentro, e já bateu."],
    [5, 5, "Cruza nas duas medidas ao mesmo tempo: bateu."],
  ].map(([x, y, texto]) => ({ x, y, texto, largura: cruza(x), alto: cruza(y) }));
  const fileira = (rotulo, f) => ({ rotulo, casas: moedas.map((m) => (f(m) ? 1 : 0)) });
  const grade = {
    regras: [fileira("Na largura", (m) => m.largura), fileira("Na altura", (m) => m.alto), fileira("Bateu", (m) => m.largura && m.alto)],
    separa: moedas.map(() => false),
  };
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");

  return motor({
    ritmo: {
      titulo: "O mesmo jogo em outra tela",
      controle: "Quadros por segundo",
      legenda: "Linha cheia: 300 pontos por segundo. Linha tracejada: 5 pontos por quadro.",
      valores: [30, 60, 75, 120, 144],
      inicio: 60,
      mostrar: (v) => `${v} quadros por segundo`,
      foto(v) {
        const solto = 5 * v;
        return {
          texto: v === 60 ? "As duas regras andam igual. Quem só testa aqui não vê o defeito." : solto > 300 ? "Contado por quadro, o herói corre demais. Por segundo, fica igual." : "Contado por quadro, o herói se arrasta. Por segundo, fica igual.",
          conta: [`por quadro: 5 × ${v} = ${numero(solto)}`, "por segundo: 300"].map(inteira),
          barras: [barra("Por segundo", 300, 720, "300"), barra("Por quadro", solto, 720, numero(solto))],
          ys: [300, solto],
        };
      },
    },
    pulo: {
      titulo: "O pulo, do chão ao chão",
      controle: "Tempo desde o pulo",
      legenda: "Linha cheia: a altura do herói. Linha tracejada: uma plataforma a 140 pontos.",
      valores: faixa(0, 1, 0.05),
      inicio: 0,
      mostrar: (v) => `${numero(v, 2)} segundo`,
      foto(v) {
        const h = altura(v);
        const sobe = PULO - GRAVIDADE * v;
        return {
          texto: v === 0 ? "O herói sai do chão a 600 pontos por segundo." : v === 1 ? "De volta ao chão, um segundo depois. Só agora ele pode pular de novo." : v === 0.5 ? "O ponto mais alto. Por um instante, ele não sobe nem desce." : sobe > 0 ? "Sobe, cada vez mais devagar: a gravidade tira um pouco da velocidade." : "Desce, cada vez mais depressa.",
          conta: [`altura: ${numero(h, 1)}`, v === 1 ? "parado no chão" : `velocidade para cima: ${numero(sobe)}`],
          barras: [barra("Altura", h, 150, numero(h, 1)), barra("Plataforma", PLATAFORMA, 150, "140")],
          ys: [h, PLATAFORMA],
        };
      },
    },
    gravidade: {
      titulo: "Dá para alcançar a plataforma?",
      controle: "Gravidade",
      legenda: "Linha cheia: o ponto mais alto do pulo. Linha tracejada: a plataforma, a 140 pontos.",
      valores: faixa(600, 2400, 200),
      inicio: 1200,
      mostrar: (v) => `Gravidade ${numero(v)}`,
      foto(v) {
        const topo = PULO ** 2 / (2 * v);
        const ar = (2 * PULO) / v;
        return {
          texto: topo < PLATAFORMA ? `Não alcança: faltam ${numero(PLATAFORMA - topo, 1)} pontos.` : v === 600 ? "Metade da gravidade: a altura e o tempo no ar dobram, como na Lua dos exercícios." : `Alcança, com ${numero(topo - PLATAFORMA, 1)} pontos de folga.`,
          conta: [`altura: 600² ÷ (2 × ${numero(v)}) = ${numero(topo, 1)}`, `no ar: 1.200 ÷ ${numero(v)} = ${numero(ar, 2)} s`].map(inteira),
          barras: [barra("Pulo", topo, 300, numero(topo, 1)), barra("Plataforma", PLATAFORMA, 300, "140")],
          ys: [topo, PLATAFORMA],
        };
      },
    },
    batida: {
      titulo: "Bateu ou não bateu?",
      controle: "Lugar da moeda",
      legenda: "1 é sim, e 0 é não. Só bate quando as duas primeiras fileiras valem 1.",
      valores: faixa(0, moedas.length - 1, 1),
      inicio: 0,
      mostrar: (v) => `Moeda em x ${moedas[v].x}, y ${moedas[v].y}`,
      foto(v) {
        const m = moedas[v];
        return {
          texto: m.texto,
          conta: ["herói: x 0 a 10, y 0 a 10", `moeda: x ${m.x} a ${m.x + 10}, y ${m.y} a ${m.y + 10}`],
          barras: [sim("Na largura", m.largura), sim("Na altura", m.alto), sim("Bateu", m.largura && m.alto)],
          grade,
        };
      },
    },
    vidas: {
      titulo: "Três vidas num piscar de olhos",
      controle: "Quadros encostado no inimigo",
      legenda: "Linha cheia: com um segundo de proteção. Linha tracejada: sem proteção.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (v) => (v === 1 ? "1 quadro" : `${v} quadros`),
      foto(v) {
        const sem = Math.max(0, 3 - v);
        const com = v ? 2 : 3;
        return {
          texto: v === 0 ? "Ainda não encostou." : v === 1 ? "Uma vida a menos nos dois. Até aqui, parece tudo certo." : sem > 0 ? "A regra rodou de novo, porque o herói ainda está encostado." : "Sem proteção, o jogo acabou em 3 quadros: 0,05 segundo.",
          conta: ["quando encostar, tire uma vida", `sem proteção, rodou ${v} ${v === 1 ? "vez" : "vezes"}`],
          barras: [barra("Com proteção", com, 3, String(com)), barra("Sem proteção", sem, 3, String(sem))],
          ys: [com, sem],
        };
      },
    },
  });
})();
