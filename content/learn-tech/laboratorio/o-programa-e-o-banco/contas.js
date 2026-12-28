// O livro que não sai duas vezes, as mudanças que valem juntas, a vírgula que falta e confirmar sem fechar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    vez: {
      titulo: "Um livro por vez",
      codigo: ["emprestar: grava com voltou vazio", "o banco barra, se não voltou", "devolver: preenche voltou"],
      rodar(foto) {
        const tabela = [];
        const ver = (linha, texto, diz, nova = -1) => foto(linha, texto, [{ nome: "Empréstimos de Iracema", itens: tabela.map(([p, v], i) => item(p, v ? `voltou ${v}` : "está fora", i === nova ? "atual" : "")) }, { nome: "A pessoa lê", itens: diz ? [item(diz, "", linha === 1 ? "marcado" : "")] : [] }], [conta("Com quem está?", tabela.find(([, v]) => !v)?.[0] ?? "ninguém")]);
        ver(0, "Uma tabela guarda cada saída do livro. Voltou vazio quer dizer: ainda está fora.", "");
        tabela.push(["Beto", ""]);
        ver(0, "O Beto leva Iracema.", "Emprestado.", 0);
        ver(1, "A Ana pede o mesmo livro. O banco recusa a linha, e a função traduz o erro para a pessoa.", "Já está emprestado.");
        tabela[0][1] = "12/05";
        ver(2, "O Beto devolve. A linha dele não some: ganha a data.", "Devolvido.", 0);
        tabela.push(["Ana", ""]);
        ver(0, "Agora a Ana pode levar. A história do livro ficou guardada.", "Emprestado.", 1);
      },
    },
    juntas: {
      titulo: "Ou as duas, ou nenhuma",
      codigo: ["with banco: começa", "insere Lucíola", "insere Helena", "deu erro? desfaz tudo"],
      rodar(foto) {
        const ver = (linha, texto, itens) => foto(linha, texto, [{ nome: "A tabela de livros", itens: itens.map(([n, d, e = ""]) => item(n, d, e)) }], [conta("Livros", itens.filter((i) => i[2] !== "marcado").length)]);
        const base = [["Iracema", "gravado"], ["Helena", "gravado"]];
        ver(0, "A tabela tem dois livros, e o título não pode se repetir. Vão entrar mais dois, juntos.", base);
        ver(1, "Lucíola entrou, mas ainda não está confirmada.", [...base, ["Lucíola", "por confirmar", "atual"]]);
        ver(2, "Helena já existe. O banco recusa.", [...base, ["Lucíola", "por confirmar"], ["Helena", "recusada", "marcado"]]);
        ver(3, "O with desfaz tudo o que não foi confirmado. Lucíola também não ficou: continuam dois livros.", base);
      },
    },
    letras: {
      titulo: "A vírgula que falta",
      codigo: ["um ? no comando: espera 1 valor", "('Iracema') é só um texto", "('Iracema',) é um grupo de um"],
      rodar(foto) {
        const ver = (linha, texto, valores, estado = "") => foto(linha, texto, [{ nome: "Os valores que chegaram", itens: valores.map((v) => item(v, "", estado)) }], [conta("Esperados", 1), conta("Chegaram", valores.length || "?")]);
        ver(0, "O comando tem um sinal de pergunta. O banco espera um valor.", []);
        ver(1, "Sem a vírgula, os parênteses não fazem nada. O Python percorre o texto, e chegam 7 letras.", [..."Iracema"], "marcado");
        ver(2, "Com a vírgula, vira um grupo de um valor só. É o que o banco esperava.", ["Iracema"], "pronto");
      },
    },
    fechar: {
      titulo: "Confirmar não é fechar",
      codigo: ["abre a conexão com caderno.db", "with: grava e confirma", "consulta", "close: fecha", "consulta de novo"],
      rodar(foto) {
        const ver = (linha, texto, aberta, gravado, resposta, estado = "") => foto(linha, texto, [{ nome: "O estado", itens: [item("conexão", aberta ? "aberta" : "fechada", linha === 0 || linha === 3 ? "atual" : ""), item("aviso", gravado, linha === 1 ? "atual" : "")] }, { nome: "A resposta", itens: resposta ? [item(resposta, "", estado)] : [] }], []);
        ver(0, "A conexão está aberta. Ainda não há nada gravado.", true, "não gravado", "");
        ver(1, "O with grava um aviso e, no fim do bloco, confirma. Se desse erro, desfaria.", true, "confirmado", "");
        ver(2, "O bloco acabou, e a consulta ainda funciona: o with não fechou a conexão.", true, "confirmado", "1 aviso", "pronto");
        ver(3, "Quem fecha é você.", false, "confirmado", "");
        ver(4, "Fechada, não responde mais. O aviso continua no arquivo, para a próxima vez.", false, "confirmado", "erro: banco fechado", "marcado");
      },
    },
  });
})();
