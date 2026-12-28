// As três voltas, a lista de depois, o pedido que dá para conferir e o papel junto do programa. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    voltas: {
      titulo: "As três voltas",
      codigo: ["mostra e pede uma tarefa", "observa calado", "muda uma coisa"],
      rodar(foto) {
        const ver = (linha, texto, volta, tela, ve, estado = "") => foto(linha, texto, [{ nome: `Volta ${volta} · a tela`, itens: tela.map((t) => item(t)) }, { nome: "O que se viu", itens: ve ? [item(ve, "", estado)] : [] }], []);
        ver(0, "“Me mostre como você acharia este livro.” A tela tem um campo e um botão.", 1, ["Livro", "Procurar"], "");
        ver(1, "A Dona Célia digita “iracema”, sem maiúscula. A tela diz que não achou.", 1, ["Livro", "Procurar"], "não achou", "marcado");
        ver(2, "A busca passa a ignorar maiúsculas e a aceitar um pedaço do nome.", 1, ["Livro", "Procurar"], "achou", "pronto");
        ver(1, "Volta 2: agora é emprestar. Ela preenche o livro e procura o campo da data, que não existe.", 2, ["Livro", "Pessoa", "Emprestar"], "parou e procurou", "marcado");
        ver(2, "A data é sempre hoje. O programa a põe sozinho e mostra o dia da volta.", 2, ["Livro", "Pessoa", "Emprestar", "Volta até 24/05"], "seguiu sozinha", "pronto");
        ver(1, "Volta 3: um sábado de verdade. Oito empréstimos, e a fila cresce. Um ficou só no papel.", 3, ["Livro", "Pessoa", "Emprestar", "Volta até 30/05"], "7 de 8 no programa", "marcado");
        ver(2, "Nada muda no código. O combinado muda: na fila, papel; no fim, passar para o programa.", 3, ["Livro", "Pessoa", "Emprestar", "Volta até 30/05"], "8 de 8 no fim do dia", "pronto");
      },
    },
    lista: {
      titulo: "A lista de depois",
      codigo: ["quantas vezes por semana dói?", "quantas horas custa?", "divide a primeira pela segunda", "faz a de maior valor"],
      rodar(foto) {
        const PEDIDOS = [["multa", 1, 8], ["lembrete", 6, 3], ["relatório", 1, 4], ["foto da capa", 2, 10]];
        const vale = ([, dor, custo]) => dor / custo;
        const melhor = [...PEDIDOS].sort((a, b) => vale(b) - vale(a))[0];
        const ver = (linha, texto, detalhe, estado = () => "") => foto(linha, texto, [{ nome: "Os pedidos", itens: PEDIDOS.map((p) => item(p[0], detalhe(p), estado(p))) }], []);
        ver(0, "Quatro pedidos na lista. Por onde começar? Primeiro: quantas vezes por semana cada um faz falta.", ([, d]) => `${d} por semana`);
        ver(1, "Segundo: quantas horas custa fazer. (Os números são inventados.)", ([, d, c]) => `${d} vez${d === 1 ? "" : "es"}, ${c} h`);
        ver(2, "Divida um pelo outro. É uma conta grosseira, e já separa bem.", (p) => vale(p).toFixed(2).replace(".", ","));
        ver(3, "O lembrete dói muito e custa pouco. Vai na próxima volta, e os outros continuam na lista.", (p) => vale(p).toFixed(2).replace(".", ","), (p) => (p === melhor ? "pronto" : ""));
      },
    },
    conferir: {
      titulo: "Dá para conferir?",
      codigo: ["quem faz?", "o que faz?", "com que medida?", "tem os três? serve"],
      rodar(foto) {
        const ver = (linha, texto, pedido, partes, fim, estado = "") => foto(linha, texto, [{ nome: "O pedido", itens: [item(pedido)] }, { nome: "As três partes", itens: ["quem", "o quê", "medida"].map((n, i) => item(n, partes[i] ?? "?", linha < 3 && i === linha ? "atual" : "")) }], [conta("Dá para conferir?", fim)]);
        ver(0, "“O sistema deve ser rápido.” Quem está usando? Não diz.", "deve ser rápido", ["não diz"], "?");
        ver(3, "Não diz quem, nem a tarefa, nem o tempo. Duas pessoas podem discordar para sempre.", "deve ser rápido", ["não diz", "não diz", "não diz"], "não");
        ver(1, "Reescrevendo: a voluntária digita parte do nome e vê com quem o livro está.", "achar o livro", ["voluntária", "vê com quem está"], "?");
        ver(2, "Em menos de 10 segundos.", "achar o livro", ["voluntária", "vê com quem está", "10 segundos"], "?");
        ver(3, "Agora basta um relógio. Passou ou não passou, e ninguém precisa discutir gosto.", "achar o livro", ["voluntária", "vê com quem está", "10 segundos"], "sim");
      },
    },
    juntos: {
      titulo: "Papel e programa juntos",
      codigo: ["copia os empréstimos abertos", "conta dos dois lados", "acha a diferença", "iguais por uma semana? troca"],
      rodar(foto) {
        const PAPEL = ["Iracema", "Helena", "Senhora", "Lucíola", "Til"];
        const ver = (linha, texto, papel, programa, falta = "") => foto(linha, texto, [{ nome: "No papel", itens: papel.map((l) => item(l, "", l === falta ? "marcado" : "")) }, { nome: "No programa", itens: programa.map((l) => item(l)) }], [conta("Papel", papel.length), conta("Programa", programa.length)]);
        ver(0, "O caderno tem anos de história. Para começar, copie só os cinco que estão fora.", PAPEL, []);
        ver(1, "Conte dos dois lados. Cinco no papel, quatro no programa.", PAPEL, PAPEL.filter((l) => l !== "Lucíola"));
        ver(2, "Lucíola ficou para trás na cópia. A contagem avisou; ler a lista com pressa, talvez não.", PAPEL, PAPEL.filter((l) => l !== "Lucíola"), "Lucíola");
        ver(1, "Corrigido: cinco e cinco, com os mesmos nomes. Repita todo dia, durante uma semana.", PAPEL, PAPEL);
        ver(3, "Uma semana sem diferença. O papel para num dia combinado, e fica guardado na gaveta.", PAPEL, PAPEL);
      },
    },
  });
})();
