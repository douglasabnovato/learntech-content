// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  // Os campos herdados aparecem com o nome da classe de onde vêm.
  const ingresso = (m, classe, lugar, base) => m.criar(classe, { "lugar (de Ingresso)": lugar, "base (de Ingresso)": base });
  const pipoca = (m) => m.criar("Pipoca", { grande: false });

  return {
    abstrata: {
      titulo: "A mãe deixa um método para a filha escrever",
      codigo: ["abstract class Ingresso {", "  abstract int preco();", "}", "Ingresso i = new Plateia(7, 50);", "i.preco();", "i = new Camarote(1, 50);", "i.preco();"],
      rodar(m, foto) {
        foto(1, "A classe Ingresso diz que todo ingresso tem preço. Não diz qual: termina em ponto e vírgula, sem as chaves.");
        m.variaveis.i = ingresso(m, "Plateia", 7, 50);
        foto(3, "O objeto é uma Plateia. O lugar e a base são guardados pela mãe.", { muda: ["i", "1"] });
        m.tela.push("50");
        foto(4, "Roda o preço escrito na Plateia: a própria base.", { olha: ["1.base (de Ingresso)"] });
        m.variaveis.i = ingresso(m, "Camarote", 1, 50);
        foto(5, "Outro objeto, de outra filha. A variável é a mesma.", { muda: ["i", "2"] });
        m.tela.push("90");
        foto(6, "Agora roda o preço do Camarote: a base e mais 40.", { olha: ["2.base (de Ingresso)"] });
      },
    },
    roteiro: {
      titulo: "A mãe manda no roteiro, e a filha preenche",
      codigo: ["// em Ingresso", "abstract String setor();", "final String nome() {", '  return setor() + " " + lugar;', "}", "i.nome();"],
      rodar(m, foto) {
        m.variaveis.i = ingresso(m, "Balcao", 12, 50);
        foto(5, "O nome está pronto na mãe, e nenhuma filha pode trocar: ele é final.", { olha: ["i", "1"] });
        m.variaveis.this = m.variaveis.i;
        foto(3, "No meio dele há um pedido que a mãe não sabe responder: setor(). Quem responde é o objeto, um Balcao.", { muda: ["this"], olha: ["1.lugar (de Ingresso)"] });
        delete m.variaveis.this;
        m.tela.push("Balcão 12");
        foto(5, "O formato é igual para todos, e o setor é de cada um.", { olha: ["i"] });
      },
    },
    contrato: {
      titulo: "Um contrato para classes sem parentesco",
      codigo: ["interface Vendavel { int preco(); }", "Vendavel v = new Plateia(7, 50);", "v.preco();", "v = new Pipoca(false);", "v.preco();"],
      rodar(m, foto) {
        m.variaveis.v = ingresso(m, "Plateia", 7, 50);
        foto(1, "A variável é do tipo da interface. Ela aceita qualquer objeto que cumpra o contrato.", { muda: ["v", "1"] });
        m.tela.push("50");
        foto(2, "A Plateia cumpre: ela tem preço.", { olha: ["v", "1"] });
        m.variaveis.v = pipoca(m);
        foto(3, "Pipoca não é um ingresso, e não tem lugar nem base. Mas também cumpre o contrato.", { muda: ["v", "2"] });
        m.tela.push("12");
        foto(4, "A chamada é a mesma. Herança pede parentesco, e a interface pede só o método.", { olha: ["v", "2"] });
      },
    },
    caixa: {
      titulo: "O caixa não conhece ninguém",
      codigo: ["int total = 0;", "for (Vendavel v : vendidos)", "  total += v.preco();"],
      rodar(m, foto) {
        const itens = [ingresso(m, "Plateia", 7, 50), ingresso(m, "Balcao", 12, 50), pipoca(m)];
        m.variaveis.vendidos = m.criar("ArrayList", { ...itens });
        m.variaveis.total = 0;
        foto(0, "Três vendas: dois ingressos e uma pipoca. A lista é de Vendavel.", { muda: ["total"], olha: ["4"] });
        const passos = [[50, "A Plateia responde 50."], [30, "O Balcao responde 30, que é 60% da base."], [12, "A Pipoca responde 12. O total é 92, e o laço não perguntou a classe de ninguém."]];
        for (const [i, [preco, texto]] of passos.entries()) {
          m.variaveis.v = itens[i];
          m.variaveis.total += preco;
          foto(2, texto, { muda: ["v", "total"], olha: [`4.${i}`, String(i + 1)] });
        }
      },
    },
    pronto: {
      titulo: "Um método que já vem pronto na interface",
      codigo: ["// em Vendavel", "default String etiqueta() {", '  return nome() + ": R$ " + preco();', "}", "v.etiqueta();"],
      rodar(m, foto) {
        m.variaveis.v = pipoca(m);
        foto(4, "A Pipoca não escreveu a etiqueta. Ela veio pronta da interface, por causa do default.", { olha: ["v", "1"] });
        m.variaveis.this = m.variaveis.v;
        foto(2, "A interface não tem campos do objeto. Ela só pode usar o que o contrato promete: nome e preço.", { muda: ["this"], olha: ["1"] });
        delete m.variaveis.this;
        m.tela.push("Pipoca: R$ 12");
        foto(4, "Um método pronto ajuda todas as classes de uma vez. Quem quiser pode trocar.", { olha: ["v"] });
      },
    },
    criar: {
      titulo: "Erro: criar um objeto da classe abstrata",
      codigo: ["Ingresso i = new Ingresso(7, 50);", "i.preco();", "Ingresso i = new Plateia(7, 50);"],
      rodar(m, foto) {
        foto(0, "A classe Ingresso não está completa. O Java não deixa criar um objeto dela.", { falha: "o programa não compila" });
        foto(1, "E tem razão: que preço esta linha mostraria? Ninguém escreveu.");
        m.variaveis.i = ingresso(m, "Plateia", 7, 50);
        foto(2, "O tipo da variável pode ser Ingresso. O objeto precisa ser de uma filha completa.", { muda: ["i", "1"] });
      },
    },
    esquecer: {
      titulo: "Erro: a mãe responde qualquer coisa",
      codigo: ["class Ingresso {", "  int preco() { return 0; }", "}", "class Arquibancada extends Ingresso { }", "Ingresso i = new Arquibancada(3, 50);", "i.preco();"],
      rodar(m, foto) {
        m.variaveis.i = ingresso(m, "Arquibancada", 3, 50);
        foto(4, "Uma filha nova, e alguém esqueceu de escrever o preço dela. O programa compila.", { muda: ["i", "1"] });
        m.tela.push("0");
        foto(5, "Rodou o preço da mãe, que era só para constar.", { errado: ["1"], falha: "o ingresso saiu de graça" });
        foto(1, "Com abstract no lugar do zero, a Arquibancada sem preço não compila. O erro aparece antes da venda.", { olha: ["1"] });
      },
    },
    mostrar: {
      titulo: "Erro: pedir o que o contrato não promete",
      codigo: ["Vendavel v = new Plateia(7, 50);", "v.devolucao();", "if (v instanceof Reembolsavel r)", "  r.devolucao();"],
      rodar(m, foto) {
        m.variaveis.v = ingresso(m, "Plateia", 7, 50);
        foto(0, "O objeto sabe devolver dinheiro. Mas a variável é do tipo Vendavel, e esse contrato só fala de nome e preço.", { muda: ["v", "1"] });
        foto(1, "O tipo da variável diz o que dá para pedir.", { errado: ["v"], falha: "o programa não compila" });
        m.variaveis.r = m.variaveis.v;
        foto(2, "A pergunta é pelo outro contrato. A resposta é true, e r chega no mesmo objeto.", { muda: ["r"], olha: ["v", "1"] });
        m.tela.push("25");
        foto(3, "Por r, o pedido vale. A Plateia devolve a metade.", { olha: ["r", "1"] });
      },
    },
    converter: {
      titulo: "Erro: jurar que o objeto cumpre o contrato",
      codigo: ["Vendavel v = new Pipoca(false);", "Reembolsavel r = (Reembolsavel) v;", "if (v instanceof Reembolsavel r)", "  r.devolucao();"],
      rodar(m, foto) {
        m.variaveis.v = pipoca(m);
        foto(0, "Pipoca se vende, mas não se devolve. Ela só cumpre um dos contratos.", { muda: ["v", "1"] });
        foto(1, "A conversão compila, porque outros objetos Vendavel cumprem os dois. Este objeto não cumpre.", { errado: ["v", "1"], falha: "o programa para com ClassCastException" });
        foto(2, "Perguntando antes, a resposta é false. A linha de dentro não roda, e nada quebra.", { olha: ["v", "1"] });
      },
    },
    perguntar: {
      titulo: "Erro: perguntar a classe, e não o contrato",
      codigo: ["for (Vendavel v : vendidos)", "  if (v instanceof Plateia p)", "    soma += p.devolucao();", "// o certo", "if (v instanceof Reembolsavel r)", "  soma += r.devolucao();"],
      rodar(m, foto) {
        const itens = [ingresso(m, "Plateia", 7, 50), ingresso(m, "Balcao", 12, 50)];
        m.variaveis.vendidos = m.criar("ArrayList", { ...itens });
        Object.assign(m.variaveis, { soma: 0, v: itens[0] });
        foto(1, "O espetáculo foi cancelado. O laço procura quem recebe dinheiro de volta.", { muda: ["v"], olha: ["1"] });
        m.variaveis.soma = 25;
        foto(2, "A Plateia devolve a metade: 25.", { muda: ["soma"], olha: ["v", "1"] });
        m.variaveis.v = itens[1];
        foto(1, "O Balcao também devolve, mas não é uma Plateia. O laço passou direto.", { muda: ["v"], errado: ["2"], olha: ["soma"], falha: "faltou devolver 30" });
        m.variaveis.soma = 55;
        foto(5, "Perguntando pelo contrato, o Balcao entra. Outra classe com devolução entraria também, sem mudar o laço.", { muda: ["soma"], olha: ["v", "2"] });
      },
    },
  };
})());
