// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // A porta 1 é a posição 0 do vetor.
  const vetor = (m, ...portas) => m.criar("String[]", Object.fromEntries(portas.map((objeto, i) => [`${i} (porta ${i + 1})`, objeto])));
  const ocupada = (m) => m.criar("PortaOcupadaException", { porta: 1, message: "a porta 1 está ocupada" });

  return {
    lancar: {
      titulo: "A exceção para o método no meio",
      codigo: ["void guardar(int porta, String objeto) {", "  if (portas[i] != null)", "    throw new PortaOcupadaException(porta);", "  portas[i] = objeto;", "}"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { portas: vetor(m, "mochila", null), porta: 1, i: 0, objeto: "casaco" });
        foto(1, "Alguém quer guardar um casaco na porta 1. Ela já tem uma mochila.", { olha: ["i", "1.0 (porta 1)"] });
        ocupada(m);
        foto(2, "O throw cria um objeto que conta o que houve e sai do método na hora.", { muda: ["2"] });
        foto(2, "A linha de baixo não roda. A mochila continua no lugar, e quem chamou recebe a exceção.", { olha: ["1.0 (porta 1)", "2"] });
      },
    },
    subir: {
      titulo: "A exceção sobe até quem sabe cuidar",
      codigo: ["String atender(int n) {", "  try {", '    armario.guardar(n, "casaco");', '    return "guardado";', "  } catch (PortaOcupadaException e) {", "    return e.getMessage();", "  }", "}"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { n: 1, portas: vetor(m, "mochila", null) });
        foto(2, "A recepção pede ao armário para guardar na porta 1.", { olha: ["n", "1.0 (porta 1)"] });
        ocupada(m);
        foto(2, "O armário lançou. Ele não sabe falar com a pessoa, então não cuida: só avisa.", { muda: ["2"] });
        m.variaveis.e = m.objetos[1];
        foto(4, "O return é pulado. O catch combina com o tipo da exceção, e a variável e chega nela.", { muda: ["e"], olha: ["2"] });
        m.tela.push("a porta 1 está ocupada");
        foto(5, "Quem cuida é quem sabe o que fazer: a recepção mostra a mensagem, e o programa segue.", { olha: ["e", "2.message"] });
      },
    },
    finalmente: {
      titulo: "O finally roda nos dois caminhos",
      codigo: ["try { armario.guardar(n, objeto); }", "catch (PortaOcupadaException e) { avisar(); }", "finally { atendimentos++; }"],
      rodar(m, foto) {
        const portas = vetor(m, "mochila", "casaco");
        Object.assign(m.variaveis, { portas, n: 2, objeto: "casaco", atendimentos: 0 });
        foto(0, "Primeiro pedido, na porta 2. Deu certo, e o catch é pulado.", { muda: ["1.1 (porta 2)"], olha: ["n", "objeto"] });
        m.variaveis.atendimentos = 1;
        foto(2, "O finally roda mesmo sem erro.", { muda: ["atendimentos"] });
        Object.assign(m.variaveis, { n: 1, objeto: "bolsa" });
        ocupada(m);
        foto(0, "Segundo pedido, na porta 1. Desta vez, o armário lança.", { muda: ["n", "objeto", "2"] });
        m.tela.push("Escolha outra porta.");
        foto(1, "O catch avisa a pessoa.", { olha: ["2"] });
        m.variaveis.atendimentos = 2;
        foto(2, "E o finally roda de novo. A conta não depende do que aconteceu.", { muda: ["atendimentos"] });
      },
    },
    dados: {
      titulo: "A exceção é um objeto e leva dados",
      codigo: ["catch (PortaOcupadaException e) {", "  int outra = e.getPorta() + 1;", '  armario.guardar(outra, "casaco");', "}"],
      rodar(m, foto) {
        const portas = vetor(m, "mochila", null);
        Object.assign(m.variaveis, { portas, e: ocupada(m) });
        foto(0, "Esta exceção foi escrita por nós. Além da mensagem, ela guarda o número da porta.", { muda: ["e", "2"] });
        m.variaveis.outra = 2;
        foto(1, "Quem cuida usa o dado para tentar a porta seguinte, sem cortar o texto da mensagem.", { muda: ["outra"], olha: ["2.porta"] });
        portas.campos["1 (porta 2)"] = "casaco";
        foto(2, "A porta 2 estava livre. O casaco foi guardado.", { muda: ["1.1 (porta 2)"], olha: ["outra"] });
      },
    },
    recurso: {
      titulo: "O que abre no try fecha sozinho",
      codigo: ["try (Registro r = new Registro(linhas)) {", '  r.anotar("pedido: porta 1");', '  armario.guardar(1, "casaco");', "} catch (PortaOcupadaException e) {", "  avisar();", "}"],
      rodar(m, foto) {
        const linhas = (m.variaveis.linhas = m.criar("ArrayList", {}));
        const r = (m.variaveis.r = m.criar("Registro", { linhas, aberto: true }));
        foto(0, "O registro é criado dentro dos parênteses do try. Por isso, o Java vai fechá-lo.", { muda: ["r", "2"] });
        linhas.campos[0] = "pedido: porta 1";
        foto(1, "Ele anota o pedido.", { muda: ["1.0"], olha: ["r"] });
        ocupada(m);
        r.campos.aberto = false;
        linhas.campos[1] = "fim";
        foto(2, "A porta está ocupada, e o armário lança. Antes de procurar o catch, o Java chama r.close().", { muda: ["3", "2.aberto", "1.1"] });
        delete m.variaveis.r;
        m.variaveis.e = m.objetos[2];
        foto(3, "Quando o catch começa, o registro já está fechado, e a variável r não existe mais.", { muda: ["e"], olha: ["3"] });
      },
    },
    engolir: {
      titulo: "Erro: pegar a exceção e não fazer nada",
      codigo: ['try { armario.guardar(1, "casaco"); }', "catch (PortaOcupadaException e) { }", 'System.out.println("Guardado!");'],
      rodar(m, foto) {
        m.variaveis.portas = vetor(m, "mochila", null);
        ocupada(m);
        foto(0, "A porta 1 está ocupada. O armário lança, como deve.", { muda: ["2"], olha: ["1.0 (porta 1)"] });
        foto(1, "O catch está vazio. A exceção acaba aqui, e a pista acaba junto.", { olha: ["2"] });
        m.tela.push("Guardado!");
        foto(2, "O programa segue como se nada tivesse acontecido.", { errado: ["1"], falha: "o casaco não foi guardado, e a pessoa pensa que foi" });
      },
    },
    largo: {
      titulo: "Erro: pegar tudo com Exception",
      codigo: ["try { armario.guardar(2, nome.trim()); }", "catch (Exception e) {", '  System.out.println("Porta ocupada.");', "}"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { portas: vetor(m, "mochila", null), nome: null });
        foto(0, "A porta 2 está livre. Mas o nome é null, e null não tem trim.", { muda: ["nome"], olha: ["1.1 (porta 2)"] });
        m.variaveis.e = m.criar("NullPointerException", {});
        foto(1, "Exception é a mãe de quase todas. O catch pegou um defeito do programa, e não a porta ocupada.", { muda: ["e", "2"] });
        m.tela.push("Porta ocupada.");
        foto(2, "Com catch (PortaOcupadaException e), o defeito não ficaria escondido.", { errado: ["1.1 (porta 2)"], falha: "a mensagem mente, porque a porta 2 está livre" });
      },
    },
    metade: {
      titulo: "Erro: mudar antes de conferir",
      codigo: ["usos++;", "if (portas[i] != null)", "  throw new PortaOcupadaException(porta);", "portas[i] = objeto;"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { portas: vetor(m, "mochila", null), porta: 1, i: 0, usos: 2 });
        foto(0, "O método soma um uso logo no começo. Antes, a conta estava em 1.", { muda: ["usos"] });
        foto(1, "Só depois ele olha a porta. Ela está ocupada.", { olha: ["i", "1.0 (porta 1)"] });
        ocupada(m);
        foto(2, "A exceção sai do método, mas não desfaz o que já foi feito.", { muda: ["2"], errado: ["usos"], falha: "o armário conta um uso que não houve" });
        foto(1, "Confira tudo primeiro, e mude depois. Assim, o que falha não deixa nada pela metade.", { olha: ["usos"] });
      },
    },
    causa: {
      titulo: "Erro: trocar a exceção e perder a causa",
      codigo: ["catch (NumberFormatException e) {", '  throw new IllegalArgumentException("porta inválida");', "}", "// o certo", 'throw new IllegalArgumentException("porta inválida", e);'],
      rodar(m, foto) {
        m.variaveis.e = m.criar("NumberFormatException", { message: 'For input string: "2a"' });
        foto(0, "Alguém digitou 2a no lugar do número. A exceção do Java diz isso.", { muda: ["e", "1"] });
        m.criar("IllegalArgumentException", { message: "porta inválida", cause: null });
        foto(1, "Trocar por uma que fala de porta é bom. Mas a nova não sabe da antiga: a causa ficou null.", { muda: ["2"], errado: ["2.cause"], falha: "quem procurar o defeito não vai ver o 2a" });
        m.criar("IllegalArgumentException", { message: "porta inválida", cause: m.variaveis.e });
        foto(4, "Passe a antiga no construtor. A nova guarda a referência, e o relatório do erro mostra as duas.", { muda: ["3"], olha: ["e", "1"] });
      },
    },
    retorno: {
      titulo: "Erro: usar return no finally",
      codigo: ["int ler(String texto) {", "  try { return lerPorta(texto); }", "  finally { return 0; }", "}", 'int porta = ler("2a");'],
      rodar(m, foto) {
        m.variaveis.texto = "2a";
        m.criar("IllegalArgumentException", { message: "a porta precisa ser um número" });
        foto(1, "O texto não é um número. A exceção está saindo do método.", { muda: ["1"], olha: ["texto"] });
        foto(2, "O finally roda antes da saída. O return dele troca o fim do método: em vez de lançar, ele devolve 0.", { olha: ["1"] });
        delete m.variaveis.texto;
        m.variaveis.porta = 0;
        foto(4, "Use o finally para arrumar a casa, e nunca para responder.", { errado: ["porta"], falha: "a exceção sumiu, e o programa segue com a porta 0" });
      },
    },
  };
})());
