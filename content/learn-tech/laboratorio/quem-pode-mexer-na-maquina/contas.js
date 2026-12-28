// O balcão do núcleo, a área de espera e onde o erro para. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const DISCO = { "aviso.txt": "Reunião às 19h", "caixa.txt": "R$ 840" }, PODE = { "aviso.txt": ["Ana", "Beto"], "caixa.txt": ["Ana"] };
  const pedido = (titulo, quem, arquivo, textos) => ({
    titulo,
    codigo: ["o programa pede", "o arquivo existe?", "esta pessoa pode ler?", "o núcleo lê o disco", "volta ao modo usuário"],
    rodar(foto) {
      let k = 0, resposta = "…";
      const ver = (linha, modo, estado, nota = "") => foto(linha, textos[k++], [
        { nome: "Quem trabalha agora", itens: [item(`programa de ${quem}`, "modo usuário", modo === "usuário" ? "atual" : ""), item("núcleo", "modo núcleo", modo === "núcleo" ? "atual" : "")] },
        { nome: "O disco", itens: Object.keys(DISCO).map((a) => item(a, a === arquivo ? nota : "", a === arquivo ? estado : "")) },
      ], [conta("Resposta", resposta)]);
      ver(0, "usuário", "");
      if (!(arquivo in DISCO)) { resposta = "não existe"; ver(1, "núcleo", ""); }
      else {
        ver(1, "núcleo", "pronto", "existe");
        if (!PODE[arquivo].includes(quem)) { resposta = "permissão negada"; ver(2, "núcleo", "marcado", "recusado"); }
        else { ver(2, "núcleo", "pronto", "pode ler"); resposta = DISCO[arquivo]; ver(3, "núcleo", "pronto", "lido"); }
      }
      ver(4, "usuário", "");
    },
  });
  return motor({
    aviso: pedido("Beto lê o aviso", "Beto", "aviso.txt", ["O programa de Beto quer ler o aviso. Ele não alcança o disco: pede no balcão.", "Agora trabalha o núcleo. O arquivo existe.", "Beto está na lista de quem pode ler.", "O núcleo lê o disco e prepara a resposta.", "O programa recebe o texto, e nunca tocou no disco."]),
    caixa: pedido("Beto pede o caixa", "Beto", "caixa.txt", ["O mesmo programa pede outro arquivo.", "O arquivo existe.", "Beto não está na lista. O núcleo recusa antes de ler.", "O modo volta para usuário também na recusa. O programa continua vivo."]),
    ata: pedido("Ana pede o que não há", "Ana", "ata.txt", ["Ana pede uma ata que ninguém gravou.", "Não existe. O núcleo não se assusta: pedido errado é rotina.", "O programa recebe o erro e decide o que mostrar."]),
    espera: {
      titulo: "A mensagem que sumiu",
      codigo: ["o programa escreve", "a biblioteca junta na espera", "encheu: uma ida ao balcão", "o programa caiu"],
      rodar(foto) {
        let espera = [], idas = 0;
        const gravadas = [];
        const ver = (linha, texto, perdeu = false) => foto(linha, texto, [
          { nome: "Área de espera, dentro do programa", itens: espera.map((m) => item(m, perdeu ? "perdida" : "", perdeu ? "marcado" : "atual")) },
          { nome: "Já no arquivo", itens: gravadas.map((m) => item(m, "", "pronto")) },
        ], [conta("Idas ao balcão", idas)]);
        ver(0, "Nesta espera cabem três mensagens. Cada ida ao balcão custa tempo.");
        for (const m of ["abriu", "somou", "salvou"]) {
          espera.push(m);
          if (espera.length < 3) ver(1, espera.length === 1 ? "A primeira ficou na espera. Ainda não foi ao disco." : "A segunda também.");
        }
        ver(1, "Com a terceira, encheu.");
        gravadas.push(...espera); espera = []; idas++;
        ver(2, "Uma ida só levou as três.");
        espera.push("vai dividir");
        ver(1, "Chegou a quarta, logo antes do defeito.");
        ver(3, "O programa caiu com ela na espera. No arquivo, a última é “salvou”.", true);
      },
    },
  });
})();
