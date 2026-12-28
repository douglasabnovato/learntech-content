// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Os campos herdados aparecem com o nome da classe de onde vêm.
  const entrega = (m, peso) => m.criar("Entrega", { "peso (de Entrega)": peso });
  const expressa = (m, peso) => m.criar("Expressa", { "peso (de Entrega)": peso });
  const retirada = (m, peso) => m.criar("Retirada", { "peso (de Entrega)": peso });
  const moto = (m, peso, km) => m.criar("Moto", { "peso (de Entrega)": peso, km });

  return {
    herdar: {
      titulo: "Um objeto com campos de duas classes",
      codigo: ["class Entrega { private final int peso; }", "class Moto extends Entrega { private final int km; }", "Moto m = new Moto(3, 8);", "m.getPeso();"],
      rodar(m, foto) {
        m.variaveis.m = moto(m, 3, 8);
        foto(2, "O new cria um objeto só. Ele tem o campo da classe Moto e também o que veio de Entrega.", { muda: ["m", "1"] });
        m.tela.push("3");
        foto(3, "O método getPeso foi escrito em Entrega. A Moto herdou, e não precisou escrever de novo.", { olha: ["1.peso (de Entrega)"] });
      },
    },
    construtores: {
      titulo: "Primeiro a mãe, depois a filha",
      codigo: ["Moto(int peso, int km) {", "  super(peso);", "  this.km = km;", "}"],
      rodar(m, foto) {
        const nova = moto(m, 0, 0);
        Object.assign(m.variaveis, { this: nova, peso: 3, km: 8 });
        foto(0, "O objeto nasce com zeros. O construtor da Moto vai começar.", { muda: ["this", "1"] });
        nova.campos["peso (de Entrega)"] = 3;
        foto(1, "O super chama o construtor de Entrega, que cuida do peso. Ele roda antes de tudo.", { muda: ["1.peso (de Entrega)"], olha: ["peso"] });
        nova.campos.km = 8;
        foto(2, "Só depois a Moto preenche o que é dela.", { muda: ["1.km"], olha: ["km"] });
      },
    },
    ligacao: {
      titulo: "Quem escolhe o método é o objeto",
      codigo: ["Entrega e = new Entrega(5);", "e.custo();", "e = new Expressa(5);", "e.custo();"],
      rodar(m, foto) {
        m.variaveis.e = entrega(m, 5);
        foto(0, "A entrega comum custa 10 reais, mais 1 por quilo.", { muda: ["e", "1"] });
        m.tela.push("15");
        foto(1, "O objeto é uma Entrega. Roda o custo de Entrega: 10 + 5.", { olha: ["e", "1"] });
        m.variaveis.e = expressa(m, 5);
        foto(2, "A variável é do tipo Entrega e aceita também uma Expressa, porque toda Expressa é uma Entrega.", { muda: ["e", "2"] });
        m.tela.push("30");
        foto(3, "A chamada é a mesma, e o objeto é outro. Agora roda o custo de Expressa: 15 a mais.", { olha: ["e", "2"] });
      },
    },
    lista: {
      titulo: "Uma lista com tipos misturados",
      codigo: ["int total = 0;", "for (Entrega e : entregas)", "  total += e.custo();"],
      rodar(m, foto) {
        const itens = [["Entrega", { "peso (de Entrega)": 5 }], ["Expressa", { "peso (de Entrega)": 5 }], ["Retirada", { "peso (de Entrega)": 4 }], ["Moto", { "peso (de Entrega)": 3, km: 8 }]].map(([classe, campos]) => m.criar(classe, campos));
        m.variaveis.entregas = m.criar("ArrayList", { ...itens });
        m.variaveis.total = 0;
        foto(0, "Quatro entregas, de quatro classes. A lista é de Entrega e aceita todas.", { muda: ["total"], olha: ["5"] });
        const passos = [[15, "Entrega comum, com 5 quilos: 15."], [30, "Expressa, com 5 quilos: 30. O laço não pergunta o tipo."], [0, "Retirada na loja: custa 0."], [16, "Moto, com 8 quilômetros a 2 reais: 16. O total é 61."]];
        for (const [i, [custo, texto]] of passos.entries()) {
          m.variaveis.e = itens[i];
          m.variaveis.total += custo;
          foto(2, texto, { muda: custo ? ["e", "total"] : ["e"], olha: [`5.${i}`, String(i + 1)] });
        }
      },
    },
    recibo: {
      titulo: "O método herdado também usa o da filha",
      codigo: ["// em Entrega", "String recibo() {", '  return peso + " kg: R$ " + custo();', "}", "e.recibo();"],
      rodar(m, foto) {
        m.variaveis.e = expressa(m, 5);
        foto(4, "A Expressa não escreveu o recibo. Ele vem de Entrega.", { olha: ["e", "1"] });
        m.variaveis.this = m.variaveis.e;
        foto(2, "Dentro dele, custo() quer dizer this.custo(). O this é a Expressa, e o método dela é que roda.", { muda: ["this"], olha: ["1"] });
        delete m.variaveis.this;
        m.tela.push("5 kg: R$ 30");
        foto(4, "A classe mãe foi escrita sem conhecer a filha, e mesmo assim o recibo sai certo.", { olha: ["e"] });
      },
    },
    sobrecarga: {
      titulo: "Erro: escrever outro método sem querer",
      codigo: ["class Expressa extends Entrega {", "  int custo(int extra) { ... }", "}", "Entrega e = new Expressa(5);", "e.custo();"],
      rodar(m, foto) {
        m.variaveis.e = expressa(m, 5);
        foto(3, "A ideia era trocar o custo. Mas este método tem um parâmetro, e o de Entrega não tem.", { muda: ["e", "1"] });
        m.tela.push("15");
        foto(4, "São dois métodos. Sem parâmetro, vale o de Entrega. Com @Override no custo(int extra), o Java avisaria.", { errado: ["1"], falha: "a entrega expressa custou 15, e não 30" });
      },
    },
    cedo: {
      titulo: "Erro: o construtor chama um método trocado",
      codigo: ["Entrega(int peso) {", "  this.peso = peso;", "  this.preco = custo();", "}", "Moto(int peso, int km) {", "  super(peso);", "  this.km = km;", "}"],
      rodar(m, foto) {
        const nova = m.criar("Moto", { "peso (de Entrega)": 0, "preco (de Entrega)": 0, km: 0 });
        Object.assign(m.variaveis, { this: nova, km: 8 });
        nova.campos["peso (de Entrega)"] = 3;
        foto(1, "O construtor de Entrega roda primeiro. O campo km ainda vale 0.", { muda: ["1.peso (de Entrega)"], olha: ["1.km"] });
        foto(2, "Ele chama custo(). O objeto é uma Moto, e roda o custo da Moto: 2 vezes o km, que ainda é 0.", { olha: ["1.preco (de Entrega)", "1.km"] });
        nova.campos.km = 8;
        foto(6, "O km chegou tarde. O preço já estava calculado.", { muda: ["1.km"], errado: ["1.preco (de Entrega)"], falha: "o preço ficou 0, e devia ser 16" });
      },
    },
    campo: {
      titulo: "Erro: repetir o campo na filha",
      codigo: ["class Entrega { int peso = 1; }", "class Moto extends Entrega { int peso = 9; }", "Moto m = new Moto();", "Entrega e = m;", "System.out.println(m.peso + e.peso);"],
      rodar(m, foto) {
        m.variaveis.m = m.criar("Moto", { "peso (de Entrega)": 1, "peso (de Moto)": 9 });
        foto(2, "O campo não foi trocado. O objeto ficou com dois, de mesmo nome.", { muda: ["m", "1"] });
        m.variaveis.e = m.variaveis.m;
        foto(3, "As duas variáveis chegam no mesmo objeto.", { muda: ["e"], olha: ["m"] });
        m.tela.push("10");
        foto(4, "Para campos, quem escolhe é o tipo da variável. m.peso é 9, e e.peso é 1. Só os métodos seguem o objeto.", { errado: ["1.peso (de Entrega)", "1.peso (de Moto)"], falha: "o mesmo objeto respondeu dois pesos, e a soma deu 10" });
      },
    },
    converter: {
      titulo: "Erro: converter para o tipo errado",
      codigo: ["Entrega e = new Retirada(4);", "Moto m = (Moto) e;", "if (e instanceof Moto m)", "  m.getKm();"],
      rodar(m, foto) {
        m.variaveis.e = retirada(m, 4);
        foto(0, "A variável é do tipo Entrega. O objeto é uma Retirada, e isso não muda nunca.", { muda: ["e", "1"] });
        foto(1, "A conversão não transforma o objeto. Ela só afirma: isto é uma Moto. O Java confere, e não é.", { errado: ["e", "1"], falha: "o programa para com ClassCastException" });
        foto(2, "O jeito seguro é perguntar antes. A resposta é false, e a linha de dentro não roda.", { olha: ["e", "1"] });
      },
    },
    pilha: {
      titulo: "Erro: herdar só para aproveitar",
      codigo: ["class Pilha extends ArrayList<String> {", "  void empilhar(String s) { add(s); }", "}", 'p.empilhar("prato 1");', 'p.empilhar("prato 2");', 'p.add(0, "prato 3");'],
      rodar(m, foto) {
        const p = (m.variaveis.p = m.criar("Pilha", { 0: "prato 1" }));
        foto(3, "A pilha herda de ArrayList para aproveitar o que ele faz. O topo é o fim da lista.", { muda: ["p", "1.0"] });
        p.campos = { 0: "prato 1", 1: "prato 2" };
        foto(4, "O prato 2 foi para o topo. Tudo certo até aqui.", { muda: ["1.1"] });
        p.campos = { 0: "prato 3", 1: "prato 1", 2: "prato 2" };
        foto(5, "Ela herdou todos os métodos, e um deles põe embaixo. Uma pilha não é uma lista: ela tem uma por dentro.", { errado: ["1.0"], muda: ["1.1", "1.2"], falha: "o prato 3 entrou por baixo da pilha" });
      },
    },
  };
})());
