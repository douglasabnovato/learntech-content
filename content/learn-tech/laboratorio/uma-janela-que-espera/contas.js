// A fila de eventos, a função chamada cedo demais, a janela congelada e os três botões iguais. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    espera: {
      titulo: "O programa espera",
      codigo: ["monta a tela", "mainloop: espera um evento", "chama a função dele", "fechou? acaba"],
      rodar(foto) {
        const ver = (linha, texto, evento, campo, resposta) => foto(linha, texto, [{ nome: "O evento", itens: evento ? [item(evento, "", "atual")] : [] }, { nome: "A janela", itens: campo === null ? [item("fechada")] : [item("Livro", campo || "vazio"), item("Resposta", resposta)] }], []);
        ver(0, "A janela aparece, com o cursor no campo. Daqui em diante, quem manda é a pessoa.", "", "", "digite o livro");
        ver(1, "Nada acontece, e está certo: o programa está esperando.", "", "", "digite o livro");
        ver(1, "A Dona Célia digita. Cada tecla é um evento, e o campo cuida dele sozinho.", "tecla", "Iracema", "digite o livro");
        ver(2, "Ela aperta Enter. O programa chama a função procurar, e a resposta muda.", "Enter", "Iracema", "está com Beto");
        ver(1, "A função acabou, e ele volta a esperar.", "", "Iracema", "está com Beto");
        ver(3, "Ela fecha a janela. Só agora roda o que foi escrito depois do mainloop.", "fechar", null, "");
      },
    },
    parenteses: {
      titulo: "Com ou sem parênteses?",
      codigo: ["command=procurar()", "command=procurar", "a pessoa clica"],
      rodar(foto) {
        const ver = (linha, texto, guardou, vezes, estado = "") => foto(linha, texto, [{ nome: "O que o botão guardou", itens: [item(guardou, "", estado)] }], [conta("A função rodou", `${vezes} ${vezes === 1 ? "vez" : "vezes"}`)]);
        ver(0, "Com parênteses, a função roda já, ao montar a janela. O botão guarda o resultado dela: nada.", "nada", 1, "marcado");
        ver(2, "Um clique, e nada acontece. Não há função para chamar.", "nada", 1, "marcado");
        ver(1, "Sem parênteses, o botão guarda a própria função. Ela ainda não rodou.", "a função", 0, "pronto");
        ver(2, "Agora o clique a chama.", "a função", 1, "pronto");
        ver(2, "Outro clique, outra vez.", "a função", 2, "pronto");
      },
    },
    congela: {
      titulo: "Não responde",
      codigo: ["pega o próximo evento", "roda a função até o fim", "volta à fila"],
      rodar(foto) {
        const ver = (linha, texto, agora, fila, tela) => foto(linha, texto, [{ nome: "Fazendo agora", itens: agora ? [item(agora, "", "atual")] : [] }, { nome: "Na fila", itens: fila.map((f) => item(f)) }], [conta("A janela", tela)]);
        ver(0, "O laço atende um evento por vez. Ela clica em “copiar tudo”, que leva 30 segundos.", "", ["copiar tudo"], "atende");
        ver(1, "Ela clica de novo e tenta mover a janela. Os pedidos ficam na fila.", "copiar tudo", ["copiar tudo", "mover"], "não responde");
        ver(2, "Terminou. E o segundo clique manda copiar tudo outra vez.", "copiar tudo", ["mover"], "não responde");
        ver(1, "Um conserto: a função copia um pedaço, marca o próximo e devolve o controle.", "copiar 1 de 30", ["mover", "copiar 2 de 30"], "atende");
        ver(2, "Entre dois pedaços, a janela atende o resto. E o botão fica desligado enquanto copia.", "mover", ["copiar 2 de 30"], "atende");
      },
    },
    ultimo: {
      titulo: "Três botões iguais",
      codigo: ["para cada nome da lista", "lambda: abrir(nome)", "lambda n=nome: abrir(n)", "a pessoa clica no primeiro"],
      rodar(foto) {
        const NOMES = ["Iracema", "Helena", "Senhora"];
        const ver = (linha, texto, guardou, nome, abre, estado = "") => foto(linha, texto, [{ nome: "Cada botão guardou", itens: guardou.map((g, i) => item(`botão ${i + 1}`, g)) }, { nome: "O clique abre", itens: abre ? [item(abre, "", estado)] : [] }], [conta("nome agora vale", nome)]);
        ver(1, "Primeira volta do laço. O botão guarda uma receita: “abra o que estiver em nome”.", ["ver nome"], NOMES[0], "");
        ver(1, "Mais duas voltas. As receitas são iguais, e nome já vale Senhora.", ["ver nome", "ver nome", "ver nome"], NOMES[2], "");
        ver(3, "Só no clique a receita é lida. O primeiro botão abre o último livro.", ["ver nome", "ver nome", "ver nome"], NOMES[2], NOMES[2], "marcado");
        ver(2, "Com n=nome, cada botão guarda o valor daquela volta.", NOMES, NOMES[2], "");
        ver(3, "O primeiro botão abre o primeiro livro.", NOMES, NOMES[2], NOMES[0], "pronto");
      },
    },
  });
})();
