// O texto que vira ordem, os dois papéis, o outro programa e o caminho que sai da pasta. Sem tela, e sem executar nada.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const RECADOS = [["1", "Lia"], ["2", "Rosa"], ["3", "D'Ávila"]];
  const tabela = (apagados, estado = "") => ({ nome: "A tabela de recados", itens: RECADOS.map(([n, d]) => item(n, apagados.includes(n) ? "apagado" : d, apagados.includes(n) ? "marcado" : estado)) });
  return motor({
    colado: {
      titulo: "Num papel só",
      codigo: ["recebe o número do endereço", "cola no fim da ordem", "para cada recado: a condição vale?"],
      rodar(foto) {
        const ver = (linha, texto, pedido, ordem, apagados) => foto(linha, texto, [{ nome: "O que veio de fora", itens: [item(pedido)] }, { nome: "A ordem que o banco lê", itens: ordem.map((o) => item(o)) }, tabela(apagados)], [conta("Sobraram", 3 - apagados.length)]);
        ver(0, "A página de apagar recebe o número do recado pelo endereço. Primeiro, um pedido honesto: 2.", "2", [], []);
        ver(2, "“Apague onde o número é 2.” Só a Rosa combina. Tudo certo.", "2", ["apague onde", "número = 2"], ["2"]);
        ver(0, "Com a tabela cheia outra vez, alguém escreve outra coisa no lugar do número.", "2 OR 1=1", [], []);
        ver(1, "O texto foi colado, e o OR virou parte da ordem: “número 2, ou 1 igual a 1”.", "2 OR 1=1", ["apague onde", "número = 2", "OU", "1 = 1"], []);
        ver(2, "Um é igual a um em todas as linhas. A condição vale para todos, e a tabela fica vazia.", "2 OR 1=1", ["apague onde", "número = 2", "OU", "1 = 1"], ["1", "2", "3"]);
      },
    },
    separado: {
      titulo: "Em dois papéis",
      codigo: ["a ordem vai com um ? no lugar", "o valor vai à parte", "para cada recado: é igual ao valor?"],
      rodar(foto) {
        const ver = (linha, texto, valor, atual = "", apagados = []) => foto(linha, texto, [{ nome: "Primeiro papel: a ordem", itens: [item("apague onde número = ?", "", linha === 0 ? "atual" : "")] }, { nome: "Segundo papel: o valor", itens: valor ? [item(valor, "", linha === 1 ? "atual" : "")] : [] }, { nome: "A tabela de recados", itens: RECADOS.map(([n, d]) => item(n, apagados.includes(n) ? "apagado" : d, n === atual ? "atual" : apagados.includes(n) ? "marcado" : "")) }], [conta("Sobraram", 3 - apagados.length)]);
        ver(0, "Agora a ordem vai sozinha, com um ? onde entra o valor. O banco já sabe o que vai fazer.", "");
        ver(1, "O mesmo texto torto chega à parte. Ele é um valor, e nunca é lido como ordem.", "2 OR 1=1");
        ver(2, "O número 1 é igual ao texto “2 OR 1=1”? Não.", "2 OR 1=1", "1");
        ver(2, "O 2 também não: a comparação é com o texto inteiro. Nem o 3. Nada é apagado.", "2 OR 1=1", "2");
        ver(2, "E o pedido honesto, 2, continua funcionando: apaga só a Rosa.", "2", "", ["2"]);
      },
    },
    programa: {
      titulo: "Chamar outro programa",
      codigo: ["monta uma linha só", "ou manda uma lista", "o -- avisa: daqui em diante, só nomes"],
      rodar(foto) {
        const ver = (linha, texto, veio, lidos, jeito, marca = "") => foto(linha, texto, [{ nome: "O nome que veio de fora", itens: [item(veio)] }, { nome: jeito, itens: lidos.map(([n, d], i) => item(n, d, marca === "ruim" && i === lidos.length - 1 ? "marcado" : marca === "bom" && i === lidos.length - 1 ? "pronto" : "")) }], []);
        ver(0, "O site chama um programa que corta o silêncio do áudio. Alguém deu este nome ao arquivo.", "a.mp3; apague", [], "O que o computador lê");
        ver(0, "Numa linha só, o ponto e vírgula separa comandos. São lidas duas ordens. (Aqui, nada é executado.)", "a.mp3; apague", [["cortar a.mp3", "1ª ordem"], ["apague", "2ª ordem"]], "O que o computador lê", "ruim");
        ver(1, "Numa lista, cada parte já vem separada. O texto inteiro é lido como um nome só, e nenhuma segunda ordem aparece.", "a.mp3; apague", [["cortar", "programa"], ["a.mp3; apague", "um nome"]], "O que o computador lê", "bom");
        ver(1, "Falta um tropeço: um nome que começa com traço. Mesmo na lista, o programa pode ler como opção.", "-tudo", [["cortar", "programa"], ["-tudo", "uma opção"]], "O que o computador lê", "ruim");
        ver(2, "Dois traços sozinhos avisam que dali em diante só há nomes. Muitos programas entendem; confira o seu.", "-tudo", [["cortar", "programa"], ["--", "aviso"], ["-tudo", "um nome"]], "O que o computador lê", "bom");
      },
    },
    caminho: {
      titulo: "O caminho que foge",
      codigo: ["junta a pasta e o nome", "resolve: cada .. sobe uma pasta", "caiu dentro de /radio/publico/ ?"],
      rodar(foto) {
        const resolver = (nome) => { const p = nome.startsWith("/") ? [] : ["radio", "publico"]; for (const x of nome.split("/")) if (x === "..") p.pop(); else if (x && x !== ".") p.push(x); return `/${p.join("/")}`; };
        const ver = (linha, texto, nome) => { const onde = resolver(nome); const dentro = onde.startsWith("/radio/publico/"); foto(linha, texto, [{ nome: "O nome pedido", itens: [item(nome)] }, { nome: "Onde caiu", itens: linha ? [item(onde, linha === 2 ? (dentro ? "dentro" : "fora") : "", linha === 2 ? (dentro ? "pronto" : "marcado") : "atual")] : [] }], [conta("Resposta", linha === 2 ? (dentro ? "entrega" : "recusado") : "?")]); };
        ver(0, "O site só entrega o que está em /radio/publico. Mas o nome do arquivo vem de fora.", "vinheta.mp3");
        ver(2, "Este cai dentro da pasta. Pode entregar.", "vinheta.mp3");
        ver(1, "Cada “..” sobe uma pasta. Aqui são dois, e o caminho sai da rádio.", "../../senhas.txt");
        ver(2, "Caiu fora: recusado.", "../../senhas.txt");
        ver(2, "Este também tem “..”, e cai dentro. Proibir “..” barraria um nome inofensivo.", "a/../vinheta.mp3");
        ver(2, "Este cai na pasta vizinha, de nome parecido. A barra no fim da comparação é que o pega.", "../publico2/x");
      },
    },
  });
})();
