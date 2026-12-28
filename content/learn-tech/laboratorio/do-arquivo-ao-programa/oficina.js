// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });

  return {
    compilar: {
      titulo: "Do arquivo à tela",
      codigo: ["javac Ola.java", "java Ola", 'System.out.println("Olá!");'],
      rodar(m, foto) {
        m.criar("Arquivo", { nome: "Ola.java", conteudo: cru("o que você escreveu") });
        foto(0, "No começo, há um arquivo só, com o texto do programa. O computador ainda não sabe rodá-lo.", { olha: ["1"] });
        m.criar("Arquivo", { nome: "Ola.class", conteudo: cru("bytecode") });
        foto(0, "O javac confere o texto e cria outro arquivo, com instruções para uma máquina de mentira: o bytecode.", { muda: ["2"], olha: ["1.nome"] });
        m.criar("JVM", { classe: "Ola", metodo: cru("main") });
        foto(1, "O java liga essa máquina, a JVM. Ela carrega a classe e acha o main. No comando vai o nome da classe, sem .class.", { muda: ["3"], olha: ["2.nome"] });
        m.tela.push("Olá!");
        foto(2, "A JVM traduz as instruções para o processador daqui. Em outro sistema, o mesmo .class serve, com a JVM de lá.", { olha: ["3"] });
      },
    },
    decidir: {
      titulo: "Um switch que devolve um valor",
      codigo: ["Ingresso tipo = Ingresso.MEIA;", "int centavos = switch (tipo) {", "  case INTEIRA -> 2550;", "  case MEIA -> 1275;", "  case GRATIS -> 0;", "};"],
      rodar(m, foto) {
        m.variaveis.tipo = cru("MEIA");
        foto(0, "Ingresso é um enum: só há três valores possíveis, e MEIA é um deles.", { muda: ["tipo"] });
        foto(1, "O switch compara o tipo com cada caso.", { olha: ["tipo"] });
        m.variaveis.centavos = 1275;
        foto(3, "MEIA combina. O valor depois da seta é a resposta, e os outros casos não rodam.", { muda: ["centavos"], olha: ["tipo"] });
      },
    },
    umaVez: {
      titulo: "Fazer primeiro, perguntar depois",
      codigo: ["int numero = 25;", "int quantos = 0;", "do {", "  quantos++;", "  numero /= 10;", "} while (numero > 0);"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { numero: 25, quantos: 0 });
        foto(1, "Quantos algarismos tem o 25? Cada divisão por 10 tira um.", { muda: ["numero", "quantos"] });
        Object.assign(m.variaveis, { numero: 2, quantos: 1 });
        foto(4, "Primeira volta: contou um, e 25 / 10 deu 2. A divisão de dois inteiros joga fora o resto.", { muda: ["numero", "quantos"] });
        foto(5, "Só agora vem a pergunta. O 2 é maior que zero: mais uma volta.", { olha: ["numero"] });
        Object.assign(m.variaveis, { numero: 0, quantos: 2 });
        foto(4, "Segunda volta: contou dois, e o número acabou.", { muda: ["numero", "quantos"] });
        foto(5, "O zero não é maior que zero, e o laço para. Se o número fosse 0 desde o começo, ainda contaria um, que é o certo.", { olha: ["numero", "quantos"] });
      },
    },
    copia: {
      titulo: "O método recebe uma cópia da referência",
      codigo: ["static void mexer(StringBuilder r) {", '  r.append("!");', '  r = new StringBuilder("outro");', "}", 'StringBuilder s = new StringBuilder("oi");', "mexer(s);"],
      rodar(m, foto) {
        const s = (m.variaveis.s = m.criar("StringBuilder", { texto: "oi" }));
        foto(4, "A variável s chega num objeto com o texto oi.", { muda: ["s", "1"] });
        m.variaveis.r = s;
        foto(0, "Na chamada, r recebe uma cópia do que há em s: a referência. As duas chegam no mesmo objeto.", { muda: ["r"], olha: ["s", "1"] });
        s.campos.texto = "oi!";
        foto(1, "Por r, o método muda o objeto. Quem olha por s vê a mudança.", { muda: ["1.texto"], olha: ["r"] });
        m.variaveis.r = m.criar("StringBuilder", { texto: "outro" });
        foto(2, "Agora r passa a chegar em outro objeto. O s não foi tocado: ele é outra variável.", { muda: ["r", "2"], olha: ["s"] });
        delete m.variaveis.r;
        foto(5, "O método acabou, e r deixou de existir. Ninguém mais chega no objeto 2, e o coletor de lixo pode levá-lo.", { olha: ["s", "2"] });
      },
    },
    texto: {
      titulo: "O texto nunca muda",
      codigo: ['String nome = "ana";', "nome.toUpperCase();", "nome = nome.toUpperCase();"],
      rodar(m, foto) {
        const ana = (m.variaveis.nome = m.criar("String", { texto: "ana" }));
        foto(0, "Uma String é um objeto, e o texto dela não pode ser trocado.", { muda: ["nome", "1"] });
        m.criar("String", { texto: "ANA" });
        foto(1, "O toUpperCase cria outra String. Aqui ninguém guardou a resposta, e nome continua chegando em ana.", { muda: ["2"], olha: ["nome"] });
        m.variaveis.nome = m.criar("String", { texto: "ANA" });
        foto(2, "Com o sinal de igual, a resposta é guardada. O primeiro objeto continua sendo ana: quem mudou foi a variável.", { muda: ["nome", "3"], olha: [String(ana.id)] });
      },
    },
    despencar: {
      titulo: "Erro: esquecer o break no switch antigo",
      codigo: ["switch (tipo) {", "  case INTEIRA: centavos = 2550;", "  case MEIA: centavos = 1275;", "  case GRATIS: centavos = 0;", "}", "// o certo: a seta", "case INTEIRA -> centavos = 2550;"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { tipo: cru("INTEIRA"), centavos: 2550 });
        foto(1, "INTEIRA combina com o primeiro caso, e o preço fica certo. Mas falta um break.", { muda: ["centavos"], olha: ["tipo"] });
        m.variaveis.centavos = 1275;
        foto(2, "Com dois-pontos, o Java não para: ele continua no caso de baixo, sem comparar de novo.", { muda: ["centavos"] });
        m.variaveis.centavos = 0;
        foto(3, "E no seguinte.", { errado: ["centavos"], falha: "a entrada inteira saiu de graça" });
        m.variaveis.centavos = 2550;
        foto(6, "Com a seta, só roda o caso que combinou. Não há o que esquecer.", { muda: ["centavos"], olha: ["tipo"] });
      },
    },
    divisao: {
      titulo: "Erro: dividir inteiros e esperar casas",
      codigo: ["int presencas = 45, aulas = 60;", "double p = 100 * (presencas / aulas);", "// o certo", "double p = 100.0 * presencas / aulas;"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { presencas: 45, aulas: 60 });
        foto(0, "Quem veio a 45 de 60 aulas teve 75% de presença.", { muda: ["presencas", "aulas"] });
        m.variaveis.p = cru("0.0");
        foto(1, "45 / 60 é uma conta entre inteiros. A resposta seria 0,75, e o Java guarda só o 0. Cem vezes zero é zero.", { errado: ["p"], falha: "a presença deu 0%" });
        m.variaveis.p = cru("75.0");
        foto(3, "O 100.0 tem casas decimais. A conta começa por ele, e daí em diante nada é cortado.", { muda: ["p"], olha: ["presencas", "aulas"] });
      },
    },
    limite: {
      titulo: "Erro: passar uma casa do fim",
      codigo: ["int[] notas = {7, 9, 4};", "for (int i = 0; i <= notas.length; i++)", "  soma += notas[i];", "// o certo", "for (int nota : notas)", "  soma += nota;"],
      rodar(m, foto) {
        m.variaveis.notas = m.criar("int[]", { 0: 7, 1: 9, 2: 4 });
        Object.assign(m.variaveis, { i: 0, soma: 7 });
        foto(2, "São três notas, nas posições 0, 1 e 2. A primeira já foi somada.", { muda: ["notas", "i", "soma"], olha: ["1.0"] });
        Object.assign(m.variaveis, { i: 2, soma: 20 });
        foto(2, "Duas voltas depois, a soma está certa: 20. Era para parar aqui.", { muda: ["i", "soma"], olha: ["1.2"] });
        m.variaveis.i = 3;
        foto(1, "O tamanho é 3, e 3 <= 3 é verdade. O laço entra mais uma vez.", { muda: ["i"], olha: ["notas"] });
        foto(2, "A posição 3 não existe.", { errado: ["i"], falha: "o programa para com ArrayIndexOutOfBoundsException" });
        delete m.variaveis.i;
        foto(5, "Se você não precisa da posição, não a escreva. Este for passa por todas e não tem limite para errar.", { olha: ["notas", "soma"] });
      },
    },
    doisPassos: {
      titulo: "Erro: andar duas vezes na mesma volta",
      codigo: ["for (int i = 0; i < 6; i++) {", "  System.out.println(i);", "  i++;", "}"],
      rodar(m, foto) {
        m.variaveis.i = 0;
        m.tela.push("0");
        foto(1, "A ideia é mostrar de 0 a 5.", { muda: ["i"] });
        m.variaveis.i = 1;
        foto(2, "O i anda aqui, no corpo.", { muda: ["i"] });
        m.variaveis.i = 2;
        foto(0, "E anda de novo aqui, porque o for já faz isso sozinho.", { muda: ["i"] });
        m.tela.push("2");
        foto(1, "O 1 foi pulado.", { errado: ["i"], falha: "a tela vai mostrar só 0, 2 e 4" });
      },
    },
    conversao: {
      titulo: "Erro: forçar um número a caber",
      codigo: ["int total = 200;", "byte b = (byte) total;", "// o certo", "int b = total;"],
      rodar(m, foto) {
        m.variaveis.total = 200;
        foto(0, "Um byte vai de -128 a 127. O 200 não cabe.", { muda: ["total"] });
        m.variaveis.b = -56;
        foto(1, "Sem o (byte), o javac recusaria. Com ele, você diz que assume o risco, e o Java guarda só os 8 bits do fim.", { errado: ["b"], falha: "200 virou -56, e nada avisou" });
        m.variaveis.b = 200;
        foto(3, "Um tipo em que o valor cabe não precisa de conversão.", { muda: ["b"], olha: ["total"] });
      },
    },
  };
})());
