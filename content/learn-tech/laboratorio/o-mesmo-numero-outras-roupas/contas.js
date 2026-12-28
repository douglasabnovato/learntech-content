// Trocar de base e testar o 9 e o 11 pelos algarismos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const menos = (n) => String(n).replace("-", "−");
  return motor({
    sete: {
      titulo: "156 na base 7",
      codigo: ["divida por 7 e guarde o resto", "divida o quociente", "chegou a 0? leia de baixo para cima"],
      rodar(foto) {
        let n = 156;
        const contas = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Divisões por 7", itens: contas.map((c, i) => item(`${c.de} ÷ 7`, `dá ${c.q}, resto ${c.r}`, i === contas.length - 1 && linha < 2 ? "atual" : "")) }], [conta("Falta dividir", n), conta("Escrito até aqui", contas.length ? [...contas].reverse().map((c) => c.r).join("") : "…")]);
        ver(0, "O número 156, na base 10. Vamos dividir por 7 até acabar.");
        while (n > 0) {
          contas.push({ de: n, q: Math.floor(n / 7), r: n % 7 });
          const { de, q, r } = contas.at(-1);
          n = q;
          ver(contas.length === 1 ? 0 : 1, `${de} dividido por 7 dá ${q}, e sobra ${r}. É o algarismo mais à ${contas.length === 1 ? "direita" : "esquerda até aqui"}.`);
        }
        ver(2, "Leia de baixo para cima: 312. Confira: 3 × 49 + 1 × 7 + 2 = 156.");
      },
    },
    hexa: {
      titulo: "De 2 para 16, sem conta",
      codigo: ["separe de quatro em quatro", "cada grupo vale de 0 a 15", "de 10 em diante, use letras"],
      rodar(foto) {
        const bits = (156).toString(2);
        const grupos = [bits.slice(0, 4), bits.slice(4)];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Os grupos", itens: grupos.map((g, i) => item(g, i < ate ? `vale ${parseInt(g, 2)}` : "quatro bits", i === ate - 1 ? "atual" : "")) }], [conta("Na base 16", grupos.slice(0, ate).map((g) => parseInt(g, 2).toString(16).toUpperCase()).join("") || "…")]);
        ver(0, "156 em base 2 é 10011100. Corte no meio: dois grupos de quatro.", 0);
        ver(1, "1001 vale 8 + 1 = 9.", 1);
        ver(2, "1100 vale 8 + 4 = 12, que se escreve C. Dá certo porque 16 é 2 × 2 × 2 × 2.", 2);
      },
    },
    nove: {
      titulo: "Tirar os noves do 8.523",
      codigo: ["cada casa é noves mais 1", "os noves saem", "sobram os algarismos"],
      rodar(foto) {
        const CASAS = [[8, 999], [5, 99], [2, 9], [3, 0]];
        let soma = 0;
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "As casas", itens: CASAS.map(([d, n], i) => item(d, i < ate ? "sobrou" : n ? `× (${n} + 1)` : "× 1", i === ate - 1 ? "atual" : i < ate ? "pronto" : "")) }], [conta("Soma do que sobrou", soma), conta("Resto por 9", ate === 4 ? soma % 9 : "…")]);
        ver(0, "8.523 é 8 × (999 + 1) + 5 × (99 + 1) + 2 × (9 + 1) + 3.", 0);
        CASAS.forEach(([d, n], i) => {
          soma += d;
          ver(i === 3 ? 2 : 1, i === 3 ? "O 3 já está sozinho. A soma dá 18, que é múltiplo de 9. Então 8.523 também é." : `${d} × ${n} é múltiplo de 9: sai. Sobra o ${d}.`, i + 1);
        });
      },
    },
    onze: {
      titulo: "O 11 e os sinais trocados",
      codigo: ["comece pela direita, com mais", "troque o sinal a cada casa", "deu múltiplo de 11?"],
      rodar(foto) {
        const doFim = [...String(9273)].reverse().map(Number);
        let soma = 0;
        const usados = [];
        doFim.forEach((d, i) => {
          const s = i % 2 ? -d : d;
          soma += s;
          usados.push(s);
          foto(i === 0 ? 0 : i === 3 ? 2 : 1, i === 0 ? "9.273, da direita para a esquerda. O 3 entra com mais." : i === 3 ? "O 9 entra com menos: −11. É múltiplo de 11, e 9.273 = 11 × 843." : `O ${d} entra com ${s < 0 ? "menos" : "mais"}.`, [{ nome: "Da direita para a esquerda", itens: doFim.map((x, k) => item(k < usados.length ? menos(usados[k]) : x, k < usados.length ? "entrou" : "espera", k === i ? "atual" : "")) }], [conta("Soma alternada", menos(soma))]);
        });
      },
    },
  });
})();
