// Tempo de um programa, parte que não melhorou, médias que se contradizem e o valor do meio. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 1) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  // Média de ciclos: cada tipo com a sua parte, em %, e o seu custo.
  const media = (custos) => [60, 30, 10].reduce((s, parte, i) => s + (parte * custos[i]) / 100, 0);
  // 100 milhões de instruções, com o relógio em GHz. Resultado em ms.
  const tempo = (custos, ghz) => (100 * media(custos)) / ghz;
  return motor({
    consertos: {
      titulo: "Três consertos",
      codigo: ["média = soma de parte × ciclos", "tempo = instruções × média ÷ relógio"],
      rodar(foto) {
        const ver = (linha, texto, custos, ghz, mudou = -1) => foto(linha, texto, [{ nome: "Ciclos de cada tipo", itens: ["contas, 60%", "memória, 30%", "desvios, 10%"].map((n, i) => item(n, `${custos[i]} ${custos[i] > 1 ? "ciclos" : "ciclo"}`, i === mudou ? "atual" : "")) }], [conta("Relógio", `${ghz} GHz`), conta("Média", linha === undefined || linha === 1 ? `${br(media(custos))} ciclos` : "…"), conta("Tempo", linha === undefined || linha === 1 ? `${br(tempo(custos, ghz))} ms` : "…")]);
        ver(0, "São 100 milhões de instruções. Some cada parte vezes os seus ciclos. Que média dá?", [1, 4, 2], 2);
        ver(1, "Média de 2 ciclos, a 2 GHz: 100 ms. Agora, um conserto de cada vez.", [1, 4, 2], 2);
        ver(1, "Memória duas vezes mais rápida: 70 ms.", [1, 2, 2], 2, 1);
        ver(0, "Volte a memória e ponha um relógio de 3 GHz. Vai ficar melhor que 70?", [1, 4, 2], 3);
        ver(1, "Não: a memória não acelerou, e agora custa 6 ciclos. São 86,7 ms.", [1, 6, 2], 3, 1);
        ver(1, "E com contas de graça, que ninguém sabe fazer? Os mesmos 70 ms da memória.", [0, 4, 2], 2, 0);
      },
    },
    parte: {
      titulo: "A parte que você não mexeu",
      codigo: ["meça as partes", "melhore uma", "some de novo"],
      rodar(foto) {
        const antes = [700, 200, 100];
        const ver = (linha, texto, p, mudou = -1) => { const total = p.reduce((a, b) => a + b, 0); foto(linha, texto, [{ nome: "Partes da página", itens: ["imagens", "consulta", "código"].map((n, i) => item(n, `${p[i]} ms`, i === mudou ? "atual" : "")) }], [conta("Total", `${br(total)} ms`), conta("Mais rápido", `${br(1000 / total, 2)} vez`)]); };
        ver(0, "Uma página leva 1.000 ms. Em qual parte você mexeria primeiro?", antes);
        ver(1, "O código ficou dez vezes mais rápido: de 100 para 10 ms.", [700, 200, 10], 2);
        ver(1, "Agora as imagens, só duas vezes mais rápidas: de 700 para 350.", [350, 200, 100], 0);
        ver(2, "Duas vezes na parte grande vale mais que dez na pequena. E com o código em zero?", [350, 200, 100], 0);
        ver(2, "Com as imagens de volta em 700, são 900 ms. O ganho não passa da parte em que você mexe.", [700, 200, 0], 2);
      },
    },
    medias: {
      titulo: "Duas médias que brigam",
      codigo: ["divida: tempo da referência ÷ tempo dele", "média comum: some e divida por 2", "geométrica: raiz do produto"],
      rodar(foto) {
        const T = { A: [10, 10], C: [20, 2] };
        const vezes = (ref, quem) => T[quem].map((t, i) => T[ref][i] / t);
        const comum = ([a, b]) => (a + b) / 2;
        const geo = ([a, b]) => Math.sqrt(a * b);
        const ver = (linha, texto, ref, quem, k) => { const v = ref && vezes(ref, quem); foto(linha, texto, ["A", "C"].map((n) => ({ nome: `Computador ${n}`, itens: T[n].map((t, i) => item(`${t} s`, `programa ${i + 1}`, n === quem ? "atual" : "")) })), [conta("Vezes mais rápido", v ? v.map((x) => br(x, 2)).join(" e ") : "…"), conta("Média comum", v && k > 0 ? br(comum(v), 2) : "…"), conta("Geométrica", v && k > 1 ? br(geo(v), 2) : "…")]); };
        ver(0, "Dois computadores e dois programas. Qual deles é o mais rápido no geral?", null, null, 0);
        ver(1, "Com o A de referência, o C foi 0,5 e 5 vezes. Média comum 2,75: o C ganha.", "A", "C", 1);
        ver(1, "Troque a referência: agora é o A que foi 2 e 0,2 vezes. Média 1,1: o A ganha!", "C", "A", 1);
        ver(2, "A geométrica do A dá 0,63, menos que 1: o A perde.", "C", "A", 2);
        ver(2, "Pelo outro lado, dá 1,58 para o C. As duas voltas concordam: ganha o C.", "A", "C", 2);
      },
    },
    meio: {
      titulo: "Cinco medidas",
      codigo: ["rode várias vezes", "ponha em ordem", "fique com a do meio"],
      rodar(foto) {
        const m = [40, 41, 40, 95, 40];
        const ordem = [...m].sort((a, b) => a - b);
        const media5 = m.reduce((a, b) => a + b, 0) / m.length;
        const ver = (linha, texto, l, marca, a, b) => foto(linha, texto, [{ nome: "Tempos, em ms", itens: l.map((v, i) => item(v, "", marca(v, i))) }], [conta("Média", a), conta("Valor do meio", b)]);
        ver(0, "O mesmo teste, cinco vezes. Que número você contaria aos outros?", m, () => "", "…", "…");
        ver(0, "A média dá 51,2. Nenhuma das cinco vezes foi perto disso.", m, (v) => (v === 95 ? "marcado" : ""), br(media5), "…");
        ver(1, "Ponha em ordem. A de 95 vai para a ponta.", ordem, (v) => (v === 95 ? "marcado" : ""), br(media5), "…");
        ver(2, "A do meio é 40. Conte essa, e conte também que houve uma de 95.", ordem, (v, i) => (i === 2 ? "atual" : v === 95 ? "marcado" : ""), br(media5), String(ordem[2]));
      },
    },
  });
})();
