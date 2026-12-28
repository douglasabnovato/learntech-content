// As cenas desta demonstração.
globalThis.Oficina = Memoria({
  criar: {
    titulo: "Criar um objeto",
    codigo: ["Conta a;", 'a = new Conta("Ana", 100);', 'Conta b = new Conta("Bia", 20);'],
    rodar(m, foto) {
      m.variaveis.a = undefined;
      foto(0, "A variável a existe, mas ainda não tem valor. Nenhum objeto foi criado, e o Java não deixa usar o a assim.", { muda: ["a"] });
      m.variaveis.a = m.criar("Conta", { titular: "Ana", saldo: 100 });
      foto(1, "O new cria o objeto 1. A variável não guarda a conta: guarda uma referência, que diz onde ela está.", { muda: ["a", "1"] });
      m.variaveis.b = m.criar("Conta", { titular: "Bia", saldo: 20 });
      foto(2, "Outro new, outro objeto. A classe é a mesma, e cada objeto tem os seus valores.", { muda: ["b", "2"] });
    },
  },
  construtor: {
    titulo: "O construtor, por dentro",
    codigo: ["Conta(String titular, int saldo) {", "  this.titular = titular;", "  this.saldo = saldo;", "}", 'a = new Conta("Ana", 100);'],
    rodar(m, foto) {
      const conta = m.criar("Conta", { titular: null, saldo: 0 });
      Object.assign(m.variaveis, { this: conta, titular: "Ana", saldo: 100 });
      foto(0, "O objeto nasce com valores padrão: null no texto e 0 no número. O this é a referência para ele.", { muda: ["this", "1"] });
      conta.campos.titular = "Ana";
      foto(1, "Há dois nomes iguais. this.titular é o campo do objeto, e titular é o parâmetro.", { muda: ["1.titular"], olha: ["titular"] });
      conta.campos.saldo = 100;
      foto(2, "O mesmo com o saldo. O objeto está pronto.", { muda: ["1.saldo"], olha: ["saldo"] });
      m.variaveis = { a: conta };
      foto(4, "O construtor acabou, e os parâmetros sumiram. O objeto fica, e a variável a chega nele.", { muda: ["a"] });
    },
  },
  semThis: {
    titulo: "Erro: esquecer o this",
    codigo: ["Conta(String titular, int saldo) {", "  this.titular = titular;", "  saldo = saldo;", "}"],
    rodar(m, foto) {
      const conta = m.criar("Conta", { titular: null, saldo: 0 });
      Object.assign(m.variaveis, { this: conta, titular: "Ana", saldo: 100 });
      conta.campos.titular = "Ana";
      foto(1, "O titular foi guardado, porque tem o this.", { muda: ["1.titular"] });
      foto(2, "Sem o this, os dois lados são o parâmetro. Ele recebe o próprio valor, e o campo não muda.", { olha: ["saldo"], errado: ["1.saldo"], falha: "a conta da Ana ficou com saldo 0, e não 100" });
    },
  },
  metodo: {
    titulo: "Chamar um método",
    codigo: ["boolean sacar(int valor) {", "  if (valor > saldo) return false;", "  saldo -= valor;", "  return true;", "}", "a.sacar(30);", "a.sacar(500);"],
    rodar(m, foto) {
      const a = (m.variaveis.a = m.criar("Conta", { titular: "Ana", saldo: 100 }));
      m.variaveis.b = m.criar("Conta", { titular: "Bia", saldo: 20 });
      foto(5, "O que vem antes do ponto diz qual objeto vai trabalhar: a conta da Ana.", { olha: ["a", "1"] });
      a.campos.saldo -= 30;
      foto(2, "Dentro do método, saldo é o campo da conta 1. A conta da Bia não muda.", { muda: ["1.saldo"] });
      foto(1, "Pedindo 500, o método responde false. O saldo continua 70: quem cuida da regra é a própria conta.", { olha: ["1.saldo"] });
    },
  },
  copiar: {
    titulo: "Duas variáveis, um objeto só",
    codigo: ['Conta a = new Conta("Ana", 100);', "Conta b = a;", "b.depositar(50);", "System.out.println(a.getSaldo());"],
    rodar(m, foto) {
      const a = (m.variaveis.a = m.criar("Conta", { titular: "Ana", saldo: 100 }));
      foto(0, "Uma variável e um objeto.", { muda: ["a", "1"] });
      m.variaveis.b = a;
      foto(1, "O sinal de igual copia a referência, e não a conta. As duas chegam no objeto 1.", { muda: ["b"], olha: ["a"] });
      a.campos.saldo += 50;
      foto(2, "O depósito foi feito pela variável b, no único objeto que existe.", { muda: ["1.saldo"], olha: ["b"] });
      m.tela.push("150");
      foto(3, "Pela variável a, o saldo também é 150.", { olha: ["a", "1.saldo"] });
    },
  },
  igualdade: {
    titulo: "Erro: comparar textos com ==",
    codigo: ['String x = new String("Ana");', 'String y = new String("Ana");', "x == y", "x.equals(y)"],
    rodar(m, foto) {
      m.variaveis.x = m.criar("String", { texto: "Ana" });
      m.variaveis.y = m.criar("String", { texto: "Ana" });
      foto(1, "Um texto também é um objeto. Aqui são dois, com as mesmas letras.", { muda: ["y", "2"], olha: ["x", "1"] });
      m.tela.push("x == y: false");
      foto(2, "O == compara as referências: objeto 1 e objeto 2 são diferentes.", { errado: ["x", "y"], falha: "as letras são iguais, e a resposta foi false" });
      m.tela.push("x.equals(y): true");
      foto(3, "O equals compara as letras. É ele que serve para textos.", { olha: ["1.texto", "2.texto"] });
    },
  },
  nulo: {
    titulo: "Erro: usar uma referência nula",
    codigo: ["Conta a = null;", "a.depositar(10);"],
    rodar(m, foto) {
      m.variaveis.a = null;
      foto(0, "null quer dizer: esta variável não chega em nenhum objeto.", { muda: ["a"] });
      foto(1, "O método precisa de um objeto para trabalhar, e não há nenhum.", { errado: ["a"], falha: "o programa para com NullPointerException" });
    },
  },
  publico: {
    titulo: "Erro: deixar o campo público",
    codigo: ["public int saldo;", "a.sacar(500);", "a.saldo = a.saldo - 500;"],
    rodar(m, foto) {
      const a = (m.variaveis.a = m.criar("Conta", { titular: "Ana", saldo: 100 }));
      foto(1, "Pelo método, a regra é conferida. Não há 500, e o saldo fica como estava.", { olha: ["1.saldo"] });
      a.campos.saldo -= 500;
      foto(2, "Com o campo público, qualquer um muda o saldo sem a regra. Com private, a linha nem compila.", { errado: ["1.saldo"], falha: "a conta ficou com saldo -400" });
    },
  },
  parametro: {
    titulo: "O que o método recebe",
    codigo: ["static void mexer(Conta c) {", "  c.depositar(50);", '  c = new Conta("Caio", 0);', "}", "mexer(a);"],
    rodar(m, foto) {
      const a = (m.variaveis.a = m.criar("Conta", { titular: "Ana", saldo: 100 }));
      m.variaveis.c = a;
      foto(0, "O parâmetro c recebe uma cópia da referência. Os dois chegam na conta da Ana.", { muda: ["c"], olha: ["a"] });
      a.campos.saldo += 50;
      foto(1, "O depósito muda o objeto. Quem chamou vai ver essa mudança.", { muda: ["1.saldo"] });
      m.variaveis.c = m.criar("Conta", { titular: "Caio", saldo: 0 });
      foto(2, "Trocar o c muda só a cópia. A variável a continua na conta da Ana.", { muda: ["c", "2"], olha: ["a"] });
      delete m.variaveis.c;
      foto(4, "O método acabou, e o c sumiu. Nenhuma variável chega mais no objeto 2, e o Java pode recolher a memória dele.", { olha: ["a", "1"] });
    },
  },
  estatico: {
    titulo: "Um campo da classe",
    codigo: ["private static int criadas = 0;", 'Conta a = new Conta("Ana", 100);', 'Conta b = new Conta("Bia", 20);', "Conta.getCriadas();"],
    rodar(m, foto) {
      m.variaveis["Conta.criadas"] = 0;
      foto(0, "Com static, o campo é da classe. Há um só, mesmo sem nenhum objeto.", { muda: ["Conta.criadas"] });
      m.variaveis["Conta.criadas"] = 1;
      m.variaveis.a = m.criar("Conta", { titular: "Ana", saldo: 100 });
      foto(1, "O construtor soma 1. O campo criadas não aparece dentro do objeto.", { muda: ["Conta.criadas", "a", "1"] });
      m.variaveis["Conta.criadas"] = 2;
      m.variaveis.b = m.criar("Conta", { titular: "Bia", saldo: 20 });
      foto(2, "O segundo objeto usa o mesmo contador.", { muda: ["Conta.criadas", "b", "2"] });
      m.tela.push("2");
      foto(3, "Antes do ponto vem o nome da classe, e não o de um objeto.", { olha: ["Conta.criadas"] });
    },
  },
});
