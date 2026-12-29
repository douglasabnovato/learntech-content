// Onze participações e nove exibições: quantas linhas saem da junção? Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // Programa, dia de maio e hora. As duas listas estão na ordem do tempo.
  const nomes = { 1: "Café da Rua", 2: "Roda de Choro", 3: "Plantão da Chuva", 4: "Conta Outra" };
  const partir = (lista) => lista.map((x) => x.split("|"));
  const exibicoes = partir(["1|4|07", "1|4|19", "2|4|20", "1|5|07", "3|5|23", "1|6|07", "4|6|10", "2|6|20", "4|7|10"]);
  const participacoes = partir(["1|4|07", "1|4|07", "1|4|19", "2|4|20", "2|4|20", "1|5|07", "3|5|23", "1|6|07", "4|6|10", "2|6|20", "4|7|10"]);
  const pares = (p, colunas) => exibicoes.filter((e) => p.slice(0, colunas).every((x, i) => x === e[i])).length;
  const linhas = (colunas, ate = participacoes.length) => participacoes.slice(0, ate).reduce((t, p) => t + pares(p, colunas), 0);
  const extenso = { 1: "uma exibição só", 2: "duas exibições", 4: "quatro exibições" };

  const condicoes = [
    ["Nenhuma", 0, "Sem condição, cada participação casa com todas as exibições: 11 × 9."],
    ["Só o programa", 1, "Cada participação casa com todas as exibições do programa, e não só com a sua."],
    ["Programa e dia", 2, "Quase. No dia 4 há dois Cafés da Rua, e três participações saem dobradas."],
    ["Mais a hora", 3, "A chave inteira: uma linha para cada participação, como se esperava."],
  ].map(([nome, colunas, texto]) => ({ nome, colunas, texto, n: linhas(colunas) }));

  return motor({
    condicao: {
      titulo: "A condição que falta",
      controle: "Condição da junção",
      legenda: "Uma barra por condição, com o número de linhas. Linha tracejada: as 11 que se esperam.",
      valores: faixa(0, condicoes.length - 1, 1),
      inicio: 0,
      mostrar: (v) => condicoes[v].nome,
      foto(v) {
        const c = condicoes[v];
        return {
          texto: c.texto,
          conta: [c.colunas ? `ON ${["programa", "dia", "hora"].slice(0, c.colunas).join(", ")}` : "sem ON", `${c.n} − 11 = ${c.n - 11} linhas a mais`],
          barras: [barra("Linhas", c.n, 99, String(c.n)), barra("Esperadas", 11, 99, "11")],
          lista: { itens: condicoes.map(({ nome, n }) => ({ rotulo: nome, n })), maximo: 99, corte: 11 },
        };
      },
    },
    participacoes: {
      titulo: "De onde vêm as 31 linhas",
      controle: "Participações já juntadas",
      legenda: "Linha cheia: juntando só pelo programa. Linha tracejada: pela chave inteira.",
      valores: faixa(0, participacoes.length, 1),
      inicio: 0,
      mostrar: (n) => (n === 1 ? "1 participação" : `${n} participações`),
      foto(n) {
        const p = participacoes[n - 1];
        const quantas = p ? pares(p, 1) : 0;
        return {
          texto: !p
            ? "Ainda não há nenhuma linha."
            : quantas > 1
              ? `${nomes[p[0]]}: ${extenso[quantas]} na semana. Saem ${quantas} linhas, e só 1 é a certa.`
              : `${nomes[p[0]]}: ${extenso[1]} na semana. Sai 1 linha, e por sorte está certo.`,
          conta: [p ? `esta: programa ${p[0]}, dia ${p[1]}, ${p[2]}h` : "nenhuma participação ainda", `só pelo programa: ${linhas(1, n)} linhas`],
          barras: [barra("Só o programa", linhas(1, n), 31, String(linhas(1, n))), barra("Chave inteira", linhas(3, n), 31, String(linhas(3, n)))],
          ys: [linhas(1, n), linhas(3, n)],
        };
      },
    },
    ouvintes: {
      titulo: "Os 120 ouvintes que viraram 480",
      controle: "Participantes na exibição",
      legenda: "Linha cheia: a soma dos ouvintes depois da junção. Linha tracejada: os ouvintes medidos.",
      valores: faixa(1, 4, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 participante" : `${n} participantes`),
      foto(n) {
        return {
          texto: n === 1 ? "Um participante, uma linha: a soma acerta, e ninguém desconfia." : `Os 120 ouvintes se repetem em cada participação. A soma diz ${120 * n}.`,
          conta: [`SUM(ouvintes) = ${n} × 120 = ${120 * n}`, "MAX(ouvintes) = 120"],
          barras: [barra("Somando", 120 * n, 480, String(120 * n)), barra("De verdade", 120, 480, "120")],
          ys: [120 * n, 120],
        };
      },
    },
    juntos: {
      titulo: "Quem falou com quem",
      controle: "Participantes na exibição",
      legenda: "Linha cheia: a tabela com ela mesma, sem cuidado. Linha tracejada: com a.pessoa < b.pessoa.",
      valores: faixa(1, 20, 1),
      inicio: 3,
      mostrar: (n) => (n === 1 ? "1 participante" : `${n} participantes`),
      foto(n) {
        const par = (n * (n - 1)) / 2;
        return {
          texto: n === 1 ? "Sozinho, ainda sai uma linha: a pessoa com ela mesma." : `Sem o sinal de menor, ${n} linhas são a pessoa com ela mesma, e cada par sai duas vezes.`,
          conta: [`sem cuidado: ${n} × ${n} = ${n * n}`, `pares: ${n} × ${n - 1} ÷ 2 = ${par}`],
          barras: [barra("Sem cuidado", n * n, 400, numero(n * n)), barra("Pares", par, 400, numero(par))],
          ys: [n * n, par],
        };
      },
    },
  });
})();
