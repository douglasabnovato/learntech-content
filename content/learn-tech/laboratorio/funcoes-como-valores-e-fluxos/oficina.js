// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });

  return {
    lambda: {
      titulo: "Guardar uma conta numa variável",
      codigo: ["Desconto dez = c -> c * 90 / 100;", "int preco = dez.aplicar(1500);", "Desconto fixo = c -> c - 100;", "preco = fixo.aplicar(preco);"],
      rodar(m, foto) {
        m.variaveis.dez = m.criar("Desconto", { aplicar: cru("c -> c * 90 / 100") });
        foto(0, "Desconto é uma interface com um método só. A lambda é o corpo desse método. Nenhuma conta foi feita ainda.", { muda: ["dez", "1"] });
        m.variaveis.preco = 1350;
        foto(1, "Agora sim: o c vale 1500, e a conta roda.", { muda: ["preco"], olha: ["1.aplicar"] });
        m.variaveis.fixo = m.criar("Desconto", { aplicar: cru("c -> c - 100") });
        foto(2, "Outro objeto do mesmo tipo, com outra conta. Quem usa um Desconto aceita os dois.", { muda: ["fixo", "2"] });
        m.variaveis.preco = 1250;
        foto(3, "A mesma chamada, aplicar, faz outra conta.", { muda: ["preco"], olha: ["2.aplicar"] });
      },
    },
    capturar: {
      titulo: "A lambda leva um valor junto",
      codigo: ["int minimo = 1000;", "Predicate<Venda> cara = v -> v.centavos() > minimo;", "cara.test(caderno);", "cara.test(caneta);"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { caderno: m.criar("Venda", { centavos: 1500 }), caneta: m.criar("Venda", { centavos: 300 }), minimo: 1000 });
        foto(0, "O mínimo é uma variável comum do método.", { muda: ["minimo"] });
        m.variaveis.cara = m.criar("Predicate", { test: cru("v -> v.centavos() > minimo"), minimo: 1000 });
        foto(1, "A lambda usa o mínimo e guarda uma cópia do valor. Por isso, o Java exige que a variável não mude depois.", { muda: ["cara", "3"], olha: ["minimo"] });
        m.tela.push("true");
        foto(2, "1500 é maior que 1000.", { olha: ["1.centavos", "3.minimo"] });
        m.tela.push("false");
        foto(3, "300 não é. A condição é a mesma, e a venda é outra.", { olha: ["2.centavos", "3.minimo"] });
      },
    },
    preguica: {
      titulo: "O fluxo só anda quando alguém pede",
      codigo: ["Stream.of(5, 20, 30, 40)", "  .filter(n -> n > 10)", "  .map(n -> n * 2)", "  .findFirst();"],
      rodar(m, foto) {
        const f = m.criar("Stream", { itens: cru("5, 20, 30, 40"), preparado: cru("nada") });
        foto(0, "O fluxo não guarda os números. Ele sabe de onde tirar o próximo.", { muda: ["1"] });
        f.campos.preparado = cru("filter, map");
        foto(2, "O filter e o map só anotam o que fazer. Nenhum número foi olhado.", { muda: ["1.preparado"] });
        m.variaveis.n = 5;
        foto(1, "O findFirst pede um resultado, e tudo começa. O 5 não passa no filtro, e nem chega ao map.", { muda: ["n"] });
        m.variaveis.n = 20;
        foto(1, "O 20 passa.", { muda: ["n"] });
        m.variaveis.resposta = 40;
        foto(3, "Ele é dobrado, e a resposta está pronta. O 30 e o 40 nunca foram olhados.", { muda: ["resposta"], olha: ["n"] });
      },
    },
    agrupar: {
      titulo: "Agrupar e somar de uma vez",
      codigo: ["vendas.stream().collect(groupingBy(", "    Venda::loja,", "    TreeMap::new,", "    summingInt(Venda::centavos)));"],
      rodar(m, foto) {
        const itens = [["Centro", 1500], ["Bairro", 300], ["Centro", 350]].map(([loja, centavos]) => m.criar("Venda", { loja, centavos }));
        m.variaveis.vendas = m.criar("ArrayList", { ...itens });
        const mapa = m.criar("TreeMap", {});
        foto(2, "A segunda parte diz onde guardar: num TreeMap, que mantém as chaves em ordem.", { muda: ["5"], olha: ["vendas"] });
        mapa.campos.Centro = 1500;
        foto(1, "A primeira parte diz qual é a chave: a loja. Centro é novo e ganha um grupo.", { muda: ["5.Centro"], olha: ["1.loja"] });
        mapa.campos = { Bairro: 300, Centro: 1500 };
        foto(1, "Bairro também é novo, e fica na frente.", { muda: ["5.Bairro"], olha: ["2.loja"] });
        mapa.campos.Centro = 1850;
        foto(3, "A terceira parte diz o que fazer com quem cai no mesmo grupo: somar os centavos. 1500 + 350.", { muda: ["5.Centro"], olha: ["3"] });
      },
    },
    talvez: {
      titulo: "Uma resposta que pode não existir",
      codigo: ["Optional<Venda> maior = vendas.stream().max(porValor);", "String nome = maior.map(Venda::produto).orElse(\"nenhuma\");"],
      rodar(m, foto) {
        m.variaveis.vendas = m.criar("ArrayList", {});
        m.variaveis.maior = m.criar("Optional", { valor: cru("vazio") });
        foto(0, "Ainda não houve venda. O max não inventa uma nem devolve null: devolve uma caixa vazia.", { muda: ["maior", "2"], olha: ["1"] });
        m.variaveis.nome = "nenhuma";
        foto(1, "O map não faz nada com a caixa vazia, e o orElse dá a reserva. Você teve de dizer o que fazer sem o valor.", { muda: ["nome"], olha: ["2.valor"] });
      },
    },
    duasVezes: {
      titulo: "Erro: usar o mesmo fluxo duas vezes",
      codigo: ["Stream<Venda> fluxo = vendas.stream();", "long quantas = fluxo.count();", "var maior = fluxo.max(porValor);", "// o certo", "var maior = vendas.stream().max(porValor);"],
      rodar(m, foto) {
        m.criar("Venda", { produto: "caderno" });
        m.variaveis.vendas = m.criar("ArrayList", { 0: m.objetos[0] });
        const f = (m.variaveis.fluxo = m.criar("Stream", { usado: false }));
        foto(0, "O fluxo é uma passada pela lista, e não a lista.", { muda: ["fluxo", "3"], olha: ["vendas"] });
        f.campos.usado = true;
        m.variaveis.quantas = 1;
        foto(1, "O count pede um resultado. A passada foi gasta.", { muda: ["quantas", "3.usado"] });
        foto(2, "Não há como passar de novo.", { errado: ["3.usado"], falha: "o programa para com IllegalStateException" });
        m.criar("Stream", { usado: true });
        m.variaveis.maior = m.objetos[0];
        foto(4, "Peça outro fluxo à lista. Criar um custa pouco, e a lista continua a mesma.", { muda: ["4", "maior"], olha: ["vendas"] });
      },
    },
    capturaMuda: {
      titulo: "Erro: mudar uma variável de dentro da lambda",
      codigo: ["int soma = 0;", "vendas.forEach(v -> soma += v.centavos());", "// o certo", "int soma = vendas.stream()", "    .mapToInt(Venda::centavos).sum();"],
      rodar(m, foto) {
        m.variaveis.vendas = m.criar("ArrayList", { 0: m.criar("Venda", { centavos: 1500 }), 1: m.criar("Venda", { centavos: 300 }) });
        m.variaveis.soma = 0;
        foto(0, "Num for comum, somar aqui daria certo.", { muda: ["soma"] });
        foto(1, "Mas a lambda leva uma cópia da soma, e mudar a cópia não mudaria a soma. O Java prefere proibir.", { errado: ["soma"], falha: "o javac recusa, porque a variável precisa ser final ou nunca mudar" });
        m.variaveis.soma = 1800;
        foto(4, "Peça a soma ao fluxo. Ela chega pronta, e nenhuma variável precisa mudar.", { muda: ["soma"], olha: ["1.centavos", "2.centavos"] });
      },
    },
    mexer: {
      titulo: "Erro: tirar da lista enquanto passa por ela",
      codigo: ["vendas.stream()", "    .filter(v -> v.centavos() < 500)", "    .forEach(vendas::remove);", "// o certo", "vendas.removeIf(v -> v.centavos() < 500);"],
      rodar(m, foto) {
        const [a, b, c] = [300, 1500, 350].map((centavos) => m.criar("Venda", { centavos }));
        const lista = (m.variaveis.vendas = m.criar("ArrayList", { 0: a, 1: b, 2: c }));
        foto(0, "A ideia é tirar as vendas de menos de 500.", { olha: ["1.centavos", "3.centavos", "vendas"] });
        lista.campos = { 0: b, 1: c };
        foto(2, "A primeira sai, e as outras andam uma casa. O fluxo ainda estava passando por ali.", { muda: ["4.0", "4.1"], olha: ["1"] });
        foto(2, "Mudar a origem durante a passada quebra a passada.", { errado: ["4"], falha: "o programa para com uma exceção no meio da passada" });
        lista.campos = { 0: b };
        foto(4, "O removeIf é da própria lista, e sabe tirar sem se perder.", { muda: ["4"], olha: ["3.centavos"] });
      },
    },
    caixinha: {
      titulo: "Erro: comparar Integer com ==",
      codigo: ["Map<String, Integer> estoque = ...;", 'estoque.get("caneta") == estoque.get("lápis")', "// o certo", 'estoque.get("caneta").equals(estoque.get("lápis"))'],
      rodar(m, foto) {
        const [x, y] = [m.criar("Integer", { valor: 1000 }), m.criar("Integer", { valor: 1000 })];
        m.variaveis.estoque = m.criar("HashMap", { "caneta": x, "lápis": y });
        foto(0, "O mapa guarda objetos. Cada 1000 virou um Integer, e aqui são dois.", { muda: ["estoque", "1", "2", "3"] });
        m.tela.push("false");
        foto(1, "O == pergunta se é o mesmo objeto. De -128 a 127, o Java reaproveita os objetos, e a resposta seria true.", { errado: ["3"], falha: "o teste com 10 passa, e com 1000 falha" });
        m.tela.push("true");
        foto(3, "O equals compara os números.", { olha: ["1.valor", "2.valor"] });
      },
    },
    ordem: {
      titulo: "Erro: trocar a ordem das etapas",
      codigo: ["precos.stream().limit(2).filter(p -> p > 10)", "// o certo", "precos.stream().filter(p -> p > 10).limit(2)"],
      rodar(m, foto) {
        m.variaveis.precos = m.criar("ArrayList", { 0: 5, 1: 20, 2: 30, 3: 40 });
        foto(0, "Queremos os dois primeiros preços acima de 10: 20 e 30.", { olha: ["1.1", "1.2"] });
        m.variaveis.resposta = m.criar("List", { 0: 20 });
        foto(0, "O limit veio antes: ficaram o 5 e o 20. Só depois veio o filtro, e o 5 saiu.", { errado: ["2"], muda: ["resposta"], falha: "veio um preço só" });
        m.objetos[1].campos = { 0: 20, 1: 30 };
        foto(2, "Primeiro escolher, depois cortar.", { muda: ["2.1"], olha: ["1.1", "1.2"] });
      },
    },
  };
})());
