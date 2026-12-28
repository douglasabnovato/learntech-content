// O texto colado no comando, o curinga, o acento e a linha que não mudou. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TODOS = ["Guarda-chuva azul", "Chaves"];
  return motor({
    cola: {
      titulo: "Colado ou preenchido?",
      codigo: ["cola o texto no comando", "prepare: comando com :nome", "execute: o valor vai separado"],
      rodar(foto) {
        const ver = (linha, texto, busca, comando, veio, estado = "") => foto(linha, texto, [{ nome: "O que o banco recebe", itens: comando.map((c) => item(c)) }, { nome: "O que vem", itens: veio.map((v) => item(v, "", estado)) }], [conta("Avisos", linha === 1 ? "ainda não rodou" : veio.length)]);
        ver(0, "A pessoa procura Chaves. Colado entre aspas, parece funcionar.", "Chaves", ["nome = 'Chaves'"], ["Chaves"], "atual");
        ver(0, "Agora alguém escreve x' OR '1'='1. As aspas fecham o texto, e o resto vira comando: vêm todos.", "x", ["nome = 'x' OR '1'='1'"], TODOS, "marcado");
        ver(1, "Com o prepare, o comando segue sozinho, com um lugar marcado. O banco ainda não procurou nada.", "", ["nome = :nome"], []);
        ver(2, "O mesmo texto chega como valor. É só um nome esquisito, que ninguém tem.", "x", ["nome = :nome", ":nome é x' OR '1'='1"], []);
      },
    },
    curinga: {
      titulo: "O sinal que vale tudo",
      codigo: ["LIKE '%texto%'", "% digitado: vale qualquer coisa", "!% com ESCAPE '!': vale um %"],
      rodar(foto) {
        const ver = (linha, texto, digitado, padrao, veio, estado = "") => foto(linha, texto, [{ nome: "O padrão", itens: [item(padrao, "", "atual")] }, { nome: "O que vem", itens: veio.map((v) => item(v, "", estado)) }], [conta("Digitado", digitado), conta("Avisos", veio.length)]);
        ver(0, "Os % das pontas são seus: antes e depois, pode haver qualquer coisa.", "guarda", "%guarda%", TODOS.slice(0, 1), "pronto");
        ver(1, "A pessoa procura o sinal %. O banco lê três curingas, e vem tudo.", "%", "%%%", TODOS, "marcado");
        ver(2, "Com um ! antes, o banco procura o próprio sinal. Nenhum aviso tem %.", "%", "%!%%", []);
        ver(1, "Não é injeção: o comando continuou o mesmo. Mas a resposta estava errada.", "%", "%%%", TODOS, "marcado");
      },
    },
    acento: {
      titulo: "O acento atrapalha",
      codigo: ["nome LIKE '%ÓCULOS%'", "nome LIKE '%oculos%'", "busca LIKE '%oculos%'"],
      rodar(foto) {
        const ver = (linha, texto, achou, busca = "") => foto(linha, texto, [{ nome: "A linha guardada", itens: [item("Óculos", "nome", linha < 2 ? "atual" : ""), ...(busca ? [item(busca, "busca", "atual")] : [])] }], [conta("Achou?", achou)]);
        ver(0, "Digitou ÓCULOS: acha, porque o Ó é igual. O SQLite só iguala as letras de A a Z: com ó minúsculo, não acharia.", "sim");
        ver(1, "Digitou sem acento. Para o banco, o e Ó são letras diferentes: não acha.", "não");
        ver(2, "Guarde outra coluna, sem acento e em minúsculas, e procure nela. Trate do mesmo jeito o que foi digitado.", "sim", "oculos");
      },
    },
    mudou: {
      titulo: "Mudou alguma linha?",
      codigo: ["UPDATE … devolvido = 1", "WHERE id = :id AND devolvido = 0", "rowCount() === 1?"],
      rodar(foto) {
        const ver = (linha, texto, id, estados, mudou, tocado = -1) => foto(linha, texto, [{ nome: "Os avisos", itens: estados.map((d, i) => item(TODOS[i], `id ${i + 1}, ${d ? "devolvido" : "esperando"}`, i === tocado ? "atual" : "")) }], [conta("Pedido", id), conta("Linhas mudadas", mudou)]);
        ver(0, "Dois avisos esperando o dono. O 1 será marcado como devolvido.", "id 1", [0, 0], "?");
        ver(2, "Uma linha mudou: deu certo.", "id 1", [1, 0], 1, 0);
        ver(1, "Alguém aperta de novo. O 1 já não tem devolvido = 0: nenhuma linha muda.", "id 1", [1, 0], 0);
        ver(1, "E o aviso 9 não existe. Também nenhuma linha.", "id 9", [1, 0], 0);
        ver(2, "Zero não é erro do banco: é a resposta. Diga que o aviso não existe ou já foi devolvido.", "id 9", [1, 0], 0);
      },
    },
  });
})();
