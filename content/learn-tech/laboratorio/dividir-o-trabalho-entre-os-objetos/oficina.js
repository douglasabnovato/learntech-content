// As cenas desta demonstração.
globalThis.Oficina = Memoria((() => {
  const porHora = (m) => m.criar("PorHora", { preco: 8 });
  const aluguel = (m, bicicleta, horas, tarifa) => m.criar("Aluguel", { bicicleta, horas, tarifa });
  const caixa = (m) => m.criar("Caixa", { gaveta: 0, entradas: 0, saidas: 0 });

  return {
    delegar: {
      titulo: "Pedir a quem sabe",
      codigo: ['Aluguel a = new Aluguel("Azul", 3, t);', "a.valor();", "// dentro de Aluguel", "int valor() { return tarifa.valor(horas); }"],
      rodar(m, foto) {
        const t = (m.variaveis.t = porHora(m));
        const a = (m.variaveis.a = aluguel(m, "Azul", 3, t));
        foto(0, "O aluguel sabe qual bicicleta saiu e por quantas horas. Para o preço, ele tem uma tarifa.", { muda: ["a", "2"], olha: ["2.tarifa", "1"] });
        m.variaveis.this = a;
        foto(3, "O pedido chegou ao aluguel. Ele não faz a conta: passa as horas para a tarifa. Isso é delegar.", { muda: ["this"], olha: ["2.horas", "2.tarifa"] });
        m.variaveis.this = t;
        m.variaveis.horas = 3;
        foto(3, "Agora quem trabalha é a tarifa: 8 vezes 3.", { muda: ["this", "horas"], olha: ["1.preco"] });
        delete m.variaveis.this;
        delete m.variaveis.horas;
        m.tela.push("24");
        foto(1, "Quem pediu recebeu 24 do aluguel. Não ficou sabendo que existe uma tarifa.", { olha: ["a"] });
      },
    },
    trocar: {
      titulo: "Trocar a peça com o programa rodando",
      codigo: ['Aluguel a = new Aluguel("Verde", 6, t);', "a.valor();", "Tarifa c = new ComTeto(t, 40);", "a.trocar(c);", "a.valor();"],
      rodar(m, foto) {
        const t = (m.variaveis.t = porHora(m));
        const a = (m.variaveis.a = aluguel(m, "Verde", 6, t));
        foto(0, "Um aluguel de 6 horas, a 8 reais por hora.", { muda: ["a", "2"], olha: ["1.preco", "2.horas"] });
        m.tela.push("48");
        foto(1, "A tarifa por hora responde 48.", { olha: ["2.tarifa", "1"] });
        m.variaveis.c = m.criar("ComTeto", { base: t, teto: 40 });
        foto(2, "A tarifa com teto também não refaz a conta. Ela guarda a outra e pede a ela.", { muda: ["c", "3"], olha: ["3.base"] });
        a.campos.tarifa = m.variaveis.c;
        foto(3, "O aluguel é o mesmo objeto. Só a peça foi trocada.", { muda: ["2.tarifa"], olha: ["a"] });
        m.tela.push("40");
        foto(4, "O pedido passa por dois objetos. A conta dá 48, e o teto responde 40.", { olha: ["2.tarifa", "3.base", "3.teto"] });
      },
    },
    mesma: {
      titulo: "Uma tarifa para vários aluguéis",
      codigo: ["Tarifa t = new PorHora(8);", 'Aluguel a = new Aluguel("Azul", 3, t);', 'Aluguel b = new Aluguel("Verde", 6, t);', "a.valor() + b.valor();"],
      rodar(m, foto) {
        const t = (m.variaveis.t = porHora(m));
        foto(0, "A regra do preço está num objeto só.", { muda: ["t", "1"] });
        m.variaveis.a = aluguel(m, "Azul", 3, t);
        foto(1, "O primeiro aluguel guarda uma referência para ela.", { muda: ["a", "2"], olha: ["2.tarifa"] });
        m.variaveis.b = aluguel(m, "Verde", 6, t);
        foto(2, "O segundo guarda a mesma referência. Nada foi copiado.", { muda: ["b", "3"], olha: ["2.tarifa", "3.tarifa"] });
        m.tela.push("72");
        foto(3, "24 mais 48. Se a conta do preço mudar, muda num lugar só.", { olha: ["1"] });
      },
    },
    loja: {
      titulo: "A loja só junta as peças",
      codigo: ["int devolver(Aluguel a) {", "  int valor = a.valor();", "  caixa.receber(valor);", '  avisador.avisar(a.getBicicleta() + ": R$ " + valor);', "  return valor;", "}"],
      rodar(m, foto) {
        const a = aluguel(m, "Azul", 3, porHora(m));
        const c = caixa(m);
        const loja = m.criar("Loja", { caixa: c, avisador: m.criar("AvisoNaTela", {}) });
        Object.assign(m.variaveis, { this: loja, a });
        foto(0, "A bicicleta azul voltou, depois de 3 horas. A loja tem um caixa e um avisador.", { muda: ["this", "a"], olha: ["5.caixa", "5.avisador"] });
        m.variaveis.valor = 24;
        foto(1, "Quanto é? Quem sabe é o aluguel.", { muda: ["valor"], olha: ["a", "2"] });
        Object.assign(c.campos, { gaveta: 24, entradas: 24 });
        foto(2, "Quem cuida do dinheiro é o caixa. Ele mexe na gaveta e no registro, sempre juntos.", { muda: ["3.gaveta", "3.entradas"], olha: ["5.caixa"] });
        m.tela.push("Azul: R$ 24");
        foto(3, "Quem avisa é o avisador. A loja não sabe se o aviso vai para a tela ou para o celular.", { olha: ["5.avisador", "4"] });
      },
    },
    teste: {
      titulo: "Trocar o avisador para testar",
      codigo: ["AvisoGuardado g = new AvisoGuardado();", "Loja loja = new Loja(caixa, g);", "loja.devolver(a);", "g.getTextos();"],
      rodar(m, foto) {
        m.variaveis.a = aluguel(m, "Azul", 3, porHora(m));
        const c = (m.variaveis.caixa = caixa(m));
        const g = (m.variaveis.g = m.criar("AvisoGuardado", {}));
        foto(0, "Este avisador não mostra nada: ele guarda o que recebeu.", { muda: ["g", "4"] });
        m.variaveis.loja = m.criar("Loja", { caixa: c, avisador: g });
        foto(1, "A loja pede um Avisador, e não uma classe certa. Por isso ela aceita este.", { muda: ["loja", "5"], olha: ["5.avisador"] });
        Object.assign(c.campos, { gaveta: 24, entradas: 24 });
        g.campos["textos[0]"] = "Azul: R$ 24";
        foto(2, "A loja fez o trabalho de sempre, sem saber que era um teste.", { muda: ["4.textos[0]", "3.gaveta", "3.entradas"] });
        foto(3, "O teste lê o aviso e confere. Nenhum celular tocou.", { olha: ["4.textos[0]"] });
      },
    },
    grupos: {
      titulo: "Duas classes escondidas numa só",
      codigo: ["class Loja {", "  int gaveta, entradas;", "  String remetente, senha;", "  void receber(int v) { gaveta += v; entradas += v; }", "  void avisar(String s) { /* usa remetente e senha */ }", "}"],
      rodar(m, foto) {
        m.variaveis.loja = m.criar("Loja", { gaveta: 24, entradas: 24, remetente: "loja", senha: "***" });
        foto(0, "Esta loja faz tudo sozinha. O que cada método usa?", { muda: ["loja", "1"] });
        foto(3, "O receber usa a gaveta e as entradas. Não toca no resto.", { olha: ["1.gaveta", "1.entradas"] });
        foto(4, "O avisar usa o remetente e a senha. Não toca no dinheiro.", { olha: ["1.remetente", "1.senha"] });
        m.objetos = [];
        const c = m.criar("Caixa", { gaveta: 24, entradas: 24 });
        const v = m.criar("Avisador", { remetente: "loja", senha: "***" });
        m.variaveis.loja = m.criar("Loja", { caixa: c, avisador: v });
        foto(0, "Dois grupos que não se falam são duas classes. A loja fica com as referências.", { muda: ["1", "2", "3", "loja"] });
      },
    },
    herdar: {
      titulo: "Erro: herdar e contar duas vezes",
      codigo: ["void anotar(String linha) {", "  anotadas++; super.anotar(linha);", "}", "void anotarTodas(List<String> novas) {", "  anotadas += novas.size();", "  super.anotarTodas(novas);", "}"],
      rodar(m, foto) {
        const c = (m.variaveis.c = m.criar("CadernoHerdado", { "tamanho (de Caderno)": 0, anotadas: 0 }));
        foto(3, "A filha quer contar as anotações. Chegaram 2 linhas de uma vez.", { muda: ["c", "1"] });
        c.campos.anotadas = 2;
        foto(4, "Ela soma 2 e pede à mãe que anote.", { muda: ["1.anotadas"] });
        c.campos["tamanho (de Caderno)"] = 1;
        c.campos.anotadas = 3;
        foto(1, "A mãe anota uma por vez, com anotar. Mas o objeto é da filha: roda o anotar dela, que conta de novo.", { muda: ["1.tamanho (de Caderno)", "1.anotadas"] });
        c.campos["tamanho (de Caderno)"] = 2;
        c.campos.anotadas = 4;
        foto(1, "Para saber disso, só lendo o código da mãe por dentro.", { muda: ["1.tamanho (de Caderno)"], errado: ["1.anotadas"], falha: "há 2 linhas no caderno, e a conta diz 4" });
      },
    },
    conserto: {
      titulo: "O mesmo caderno, por delegação",
      codigo: ["class CadernoContado {", "  private final Caderno caderno = new Caderno();", "  void anotarTodas(List<String> novas) {", "    anotadas += novas.size();", "    caderno.anotarTodas(novas);", "  }", "}"],
      rodar(m, foto) {
        const dentro = m.criar("Caderno", { tamanho: 0 });
        const c = (m.variaveis.c = m.criar("CadernoContado", { caderno: dentro, anotadas: 0 }));
        foto(1, "Agora são dois objetos. O contado tem um caderno, e não é um.", { muda: ["c", "1", "2"], olha: ["2.caderno"] });
        c.campos.anotadas = 2;
        foto(3, "Chegaram 2 linhas. Ele conta 2.", { muda: ["2.anotadas"] });
        dentro.campos.tamanho = 2;
        foto(4, "O caderno de dentro chama o seu próprio anotar, e ele não conhece o contador. As contas batem.", { muda: ["1.tamanho"], olha: ["2.anotadas"] });
      },
    },
    corrente: {
      titulo: "Erro: mexer no vizinho do vizinho",
      codigo: ["caixa.receber(30);", "caixa.getGaveta().tirar(5);", "caixa.confere();", "// melhor", "caixa.pagar(5);"],
      rodar(m, foto) {
        const g = m.criar("Gaveta", { valor: 30 });
        const c = (m.variaveis.caixa = m.criar("Caixa", { gaveta: g, entradas: 30, saidas: 0 }));
        foto(0, "Este caixa guarda o dinheiro numa Gaveta e entrega a gaveta a quem pedir.", { muda: ["caixa", "2", "1"], olha: ["2.gaveta"] });
        g.campos.valor = 25;
        foto(1, "Alguém pegou a gaveta e tirou 5. O caixa nem ficou sabendo.", { muda: ["1.valor"], olha: ["2.saidas"] });
        foto(2, "30 menos 0 devia dar o que há na gaveta.", { errado: ["1.valor", "2.saidas"], falha: "há 25 na gaveta, e o registro diz 30" });
        c.campos.saidas = 5;
        foto(4, "Com o pedido feito ao caixa, ele acerta os dois lados. Fale com o vizinho, e não com o vizinho dele.", { muda: ["2.saidas"], olha: ["1.valor"] });
      },
    },
    volta: {
      titulo: "Erro: esperar que a peça chame de volta",
      codigo: ["class Gritado {", "  Caderno caderno = new Caderno();", "  void anotar(String s) { caderno.anotar(s.toUpperCase()); }", "  void anotarTodas(List<String> n) { caderno.anotarTodas(n); }", "}", 'g.anotar("azul");', 'g.anotarTodas(List.of("verde"));'],
      rodar(m, foto) {
        const c = m.criar("Caderno", {});
        m.variaveis.g = m.criar("Gritado", { caderno: c });
        foto(1, "A ideia é um caderno que escreve tudo em maiúsculas.", { muda: ["g", "2", "1"] });
        c.campos["linhas[0]"] = "AZUL";
        foto(5, "O anotar troca as letras e passa adiante. Certo.", { muda: ["1.linhas[0]"], olha: ["g"] });
        c.campos["linhas[1]"] = "verde";
        foto(6, "O anotarTodas só repassa. Lá dentro, o caderno usa o anotar dele, e não o do Gritado.", { errado: ["1.linhas[1]"], falha: "a segunda linha saiu em minúsculas" });
      },
    },
  };
})());
