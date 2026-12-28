// A escada de testes, por três caminhos, e quem abre qual envelope. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TESTES = [["1 física", "a luz da placa acende?"], ["2 enlace", "a rede virtual é a certa?"], ["3 rede", "o outro computador responde?"], ["4 transporte", "a porta aceita ligação?"], ["7 aplicação", "o pedido recebe um 200?"]];
  // O defeito em um andar derruba todos os de cima.
  const passa = (andar, defeito) => andar < defeito;
  const cena = (titulo, codigo, defeito, abertura, roteiro, fecho) => ({
    titulo,
    codigo,
    rodar(foto) {
      const feitos = {};
      const ver = (linha, texto, atual = -1) => foto(linha, texto, [{ nome: "Os cinco testes, de baixo para cima", itens: TESTES.map(([n], i) => item(n, i in feitos ? (feitos[i] ? "passou" : "falhou") : "não testado", i === atual ? (feitos[i] ? "atual" : "marcado") : i in feitos && feitos[i] ? "pronto" : "")) }], [conta("Testes feitos", Object.keys(feitos).length), conta("Falharam", Object.values(feitos).filter((x) => !x).length)]);
      ver(...abertura);
      for (const [andar, linha, texto] of roteiro) { feitos[andar] = passa(andar, defeito); ver(linha, texto, andar); }
      ver(...fecho, defeito);
    },
  });
  return motor({
    baixo: cena("Subir a escada", ["começa pelo cabo", "passou: sobe um andar", "falhou: o defeito está aqui"], 3, [0, "O sistema de reservas não abre. A Tainá começa por baixo e sobe um andar por vez."], [
      [0, 1, "A luz da placa acende. O cabo está bom, e ela sobe."],
      [1, 1, "A placa está na rede virtual certa. Sobe mais um."],
      [2, 1, "O outro computador responde. Então o caminho até ele está bom."],
      [3, 2, "A porta não aceita ligação. É o primeiro que falha: o defeito está aqui."],
    ], [2, "Uma atualização ligou uma barreira de rede, que fechou a porta. O defeito não era a internet nem o cabo."]),
    cima: cena("Começar por cima", ["começa pelo programa", "falhou: desce um andar", "o último que falha é o defeito"], 0, [0, "Agora, um cabo solto. Quem não sabe disso começa pelo programa, lá em cima."], [
      [4, 1, "O pedido fica sem resposta. Será o programa? Há quem passe a tarde mexendo nele."],
      [3, 1, "A porta também não aceita. Desce mais um."],
      [2, 1, "O outro computador não responde."],
      [1, 1, "Nem a rede virtual. Quatro testes, quatro falhas."],
      [0, 2, "A luz da placa está apagada. É o cabo, e os outros quatro só falhavam por causa dele."],
    ], [2, "Cinco testes falharam, e o defeito era um só. O que falha mais embaixo aponta o lugar."]),
    meio: cena("Começar pelo meio", ["o outro computador responde?", "sim: sobe", "não: confirma e desce"], 3, [0, "O mesmo defeito da primeira cena: a porta fechada. Desta vez, o primeiro teste é o do meio."], [
      [2, 0, "O outro computador responde. Com um teste só, os três andares de baixo estão bem."],
      [3, 1, "Sobe. A porta não aceita ligação: achou, com dois testes em vez de quatro."],
    ], [2, "Se ele não respondesse, era hora de descer. Mas confirme antes: há computadores que ignoram o ping."]),
    envelope: {
      titulo: "Quem abre o envelope?",
      codigo: ["o pedido sai do navegador", "cada aparelho lê até o seu andar", "passa adiante"],
      rodar(foto) {
        const PARTES = [["quadro", "endereço da placa", 2], ["pacote", "endereço IP", 3], ["segmento", "porta 443", 4], ["pedido", "página /chales", 7]];
        const ver = (linha, texto, aparelho, ate) => foto(linha, texto, [{ nome: "O envelope, de fora para dentro", itens: PARTES.map(([n, d, andar]) => item(n, andar <= ate ? d : "fechado", andar <= ate ? (PARTES.findLast((p) => p[2] <= ate)[0] === n ? "atual" : "pronto") : "")) }], [conta("Aparelho", aparelho), conta("Lê até o andar", ate || "nenhum")]);
        ver(0, "O pedido vai embrulhado: dentro do quadro, o pacote; dentro dele, o segmento; e lá dentro, o pedido.", "navegador", 0);
        ver(1, "O comutador olha o endereço da placa e escolhe a tomada por onde o quadro sai. O resto, ele nem abre.", "comutador", 2);
        ver(1, "O roteador abre mais um e olha o endereço IP, para escolher o caminho.", "roteador", 3);
        ver(1, "A barreira de rede simples olha também a porta: 443, liberada.", "barreira", 4);
        ver(1, "O intermediário da aplicação abre tudo. Pode mandar /chales para um lado e /pagar para outro.", "intermediário", 7);
        ver(2, "Quanto mais alto o andar, mais se vê, e mais trabalho dá. Para ler um https, ele precisa abrir a cifra.", "intermediário", 7);
      },
    },
  });
})();
