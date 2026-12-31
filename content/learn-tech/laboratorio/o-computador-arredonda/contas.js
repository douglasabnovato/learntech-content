// Dez vezes 0,1, a conversão que não acaba, a ordem da soma e os limites da máquina de brinquedo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  const todo = (x) => String(x).replace(".", ",");
  const tres = (x) => Number(x.toPrecision(3));
  return motor({
    dez: {
      titulo: "Dez vezes 0,1",
      codigo: ["comece do zero", "some 0,1, dez vezes", "é igual a 1?", "é 1, com folga?"],
      rodar(foto) {
        const somas = [0];
        for (let i = 0; i < 10; i++) somas.push(somas[i] + 0.1);
        const ver = (linha, texto, n, igual = "…", perto = "…") => foto(linha, texto, [{ nome: "O que ficou guardado", itens: [3, 8, 10].map((k, i) => item(`${k} vezes`, i < n ? todo(somas[k]) : "?", i === n - 1 ? "atual" : "")) }], [conta("Igual a 1", igual), conta("Perto de 1", perto)]);
        ver(0, "Some 0,1 dez vezes. No papel, dá 1. E no computador?", 0);
        ver(1, "Com três parcelas, já apareceu uma sobra lá na ponta.", 1);
        ver(1, "Com oito, agora falta um pouco.", 2);
        ver(1, "Com dez, chegou quase a 1. Quase.", 3);
        ver(2, "Perguntar se é igual a 1 dá não. O programa erra a decisão.", 3, "não");
        ver(3, "Pergunte se a distância até 1 é minúscula. Aí, sim.", 3, "não", "sim");
      },
    },
    base: {
      titulo: "0,1 não cabe na base 2",
      codigo: ["comece em 0,1, e dobre", "anote o inteiro que saiu", "siga com o que sobrou"],
      rodar(foto) {
        let x = 1, digitos = "0,";
        const itens = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "As contas", itens: itens.length ? itens.map((c, i) => item(c[0], c[1], i === itens.length - 1 ? "atual" : i === 1 && itens.length > 5 ? "marcado" : "")) : [item("nenhuma ainda")] }], [conta("0,1 na base 2", digitos + (itens.length > 5 ? "…" : ""))]);
        ver(undefined, "Para passar 0,1 à base 2, dobre e anote o inteiro que aparece.");
        const falas = ["Dobrou, e o inteiro é 0. Anote 0.", "De novo, 0.", "Mais um 0.", "Passou de 1: anote 1, e siga só com o resto.", "Outro 1. Sobrou de novo o que já apareceu antes.", "A conta repetiu. Daqui em diante, roda para sempre."];
        falas.forEach((fala, i) => {
          const dobro = x * 2;
          itens.push([`${br(x / 10, 1)} × 2`, br(dobro / 10, 1)]);
          digitos += dobro >= 10 ? 1 : 0;
          x = dobro % 10;
          ver(1, fala);
        });
        ver(2, "Sem fim, tem de ser cortado. E, cortado, já não é 0,1.");
      },
    },
    ordem: {
      titulo: "A ordem muda a soma",
      codigo: ["só cabem 3 algarismos", "100 + 0,4 = 100,4: vira 100", "0,4 + 0,4 + 100"],
      rodar(foto) {
        const a = tres(100 + 0.4), b = tres(a + 0.4), p = tres(0.4 + 0.4), q = tres(100 + p);
        const ver = (linha, texto, n, m, certo = "…") => foto(linha, texto, [{ nome: "Do maior para o menor", itens: [item("100 + 0,4", n > 0 ? br(a) : "?", n === 1 ? "atual" : ""), item("+ 0,4", n > 1 ? br(b) : "?", n === 2 ? "atual" : "")] }, { nome: "Do menor para o maior", itens: [item("0,4 + 0,4", m > 0 ? br(p) : "?", m === 1 ? "atual" : ""), item("+ 100", m > 1 ? br(q) : "?", m === 2 ? "atual" : "")] }], [conta("Valor certo", certo)]);
        ver(0, "A máquina de brinquedo guarda 3 algarismos e arredonda. Some três números.", 0, 0);
        ver(1, "100,4 tem quatro algarismos. Vira 100, e o 0,4 sumiu.", 1, 0, "100,8");
        ver(1, "O segundo some do mesmo jeito.", 2, 0, "100,8");
        ver(2, "Agora junte primeiro os pequenos. Cabe, sem perder nada.", 2, 1, "100,8");
        ver(2, "Com o 100, vira 101: muito mais perto do certo.", 2, 2, "100,8");
      },
    },
    limites: {
      titulo: "O maior e o menor",
      codigo: ["0,ddd × 10ᵉ, e de −4 a 4", "maior: 0,999 × 10⁴", "menor: 0,100 × 10⁻⁴", "passou: overflow", "sumiu: underflow"],
      rodar(foto) {
        const ver = (linha, texto, n, fala = "…") => foto(linha, texto, [{ nome: "Os números", itens: [item("o maior", n > 0 ? br(0.999 * 1e4) : "?", n === 1 ? "atual" : ""), item("o menor positivo", n > 1 ? br(0.1 * 1e-4, 5) : "?", n === 2 ? "atual" : ""), item("maior × 10", n > 2 ? "não cabe" : "?", n === 3 ? "marcado" : ""), item("menor ÷ 10", n > 3 ? "0" : "?", n === 4 ? "marcado" : "")] }], [conta("O que houve", fala)]);
        ver(0, "Três algarismos e um expoente curto. Até onde a máquina alcança?", 0);
        ver(1, "Todos os algarismos em 9, e o maior expoente.", 1);
        ver(2, "O primeiro algarismo não pode ser 0: o menor começa com 1.", 2);
        ver(3, "Dez vezes o maior pede expoente 5, e não há.", 3, "overflow");
        ver(4, "Um décimo do menor também não há. Vira zero, calado.", 4, "underflow");
      },
    },
  });
})();
