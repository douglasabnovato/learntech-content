// Comparar, somar em decimal, converter e acender o placar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const bin = (n, casas = 4) => n.toString(2).padStart(casas, "0");
  const bits = (n) => [...bin(n)];
  // Os sete riscos, com D C B A valendo 8, 4, 2 e 1, e os casos de 10 a 15 livres.
  const RISCOS = {
    a: (d, c, b, a) => (!c && !a) || (c && a) || b || d,
    b: (d, c, b, a) => (!b && !a) || (b && a) || !c,
    c: (d, c, b, a) => !b || a || c,
    d: (d, c, b, a) => (c && !b && a) || (!c && !a) || (!c && b) || (b && !a) || d,
    e: (d, c, b, a) => (!c && !a) || (b && !a),
    f: (d, c, b, a) => (!b && !a) || (c && !b) || (c && !a) || d,
    g: (d, c, b, a) => (!c && b) || (b && !a) || (c && !b) || d,
  };
  const LUGAR = { a: "em cima", b: "direita, alto", c: "direita, baixo", d: "embaixo", e: "esq., baixo", f: "esq., alto", g: "no meio" };
  const acesos = (n) => Object.keys(RISCOS).filter((r) => RISCOS[r](...bits(n).map(Number)));
  const parece = (n) => Array.from({ length: 10 }, (_, i) => i).find((i) => acesos(i).join() === acesos(n).join()) ?? "nada";
  return motor({
    maior: {
      titulo: "Qual é o maior?",
      codigo: ["comece na casa mais alta", "iguais? desça uma casa", "diferentes? quem tem 1 é maior"],
      rodar(foto) {
        const [x, y] = [6, 5];
        const ver = (linha, texto, casa, r) => foto(linha, texto, [["Primeiro", x], ["Segundo", y]].map(([nome, n]) => ({ nome, itens: bits(n).map((b, i) => item(b, i < casa ? "empate" : i === casa ? "olhe" : "", i === casa ? "atual" : i < casa ? "pronto" : "")) })), [conta("Maior", r)]);
        ver(0, "0110 contra 0101. A primeira casa empata: 0 e 0.", 0, "…");
        ver(1, "A segunda também empata: 1 e 1.", 1, "…");
        ver(2, "A terceira é diferente: 1 contra 0. O primeiro é maior, e a última casa nem importa.", 2, "o primeiro");
      },
    },
    soma: {
      titulo: "8 + 5 em decimal",
      codigo: ["some os dois em binário", "passou de 9? some 6", "vai um, e fica o resto"],
      rodar(foto) {
        const soma = 8 + 5;
        const certo = soma + 6;
        const linha = (nome, n, e = "") => item(bin(n), nome, e);
        foto(0, "8 é 1000, e 5 é 0101. Cada algarismo tem quatro bits.", [{ nome: "Os números", itens: [linha("8", 8), linha("5", 5)] }], [conta("Soma", "…")]);
        foto(0, "A soma é 1101: treze. Mas treze não é um algarismo.", [{ nome: "Os números", itens: [linha("8", 8), linha("5", 5), linha("13", soma, "marcado")] }], [conta("Soma", soma), conta("Passou de 9?", soma > 9 ? "sim" : "não")]);
        foto(1, "Os códigos de 10 a 15 sobram: são seis. Some 6 para pular todos.", [{ nome: "Os números", itens: [linha("13", soma), linha("6", 6, "atual"), item(bin(certo, 5), "com o pulo", "atual")] }], [conta("Soma", soma), conta("Com o pulo", certo)]);
        foto(2, "O quinto bit é o \"vai um\". Os outros quatro ficam: 3. Resposta: 1 e 3.", [{ nome: "As casas", itens: [linha(`dezena: ${certo >> 4}`, certo >> 4, "pronto"), linha(`unidade: ${certo & 15}`, certo & 15, "pronto")] }], [conta("No placar", `${certo >> 4}${certo & 15}`)]);
      },
    },
    converte: {
      titulo: "O 13, sem dividir",
      codigo: ["casa com 5 ou mais? some 3", "desloque tudo uma posição", "repita para cada bit"],
      rodar(foto) {
        let [dezena, unidade, valor] = [0, 0, 0];
        const ver = (linha, texto, novo, e = "atual") => foto(linha, texto, [{ nome: "Ainda por entrar", itens: bits(13).map((b, i) => item(b, i < novo ? "entrou" : "espera", i === novo - 1 && linha === 1 ? "atual" : i < novo ? "pronto" : "")) }, { nome: "As casas", itens: [item(bin(dezena), "dezena"), item(bin(unidade), "unidade", e)] }], [conta("Bits que entraram valem", valor), conta("Casas", linha === 0 ? `${dezena}, ${unidade} (com o 3)` : `${dezena} e ${unidade}`)]);
        ver(2, "O número 13 é 1101. As casas começam vazias, e entra um bit por vez.", 0, "");
        bits(13).forEach((b, i) => {
          if (unidade >= 5) {
            unidade += 3;
            ver(0, "A unidade vale 6. É 5 ou mais: some 3 antes de deslocar.", i, "marcado");
          }
          const tudo = (((dezena << 4) | unidade) << 1) | Number(b);
          [dezena, unidade, valor] = [(tudo >> 4) & 15, tudo & 15, 2 * valor + Number(b)];
          ver(1, i === 3 ? "Desloca, e entra o último 1. Aparecem 1 e 3: treze, em decimal." : `Tudo dobra, e entra ${b}. Já entraram bits que valem ${valor}.`, i + 1);
        });
      },
    },
    placar: {
      titulo: "O placar de sete riscos",
      codigo: ["entram quatro bits", "cada risco tem a sua conta", "de 0 a 9 está combinado; e o resto?"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Entra", itens: bits(n).map((b, i) => item(b, `vale ${2 ** (3 - i)}`)) }, { nome: "Riscos", itens: Object.keys(RISCOS).map((r) => item(r, `${LUGAR[r]}: ${acesos(n).includes(r) ? "aceso" : "apagado"}`, acesos(n).includes(r) ? "atual" : "")) }], [conta("Entrou", n), conta("Quem olha lê", parece(n))]);
        ver(0, "Entra o 7: acendem três riscos.", 7);
        ver(1, "O 2 é o único algarismo que apaga o risco c.", 2);
        ver(1, "O 8 acende os sete.", 8);
        ver(2, "Entrou 12, que não é algarismo. O placar mostra um 9: errado, e com cara de certo.", 12);
      },
    },
  });
})();
