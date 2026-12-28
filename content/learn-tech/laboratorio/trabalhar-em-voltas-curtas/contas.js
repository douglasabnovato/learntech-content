// Três consertos juntos ou em fila, o limite do quadro e a previsão pelas voltas feitas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const NOMES = ["azul", "vermelha", "verde"];
  // Devolve o que falta de cada um depois de tantos dias, e em que dia cada um ficou pronto.
  const andar = (juntas, dias) => {
    const falta = [4, 4, 4];
    const pronto = [0, 0, 0];
    let vez = 0;
    for (let dia = 1; dia <= dias; dia++) {
      while (falta[vez] === 0) vez = (vez + 1) % 3;
      falta[vez] -= 1;
      if (falta[vez] === 0) pronto[vez] = dia;
      if (juntas) vez = (vez + 1) % 3;
    }
    return { falta, pronto };
  };
  const quadro = (juntas) => (foto, linha, dias, texto) => {
    const { falta, pronto } = andar(juntas, dias);
    const fim = pronto.filter(Boolean);
    foto(linha, texto, [{ nome: "Os consertos", itens: NOMES.map((n, i) => item(n, pronto[i] ? `pronta, dia ${pronto[i]}` : `faltam ${falta[i]}`, pronto[i] ? "pronto" : falta[i] < 4 ? "atual" : "")) }], [conta("Dia", dias), conta("Prontas", fim.length), ...(fim.length === 3 ? [conta("Espera média", `${fim.reduce((a, b) => a + b) / 3} dias`)] : [])]);
  };
  return motor({
    juntas: {
      titulo: "Tudo ao mesmo tempo",
      codigo: ["um dia em cada bicicleta", "volta para a primeira", "termina o que falta"],
      rodar(foto) {
        const ver = quadro(true);
        ver(foto, 0, 0, "Três consertos de 4 dias e uma pessoa só. Ela começa todos, para ninguém ficar esperando.");
        ver(foto, 0, 3, "Dia 3: as três começaram. Nenhuma está pronta.");
        ver(foto, 1, 6, "Dia 6: as três estão pela metade. Todo mundo espera.");
        ver(foto, 1, 9, "Dia 9: falta um dia em cada uma, e ninguém levou nada para casa.");
        ver(foto, 2, 10, "Dia 10: sai a primeira.");
        ver(foto, 2, 12, "A vermelha saiu no dia 11, e a verde, no 12. A espera média foi de 11 dias.");
      },
    },
    fila: {
      titulo: "Uma de cada vez",
      codigo: ["termina a primeira", "termina a segunda", "termina a terceira"],
      rodar(foto) {
        const ver = quadro(false);
        ver(foto, 0, 0, "Os mesmos três consertos e a mesma pessoa. Agora, ela só começa depois de terminar.");
        ver(foto, 0, 4, "Dia 4: a azul está na rua. Do outro jeito, sairia no dia 10.");
        ver(foto, 1, 8, "Dia 8: a vermelha também.");
        ver(foto, 2, 12, "Dia 12: a última sai no mesmo dia de antes. A espera média caiu de 11 para 8.");
      },
    },
    limite: {
      titulo: "O limite da coluna",
      codigo: ["fazendo: no máximo 2", "coluna cheia: não puxa", "ajuda a testar", "abriu vaga: puxa a próxima"],
      rodar(foto) {
        const ver = (linha, texto, q) => foto(linha, texto, ["A fazer", "Fazendo", "Testando", "Pronto"].map((nome, i) => ({ nome, itens: q[i].map((n) => item(n, "", i === 3 ? "pronto" : i === 1 || i === 2 ? "atual" : "")) })), [conta("Fazendo", `${q[1].length} de 2`)]);
        ver(0, "Quatro consertos. Duas pessoas pegam um cada, e a coluna enche.", [["verde", "preta"], ["azul", "vermelha"], [], []]);
        ver(3, "A azul vai para o teste. Abriu uma vaga, e a verde entra.", [["preta"], ["verde", "vermelha"], ["azul"], []]);
        ver(1, "A coluna está cheia de novo. A preta espera, mesmo com vontade de começar.", [["preta"], ["verde", "vermelha"], ["azul"], []]);
        ver(2, "Em vez de começar outra, alguém ajuda a testar. A azul sai.", [["preta"], ["verde", "vermelha"], [], ["azul"]]);
        ver(3, "A vermelha vai para o teste, e só então a preta entra.", [[], ["verde", "preta"], ["vermelha"], ["azul"]]);
      },
    },
    voltas: {
      titulo: "Quantas voltas faltam?",
      codigo: ["o que já foi feito em cada volta", "divide pelo melhor ritmo", "divide pelo ritmo médio", "divide pelo pior ritmo"],
      rodar(foto) {
        const FEITAS = [5, 3, 6, 4];
        const FALTAM = 18;
        const media = FEITAS.reduce((a, b) => a + b) / FEITAS.length;
        const ver = (linha, texto, ritmo, resposta) => foto(linha, texto, [{ nome: "Histórias prontas em cada volta", itens: FEITAS.map((n, i) => item(String(n), `volta ${i + 1}`, n === ritmo && linha !== 2 ? "atual" : "")) }], [conta("Faltam", FALTAM), conta("Ritmo", ritmo ?? "nenhum ainda"), conta("Voltas", resposta ?? "sem conta")]);
        ver(0, "Quatro voltas feitas, e faltam 18 histórias. Quando termina?");
        const [bom, ruim] = [Math.max(...FEITAS), Math.min(...FEITAS)];
        ver(1, "Se todas forem como a melhor, três voltas. É torcida, e não previsão.", bom, Math.ceil(FALTAM / bom));
        ver(2, "Pela média, 4,5 por volta: quatro voltas.", String(media).replace(".", ","), Math.ceil(FALTAM / media));
        ver(3, "Se todas forem como a pior, seis. A resposta honesta: de 3 a 6, provavelmente 4.", ruim, Math.ceil(FALTAM / ruim));
      },
    },
  });
})();
