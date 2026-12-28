// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });
  const thread = (m, nome, estado, mais = {}) => m.criar("Thread", { nome, estado: cru(estado), ...mais });

  return {
    comecar: {
      titulo: "Começar uma thread e esperar por ela",
      codigo: ["Thread t = new Thread(tarefa);", "t.start();", "System.out.println(\"sigo aqui\");", "t.join();", "System.out.println(\"ela acabou\");"],
      rodar(m, foto) {
        const main = thread(m, "main", "RUNNABLE");
        const t = (m.variaveis.t = thread(m, "Thread-0", "NEW"));
        foto(0, "Todo programa já tem uma thread, a main. Aqui nasce outra, que ainda não faz nada.", { muda: ["t", "2"], olha: ["1"] });
        t.campos.estado = cru("RUNNABLE");
        foto(1, "O start pede para ela começar, e volta na hora. Agora são duas linhas andando.", { muda: ["2.estado"] });
        m.tela.push("sigo aqui");
        foto(2, "A main não esperou. A tarefa pode estar no começo, no meio ou no fim: ninguém garante.", { olha: ["1"] });
        main.campos.estado = cru("WAITING");
        foto(3, "O join faz a main parar até a outra acabar.", { muda: ["1.estado"], olha: ["2"] });
        t.campos.estado = cru("TERMINATED");
        main.campos.estado = cru("RUNNABLE");
        m.tela.push("ela acabou");
        foto(4, "A tarefa terminou, e a main volta a andar. Só aqui é seguro usar o que a outra calculou.", { muda: ["1.estado", "2.estado"] });
      },
    },
    trava: {
      titulo: "Uma de cada vez, com synchronized",
      codigo: ["public synchronized void somarUm() {", "  valor++;", "}"],
      rodar(m, foto) {
        const c = m.criar("Contador", { valor: 5, trava: cru("livre") });
        const [ana, bia] = [thread(m, "Ana", "RUNNABLE"), thread(m, "Bia", "RUNNABLE")];
        foto(0, "Todo objeto do Java tem uma trava. As duas threads vão chamar somarUm no mesmo contador.", { olha: ["1.trava"] });
        c.campos.trava = cru("com Ana");
        foto(0, "Ana chegou primeiro e pegou a trava.", { muda: ["1.trava"], olha: ["2"] });
        bia.campos.estado = cru("BLOCKED");
        foto(0, "Bia tenta entrar e não consegue. Ela fica parada na porta.", { muda: ["3.estado"], olha: ["1.trava"] });
        c.campos.valor = 6;
        foto(1, "Ana lê 5, soma e guarda 6, sem ninguém no meio.", { muda: ["1.valor"], olha: ["2"] });
        c.campos.trava = cru("com Bia");
        ana.campos.estado = cru("TERMINATED");
        bia.campos.estado = cru("RUNNABLE");
        foto(0, "Ao sair do método, Ana solta a trava, mesmo se tiver saído por uma exceção. Bia entra.", { muda: ["1.trava", "2.estado", "3.estado"] });
        c.campos.valor = 7;
        foto(1, "Bia lê 6, que é o valor certo, e guarda 7. Duas somas, dois a mais.", { muda: ["1.valor"], olha: ["3"] });
      },
    },
    esperar: {
      titulo: "Esperar até haver o que fazer",
      codigo: ["public synchronized T tirar() {", "  while (itens.isEmpty())", "    wait();", "  T item = itens.removeFirst();", "  notifyAll();", "  return item;", "}", "// em por(item):", "itens.addLast(item);", "notifyAll();"],
      rodar(m, foto) {
        const b = m.criar("Balcao", { itens: cru("nenhum"), trava: cru("com Garçom") });
        const g = thread(m, "Garçom", "RUNNABLE");
        const c = thread(m, "Cozinha", "BLOCKED");
        foto(1, "O garçom entrou e não achou prato. A cozinha tem um pronto, mas está parada na porta.", { olha: ["1.itens", "2", "3"] });
        b.campos.trava = cru("com Cozinha");
        g.campos.estado = cru("WAITING");
        c.campos.estado = cru("RUNNABLE");
        foto(2, "O wait faz duas coisas juntas: o garçom dorme e solta a trava. Se dormisse com ela, a cozinha nunca entraria.", { muda: ["1.trava", "2.estado", "3.estado"] });
        b.campos.itens = cru("prato 1");
        foto(8, "A cozinha põe o prato.", { muda: ["1.itens"], olha: ["3"] });
        g.campos.estado = cru("BLOCKED");
        foto(9, "O notifyAll acorda quem dormia. Acordar não é entrar: a trava ainda está com a cozinha.", { muda: ["2.estado"], olha: ["1.trava"] });
        b.campos.trava = cru("com Garçom");
        g.campos.estado = cru("RUNNABLE");
        c.campos.estado = cru("TERMINATED");
        foto(1, "A cozinha saiu, e o garçom entra. Ele pergunta de novo se há prato, porque outro podia ter levado.", { muda: ["1.trava", "2.estado", "3.estado"], olha: ["1.itens"] });
        b.campos.itens = cru("nenhum");
        foto(3, "Há, e ele leva.", { muda: ["1.itens"], olha: ["2"] });
      },
    },
    equipe: {
      titulo: "Uma equipe fixa para muitas tarefas",
      codigo: ["ExecutorService equipe = Executors.newFixedThreadPool(2);", "List<Future<Integer>> respostas = equipe.invokeAll(tarefas);", "soma += resposta.get();", "equipe.shutdown();"],
      rodar(m, foto) {
        const e = (m.variaveis.equipe = m.criar("ExecutorService", { fila: cru("vazia") }));
        const [t1, t2] = [m.criar("Thread", { faz: cru("nada") }), m.criar("Thread", { faz: cru("nada") })];
        foto(0, "Uma equipe com duas threads. Elas são reaproveitadas, em vez de criar uma por tarefa.", { muda: ["equipe", "1", "2", "3"] });
        t1.campos.faz = cru("parte 1");
        t2.campos.faz = cru("parte 2");
        e.campos.fila = cru("parte 3");
        foto(1, "São três partes. Cada thread pega uma, e a terceira espera na fila.", { muda: ["1.fila", "2.faz", "3.faz"] });
        m.variaveis.pronta2 = 1;
        t2.campos.faz = cru("parte 3");
        e.campos.fila = cru("vazia");
        foto(1, "A parte 2 acabou antes da 1. Não faz mal: cada resposta fica guardada no seu Future.", { muda: ["pronta2", "1.fila", "3.faz"] });
        Object.assign(m.variaveis, { pronta1: 2, pronta3: 0 });
        t1.campos.faz = cru("nada");
        t2.campos.faz = cru("nada");
        foto(1, "As outras acabaram. O invokeAll só volta agora.", { muda: ["pronta1", "pronta3", "2.faz", "3.faz"] });
        m.variaveis.soma = 3;
        foto(2, "Uma thread só soma as respostas. Ninguém dividiu uma variável, e não foi preciso trava.", { muda: ["soma"], olha: ["pronta1", "pronta2", "pronta3"] });
        e.campos.fila = cru("fechada");
        foto(3, "Sem o shutdown, as duas ficariam esperando mais tarefas, e o programa não acabaria.", { muda: ["1.fila"] });
      },
    },
    interromper: {
      titulo: "Pedir para uma thread parar",
      codigo: ["t.interrupt();", "// na outra thread:", "try {", "  item = balcao.tirar();", "} catch (InterruptedException e) {", "  // arruma o que falta e sai", "}"],
      rodar(m, foto) {
        const t = (m.variaveis.t = thread(m, "Garçom", "WAITING"));
        foto(3, "O garçom dorme, esperando um prato. O restaurante vai fechar.", { olha: ["t", "1.estado"] });
        t.campos.estado = cru("RUNNABLE");
        foto(0, "O interrupt é um pedido. Quem está dormindo acorda com uma exceção.", { muda: ["1.estado"], olha: ["t"] });
        foto(5, "Quem recebe decide como parar: guarda o que fazia, fecha o que abriu.", { olha: ["1"] });
        t.campos.estado = cru("TERMINATED");
        foto(5, "O run acaba, e a thread também. O antigo stop, que parava à força, hoje só lança uma exceção.", { muda: ["1.estado"] });
      },
    },
    corrida: {
      titulo: "Erro: duas threads na mesma variável",
      codigo: ["valor++;", "// são três passos:", "lido = valor;", "novo = lido + 1;", "valor = novo;"],
      rodar(m, foto) {
        const c = m.criar("Contador", { valor: 5 });
        const [ana, bia] = [m.criar("Thread", { nome: "Ana" }), m.criar("Thread", { nome: "Bia" })];
        foto(0, "Uma linha só. Parece que nada pode entrar no meio.", { olha: ["1.valor"] });
        ana.campos.lido = 5;
        foto(2, "Ana lê 5.", { muda: ["2.lido"], olha: ["1.valor"] });
        bia.campos.lido = 5;
        foto(2, "Antes de Ana guardar, Bia também lê. Ainda é 5.", { muda: ["3.lido"], olha: ["1.valor"] });
        ana.campos.novo = 6;
        c.campos.valor = 6;
        foto(4, "Ana soma e guarda 6.", { muda: ["2.novo", "1.valor"] });
        bia.campos.novo = 6;
        foto(4, "Bia soma o que leu, 5 mais 1, e guarda 6 por cima.", { errado: ["1.valor"], muda: ["3.novo"], falha: "foram duas somas, e o valor só subiu uma" });
      },
    },
    chamarRun: {
      titulo: "Erro: chamar run no lugar de start",
      codigo: ["Thread t = new Thread(baixarArquivo);", "t.run();", "mostrarTela();", "// o certo", "t.start();"],
      rodar(m, foto) {
        const main = thread(m, "main", "RUNNABLE", { faz: cru("nada") });
        const t = (m.variaveis.t = thread(m, "Thread-0", "NEW", { faz: cru("nada") }));
        foto(0, "A ideia é baixar o arquivo sem segurar a tela.", { muda: ["t", "2"] });
        main.campos.faz = cru("baixa o arquivo");
        foto(1, "O run é um método como outro qualquer. Quem o chamou é quem o roda: a main.", { errado: ["1.faz"], olha: ["2.estado"], falha: "a tela fica parada até o arquivo chegar, e a thread nova nem começou" });
        main.campos.faz = cru("mostra a tela");
        t.campos.faz = cru("baixa o arquivo");
        t.campos.estado = cru("RUNNABLE");
        foto(4, "Com o start, a thread nova roda o run, e a main segue.", { muda: ["1.faz", "2.faz", "2.estado"] });
      },
    },
    umSe: {
      titulo: "Erro: perguntar uma vez só antes de esperar",
      codigo: ["if (itens.isEmpty())", "  wait();", "T item = itens.removeFirst();", "// o certo", "while (itens.isEmpty())", "  wait();"],
      rodar(m, foto) {
        const b = m.criar("Balcao", { itens: cru("nenhum") });
        const [ana, bia] = [thread(m, "Ana", "WAITING"), thread(m, "Bia", "WAITING")];
        foto(1, "Ana e Bia não acharam prato e dormem.", { olha: ["1.itens", "2", "3"] });
        b.campos.itens = cru("prato 1");
        ana.campos.estado = cru("RUNNABLE");
        bia.campos.estado = cru("BLOCKED");
        foto(1, "Chega um prato, e o aviso acorda as duas. Ana pega a trava primeiro.", { muda: ["1.itens", "2.estado", "3.estado"] });
        b.campos.itens = cru("nenhum");
        ana.campos.estado = cru("TERMINATED");
        bia.campos.estado = cru("RUNNABLE");
        foto(2, "Ana leva o prato e sai. É a vez de Bia, que volta do wait.", { muda: ["1.itens", "2.estado", "3.estado"] });
        foto(2, "Ela já perguntou antes de dormir e não pergunta de novo.", { errado: ["3"], olha: ["1.itens"], falha: "Bia tira de um balcão vazio, e vem NoSuchElementException" });
        bia.campos.estado = cru("WAITING");
        foto(5, "Com while, ela acorda, pergunta outra vez, vê que não há prato e volta a dormir.", { muda: ["3.estado"], olha: ["1.itens"] });
      },
    },
    impasse: {
      titulo: "Erro: pegar duas travas em ordens diferentes",
      codigo: ["synchronized (de) {", "  synchronized (para) {", "    // passa o dinheiro", "  }", "}", "// o certo", "primeira = de.numero < para.numero ? de : para;"],
      rodar(m, foto) {
        const [c1, c2] = [1, 2].map((numero) => m.criar("Conta", { numero, trava: cru("livre") }));
        const ana = thread(m, "Ana", "RUNNABLE", { faz: cru("da 1 para a 2") });
        const bia = thread(m, "Bia", "RUNNABLE", { faz: cru("da 2 para a 1") });
        foto(0, "Duas transferências, em sentidos contrários, ao mesmo tempo.", { olha: ["3.faz", "4.faz"] });
        c1.campos.trava = cru("com Ana");
        c2.campos.trava = cru("com Bia");
        foto(0, "Cada uma pega a trava da conta de onde sai o dinheiro.", { muda: ["1.trava", "2.trava"] });
        ana.campos.estado = cru("BLOCKED");
        bia.campos.estado = cru("BLOCKED");
        foto(1, "Agora Ana quer a 2, que está com Bia. E Bia quer a 1, que está com Ana.", { errado: ["3.estado", "4.estado"], olha: ["1.trava", "2.trava"], falha: "as duas esperam para sempre, sem mensagem nenhuma" });
        c2.campos.trava = cru("com Ana");
        ana.campos.estado = cru("RUNNABLE");
        foto(6, "Com uma ordem só, as duas começam pela conta 1. Quem chega depois espera sem nada, e ninguém fica preso.", { muda: ["2.trava", "3.estado"], olha: ["4.estado"] });
      },
    },
    semEsperar: {
      titulo: "Erro: usar a resposta antes da hora",
      codigo: ["Thread t = new Thread(() -> somarTudo(notas));", "t.start();", "System.out.println(total);", "// o certo", "t.join();", "System.out.println(total);"],
      rodar(m, foto) {
        m.variaveis.total = 0;
        const t = (m.variaveis.t = thread(m, "Thread-0", "NEW"));
        foto(0, "A thread vai somar as notas e guardar em total.", { muda: ["t", "1", "total"] });
        t.campos.estado = cru("RUNNABLE");
        foto(1, "Ela começou, e a main também continua.", { muda: ["1.estado"] });
        m.tela.push("0");
        foto(2, "A main chegou à impressão antes de a soma acabar.", { errado: ["total"], falha: "apareceu 0, e na próxima vez pode aparecer o valor certo" });
        t.campos.estado = cru("TERMINATED");
        m.variaveis.total = 20;
        foto(4, "O join espera a outra acabar e garante que a main veja o que ela escreveu.", { muda: ["1.estado", "total"] });
        m.tela.push("20");
        foto(5, "Agora o resultado é sempre o mesmo.", { olha: ["total"] });
      },
    },
  };
})());
