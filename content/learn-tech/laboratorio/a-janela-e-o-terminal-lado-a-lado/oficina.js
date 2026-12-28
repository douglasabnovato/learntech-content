// As cenas desta demonstração: cada comando e o que ele muda nas pastas.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });
  const arquivos = (...nomes) => Object.fromEntries(nomes.map((nome) => [nome, cru("arquivo")]));
  const pasta = (m, nome, conteudo = {}) => m.criar(nome, conteudo);
  const mover = (de, para, nomes) =>
    nomes.forEach((nome) => {
      para.campos[nome] = de.campos[nome];
      delete de.campos[nome];
    });

  return {
    arrumar: {
      titulo: "Arrumar os arquivos da viagem",
      codigo: ["mkdir -p viagem/fotos viagem/recibos", "cd viagem", "touch praia.jpg serra.jpg hotel.pdf", "mv *.jpg fotos/", "mv hotel.pdf recibos/"],
      rodar(m, foto) {
        const viagem = pasta(m, "viagem");
        const fotos = pasta(m, "fotos");
        const recibos = pasta(m, "recibos");
        Object.assign(viagem.campos, { fotos: cru("pasta"), recibos: cru("pasta") });
        foto(0, "Três pastas novas. As duas de baixo ficam dentro de viagem.", { muda: ["1.fotos", "1.recibos"], olha: ["2", "3"] });
        foto(1, "É como abrir a pasta na janela: agora você está em viagem.", { olha: ["1"] });
        Object.assign(viagem.campos, arquivos("praia.jpg", "serra.jpg", "hotel.pdf"));
        foto(2, "O touch cria arquivos vazios, só para o ensaio.", { muda: ["1.praia.jpg", "1.serra.jpg", "1.hotel.pdf"] });
        mover(viagem, fotos, ["praia.jpg", "serra.jpg"]);
        foto(3, "O * vale por qualquer começo. Os dois .jpg mudaram de pasta de uma vez.", { muda: ["2.praia.jpg", "2.serra.jpg"], olha: ["1"] });
        mover(viagem, recibos, ["hotel.pdf"]);
        foto(4, "Na janela, seria arrastar o arquivo para a outra pasta.", { muda: ["3.hotel.pdf"], olha: ["1"] });
      },
    },
    lote: {
      titulo: "Renomear em lote",
      codigo: ["cd fotos", "for f in *.jpg; do", '  mv "$f" "2026-12-$f"', "done", "ls"],
      rodar(m, foto) {
        const fotos = pasta(m, "fotos", arquivos("praia.jpg", "serra.jpg"));
        foto(0, "Duas fotos, e todas vão ganhar a data no nome.", { olha: ["1"] });
        for (const nome of ["praia.jpg", "serra.jpg"]) {
          m.variaveis.f = nome;
          foto(1, `A caixa f guarda um nome por vez. Agora é ${nome}.`, { muda: ["f"], olha: [`1.${nome}`] });
          mover(fotos, { campos: {} }, [nome]);
          fotos.campos[`2026-12-${nome}`] = cru("arquivo");
          foto(2, "O mv também troca o nome. As aspas protegem nomes com espaço.", { muda: [`1.2026-12-${nome}`], olha: ["f"] });
        }
        m.tela.push("2026-12-praia.jpg", "2026-12-serra.jpg");
        foto(4, "Com duas fotos ou com trezentas, as linhas são as mesmas.", { olha: ["1"] });
      },
    },
    copia: {
      titulo: "A cópia é outra coisa",
      codigo: ["cp -R fotos copia", "mv fotos/praia.jpg fotos/mar.jpg", "ls copia"],
      rodar(m, foto) {
        const fotos = pasta(m, "fotos", arquivos("praia.jpg", "serra.jpg"));
        pasta(m, "copia", arquivos("praia.jpg", "serra.jpg"));
        foto(0, "O -R copia a pasta com tudo o que há dentro. Sem ele, o cp reclama.", { muda: ["2"], olha: ["1"] });
        delete fotos.campos["praia.jpg"];
        fotos.campos["mar.jpg"] = cru("arquivo");
        foto(1, "O nome mudou na pasta original.", { muda: ["1.mar.jpg"], olha: ["2.praia.jpg"] });
        m.tela.push("praia.jpg", "serra.jpg");
        foto(2, "A cópia continua como estava.", { olha: ["2"] });
      },
    },
    apagar: {
      titulo: "Erro: apagar sem ensaiar",
      codigo: ["ls", "rm *", "# o certo", "echo rm *.tmp", "rm *.tmp"],
      rodar(m, foto) {
        const tudo = () => arquivos("a.tmp", "b.tmp", "tese.odt");
        const copia = pasta(m, "copia", tudo());
        pasta(m, "lixeira", { itens: 0 });
        foto(0, "Há dois arquivos .tmp, que podem ir embora, e a tese.", { olha: ["1"] });
        copia.campos = {};
        foto(1, "O * pegou os três, e o rm não perguntou nada.", { errado: ["1"], olha: ["2.itens"], falha: "a tese foi apagada, e não há lixeira" });
        copia.campos = tudo();
        foto(0, "Voltando ao começo: a pasta tem os três arquivos.", { muda: ["1"], olha: ["1.tese.odt"] });
        m.tela.push("rm a.tmp b.tmp");
        foto(3, "Com echo na frente, nada é apagado. Ele mostra o que iria embora.", { olha: ["1.a.tmp", "1.b.tmp"] });
        delete copia.campos["a.tmp"];
        delete copia.campos["b.tmp"];
        foto(4, "A tese não estava na lista. Então dá para tirar o echo.", { olha: ["1.tese.odt", "2.itens"] });
      },
    },
    lista: {
      titulo: "Erro: atualizar só a lista",
      codigo: ["# saiu a versão 2 no repositório", "sudo apt update", "# o certo", "sudo apt upgrade"],
      rodar(m, foto) {
        const v = m.variaveis;
        Object.assign(v, { repositorio: cru("versão 2"), lista: cru("versão 1"), instalado: cru("versão 1") });
        foto(0, "O seu computador guarda uma lista do que há no repositório. Ela ainda é a antiga.", { olha: ["repositorio", "lista"] });
        v.lista = cru("versão 2");
        foto(1, "A lista soube da versão nova. O programa continua o mesmo.", { muda: ["lista"], errado: ["instalado"], falha: "o update não instala nada" });
        v.instalado = cru("versão 2");
        foto(3, "O upgrade usa a lista e instala as versões novas do que você já tem.", { muda: ["instalado"], olha: ["lista"] });
      },
    },
  };
})());
