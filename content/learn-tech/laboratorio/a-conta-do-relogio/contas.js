// O último algarismo de uma potência, a tabela de seis e um corte que engana. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const vezes = (a, m) => Array.from({ length: m }, (_, k) => (a * k) % m);
  return motor({
    ultimo: {
      titulo: "O último algarismo de 7²²²",
      codigo: ["só importa o resto por 10", "ache onde as potências voltam", "ande só o resto do expoente"],
      rodar(foto) {
        const pot = [1];
        const ver = (linha, texto, qual, r) => foto(linha, texto, [{ nome: "Último algarismo de 7 elevado a…", itens: pot.map((p, i) => item(p, `a ${i}`, i === qual ? "atual" : "")) }], [conta("Volta a cada", linha === 0 ? "…" : 4), conta("Resposta", r)]);
        ver(0, "7 elevado a 0 é 1. Daqui em diante, multiplique por 7 e guarde só o último algarismo.", 0, "…");
        for (const texto of ["7.", "7 × 7 = 49: fica o 9.", "9 × 7 = 63: fica o 3.", "3 × 7 = 21: fica o 1. Voltou!"]) {
          pot.push((pot.at(-1) * 7) % 10);
          ver(pot.length === 5 ? 1 : 0, texto === "7." ? "Um 7: o último é 7." : texto, pot.length - 1, "…");
        }
        ver(2, "222 = 4 × 55 + 2. As voltas não contam: vale o mesmo que 7 elevado a 2.", 222 % 4, pot[222 % 4]);
      },
    },
    tabela: {
      titulo: "Quem tem inverso?",
      codigo: ["multiplique por 0, 1, 2, 3, 4 e 5", "guarde o resto por 6", "apareceu o 1? tem inverso"],
      rodar(foto) {
        const ver = (linha, texto, a, m) => {
          const l = vezes(a, m);
          foto(linha, texto, [{ nome: `O ${a} vezes cada um, por ${m}`, itens: l.map((r, k) => item(r, `× ${k}`, r === 1 ? "atual" : r === 0 && k ? "marcado" : "")) }], [conta("Restos diferentes", new Set(l).size), conta("Inverso", l.includes(1) ? l.indexOf(1) : "não tem")]);
        };
        ver(0, "O 2: aparecem só 0, 2 e 4. E 2 × 3 dá zero, sem nenhum dos dois ser zero.", 2, 6);
        ver(1, "O 3 também não chega ao 1.", 3, 6);
        ver(2, "O 5 passa por todos. 5 × 5 = 25 deixa 1: o inverso do 5 é ele mesmo.", 5, 6);
        ver(2, "Com 7, que é primo, até o 2 tem inverso: 2 × 4 = 8 deixa 1.", 2, 7);
      },
    },
    corte: {
      titulo: "O corte que engana",
      codigo: ["2 × 4 e 2 × 1 deixam o mesmo resto por 6", "cortar o 2 dos dois lados?", "corte o módulo também: 6 vira 3"],
      rodar(foto) {
        const ver = (linha, texto, a, b, m) => foto(linha, texto, [{ nome: `Restos por ${m}`, itens: [item(a, `resto ${a % m}`, a % m === b % m ? "atual" : "marcado"), item(b, `resto ${b % m}`, a % m === b % m ? "atual" : "marcado")] }], [conta("Módulo", m), conta("Mesmo resto?", a % m === b % m ? "sim" : "não")]);
        ver(0, "2 × 4 = 8 e 2 × 1 = 2. Por 6, os dois deixam 2.", 8, 2, 6);
        ver(1, "Corte o 2, e ficam 4 e 1. Por 6, não deixam o mesmo resto. O corte estragou a conta.", 4, 1, 6);
        ver(2, "O mdc de 2 e 6 é 2. Divida o módulo por ele: por 3, o 4 e o 1 deixam 1. Agora vale.", 4, 1, 3);
      },
    },
  });
})();
