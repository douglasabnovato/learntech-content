// Mil dias, um resto negativo e os quadrados por 3. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const DIAS = ["sábado", "domingo", "segunda", "terça", "quarta", "quinta", "sexta"];
  const resto = (a, b) => ((a % b) + b) % b;
  return motor({
    dias: {
      titulo: "Daqui a mil dias",
      codigo: ["o que se repete? a semana, 7", "divida e fique com o resto", "ande só o resto"],
      rodar(foto) {
        const ver = (linha, texto, anda, r) => foto(linha, texto, [{ nome: "Hoje é sábado", itens: DIAS.map((d, i) => item(d, `resto ${i}`, i === anda ? "atual" : "")) }], [conta("Dias", 1000), conta("Semanas inteiras", r === null ? "…" : Math.floor(1000 / 7)), conta("Sobram", r === null ? "…" : r)]);
        ver(0, "Hoje é sábado. Que dia será daqui a mil dias?", 0, null);
        ver(1, "Mil dias são 142 semanas inteiras, e sobram 6. As semanas não mudam o dia.", 0, resto(1000, 7));
        ver(2, "Ande só 6: domingo, segunda, terça, quarta, quinta, sexta.", resto(1000, 7), resto(1000, 7));
      },
    },
    negativo: {
      titulo: "−17 dividido por 5",
      codigo: ["o resto vai de 0 a 4", "é negativo? some 5", "cada soma tira 1 do quociente"],
      rodar(foto) {
        let [r, q] = [-17, 0];
        const vistos = [r];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "O que sobra", itens: vistos.map((v, i) => item(String(v).replace("-", "−"), `q = ${String(-i || 0).replace("-", "−")}`, i === vistos.length - 1 ? (v >= 0 ? "pronto" : "atual") : "")) }], [conta("Quociente", String(q).replace("-", "−")), conta("Resto", r >= 0 ? r : "ainda negativo")]);
        ver(0, "−17 = 5 × 0 − 17. O que sobra não pode ser negativo.");
        while (r < 0) {
          r += 5;
          q -= 1;
          vistos.push(r);
          ver(r < 0 ? 1 : 2, r === -2 ? "Sobra −2. É aqui que JavaScript, C e Java param. Ainda não serve." : r >= 0 ? "Sobra 3: entrou entre 0 e 4. Então −17 = 5 × (−4) + 3." : `Some 5: sobra ${String(r).replace("-", "−")}. Ainda é negativo.`);
        }
      },
    },
    quadrados: {
      titulo: "Um quadrado, por 3",
      codigo: ["todo número deixa 0, 1 ou 2", "eleve ao quadrado", "que restos aparecem?"],
      rodar(foto) {
        const vistos = [];
        const frases = ["0 deixa 0, e o quadrado também.", "1 deixa 1, e o quadrado também.", "2 deixa 2. O quadrado é 4, que deixa 1.", "3 deixa 0. O quadrado é 9: resto 0.", "4 deixa 1. O quadrado é 16: resto 1.", "5 deixa 2. O quadrado é 25: resto 1. O 2 nunca aparece, e 3.000.002 não é quadrado."];
        frases.forEach((texto, n) => {
          vistos.push(n);
          foto(n === 5 ? 2 : n < 3 ? 0 : 1, texto, [{ nome: "Números", itens: vistos.map((v) => item(v, `resto ${v % 3}`, v === n ? "atual" : "")) }, { nome: "Quadrados", itens: vistos.map((v) => item(v * v, `resto ${(v * v) % 3}`, v === n ? "atual" : "")) }], [conta("Restos dos quadrados", [...new Set(vistos.map((v) => (v * v) % 3))].sort().join(" e "))]);
        });
      },
    },
  });
})();
