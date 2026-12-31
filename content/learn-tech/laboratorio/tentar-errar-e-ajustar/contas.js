// A curiosidade do horário, a nota que escorre para trás e o peso do futuro. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  let semente = 7;
  const sorteio = () => (semente = (semente * 48271) % 2147483647) / 2147483647;
  const VERDADE = [20, 26, 23];
  // A mesma conta do capítulo: mil histórias de 300 viagens, sempre com a semente 7.
  function historias(curiosidade) {
    semente = 7;
    let renda = 0, achou = 0;
    for (let n = 0; n < 1000; n++) {
      const soma = [0, 0, 0], vezes = [0, 0, 0];
      let total = 0;
      for (let i = 0; i < 300; i++) {
        let h = i;
        if (i >= 3) {
          if (sorteio() < curiosidade) h = Math.floor(sorteio() * 3);
          else {
            h = soma[1] / vezes[1] > soma[0] / vezes[0] ? 1 : 0;
            if (soma[2] / vezes[2] > soma[h] / vezes[h]) h = 2;
          }
        }
        const veio = VERDADE[h] + (sorteio() - 0.5) * 20;
        soma[h] += veio;
        vezes[h]++;
        total += veio;
      }
      renda += total / 300;
      if (vezes[1] > vezes[0] && vezes[1] > vezes[2]) achou++;
    }
    return { renda: renda / 1000, achou };
  }
  const CORREDOR = (() => {
    semente = 7;
    const nota = Array.from({ length: 6 }, () => [0, 0]);
    const fotos = [{ passos: 0, notas: [0, 0, 0, 0, 0] }];
    for (let volta = 0; volta < 30; volta++) {
      let casa = 0, passos = 0;
      while (casa !== 5) {
        const empate = nota[casa][0] === nota[casa][1];
        const acao = empate || sorteio() < 0.1 ? Math.floor(sorteio() * 2) : Number(nota[casa][1] > nota[casa][0]);
        const nova = Math.max(0, casa + (acao === 1 ? 1 : -1));
        const premio = nova === 5 ? 10 : -1;
        nota[casa][acao] += 0.5 * (premio + 0.9 * Math.max(...nota[nova]) - nota[casa][acao]);
        casa = nova;
        passos++;
      }
      fotos.push({ passos, notas: nota.slice(0, 5).map((n) => n[1]) });
    }
    return fotos;
  })();
  return motor({
    curiosidade: {
      titulo: "Quanta curiosidade?",
      controle: "Parte das viagens em horário sorteado",
      legenda: "Sacos por viagem, na média de mil histórias. O melhor horário, a tarde, rende 26.",
      valores: [0, 0.02, 0.05, 0.1, 0.2, 0.3, 0.5, 0.7, 1],
      inicio: 0,
      mostrar: (v) => `Curiosidade de ${numero(100 * v)}%`,
      foto(v) {
        const { renda, achou } = historias(v);
        return {
          texto: v === 0 ? "Sem testar, 1 em cada 4 histórias se prende ao horário errado." : v < 0.2 ? "Um pouco de teste: acha mais a tarde e perde poucas viagens." : v < 1 ? "Quase sempre acha a tarde, mas gasta mais viagens sorteando." : "Só sorteia: não usa nada do que aprendeu.",
          conta: [`média de ${numero(renda, 1)} sacos por viagem`, `a tarde foi a mais usada em ${numero(achou)} de 1.000`],
          barras: [barra("Sacos por viagem", renda, 26, numero(renda, 1)), barra("Achou a tarde", achou, 1000, `${numero(achou / 10)}%`)],
          ys: [renda],
        };
      },
    },
    corredor: {
      titulo: "O prêmio escorre",
      controle: "Voltas já feitas no corredor",
      legenda: "Passos em cada volta. Tracejada: o mínimo, 5.",
      valores: [1, 2, 3, 4, 5, 6, 8, 10, 11, 15, 20, 25, 30],
      inicio: 1,
      mostrar: (v) => (v === 1 ? "1 volta" : `${v} voltas`),
      foto(v) {
        const f = CORREDOR[v];
        return {
          texto: v === 1 ? "O prêmio só chegou à casa 4, a última antes da prensa." : v === 5 ? "Cinco passos, mas com sorte: a volta seguinte levou 8." : f.passos === 5 ? "Cinco passos: o caminho direto." : v > 10 ? `${f.passos} passos: a curiosidade ainda erra de propósito.` : `${f.passos} passos. As notas ainda estão chegando às primeiras casas.`,
          conta: [`esta volta levou ${f.passos} passos`],
          barras: f.notas.map((n, i) => barra(`Nota da casa ${i}`, n, 10, numero(n, 1))),
          ys: [f.passos, 5],
        };
      },
    },
    futuro: {
      titulo: "Quanto vale depois",
      controle: "Pedaço da nota que passa de uma casa à anterior",
      legenda: "Nota certa de ir à direita na casa 0, a cinco passos do prêmio.",
      valores: faixa(0, 1, 0.1),
      inicio: 0.9,
      mostrar: (v) => `Passa ${numero(100 * v)}%`,
      foto(v) {
        const notas = [10];
        while (notas.length < 5) notas.unshift(-1 + v * notas[0]);
        return {
          texto: v === 0 ? "Sem olhar para depois, os dois lados parecem iguais na casa 0: cada passo custa 1." : notas[0] < 0 ? "A nota é negativa, e ainda é a melhor da casa 0: ficar vagando custa mais." : v === 1 ? "Nada se perde no caminho: só o custo de cada passo desconta." : "O prêmio chega à casa 0, já menor.",
          conta: [`casa 3: −1 + ${numero(v, 1)} × 10 = ${numero(notas[3], 1)}`, `casa 0: ${numero(notas[0], 2)}`],
          barras: notas.map((n, i) => barra(`Nota da casa ${i}`, n, 10, numero(n, 1))),
          ys: [notas[0]],
        };
      },
    },
  });
})();
