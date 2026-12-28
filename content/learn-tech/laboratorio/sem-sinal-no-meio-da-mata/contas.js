// De onde a tela lê, o número repetido, a versão do banco e a bateria no meio. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    tela: {
      titulo: "De onde a tela lê?",
      codigo: ["a tela pede ao servidor", "a tela lê do aparelho", "a rede atualiza o aparelho"],
      rodar(foto) {
        const ver = (linha, texto, sinal, aparelho, tela, estado = "") => foto(linha, texto, [{ nome: "Guardado no aparelho", itens: aparelho.map((a, i) => item(a, "", linha === 2 && i === aparelho.length - 1 ? "atual" : "")) }, { nome: "A tela mostra", itens: tela.map((a) => item(a, "", estado)) }], [conta("Sinal", sinal)]);
        ver(0, "No portão há sinal. A tela pede ao servidor e mostra a lista.", "sim", [], ["sabiá", "tucano"]);
        ver(0, "No meio da mata, o mesmo pedido fica sem resposta. O círculo gira.", "não", [], ["tente novamente"], "marcado");
        ver(1, "Outro desenho: a tela lê sempre do aparelho. Sem sinal, funciona igual.", "não", ["sabiá", "tucano"], ["sabiá", "tucano"], "pronto");
        ver(2, "O sinal volta, e a rede traz a garça por trás. A tela só ficou mais nova.", "sim", ["sabiá", "tucano", "garça"], ["sabiá", "tucano", "garça"], "pronto");
      },
    },
    codigo: {
      titulo: "Dois números 58",
      codigo: ["cada celular conta: 56, 57, 58", "o servidor junta pelo número", "cada celular sorteia um código"],
      rodar(foto) {
        const ver = (linha, texto, iara, bete, servidor, estado = "") => foto(linha, texto, [{ nome: "Nos celulares", itens: [item(iara, "Iara: garça", linha !== 1 ? "atual" : ""), item(bete, "Bete: socó", linha !== 1 ? "atual" : "")] }, { nome: "No servidor", itens: servidor.map(([n, d]) => item(n, d, estado)) }], [conta("Anotações no servidor", servidor.length)]);
        ver(0, "Sem rede, os dois celulares criam a anotação de número 58.", "58", "58", []);
        ver(1, "O sinal volta. Para o servidor, é a mesma anotação: a segunda cobre a primeira.", "58", "58", [["58", "socó"]], "marcado");
        ver(2, "Com um código sorteado, longo, cada celular cria o seu. (Aqui, só o começo.)", "7f3a…", "c91e…", []);
        ver(1, "Agora são duas. Repetir um código sorteado é tão raro que se pode ignorar.", "7f3a…", "c91e…", [["7f3a…", "garça"], ["c91e…", "socó"]], "pronto");
      },
    },
    versao: {
      titulo: "Quem pulou versões",
      codigo: ["lê a versão do banco", "passo 1: coluna foto", "passo 2: índice por dia", "terminou: versão 2"],
      rodar(foto) {
        const PASSOS = ["passo 1", "passo 2"];
        const ver = (linha, texto, versao, feitos, agora = -1) => foto(linha, texto, [{ nome: "Os passos", itens: PASSOS.map((p, i) => item(p, ["coluna foto", "índice por dia"][i], i === agora ? "atual" : i < versao ? "pronto" : "")) }], [conta("Versão do banco", versao), conta("Passos nesta abertura", feitos)]);
        ver(0, "A Dona Lina não atualiza desde o começo. O banco dela está na versão 0.", 0, 0);
        ver(1, "O app faz o primeiro passo e anota: versão 1.", 1, 1, 0);
        ver(2, "Faz o segundo e anota: versão 2.", 2, 2, 1);
        ver(0, "O celular do Téo já estava na versão 1. O app vê isso antes de mexer.", 1, 0);
        ver(2, "Só falta o segundo passo, e só ele roda.", 2, 1, 1);
        ver(3, "Quem abre de novo não faz nenhum. Cada passo roda uma vez em cada celular.", 2, 0);
      },
    },
    bateria: {
      titulo: "A bateria acabou",
      codigo: ["BEGIN", "cria a coluna foto", "anota a versão 1", "COMMIT"],
      rodar(foto) {
        const ver = (linha, texto, coluna, versao, situacao, estado = "", recusou = false) => foto(linha, texto, [{ nome: "No banco", itens: [item(coluna ? "com foto" : "sem foto", "a tabela", recusou ? "marcado" : linha === 1 ? "atual" : estado), item(`versão ${versao}`, "a anotação", linha === 2 ? "atual" : estado)] }], [conta("Os dois combinam?", situacao)]);
        ver(1, "Sem transação: a coluna foi criada, e a bateria acaba antes da anotação.", true, 0, "não");
        ver(1, "Ao ligar, o banco diz versão 0. O app tenta criar a coluna de novo, e o banco recusa.", true, 0, "não", "", true);
        ver(0, "Com transação, os dois são um pacote só. A bateria acaba no meio outra vez.", false, 0, "sim");
        ver(1, "Ao ligar, o banco desfez a metade. O passo recomeça do zero, sem recusa.", true, 0, "ainda não");
        ver(3, "Só no COMMIT os dois passam a valer, juntos.", true, 1, "sim", "pronto");
      },
    },
  });
})();
