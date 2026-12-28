// As peças do terminal (grep, sort, uniq e head) refeitas em poucas linhas, para ver o texto que sai de cada uma. Sem tela.
globalThis.Contas = (() => {
  const { faixa, barra, motor } = Regua;
  const registro = ["ERRO disco", "ok", "ERRO rede", "ERRO disco", "ERRO rede", "ok", "ERRO rede"];
  const compara = (a, b) => (a < b ? -1 : a > b ? 1 : 0);
  const pecas = {
    filtrar: { nome: "grep", comando: "grep ERRO", faz: (t) => t.filter((l) => l.includes("ERRO")) },
    ordenar: { nome: "sort", comando: "sort", faz: (t) => [...t].sort(compara) },
    juntar: {
      nome: "uniq -c",
      comando: "uniq -c",
      // Só compara com a linha de cima: é daí que vem o erro da segunda cena.
      faz(t) {
        const grupos = [];
        for (const l of t) {
          const ultimo = grupos[grupos.length - 1];
          if (ultimo && ultimo.l === l) ultimo.n++;
          else grupos.push({ l, n: 1 });
        }
        return grupos.map((g) => `${g.n} ${g.l}`);
      },
    },
    porNumero: { nome: "sort -rn", comando: "sort -rn", faz: (t) => [...t].sort((a, b) => parseInt(b, 10) - parseInt(a, 10) || compara(b, a)) },
    primeira: { nome: "head -n 1", comando: "head -n 1", faz: (t) => t.slice(0, 1) },
  };
  const linhas = (n) => `${n} ${n === 1 ? "linha" : "linhas"}`;

  // Cada posição da régua liga uma peça a mais, na ordem da lista.
  function montagem(titulo, nomes, textos) {
    const fila = nomes.map((n) => pecas[n]);
    return {
      titulo,
      controle: "Peças ligadas",
      legenda: "Linha cheia: quantas linhas o texto tem depois de cada peça.",
      valores: faixa(0, fila.length, 1),
      inicio: 0,
      mostrar: (v) => (v === 0 ? "Nenhuma peça" : `Peça ${v}: ${fila[v - 1].nome}`),
      foto(v) {
        const ligadas = fila.slice(0, v);
        const saida = ligadas.reduce((t, p) => p.faz(t), registro);
        const comando = v === 0 ? "cat registro.txt" : ligadas.map((p, i) => (i === 0 ? `${p.comando} registro.txt` : p.comando)).join(" | ");
        return {
          texto: textos[v],
          conta: [`$ ${comando}`, ...saida],
          barras: [barra("Texto que sai", saida.length, registro.length, linhas(saida.length))],
          ys: [saida.length],
        };
      },
    };
  }

  return motor({
    certa: montagem("As quatro peças", ["filtrar", "ordenar", "juntar", "porNumero"], [
      "O registro tem 7 linhas misturadas. Ele está em “O comando e o texto que sai”.",
      "Ficaram só as linhas com ERRO. A ordem ainda é a do registro.",
      "As linhas iguais ficaram juntas. Nenhuma sumiu: ainda são 5.",
      "As vizinhas iguais viraram uma linha só, com a conta na frente.",
      "O maior número subiu. O erro que mais se repete é o de rede: 3 vezes.",
    ]),
    semOrdenar: montagem("Sem a primeira ordenação", ["filtrar", "juntar", "porNumero"], [
      "O mesmo registro. Desta vez, falta uma peça na fila.",
      "Ficaram só as linhas com ERRO, e as iguais estão separadas.",
      "Só as duas últimas eram vizinhas. O mesmo erro aparece em mais de uma linha.",
      "O comando não reclama, e a resposta está errada: rede aparece com 2, e são 3.",
    ]),
    semFiltrar: montagem("Sem o filtro", ["ordenar", "juntar", "porNumero"], [
      "O mesmo registro, agora sem a peça que escolhe os erros.",
      "As iguais ficaram juntas, e as linhas de ok vieram também.",
      "A contagem está certa, mas inclui o que não é erro.",
      "O ok entrou na lista de erros. Sem o filtro, a pergunta muda.",
    ]),
    soUma: montagem("Uma peça a mais", ["filtrar", "ordenar", "juntar", "porNumero", "primeira"], [
      "O mesmo registro. Agora queremos só a resposta, numa linha.",
      "Ficaram só as linhas com ERRO.",
      "As iguais ficaram juntas.",
      "Cada erro ficou com a sua conta.",
      "O maior número está em cima.",
      "Só a primeira linha passa. Nenhuma das outras peças precisou mudar.",
    ]),
  });
})();
