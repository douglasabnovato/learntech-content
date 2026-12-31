// As cenas desta demonstração: quatro filtros em fila, só os dois primeiros, a soma sem validar e a fila contra o aviso.
globalThis.Oficina = Memoria(
  (() => {
    const ENTRADA = [" Furadeira ; 3", "Escada;2", "furadeira;4", "Serrote;dois", "Lixadeira;1"];
    const FILTROS = ["limpar: sem espaço, minúsculas", "separar: nome e dias", "validos: só com dias acima de zero", "somar: por ferramenta"];
    const separar = (linha) => {
      const [nome, dias] = linha.trim().toLowerCase().split(";").map((x) => x.trim());
      return { nome, dias: Number(dias) };
    };
    const PARTES = [
      ["gravar", 40],
      ["multa", 30],
      ["e-mail", 200],
      ["painel", 30],
    ];
    const porcento = (p) => `${(100 * p).toFixed(1).replace(".", ",")}%`;

    return {
      tubos: {
        titulo: "Uma linha de cada vez",
        codigo: FILTROS,
        rodar(m, foto) {
          const v = m.variaveis;
          const soma = m.criar("Soma", {}).campos;
          ENTRADA.forEach((linha, i) => {
            const { nome, dias } = separar(linha);
            v.chegou = linha;
            v.saiu = dias > 0 ? `${nome}, ${dias}` : "nada";
            if (dias > 0) {
              const repetida = nome in soma;
              soma[nome] = (soma[nome] ?? 0) + dias;
              foto(i === 0 ? 0 : 3, i === 0 ? "O primeiro filtro tira os espaços e a maiúscula." : repetida ? "É a mesma furadeira, agora em minúsculas. Os dias se juntam." : "Passou pelos quatro filtros.", {
                muda: ["chegou", "saiu", `1.${nome}`],
              });
            } else foto(2, "\"dois\" não é número. O terceiro filtro barra, e a linha deveria ir para uma lista.", { muda: ["chegou", "saiu"] });
          });
          foto(3, "Só este filtro precisou esperar o fim. Os outros nunca viram o arquivo inteiro.", { olha: ["1"] });
        },
      },
      puxar: {
        titulo: "Quero só as duas primeiras",
        codigo: ["peça um item ao último filtro", "ele pede ao anterior", "o primeiro lê uma linha", "já tenho dois: pare"],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { "linhas lidas": 0, prontas: 0 });
          foto(0, "Quem está no fim puxa. Ninguém leu nada ainda.", { olha: ["linhas lidas"] });
          for (const linha of ENTRADA) {
            if (v.prontas === 2) break;
            v["linhas lidas"] += 1;
            const { nome, dias } = separar(linha);
            if (dias > 0) {
              v.prontas += 1;
              v[`item ${v.prontas}`] = `${nome}, ${dias}`;
              foto(2, "O pedido chega ao começo, uma linha é lida, e ela atravessa todos.", { muda: ["linhas lidas", "prontas", `item ${v.prontas}`] });
            }
          }
          foto(3, `Bastaram ${v["linhas lidas"]} das ${ENTRADA.length}. Num arquivo enorme, a economia também é.`, { olha: ["linhas lidas", "prontas"] });
        },
      },
      semValidar: {
        titulo: "Erro: tirar um filtro",
        codigo: ["limpar", "separar", "somar tudo", "# o certo", "validos antes de somar"],
        rodar(m, foto) {
          const v = m.variaveis;
          v["total de dias"] = 0;
          const itens = ENTRADA.map(separar);
          itens.slice(0, 3).forEach(({ dias }) => (v["total de dias"] += dias));
          foto(1, "As três primeiras linhas somam 3 + 2 + 4.", { muda: ["total de dias"] });
          v.serrote = "não é um número";
          v["total de dias"] = "não é um número";
          foto(2, "Somar com o que não é número estraga tudo o que já estava certo.", { errado: ["total de dias"], olha: ["serrote"], falha: "uma linha ruim apagou o total do mês" });
          v.serrote = "recusado";
          v["total de dias"] = itens.filter((i) => i.dias > 0).reduce((s, i) => s + i.dias, 0);
          foto(4, "Com o filtro no lugar, só o serrote fica de fora.", { muda: ["serrote", "total de dias"] });
        },
      },
      aviso: {
        titulo: "Em fila ou com aviso?",
        codigo: ["em fila: uma chama a outra", "gravar, multa, e-mail, painel", "com aviso: responda e avise", "gravar, multa", "e-mail e painel, depois"],
        rodar(m, foto) {
          const fila = m.criar("Em fila", { "a pessoa espera": "0 ms", "dá certo na hora": "100%" }).campos;
          const aviso = m.criar("Com aviso", { "a pessoa espera": "0 ms", "dá certo na hora": "100%" }).campos;
          let ms = 0;
          PARTES.forEach(([nome, demora], i) => {
            ms += demora;
            fila["a pessoa espera"] = `${ms} ms`;
            fila["dá certo na hora"] = porcento(0.99 ** (i + 1));
            m.variaveis.parte = `${nome}, ${demora} ms`;
            foto(1, nome === "e-mail" ? "A parte mais lenta, e a pessoa no balcão espera por ela." : "Mais uma parte que precisa estar de pé.", {
              muda: ["parte", "1.a pessoa espera", "1.dá certo na hora"],
            });
          });
          aviso["a pessoa espera"] = `${PARTES[0][1] + PARTES[1][1]} ms`;
          aviso["dá certo na hora"] = porcento(0.99 ** 2);
          m.variaveis.parte = "gravar e multa";
          foto(3, "Só o que ela precisa saber antes de sair.", { muda: ["parte", "2.a pessoa espera", "2.dá certo na hora"], olha: ["1.a pessoa espera"] });
          m.variaveis.parte = "e-mail e painel";
          foto(4, "O preço: o aviso tem de ficar guardado, e pode chegar duas vezes.", { muda: ["parte"], olha: ["2.a pessoa espera"] });
        },
      },
    };
  })(),
);
