// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Cada cena desenha só os campos do livro que ela usa.
  const livro = (m, campos) => m.criar("Livro", campos);

  return {
    generico: {
      titulo: "Uma classe que serve para vários tipos",
      codigo: ["Historico<String> buscas = new Historico<>(2);", 'buscas.registrar("java");', 'buscas.registrar("mapa");', 'buscas.registrar("lista");', "String s = buscas.ultimo();"],
      rodar(m, foto) {
        const itens = m.criar("ArrayDeque", {});
        m.variaveis.buscas = m.criar("Historico", { limite: 2, itens });
        foto(0, "A classe foi escrita com um T no lugar do tipo. Aqui, T é String: este histórico só aceita textos.", { muda: ["buscas", "2"] });
        itens.campos[0] = "java";
        foto(1, "Entra o primeiro.", { muda: ["1.0"] });
        itens.campos[1] = "mapa";
        foto(2, "Entra o segundo. O limite é 2.", { muda: ["1.1"], olha: ["2.limite"] });
        itens.campos = { 0: "mapa", 1: "lista" };
        foto(3, "O terceiro não cabe. O mais antigo sai.", { muda: ["1.0", "1.1"], olha: ["2.limite"] });
        m.variaveis.s = "lista";
        foto(4, "O ultimo() devolve um T, que aqui é String. Não precisa converter.", { muda: ["s"], olha: ["1.1"] });
      },
    },
    conjunto: {
      titulo: "O conjunto não aceita repetido",
      codigo: ["Set<Livro> livros = new HashSet<>();", "livros.add(a);", "livros.add(b);", "livros.size();"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { a: livro(m, { titulo: "Mapas", autor: "Ana" }), b: livro(m, { titulo: "Mapas", autor: "Ana" }) });
        const livros = (m.variaveis.livros = m.criar("HashSet", {}));
        foto(0, "São dois objetos, com o mesmo título e o mesmo autor. O conjunto tem gavetas numeradas, todas vazias.", { muda: ["livros", "3"] });
        livros.campos["gaveta 6"] = m.variaveis.a;
        foto(1, "O hashCode de a vira um número de gaveta: 6. Ela está vazia, e o livro entra.", { muda: ["3.gaveta 6"], olha: ["a", "1"] });
        m.tela.push("false");
        foto(2, "O hashCode de b leva à mesma gaveta. Lá, o equals diz que os dois são iguais. O add responde false, e nada muda.", { olha: ["b", "2", "3.gaveta 6"] });
        m.tela.push("1");
        foto(3, "Para achar, o conjunto abriu uma gaveta só. Por isso é rápido, mesmo com milhares de livros.", { olha: ["livros"] });
      },
    },
    mapa: {
      titulo: "Somar por autor com um mapa",
      codigo: ["Map<String, Integer> paginas = new TreeMap<>();", "for (Livro l : livros)", "  paginas.merge(l.getAutor(), l.getPaginas(), Integer::sum);"],
      rodar(m, foto) {
        const itens = [livro(m, { autor: "Caio", paginas: 300 }), livro(m, { autor: "Ana", paginas: 80 }), livro(m, { autor: "Caio", paginas: 120 })];
        m.variaveis.livros = m.criar("ArrayList", { ...itens });
        const paginas = (m.variaveis.paginas = m.criar("TreeMap", {}));
        foto(0, "Um mapa liga uma chave a um valor. A chave será o autor, e o valor, a soma das páginas.", { muda: ["paginas", "5"] });
        m.variaveis.l = itens[0];
        paginas.campos.Caio = 300;
        foto(2, "Caio não está no mapa. O merge cria a chave com 300.", { muda: ["l", "5.Caio"], olha: ["1"] });
        m.variaveis.l = itens[1];
        paginas.campos = { Ana: 80, Caio: 300 };
        foto(2, "Ana entra com 80. O TreeMap mantém as chaves em ordem, e ela fica na frente.", { muda: ["l", "5.Ana"], olha: ["2"] });
        m.variaveis.l = itens[2];
        paginas.campos.Caio = 420;
        foto(2, "Caio já está. O merge junta o valor antigo com o novo: 300 + 120.", { muda: ["l", "5.Caio"], olha: ["3"] });
      },
    },
    ordenar: {
      titulo: "Ordenar uma cópia",
      codigo: ["List<Livro> copia = new ArrayList<>(livros);", "copia.sort(Comparator.comparingInt(Livro::getPaginas));"],
      rodar(m, foto) {
        const [a, b, c] = [livro(m, { titulo: "Mapas", paginas: 300 }), livro(m, { titulo: "Listas", paginas: 80 }), livro(m, { titulo: "Filas", paginas: 120 })];
        m.variaveis.livros = m.criar("ArrayList", { 0: a, 1: b, 2: c });
        const copia = (m.variaveis.copia = m.criar("ArrayList", { 0: a, 1: b, 2: c }));
        foto(0, "A cópia é outra lista, com as mesmas três referências. Os livros não foram copiados.", { muda: ["copia"], olha: ["livros"] });
        copia.campos = { 0: b, 1: c, 2: a };
        foto(1, "O Comparator diz por onde comparar: pelas páginas, 80, 120 e 300. Só as referências mudam de lugar.", { muda: ["5.0", "5.1", "5.2"], olha: ["1.paginas", "2.paginas", "3.paginas"] });
        foto(1, "A lista livros continua na ordem de antes. Quem depende dela não é pego de surpresa.", { olha: ["livros", "4"] });
      },
    },
    iterador: {
      titulo: "Tirar durante a volta, do jeito certo",
      codigo: ["Iterator<Livro> it = livros.iterator();", "while (it.hasNext())", "  if (it.next().getPaginas() < 100)", "    it.remove();"],
      rodar(m, foto) {
        const [a, b, c] = [livro(m, { titulo: "Listas", paginas: 80 }), livro(m, { titulo: "Pilhas", paginas: 60 }), livro(m, { titulo: "Mapas", paginas: 300 })];
        const livros = (m.variaveis.livros = m.criar("ArrayList", { 0: a, 1: b, 2: c }));
        const it = (m.variaveis.it = m.criar("Iterator", { "próximo": 0 }));
        foto(0, "O iterador anda pela lista e sabe qual é o próximo. Há dois livros curtos, um depois do outro.", { muda: ["it"], olha: ["1.paginas", "2.paginas"] });
        livros.campos = { 0: b, 1: c };
        foto(3, "O primeiro tem 80 páginas e sai. Os outros andam uma posição, e o iterador se acerta: o próximo ainda é o 0.", { muda: ["4.0", "4.1"], olha: ["5.próximo", "1"] });
        livros.campos = { 0: c };
        foto(3, "O segundo tem 60 e sai também. Com um for comum e o índice andando, ele seria pulado.", { muda: ["4.0"], olha: ["5.próximo", "2"] });
        it.campos["próximo"] = 1;
        foto(2, "O terceiro tem 300 e fica. Não há mais próximo, e a volta acaba.", { muda: ["5.próximo"], olha: ["3"] });
      },
    },
    semHash: {
      titulo: "Erro: escrever equals e esquecer o hashCode",
      codigo: ["// Livro tem equals, e não tem hashCode", "livros.add(a);", "livros.add(b);", "livros.size();"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { a: livro(m, { titulo: "Mapas", autor: "Ana" }), b: livro(m, { titulo: "Mapas", autor: "Ana" }) });
        const livros = (m.variaveis.livros = m.criar("HashSet", {}));
        livros.campos["gaveta 3"] = m.variaveis.a;
        foto(1, "Sem um hashCode escrito, vale o de Object, que não olha o título. Deu a gaveta 3. Em outra rodada, pode dar outra.", { muda: ["3.gaveta 3"], olha: ["a", "1"] });
        livros.campos["gaveta 9"] = m.variaveis.b;
        foto(2, "Para b, deu a 9. Ela está vazia, e o equals nem é chamado.", { muda: ["3.gaveta 9"], olha: ["b", "2"] });
        m.tela.push("2");
        foto(3, "Quem escreve o equals escreve também o hashCode, com os mesmos campos.", { errado: ["3"], falha: "o conjunto ficou com dois livros iguais" });
      },
    },
    mudar: {
      titulo: "Erro: mudar um objeto que está no conjunto",
      codigo: ["livros.add(a);", 'a.setTitulo("Mapas 2");', "livros.contains(a);"],
      rodar(m, foto) {
        const a = (m.variaveis.a = livro(m, { titulo: "Mapas", autor: "Ana" }));
        m.variaveis.livros = m.criar("HashSet", { "gaveta 6": a });
        foto(0, "O livro entrou na gaveta 6, por causa do título e do autor.", { muda: ["2.gaveta 6"], olha: ["a", "1"] });
        a.campos.titulo = "Mapas 2";
        foto(1, "Neste exemplo, o título pode mudar. O hashCode muda junto, mas ninguém avisa o conjunto.", { muda: ["1.titulo"], olha: ["2.gaveta 6"] });
        m.tela.push("false");
        foto(2, "Agora o hashCode leva à gaveta 7, que está vazia. Por isso o Livro do capítulo tem campos final.", { errado: ["2.gaveta 6"], falha: "o livro está lá, e o conjunto diz que não" });
      },
    },
    indice: {
      titulo: "Erro: tirar a posição, e não o número",
      codigo: ["List<Integer> notas = new ArrayList<>(List.of(5, 2, 9));", "notas.remove(2);", "// o certo", "notas.remove(Integer.valueOf(2));"],
      rodar(m, foto) {
        const notas = (m.variaveis.notas = m.criar("ArrayList", { 0: 5, 1: 2, 2: 9 }));
        foto(0, "A ideia é tirar a nota 2, que está na posição 1.", { muda: ["notas"], olha: ["1.1"] });
        notas.campos = { 0: 5, 1: 2 };
        foto(1, "A lista tem dois remove: um recebe a posição, um int, e o outro recebe o objeto. Com 2, o Java escolhe a posição.", { errado: ["1"], falha: "saiu a nota 9, e a nota 2 ficou" });
        notas.campos = { 0: 5 };
        foto(3, "Com Integer.valueOf, o pedido é pelo objeto, e a nota 2 sai.", { muda: ["1"] });
      },
    },
    nulo: {
      titulo: "Erro: contar com uma chave que não existe",
      codigo: ['int p = paginas.get("Bia");', "// o certo", 'int p = paginas.getOrDefault("Bia", 0);'],
      rodar(m, foto) {
        m.variaveis.paginas = m.criar("TreeMap", { Ana: 420, Caio: 80 });
        foto(0, "O mapa não tem a Bia. O get não reclama: ele devolve null.", { olha: ["paginas", "1"] });
        foto(0, "O p é um int, e não pode guardar null. A conversão de Integer para int falha.", { errado: ["1"], falha: "o programa para com NullPointerException" });
        m.variaveis.p = 0;
        foto(2, "O getOrDefault diz o que usar quando a chave não existe.", { muda: ["p"], olha: ["1"] });
      },
    },
    subtracao: {
      titulo: "Erro: comparar com uma subtração",
      codigo: ["int a = 2_000_000_000;", "int b = -2_000_000_000;", "int r = a - b;", "// o certo", "int r = Integer.compare(a, b);"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { a: 2000000000, b: -2000000000 });
        foto(1, "Um Comparator responde positivo quando o primeiro é maior. Muita gente devolve a - b para isso.", { muda: ["a", "b"] });
        m.variaveis.r = -294967296;
        foto(2, "A conta daria 4 bilhões, e isso não cabe num int. O número dá a volta e sai negativo.", { errado: ["r"], falha: "a resposta diz que a é menor que b" });
        m.variaveis.r = 1;
        foto(4, "O Integer.compare só compara, sem fazer conta. A resposta é positiva: a é maior.", { muda: ["r"], olha: ["a", "b"] });
      },
    },
  };
})());
