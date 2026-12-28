// O plano preguiçoso: nada até a ação, o plano que roda de novo e o filtro antes da junção. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LINHAS = Array.from({ length: 12 }, (_, i) => ({ casa: i + 1, hora: i * 2 })); // uma leitura a cada duas horas
  const cedo = (l) => l.hora < 4;
  const nome = (l) => item(`${l.hora}h`, `casa ${l.casa}`);
  return motor({
    nada: {
      titulo: "Nada até a ação",
      codigo: ["ler: anota no plano", "filtrar a madrugada: anota", "contar: é ação, roda o plano", "  cada linha passa pelo filtro"],
      rodar(foto) {
        const plano = [];
        let lidas = 0;
        const passaram = [];
        const ver = (linha, texto, resposta = "-", i = -1) => foto(linha, texto, [{ nome: "O plano", itens: plano.map((p, k) => item(p, "", k === plano.length - 1 && i < 0 ? "atual" : "pronto")) }, { nome: "O arquivo", itens: LINHAS.map((l, k) => ({ ...nome(l), estado: k === i ? "marcado" : k < lidas ? "pronto" : "" })) }], [conta("Linhas lidas", lidas), conta("Passaram no filtro", passaram.length), conta("Resposta", resposta)]);
        plano.push("ler"); ver(0, "Mandei ler o arquivo. A ordem voltou na hora, e nenhuma linha foi lida.");
        plano.push("filtrar"); ver(1, "Mandei ficar só com a madrugada, antes das 4 horas. Também voltou na hora: só foi anotado.");
        plano.push("contar"); ver(2, "Contar é uma ação: alguém quer um número. Agora o plano começa a rodar.");
        for (const parada of [1, 2, 3, 12]) {
          while (lidas < parada) { if (cedo(LINHAS[lidas])) passaram.push(lidas); lidas++; }
          const ultima = LINHAS[lidas - 1];
          if (parada < 12) ver(3, cedo(ultima) ? `Leu a das ${ultima.hora}h: passa no filtro.` : `Leu a das ${ultima.hora}h: não é madrugada, fica de fora. As próximas também.`, "-", lidas - 1);
          else ver(2, `Chegou ao fim: ${passaram.length} leituras de madrugada. O trabalho todo aconteceu depois do pedido.`, passaram.length);
        }
      },
    },
    denovo: {
      titulo: "O plano roda de novo",
      codigo: ["contar: roda o plano inteiro", "contar outra vez: roda de novo", "guardar: anota “fique com isto”", "contar: usa o que guardou"],
      rodar(foto) {
        let [lidas, guardada] = [0, false];
        const graficos = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Gráficos do painel", itens: graficos.map((g, k) => item(g.nome, `leu ${g.leu}`, k === graficos.length - 1 ? "atual" : "pronto")) }, { nome: "Na memória", itens: guardada ? LINHAS.filter(cedo).map((l) => ({ ...nome(l), estado: "marcado" })) : [] }], [conta("Linhas lidas ao todo", lidas)]);
        const desenhar = (n, guardando) => { const leu = guardada ? 0 : LINHAS.length; lidas += leu; if (guardando) guardada = true; graficos.push({ nome: `gráfico ${n}`, leu }); };
        ver(0, "Um painel com três gráficos sobre a mesma madrugada. O arquivo tem 12 linhas.");
        desenhar(1); ver(0, "O primeiro gráfico é uma ação: o plano lê as 12 linhas.");
        desenhar(2); ver(1, "O segundo pede a mesma coisa. Ninguém guardou, então lê tudo outra vez.");
        desenhar(3); ver(1, `E o terceiro também: ${lidas} linhas lidas, para uma pergunta só.`);
        const antes = lidas; lidas = 0; graficos.length = 0;
        ver(2, "De novo, agora mandando guardar. Guardar também é preguiçoso: nada foi lido ainda.");
        desenhar(1, true); ver(3, "O primeiro gráfico lê o arquivo, e o resultado fica na memória.");
        desenhar(2); ver(3, "O segundo não abre o arquivo: usa o que está guardado.");
        desenhar(3); ver(3, `O terceiro também. Foram ${lidas} linhas, em vez de ${antes}. Ao terminar, solte a memória.`);
      },
    },
    antes: {
      titulo: "Filtrar antes de juntar",
      codigo: ["junta com o cadastro, pela rede", "  e só depois filtra", "filtra a madrugada primeiro", "  e junta só o que sobrou"],
      rodar(foto) {
        const ver = (linha, texto, viajam, ficam) => foto(linha, texto, [{ nome: "Leituras que viajam pela rede", itens: viajam.map((l) => ({ ...nome(l), estado: "atual" })) }, { nome: "Leituras no resultado", itens: ficam.map((l) => ({ ...nome(l), estado: "pronto" })) }], [conta("Viajaram", viajam.length), conta("Servem", ficam.length)]);
        const servem = LINHAS.filter(cedo);
        ver(0, "Queremos o bairro de cada leitura da madrugada. O bairro está no cadastro, em outra máquina.", [], []);
        ver(0, "Juntando primeiro, as 12 leituras viajam até o cadastro.", LINHAS, []);
        ver(1, `Só então vem o filtro, e ${LINHAS.length - servem.length} delas viajaram à toa.`, LINHAS, servem);
        ver(2, "Agora o filtro vem antes. Cada máquina resolve com o que tem, sem rede.", [], []);
        ver(3, `Viajam ${servem.length}, um sexto do total, e o resultado é o mesmo. O Spark muitas vezes faz essa troca sozinho.`, servem, servem);
      },
    },
  });
})();
