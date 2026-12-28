// As cenas desta demonstração: o plano em português, conferido à mão.
globalThis.Oficina = Memoria((() => {
  const plano = ["leia(valor)", "enquanto valor <> 0 faça", "  se valor < 0 então", '    escreva("ignorado: ", valor)', "  senão", "    total <- total + valor", "    quantas <- quantas + 1", "  fimse", "  leia(valor)", "fimenquanto", "se quantas = 0 então", '  escreva("sem vendas hoje")', "senão", "  escreva(quantas, total, total / quantas)", "fimse"];

  // Confere o plano com a lista que a pessoa digitaria.
  const conferir = (entradas) => (m, foto) => {
    const v = m.variaveis;
    Object.assign(v, { total: 0, quantas: 0, valor: entradas[0] });
    foto(0, `Total e quantas começam em 0. O primeiro valor digitado é ${v.valor}.`, { muda: ["valor"] });
    for (let i = 1; v.valor !== 0; i++) {
      if (v.valor < 0) {
        m.tela.push(`ignorado: ${v.valor}`);
        foto(3, "O valor não é zero, e é negativo. A Dalva decidiu: ele não entra, e o programa avisa.", { olha: ["valor"] });
      } else {
        v.total += v.valor;
        foto(5, `${v.valor} não é zero nem negativo. Ele entra no total.`, { muda: ["total"], olha: ["valor"] });
        v.quantas++;
        foto(6, "Mais uma venda contada.", { muda: ["quantas"] });
      }
      v.valor = entradas[i];
      foto(8, `O próximo valor é ${v.valor}. Ele ainda vai passar pela pergunta do laço.`, { muda: ["valor"] });
    }
    foto(1, "O valor é zero. O laço acaba, e o zero não conta como venda.", { olha: ["valor"] });
    if (v.quantas === 0) {
      m.tela.push("sem vendas hoje");
      foto(11, "Nenhuma venda. O plano não divide: ele avisa.", { olha: ["quantas"] });
    } else {
      m.tela.push(`${v.quantas} ${v.total} ${v.total / v.quantas}`);
      foto(13, `Houve venda, e dá para dividir: ${v.total} por ${v.quantas} é ${v.total / v.quantas}.`, { olha: ["total", "quantas"] });
    }
  };

  const dez = ["se a = 10 então", '  escreva("é dez")', "senão", "  se a < 10 então", "    se a mod 2 = 0 então", '      escreva("é par e menor que dez")', "    senão", '      escreva("é ímpar e menor que dez")', "    fimse", "  senão", '    escreva("é maior que dez")', "  fimse", "fimse"];

  return {
    media: { titulo: "A média das vendas", codigo: plano, rodar: conferir([12, 8, -5, 10, 0]) },
    chuva: { titulo: "O dia de chuva: o primeiro valor é zero", codigo: plano, rodar: conferir([0]) },
    semPergunta: {
      titulo: "Erro: dividir sem perguntar",
      codigo: ["leia(valor)", "enquanto valor <> 0 faça", "  total <- total + valor", "  quantas <- quantas + 1", "  leia(valor)", "fimenquanto", "escreva(total / quantas)"],
      rodar(m, foto) {
        Object.assign(m.variaveis, { total: 0, quantas: 0, valor: 0 });
        foto(0, "Choveu, e não teve venda. O primeiro valor já é zero.", { muda: ["valor"] });
        foto(1, "O laço nem começa. O total e a quantidade continuam em 0.", { olha: ["valor"] });
        m.tela.push("NaN");
        foto(6, "Zero dividido por zero. Em JavaScript sai NaN, que quer dizer \"não é um número\".", { errado: ["quantas"], olha: ["total"], falha: "ninguém pensou no dia sem venda" });
      },
    },
    semLeia: {
      titulo: "Erro: esquecer o leia do fim do laço",
      codigo: ["leia(valor)", "enquanto valor <> 0 faça", "  total <- total + valor", "fimenquanto"],
      rodar(m, foto) {
        const v = m.variaveis;
        Object.assign(v, { total: 0, valor: 12 });
        foto(0, "O primeiro valor é 12.", { muda: ["valor"] });
        v.total = 12;
        foto(2, "Ele entra no total.", { muda: ["total"], olha: ["valor"] });
        foto(1, "A pergunta volta, e o valor ainda é 12. Ninguém leu outro.", { olha: ["valor"] });
        v.total = 24;
        foto(2, "O mesmo 12 entra outra vez. A pergunta vai dar sim para sempre.", { muda: ["total"], errado: ["valor"], falha: "o programa não para" });
      },
    },
    quatro: {
      titulo: "O programa de 2008, com 4",
      codigo: dez,
      rodar(m, foto) {
        m.variaveis.a = 4;
        foto(0, "Primeira pergunta: é 10? Não.", { olha: ["a"] });
        foto(3, "Segunda pergunta: é menor que 10? Sim.", { olha: ["a"] });
        foto(4, "Terceira pergunta: o resto da divisão por 2 é zero? Sim.", { olha: ["a"] });
        m.tela.push("é par e menor que dez");
        foto(5, "Três perguntas, e um caminho só. Os outros nem são lidos.", { olha: ["a"] });
      },
    },
    onze: {
      titulo: "O programa de 2008, com 11",
      codigo: dez,
      rodar(m, foto) {
        m.variaveis.a = 11;
        foto(0, "Primeira pergunta: é 10? Não.", { olha: ["a"] });
        foto(3, "Segunda pergunta: é menor que 10? Também não.", { olha: ["a"] });
        m.tela.push("é maior que dez");
        foto(10, "Só sobrou um caso. Com duas perguntas, o programa já sabe.", { olha: ["a"] });
      },
    },
    soltas: {
      titulo: "Erro: três perguntas soltas",
      codigo: ['se nota >= 6 então escreva("passou")', 'se nota < 6 então escreva("não passou")', 'se nota = 6 então escreva("no limite")'],
      rodar(m, foto) {
        m.variaveis.nota = 6;
        m.tela.push("passou");
        foto(0, "6 é maior ou igual a 6. Sai a primeira mensagem.", { olha: ["nota"] });
        foto(1, "Não é menor que 6. Nada acontece.", { olha: ["nota"] });
        m.tela.push("no limite");
        foto(2, "É igual a 6. Sem o senão, as três perguntas são sempre feitas.", { errado: ["nota"], falha: "saíram duas mensagens para a mesma nota" });
      },
    },
  };
})());
