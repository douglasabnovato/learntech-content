// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  const FAIXAS = [["Sol", 200], ["Mar", 90], ["Lua", 240]];
  const faixas = (m, quais = FAIXAS) => quais.map(([titulo, segundos]) => m.criar("Faixa", { titulo, segundos }));
  // A lista aparece como um objeto com uma linha para cada posição.
  const posicoes = (itens) => Object.fromEntries(itens.map((item, i) => [i, item]));
  const lista = (m, itens, classe = "ArrayList") => m.criar(classe, posicoes(itens));

  return {
    vetor: {
      titulo: "Um vetor de objetos começa vazio",
      codigo: ["Faixa[] v = new Faixa[3];", 'v[0] = new Faixa("Sol", 200);', 'v[1] = new Faixa("Mar", 90);'],
      rodar(m, foto) {
        const v = (m.variaveis.v = lista(m, [null, null, null], "Faixa[3]"));
        foto(0, "Este new cria o vetor, com 3 lugares. Não cria nenhuma faixa: cada lugar começa com null.", { muda: ["v", "1"] });
        const [sol] = faixas(m, [FAIXAS[0]]);
        v.campos[0] = sol;
        foto(1, "Agora sim, uma faixa. O vetor guarda a referência para ela.", { muda: ["1.0", "2"] });
        [v.campos[1]] = faixas(m, [FAIXAS[1]]);
        foto(2, "Mais uma. O lugar 2 continua vazio.", { muda: ["1.1", "3"] });
      },
    },
    passou: {
      titulo: "Erro: ir uma posição além",
      codigo: ["for (int i = 0; i <= quantas; i++)", "  soma += v[i].getSegundos();"],
      rodar(m, foto) {
        const [sol, mar] = faixas(m, FAIXAS.slice(0, 2));
        const v = lista(m, [sol, mar, null], "Faixa[3]");
        Object.assign(m.variaveis, { v, quantas: 2, i: 0, soma: 200 });
        foto(1, "São 2 faixas num vetor de 3 lugares. A primeira entrou na soma.", { olha: ["3.0"], muda: ["soma"] });
        Object.assign(m.variaveis, { i: 1, soma: 290 });
        foto(1, "A segunda também. O trabalho devia acabar aqui.", { olha: ["3.1"], muda: ["i", "soma"] });
        m.variaveis.i = 2;
        foto(1, "Com <=, o laço dá mais uma volta e cai no lugar vazio.", { muda: ["i"], errado: ["3.2"], falha: "o programa para com NullPointerException" });
      },
    },
    adicionar: {
      titulo: "Uma lista que cresce",
      codigo: ['Playlist p = new Playlist("Viagem");', 'p.adicionar(new Faixa("Sol", 200));', 'p.adicionar(new Faixa("Mar", 90));', "p.tamanho();"],
      rodar(m, foto) {
        const itens = lista(m, []);
        m.variaveis.p = m.criar("Playlist", { nome: "Viagem", faixas: itens });
        foto(0, "A playlist tem um campo que chega numa lista, ainda vazia. São dois objetos: quem usa a playlist só vê a playlist.", { muda: ["p", "1", "2"] });
        [itens.campos[0]] = faixas(m, [FAIXAS[0]]);
        foto(1, "A lista não tem tamanho fixo. Não é preciso guardar um contador à parte.", { muda: ["1.0", "3"] });
        [itens.campos[1]] = faixas(m, [FAIXAS[1]]);
        foto(2, "Outra faixa, na posição seguinte.", { muda: ["1.1", "4"] });
        m.tela.push("2");
        foto(3, "A playlist responde, perguntando para a lista.", { olha: ["2.faixas", "1"] });
      },
    },
    somar: {
      titulo: "Somar as durações",
      codigo: ["int total = 0;", "for (Faixa f : faixas)", "  total += f.getSegundos();", "return total;"],
      rodar(m, foto) {
        const itens = faixas(m);
        m.variaveis.faixas = lista(m, itens);
        m.variaveis.total = 0;
        foto(0, "O total começa em 0. A lista tem três faixas.", { muda: ["total"], olha: ["4"] });
        for (const [i, texto] of ["O f chega na primeira faixa. Ela diz a duração, e o total cresce.", "Este for passa por todas as posições, sem índice para errar.", "A última. O total é 530 segundos."].entries()) {
          m.variaveis.f = itens[i];
          m.variaveis.total += itens[i].campos.segundos;
          foto(2, texto, { muda: ["f", "total"], olha: [`4.${i}`, `${i + 1}.segundos`] });
        }
        delete m.variaveis.f;
        foto(3, "O f some no fim do laço, e o método devolve o total.", { olha: ["total"] });
      },
    },
    maior: {
      titulo: "Achar a faixa mais longa",
      codigo: ["Faixa maior = null;", "for (Faixa f : faixas)", "  if (maior == null || f.getSegundos() > maior.getSegundos())", "    maior = f;", "return maior;"],
      rodar(m, foto) {
        const [sol, mar, lua] = faixas(m);
        m.variaveis.faixas = lista(m, [sol, mar, lua]);
        m.variaveis.maior = null;
        foto(0, "Ainda não há nenhuma candidata.", { muda: ["maior"] });
        Object.assign(m.variaveis, { f: sol, maior: sol });
        foto(3, "A primeira faixa vira a maior, porque não havia outra.", { muda: ["f", "maior"], olha: ["1.segundos"] });
        m.variaveis.f = mar;
        foto(2, "90 não é maior do que 200. Nada muda.", { muda: ["f"], olha: ["maior", "2.segundos", "1.segundos"] });
        Object.assign(m.variaveis, { f: lua, maior: lua });
        foto(3, "240 é maior do que 200. A variável maior troca de objeto.", { muda: ["f", "maior"], olha: ["3.segundos"] });
      },
    },
    maiorErrado: {
      titulo: "Erro: não atualizar o recorde",
      codigo: ["int recorde = 0;", "for (Faixa f : faixas)", "  if (f.getSegundos() > recorde)", "    maior = f;", "return maior;"],
      rodar(m, foto) {
        const [lua, sol, mar] = faixas(m, [FAIXAS[2], FAIXAS[0], FAIXAS[1]]);
        m.variaveis.faixas = lista(m, [lua, sol, mar]);
        Object.assign(m.variaveis, { recorde: 0, maior: null });
        foto(0, "Este programa guarda o recorde numa variável à parte.", { muda: ["recorde", "maior"] });
        Object.assign(m.variaveis, { f: lua, maior: lua });
        foto(3, "240 é maior do que 0. A maior foi trocada, mas o recorde continua 0.", { muda: ["f", "maior"], olha: ["recorde"] });
        Object.assign(m.variaveis, { f: sol, maior: sol });
        foto(3, "200 também é maior do que 0. A maior foi trocada de novo.", { muda: ["f", "maior"], olha: ["recorde"] });
        Object.assign(m.variaveis, { f: mar, maior: mar });
        foto(3, "E 90 também. Ganha sempre a última da lista.", { muda: ["f"], errado: ["maior", "recorde"], falha: "a resposta foi a faixa mais curta, com 90 segundos" });
      },
    },
    dividir: {
      titulo: "Uma faixa em duas listas",
      codigo: ["viagem.adicionar(sol);", "festa.adicionar(sol);", 'sol.renomear("Sol 2");', 'viagem.remover("Sol 2");'],
      rodar(m, foto) {
        const [sol] = faixas(m, [FAIXAS[0]]);
        const viagem = lista(m, [sol], "Playlist");
        const festa = lista(m, [], "Playlist");
        Object.assign(m.variaveis, { sol, viagem, festa });
        foto(0, "A playlist não guarda a faixa. Guarda uma referência para ela.", { muda: ["2.0"], olha: ["sol"] });
        festa.campos[0] = sol;
        foto(1, "A mesma faixa entra em outra playlist. Nada foi copiado.", { muda: ["3.0"], olha: ["2.0"] });
        sol.campos.titulo = "Sol 2";
        foto(2, "O nome novo vale para as duas, porque o objeto é um só.", { muda: ["1.titulo"], olha: ["2.0", "3.0"] });
        delete viagem.campos[0];
        foto(3, "Tirar a faixa de uma playlist não apaga a faixa. A outra continua com ela.", { muda: ["2"], olha: ["3.0", "1"] });
      },
    },
    pular: {
      titulo: "Erro: tirar da lista durante o laço",
      codigo: ["for (int i = 0; i < faixas.size(); i++)", "  if (faixas.get(i).getSegundos() < 100)", "    faixas.remove(i);"],
      rodar(m, foto) {
        const [mar, eco, sol] = faixas(m, [["Mar", 90], ["Eco", 60], ["Sol", 200]]);
        const itens = (m.variaveis.faixas = lista(m, [mar, eco, sol]));
        m.variaveis.i = 0;
        foto(1, "A tarefa é tirar as faixas com menos de 100 segundos: Mar e Eco. A primeira é a Mar.", { muda: ["i"], olha: ["4.0", "1.segundos"] });
        itens.campos = posicoes([eco, sol]);
        foto(2, "A Mar saiu, e as outras andaram uma posição. A Eco agora está na posição 0.", { muda: ["4.0", "4.1"] });
        m.variaveis.i = 1;
        foto(1, "O i foi para 1. A posição 0 não será mais olhada.", { muda: ["i"], olha: ["4.1"], errado: ["4.0"], falha: "a Eco tem 60 segundos e continua na lista" });
      },
    },
    vazar: {
      titulo: "Erro: entregar a lista de dentro",
      codigo: ["List<Faixa> getFaixas() {", "  return faixas;", "}", "p.getFaixas().clear();"],
      rodar(m, foto) {
        const itens = lista(m, faixas(m, FAIXAS.slice(0, 2)));
        const p = m.criar("Playlist", { nome: "Viagem", faixas: itens });
        m.variaveis.p = p;
        foto(1, "O campo é private, mas o método entrega a referência dele.", { olha: ["4.faixas", "3"] });
        itens.campos = {};
        foto(3, "Quem está fora esvaziou a lista, sem passar por nenhum método da playlist. O private não protegeu.", { errado: ["3"], falha: "a playlist perdeu todas as faixas" });
      },
    },
    copia: {
      titulo: "Entregar uma cópia",
      codigo: ["List<Faixa> getFaixas() {", "  return List.copyOf(faixas);", "}", "p.getFaixas().clear();"],
      rodar(m, foto) {
        const itens = faixas(m, FAIXAS.slice(0, 2));
        const dentro = lista(m, itens);
        m.variaveis.p = m.criar("Playlist", { nome: "Viagem", faixas: dentro });
        foto(0, "A mesma playlist, com duas faixas.", { olha: ["p", "4.faixas"] });
        lista(m, itens, "lista que não muda");
        foto(1, "O método cria outra lista, com as mesmas referências. As faixas não foram copiadas.", { muda: ["5"], olha: ["3"] });
        m.tela.push("UnsupportedOperationException");
        foto(3, "Esta lista não aceita mudanças. O pedido é recusado com uma exceção, e a playlist fica inteira.", { olha: ["5", "3"] });
      },
    },
  };
})());
