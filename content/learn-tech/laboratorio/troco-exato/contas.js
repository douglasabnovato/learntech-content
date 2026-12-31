// Notas de 20 e 50, ingressos de 18 e 30, e dois baldes. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const mdc = (a, b) => (b ? mdc(b, a % b) : a);
  const menos = (n) => String(n).replace("-", "−");
  const notas = (valor, frases) => ({
    titulo: `Pagar ${valor} com notas de 20 e 50`,
    codigo: ["ache o mdc: 10", "ele divide o valor?", "procure quantas de 50 cabem"],
    rodar(foto) {
      const d = mdc(20, 50);
      const da = valor % d === 0;
      const tentativas = [];
      const ver = (linha, texto) => foto(linha, texto, [{ nome: "Tentativas", itens: tentativas.map((t, i) => item(`${t} de 50`, (valor - 50 * t) % 20 ? `faltam ${valor - 50 * t}` : `e ${(valor - 50 * t) / 20} de 20`, (valor - 50 * t) % 20 ? "marcado" : i === tentativas.length - 1 ? "atual" : "")) }], [conta("mdc de 20 e 50", d), conta("Dá para pagar?", linha === 0 ? "…" : da ? "sim" : "não")]);
      ver(0, frases[0]);
      ver(1, frases[1]);
      for (let c = 0; 50 * c <= valor; c++) {
        tentativas.push(c);
        const falta = valor - 50 * c;
        ver(2, falta % 20 ? `Com ${c} de 50, faltam ${falta}: não se faz com notas de 20.` : `Com ${c} de 50, faltam ${falta}: ${falta / 20} de 20. Pronto.`);
        if (falta % 20 === 0) break;
      }
      if (frases[2]) ver(1, frases[2]);
    },
  });
  return motor({
    da: notas(110, ["Todo valor que essas notas fazem é múltiplo de 10. O 110 é?", "É: 110 = 10 × 11. Há solução com inteiros. E sem negativos?"]),
    naoda: notas(105, ["O mesmo caixa, agora para pagar 105.", "105 não é múltiplo de 10. A resposta já é não, sem tentar nada.", "Tentar à mão só confirma. Com números enormes, a conta do mdc continua sendo uma só."]),
    ingressos: {
      titulo: "Ingressos de 18 e de 30",
      codigo: ["uma solução: x = 28, y = −14", "some 5 em x e tire 3 de y, ou o contrário", "nenhum pode ser negativo"],
      rodar(foto) {
        const vistos = [];
        const ver = (linha, texto, t) => {
          const [x, y] = [28 + 5 * t, -14 - 3 * t];
          vistos.push({ x, y });
          foto(linha, texto, [{ nome: "Soluções", itens: vistos.map((s, i) => item(`${menos(s.x)} e ${menos(s.y)}`, s.x >= 0 && s.y >= 0 ? "serve" : "negativo", s.x >= 0 && s.y >= 0 ? "pronto" : i === vistos.length - 1 ? "atual" : "")) }], [conta("18x + 30y", 18 * x + 30 * y), conta("Existe no mundo real?", x >= 0 && y >= 0 ? "sim" : "não")]);
        };
        ver(0, "A venda deu 84. A receita acha 28 de 18 e −14 de 30. A conta fecha, mas ninguém vende −14.", 0);
        ver(1, "Tire 5 dos de 18 e some 3 nos de 30: a conta continua em 84.", -1);
        ver(1, "Mais uma vez. O total não muda.", -2);
        ver(1, "Quase lá: −5 de 30.", -3);
        ver(1, "Agora, −2.", -4);
        ver(2, "3 de 18 e 1 de 30: nenhum negativo. É a única que serve.", -5);
        ver(2, "Passou do ponto: −2 de 18. Não há outra.", -6);
      },
    },
    baldes: {
      titulo: "Quatro litros, com baldes de 3 e 5",
      codigo: ["encha o de 5", "passe para o de 3", "o de 3 encheu? esvazie"],
      rodar(foto) {
        let [cinco, tres, cheios, vazios] = [0, 0, 0, 0];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Baldes", itens: [item(cinco, "no de 5", linha === 0 && cheios ? "atual" : cinco === 4 ? "pronto" : ""), item(tres, "no de 3", linha > 0 ? "atual" : "")] }], [conta("Encheu o de 5", `${cheios} vez${cheios === 1 ? "" : "es"}`), conta("Esvaziou o de 3", `${vazios} vez${vazios === 1 ? "" : "es"}`)]);
        const encher = (t) => {
          cinco = 5;
          cheios++;
          ver(0, t);
        };
        const passar = (t) => {
          const v = Math.min(cinco, 3 - tres);
          cinco -= v;
          tres += v;
          ver(1, t);
        };
        const esvaziar = (t) => {
          tres = 0;
          vazios++;
          ver(2, t);
        };
        ver(0, "Dois baldes sem marca. 5 × 2 − 3 × 2 = 4: encha um duas vezes e esvazie o outro duas.");
        encher("Encha o de 5.");
        passar("Passe para o de 3 até encher. Ficam 2 no grande.");
        esvaziar("Esvazie o de 3: a primeira vez.");
        passar("Passe os 2 para o pequeno.");
        encher("Encha o de 5 de novo: a segunda vez.");
        passar("No pequeno só cabe 1. Ficam 4 no grande!");
        esvaziar("Esvazie o de 3 pela segunda vez. Sobraram exatamente 4 litros.");
      },
    },
  });
})();
