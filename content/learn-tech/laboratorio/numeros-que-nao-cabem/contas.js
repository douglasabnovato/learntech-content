// Multiplicar e dividir bit a bit, cortar para uma gaveta menor e a fração sem fim. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const milhar = (n) => n.toLocaleString("pt-BR").replace("-", "−");
  const corta = (n, bits, comSinal) => { const m = 2 ** bits; const v = ((n % m) + m) % m; return comSinal && v >= m / 2 ? v - m : v; };
  return motor({
    vezes: {
      titulo: "23 × 13 só com somas",
      codigo: ["olhe o último bit do 13", "se é 1, some a parcela", "dobre a parcela e ande um bit"],
      rodar(foto) {
        const bits = [...(13).toString(2)].reverse();
        let total = 0;
        const ver = (linha, texto, k) => foto(linha, texto, [{ nome: "Bits do 13, do último ao primeiro", itens: bits.map((b, i) => item(b, i <= k ? `parcela ${23 * 2 ** i}` : "…", i === k ? "atual" : i < k ? "pronto" : "")) }], [conta("Total", total)]);
        ver(0, "O 13 em binário é 1101. Quantas somas serão feitas?", -1);
        bits.forEach((b, i) => {
          const p = 23 * 2 ** i;
          if (b === "1") { total += p; ver(1, `O bit é 1: some ${p}. O total vai a ${total}.`, i); }
          else ver(1, `O bit é 0: a parcela ${p} não entra.`, i);
        });
        ver(undefined, `Três somas, e não treze: ${total}. O número de voltas é o de bits.`, bits.length);
      },
    },
    dividir: {
      titulo: "100 ÷ 7, bit a bit",
      codigo: ["dobre a sobra e baixe um bit", "cabe 7? anote 1 e tire 7", "não cabe? anote 0"],
      rodar(foto) {
        const bits = [...(100).toString(2)];
        let [sobra, feito] = [0, ""];
        const ver = (linha, texto, k) => foto(linha, texto, [{ nome: "Bits do 100", itens: bits.map((b, i) => item(b, i < feito.length ? (feito[i] === "1" ? "coube" : "não coube") : "…", i === k ? "atual" : i < k && feito[i] === "1" ? "pronto" : "")) }], [conta("Sobra", sobra), conta("Resultado até aqui", feito || "…")]);
        ver(0, "O 100 em binário é 1100100. Em cada passo, só há duas respostas: cabe ou não cabe.", -1);
        bits.forEach((b, i) => {
          const fica = sobra * 2 + Number(b);
          const cabe = fica >= 7;
          sobra = cabe ? fica - 7 : fica;
          feito += cabe ? "1" : "0";
          ver(cabe ? 1 : 2, cabe ? `Baixou o ${b} e ficou ${fica}. Cabe 7: sobra ${sobra}.` : `Baixou o ${b} e ficou ${fica}. Não cabe 7.`, i);
        });
        ver(undefined, `${feito} é ${parseInt(feito, 2)}, e sobrou ${sobra}: 100 = 7 × ${parseInt(feito, 2)} + ${sobra}.`, bits.length);
      },
    },
    cortar: {
      titulo: "Da gaveta grande para a pequena",
      codigo: ["escreva o número em binário", "jogue fora os bits de cima", "leia o que ficou"],
      rodar(foto) {
        const ver = (linha, texto, n, largo, bits, comSinal, lido) => { const b = n.toString(2).padStart(largo, "0"); foto(linha, texto, [{ nome: "Bits, com o que sai à esquerda", itens: [item(b.slice(0, largo - bits), linha ? "jogado fora" : "vai sair", linha ? "marcado" : ""), ...Array.from({ length: bits / 4 }, (_, i) => item(b.slice(largo - bits + i * 4, largo - bits + i * 4 + 4), i === 0 && lido && comSinal ? "começa pelo sinal" : ""))] }], [conta("Era", milhar(n)), conta(`Lido em ${bits} bits`, lido ? milhar(corta(n, bits, comSinal)) : "…")]); };
        ver(0, "O 300 precisa de nove bits. A gaveta tem oito. O que se perde?", 300, 12, 8, false, false);
        ver(1, "Sai justamente um 1, que valia 256.", 300, 12, 8, false, false);
        ver(2, "Ficou 44: é o resto de 300 por 256. Nenhum aviso apareceu.", 300, 12, 8, false, true);
        ver(0, "Agora o 40.000, para 16 bits com sinal. Desta vez, só saem zeros.", 40000, 20, 16, true, false);
        ver(1, "Nada foi perdido. O número está salvo?", 40000, 20, 16, true, false);
        ver(2, "Não: o primeiro bit é 1, e em 16 bits ele é o sinal. Lê-se −25.536.", 40000, 20, 16, true, true);
      },
    },
    decimos: {
      titulo: "0,1 + 0,2",
      codigo: ["dobre a fração", "passou de 1? anote 1 e tire 1", "não passou? anote 0"],
      rodar(foto) {
        // A fração em décimos, inteira: 0,1 é 1 e 0,5 é 5. Dobrar e comparar com 10 não arredonda nada.
        const casas = (d, n) => { const l = []; let v = d; for (let i = 0; i < n; i++) { v *= 2; l.push([v >= 10 ? 1 : 0, v % 10]); v %= 10; } return l; };
        const ver = (linha, texto, d, n, soma = "…") => { const l = casas(d, n); foto(linha, texto, [{ nome: `Casas de 0,${d} em binário`, itens: l.map(([b, r], i) => item(b, `sobra 0,${r}`, i === n - 1 ? "atual" : r === 0 ? "pronto" : "")) }], [conta("0.1 + 0.2 na máquina", soma)]); };
        ver(2, "Comece pelo meio, 0,5. Dobrar dá 1 certo, e não sobra nada.", 5, 1);
        ver(2, "Agora 0,1. Dobrado é 0,2: anote 0.", 1, 1);
        ver(2, "0,4 e 0,8: mais dois zeros. Quando isso acaba?", 1, 3);
        ver(1, "1,6: anote 1, sobra 0,6. Depois 1,2: anote 1, sobra 0,2.", 1, 5);
        ver(0, "Mas 0,2 já tinha aparecido! O desenho se repete para sempre.", 1, 9);
        ver(undefined, "A máquina guarda o vizinho mais próximo, e o erro aparece na soma.", 1, 9, String(0.1 + 0.2));
      },
    },
  });
})();
