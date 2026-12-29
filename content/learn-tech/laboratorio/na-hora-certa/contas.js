// O mesmo sinal numa trava e num flip-flop, a corrida do JK e a trava SR. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const RELOGIO = [0, 1, 1, 0, 0, 1, 1, 0];
  const DADO = [1, 1, 0, 0, 0, 0, 1, 1];
  const FRASES = [
    "Instante 0: o dado já é 1, mas o relógio está em 0. Ninguém olha.",
    "Instante 1: o relógio subiu. Os dois copiam o 1.",
    "Instante 2: o dado caiu com o relógio ainda em 1. A trava foi atrás; o flip-flop, não.",
    "Instante 3: o relógio desceu. Os dois guardam o que têm.",
    "Instante 4: nada muda.",
    "Instante 5: nova subida, com o dado em 0. O flip-flop copia o 0.",
    "Instante 6: o dado virou 1 no meio. Só a trava viu.",
    "Instante 7: fechou. A trava ficou com 1, e o flip-flop, com 0.",
  ];
  const vira = (q) => 1 - q;
  function sr(liga, apaga, [q, outro]) {
    for (let i = 0; i < 4; i++) {
      q = +!(apaga || outro);
      outro = +!(liga || q);
    }
    return [q, outro];
  }
  return motor({
    sinal: {
      titulo: "O mesmo sinal, duas memórias",
      codigo: ["trava: relógio em 1? copie o dado", "flip-flop: o relógio subiu agora? copie", "senão, guarde o que tem"],
      rodar(foto) {
        let trava = 0;
        let flip = 0;
        let antes = 0;
        RELOGIO.forEach((r, i) => {
          const subiu = r && !antes;
          const [t, f] = [trava, flip];
          if (r) trava = DADO[i];
          if (subiu) flip = DADO[i];
          antes = r;
          foto(subiu ? 1 : r ? 0 : 2, FRASES[i], [{ nome: "Entra", itens: [item("relógio", r, subiu ? "atual" : ""), item("dado", DADO[i])] }, { nome: "Fica guardado", itens: [item("trava", trava, trava !== t ? "atual" : ""), item("flip-flop", flip, flip !== f ? "atual" : "")] }], [conta("Trava", trava), conta("Flip-flop", flip)]);
        });
      },
    },
    corrida: {
      titulo: "A corrida do JK",
      codigo: ["J e K em 1: vire o bit", "a saída volta para a entrada", "a porta ainda está aberta? de novo"],
      rodar(foto) {
        const vistos = [0];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "O bit, passo a passo", itens: vistos.map((v, i) => item(v, i ? `passo ${i}` : "começo", i === vistos.length - 1 ? "atual" : "")) }], [conta("Viradas", vistos.length - 1), conta("Vale agora", vistos.at(-1))]);
        ver(0, "Um JK feito com trava. J e K estão em 1, e a porta vai ficar aberta por cinco passos.");
        for (let i = 1; i <= 5; i++) {
          vistos.push(vira(vistos.at(-1)));
          ver(i === 1 ? 0 : i === 5 ? 2 : 1, i === 1 ? "Virou para 1. Era só isso que se queria." : i === 5 ? "A porta fechou em 1. Com quatro passos, seria 0. Com um flip-flop, vira uma vez só." : `A porta continua aberta, e ele vira de novo: ${vistos.at(-1)}.`);
        }
      },
    },
    sr: {
      titulo: "Ligar, guardar, apagar",
      codigo: ["S em 1: liga", "R em 1: apaga", "S e R em 0: guarda", "S e R em 1: não faça"],
      rodar(foto) {
        let par = [0, 1];
        const ver = (linha, texto, s, r) => {
          par = sr(s, r, par);
          const ruim = par[0] === par[1];
          foto(linha, texto, [{ nome: "Entradas", itens: [item("S", s, s ? "atual" : ""), item("R", r, r ? "atual" : "")] }, { nome: "Saídas", itens: [item("Q", par[0], ruim ? "marcado" : ""), item("a outra", par[1], ruim ? "marcado" : "")] }], [conta("Guardado", ruim ? "não se sabe" : par[0]), conta("Uma é o contrário da outra?", ruim ? "não" : "sim")]);
        };
        ver(0, "S vai a 1: a trava liga, e Q vale 1.", 1, 0);
        ver(2, "S volta a 0. Q continua em 1: ela lembra.", 0, 0);
        ver(1, "R vai a 1: apaga.", 0, 1);
        ver(2, "R volta a 0, e o 0 fica guardado.", 0, 0);
        ver(3, "Os dois em 1: as duas saídas ficam em 0. Se eles soltarem juntos, ninguém sabe quem ganha.", 1, 1);
      },
    },
  });
})();
