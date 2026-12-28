// A apuração de uma eleição, voto a voto, com o 9 para encerrar. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const candidatos = { 1: "José", 2: "Ana" };
  const votos = (n) => `${n} ${n === 1 ? "voto" : "votos"}`;

  function apurar(lista) {
    const c = { José: 0, Ana: 0, invalidos: 0, fim: false };
    for (const v of lista) {
      if (v === 9) {
        c.fim = true;
        break;
      }
      if (candidatos[v]) c[candidatos[v]]++;
      else c.invalidos++;
    }
    return c;
  }
  function resultado({ José: j, Ana: a }) {
    if (j + a === 0) return "sem votos válidos";
    return j === a ? "empate" : `venceu ${j > a ? "José" : "Ana"}`;
  }

  // Sem nenhum voto válido, o gráfico compara inválidos e válidos: as linhas de José e Ana seriam zero do começo ao fim.
  function eleicao(titulo, lista, ultimo) {
    const fim = lista.indexOf(9);
    // Sem o 9, a votação não acabou, e todos os números contam.
    const quando = fim < 0 ? lista.length : fim;
    const nenhum = !lista.slice(0, quando).some((n) => candidatos[n]);
    return {
      titulo,
      controle: "Números digitados",
      legenda: nenhum ? "Linha cheia: votos inválidos. Linha tracejada: votos válidos." : "Linha cheia: votos de José. Linha tracejada: votos de Ana.",
      valores: faixa(0, lista.length, 1),
      inicio: 0,
      mostrar: (v) => (v === 0 ? "Nenhum número" : `Digitado: ${lista[v - 1]}`),
      foto(v) {
        const lidos = lista.slice(0, v);
        const c = apurar(lidos);
        const n = lista[v - 1];
        let texto = "A votação vai começar: 1 é José, 2 é Ana, e 9 encerra.";
        if (v > 0 && v - 1 > quando) texto = "Este número veio depois do 9. Não conta para ninguém.";
        else if (n === 9) texto = ultimo;
        else if (v > 0) texto = candidatos[n] ? `Mais um voto para ${candidatos[n]}.` : `Ninguém tem o número ${n}. O voto conta como inválido.`;
        return {
          texto,
          conta: [`digitados: ${v === 0 ? "nenhum" : lidos.join(", ")}`, `resultado: ${c.fim ? resultado(c) : "ainda votando"}`],
          barras: [barra("José", c.José, 4, votos(c.José)), barra("Ana", c.Ana, 4, votos(c.Ana)), barra("Inválidos", c.invalidos, 4, votos(c.invalidos))],
          ys: nenhum ? [c.invalidos, c.José + c.Ana] : [c.José, c.Ana],
        };
      },
    };
  }

  const daEpoca = [1, 2, 1, 5, 9];
  return motor({
    venceu: eleicao("Alguém vence", [1, 2, 1, 5, 1, 9], "Acabou. José teve 3, Ana teve 1, e houve 1 inválido: 5 votos ao todo."),
    empate: eleicao("O empate que o pedido esqueceu", [1, 2, 2, 1, 9], "Acabou em 2 a 2. O pedido não dizia o que fazer. A decisão foi avisar que empatou."),
    semValidos: eleicao("Nenhum voto válido", [5, 7, 9], "Zero a zero não é empate: ninguém recebeu voto. O resultado diz isso."),
    depoisDoFim: eleicao("Votos depois do 9", [1, 9, 2, 2], "Encerrou com 1 voto para José. Veja o que acontece com os próximos."),
    lista: {
      titulo: "A lista que perdia o primeiro",
      controle: "Números lidos",
      legenda: "Linha cheia: itens na lista certa. Linha tracejada: itens na lista do programa da época.",
      valores: faixa(1, daEpoca.length, 1),
      inicio: 1,
      mostrar: (v) => `Lido: ${daEpoca[v - 1]}`,
      foto(v) {
        // O programa lia o próximo antes de mostrar: por isso falta o primeiro e entra o 9.
        const mostrou = daEpoca.slice(1, v);
        const certa = daEpoca.slice(0, v).filter((n) => n !== 9);
        const lista = (l) => (l.length ? l.join("; ") : "vazia");
        const itens = (n) => `${n} ${n === 1 ? "item" : "itens"}`;
        const texto = v === 1 ? "O 1 foi lido e contado, mas não apareceu na lista do programa." : v === 5 ? "As duas têm 4 itens, e só uma está certa. Contar não basta: compare o que há dentro." : "O programa mostra o que acabou de ler. O primeiro voto continua faltando.";
        return {
          texto,
          conta: [`certa: ${lista(certa)}`, `programa: ${lista(mostrou)}`],
          barras: [barra("Lista certa", certa.length, 4, itens(certa.length)), barra("No programa", mostrou.length, 4, itens(mostrou.length))],
          ys: [certa.length, mostrou.length],
        };
      },
    },
  });
})();
