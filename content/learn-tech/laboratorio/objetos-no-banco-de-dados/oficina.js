// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });
  const linha = (m, campos) => m.criar("linha de aluno", campos);

  return {
    consulta: {
      titulo: "O caminho de uma consulta",
      codigo: ['var comando = conexao.prepareStatement("… WHERE matricula = ?");', 'comando.setString(1, "A2");', "ResultSet linhas = comando.executeQuery();", "linhas.next();", 'new Aluno(linhas.getString("matricula"), …);'],
      rodar(m, foto) {
        linha(m, { matricula: "A1", nome: "Ana", entrada: 2023 });
        linha(m, { matricula: "A2", nome: "Bia", entrada: 2024 });
        const c = (m.variaveis.comando = m.criar("PreparedStatement", { "?1": cru("sem valor") }));
        foto(0, "O comando vai para o banco com um lugar vazio, a interrogação. Nada foi buscado ainda.", { muda: ["comando", "3"] });
        c.campos["?1"] = "A2";
        foto(1, "O valor entra no lugar 1. A contagem começa em 1, e não em 0.", { muda: ["3.?1"] });
        const r = (m.variaveis.linhas = m.criar("ResultSet", { "está em": cru("antes da primeira") }));
        foto(2, "O banco respondeu. O ResultSet ainda não está em nenhuma linha.", { muda: ["linhas", "4"], olha: ["2.matricula"] });
        r.campos["está em"] = cru("linha da Bia");
        foto(3, "O next anda uma linha e responde true, porque havia uma.", { muda: ["4.está em"], olha: ["2"] });
        m.variaveis.aluno = m.criar("Aluno", { matricula: "A2", nome: "Bia", entrada: 2024 });
        foto(4, "As colunas viram os campos de um objeto. Daqui em diante, o programa não precisa mais do banco.", { muda: ["aluno", "5"], olha: ["2"] });
      },
    },
    transacao: {
      titulo: "Tudo ou nada: o commit",
      codigo: ["conexao.setAutoCommit(false);", 'tirar.executeUpdate(); // da turma "A"', 'por.executeUpdate(); // na turma "B"', "conexao.commit();"],
      rodar(m, foto) {
        const [a, b] = ["A", "B"].map((turma, i) => m.criar("linha de turma", { turma, vagas: [1, 4][i] }));
        const c = m.criar("Connection", { "falta confirmar": cru("nada") });
        foto(0, "Um aluno vai trocar da turma B para a A. São duas mudanças, e uma sem a outra deixa a conta errada.", { olha: ["1.vagas", "2.vagas", "3"] });
        a.campos.vagas = 0;
        c.campos["falta confirmar"] = cru("1 mudança");
        foto(1, "A primeira foi feita, mas ainda é só desta conexão.", { muda: ["1.vagas", "3.falta confirmar"] });
        b.campos.vagas = 5;
        c.campos["falta confirmar"] = cru("2 mudanças");
        foto(2, "A segunda também.", { muda: ["2.vagas", "3.falta confirmar"] });
        c.campos["falta confirmar"] = cru("nada");
        foto(3, "O commit confirma as duas juntas. Agora valem para todos.", { muda: ["3.falta confirmar"], olha: ["1.vagas", "2.vagas"] });
      },
    },
    desfazer: {
      titulo: "Tudo ou nada: o rollback",
      codigo: ["for (Aluno a : lote) gravar(a);", "conexao.commit();", "} catch (SQLException e) {", "  conexao.rollback();", "  throw e;"],
      rodar(m, foto) {
        const tabela = m.criar("tabela aluno", { A1: "Ana" });
        foto(0, "O lote tem dois alunos: Davi, com A4, e outra Ana, com A1. A matrícula é a chave, e não pode repetir.", { olha: ["1.A1"] });
        tabela.campos.A4 = "Davi";
        foto(0, "O primeiro entra.", { muda: ["1.A4"] });
        foto(2, "O segundo tem a matrícula da Ana. O banco recusa, e o commit não chega a rodar.", { olha: ["1.A1"] });
        delete tabela.campos.A4;
        foto(3, "O rollback desfaz o que o lote já tinha feito. O Davi sai, e a tabela volta a ser a de antes.", { muda: ["1"] });
      },
    },
    mapear: {
      titulo: "As marcas que escrevem o SQL",
      codigo: ['@Tabela("aluno")', "record Aluno(@Chave String matricula, String nome, int entrada)", "new Mapeador<>(Aluno.class)", "mapeador.excluir()", "mapeador.montar(linha)"],
      rodar(m, foto) {
        const l = linha(m, { matricula: "A1", nome: "Ana", entrada: 2023 });
        const mapa = (m.variaveis.mapeador = m.criar("Mapeador", { tabela: "aluno", campos: cru("matricula, nome, entrada"), chave: "matricula" }));
        foto(2, "O mapeador pergunta à classe: que marcas você tem, e que campos? Ninguém escreveu os nomes de novo.", { muda: ["mapeador", "2"] });
        m.variaveis.sql = cru("DELETE FROM aluno WHERE matricula = ?");
        foto(3, "Com a tabela e a chave, ele escreve o comando. Serve para qualquer record que tenha as duas marcas.", { muda: ["sql"], olha: ["2.tabela", "2.chave"] });
        m.variaveis.aluno = m.criar("Aluno", { ...l.campos });
        foto(4, "Na volta, ele chama o construtor com os valores na ordem dos campos. O JPA faz isto, e muito mais.", { muda: ["aluno", "3"], olha: ["1", String(mapa.id)] });
      },
    },
    acompanhar: {
      titulo: "O JPA percebe a mudança",
      codigo: ["em.getTransaction().begin();", 'Aluno a = em.find(Aluno.class, "A1");', 'a.setNome("Ana Lima");', "em.getTransaction().commit();"],
      rodar(m, foto) {
        const l = linha(m, { matricula: "A1", nome: "Ana" });
        m.variaveis.em = m.criar("EntityManager", { acompanha: cru("ninguém") });
        foto(0, "O EntityManager fica entre os objetos e o banco.", { muda: ["em", "2"] });
        m.variaveis.a = m.criar("Aluno", { matricula: "A1", nome: "Ana" });
        m.objetos[1].campos.acompanha = m.variaveis.a;
        foto(1, "O find faz a consulta, monta o objeto e passa a acompanhá-lo.", { muda: ["a", "3", "2.acompanha"], olha: ["1"] });
        m.variaveis.a.campos.nome = "Ana Lima";
        foto(2, "Só o objeto mudou. A linha continua como estava.", { muda: ["3.nome"], olha: ["1.nome"] });
        l.campos.nome = "Ana Lima";
        foto(3, "No commit, ele compara, vê a diferença e escreve o UPDATE. Você não chamou nenhum método de gravar.", { muda: ["1.nome"], olha: ["2.acompanha", "3.nome"] });
      },
    },
    injecao: {
      titulo: "Erro: montar o SQL com o texto de quem usa",
      codigo: ['String nome = "x\' OR \'1\'=\'1";', 'String sql = "SELECT * FROM aluno WHERE nome = \'" + nome + "\'";', "comando.executeQuery(sql);", "// o certo", '"SELECT * FROM aluno WHERE nome = ?"', "comando.setString(1, nome);"],
      rodar(m, foto) {
        linha(m, { nome: "Ana" });
        linha(m, { nome: "Bia" });
        m.variaveis.nome = cru("x' OR '1'='1");
        foto(0, "Alguém escreveu isto no campo de busca.", { muda: ["nome"] });
        m.variaveis.sql = cru("… WHERE nome = 'x' OR '1'='1'");
        foto(1, "A aspa do texto fechou a aspa do comando. O resto virou SQL.", { muda: ["sql"], olha: ["nome"] });
        m.variaveis.achadas = 2;
        foto(2, "Um é sempre igual a um. A condição vale para todas as linhas.", { errado: ["achadas"], olha: ["1", "2"], falha: "a busca por um nome devolveu a tabela inteira" });
        m.variaveis.sql = cru("… WHERE nome = ?");
        m.variaveis.achadas = 0;
        foto(5, "Com a interrogação, o comando já está fechado. O texto entra só como valor, e ninguém tem esse nome.", { muda: ["sql", "achadas"], olha: ["nome"] });
      },
    },
    semNext: {
      titulo: "Erro: ler antes de andar",
      codigo: ["ResultSet linhas = comando.executeQuery();", 'String nome = linhas.getString("nome");', "// o certo", "if (linhas.next())", '  nome = linhas.getString("nome");'],
      rodar(m, foto) {
        linha(m, { nome: "Ana" });
        const r = (m.variaveis.linhas = m.criar("ResultSet", { "está em": cru("antes da primeira") }));
        foto(0, "A consulta achou uma linha, mas ninguém andou até ela.", { muda: ["linhas", "2"], olha: ["1"] });
        foto(1, "Não há linha atual.", { errado: ["2.está em"], falha: "o programa para com SQLException" });
        r.campos["está em"] = cru("linha da Ana");
        foto(3, "O next anda, e ainda diz se havia linha. Com if, trata-se uma. Com while, todas.", { muda: ["2.está em"], olha: ["1"] });
        m.variaveis.nome = "Ana";
        foto(4, "Agora há o que ler.", { muda: ["nome"], olha: ["1.nome"] });
      },
    },
    semCommit: {
      titulo: "Erro: esquecer o commit",
      codigo: ["conexao.setAutoCommit(false);", "comando.executeUpdate();", "conexao.close();", "// o certo", "conexao.commit();", "conexao.close();"],
      rodar(m, foto) {
        const l = linha(m, { matricula: "A1", nome: "Ana" });
        const c = m.criar("Connection", { "falta confirmar": cru("nada") });
        foto(0, "A partir daqui, nada vale sem confirmar.", { olha: ["2"] });
        l.campos.nome = "Ana Lima";
        c.campos["falta confirmar"] = cru("1 mudança");
        foto(1, "A mudança aparece para esta conexão, e o teste parece passar.", { muda: ["1.nome", "2.falta confirmar"] });
        l.campos.nome = "Ana";
        c.campos["falta confirmar"] = cru("nada");
        foto(2, "Fechou sem confirmar. O Java não diz o que acontece: depende do banco. Neste, a mudança foi desfeita.", { errado: ["1.nome"], muda: ["2.falta confirmar"], falha: "o nome voltou a ser o antigo, sem nenhuma mensagem" });
        l.campos.nome = "Ana Lima";
        foto(4, "Confirme antes de fechar, ou desfaça de propósito.", { muda: ["1.nome"] });
      },
    },
    aberto: {
      titulo: "Erro: fechar só quando dá certo",
      codigo: ["var comando = conexao.prepareStatement(sql);", "comando.executeUpdate();", "comando.close();", "// o certo", "try (var comando = conexao.prepareStatement(sql)) {", "  comando.executeUpdate();", "}"],
      rodar(m, foto) {
        const b = m.criar("Connection", { "comandos abertos": 0 });
        b.campos["comandos abertos"] = 1;
        foto(0, "Cada comando ocupa um lugar no banco até ser fechado.", { muda: ["1.comandos abertos"] });
        foto(1, "Este falhou, e a exceção saiu daqui mesmo. A linha do close não rodou.", { errado: ["1.comandos abertos"], falha: "o comando ficou aberto, e isso se repete a cada falha" });
        b.campos["comandos abertos"] = 0;
        foto(4, "O try com recurso fecha nos dois casos, e na ordem certa.", { muda: ["1.comandos abertos"] });
      },
    },
    muitas: {
      titulo: "Erro: uma consulta para cada linha",
      codigo: ["for (Turma t : turmas.listar())", "  alunos.daTurma(t.codigo());", "// o certo: uma consulta só", "SELECT … FROM turma t LEFT JOIN aluno a ON a.turma = t.codigo"],
      rodar(m, foto) {
        m.variaveis.consultas = 1;
        m.criar("turmas", { quantas: 100 });
        foto(0, "Uma consulta traz as 100 turmas.", { muda: ["consultas", "1"] });
        m.variaveis.consultas = 2;
        foto(1, "Para a primeira turma, outra consulta. No seu computador, isso leva quase nada.", { muda: ["consultas"] });
        m.variaveis.consultas = 101;
        foto(1, "E mais uma para cada turma.", { errado: ["consultas"], olha: ["1.quantas"], falha: "foram 101 viagens ao banco para montar uma tela" });
        m.variaveis.consultas = 1;
        foto(3, "O banco junta tudo numa viagem. No JPA, este erro se esconde: a consulta sai quando você toca numa lista.", { muda: ["consultas"] });
      },
    },
  };
})());
