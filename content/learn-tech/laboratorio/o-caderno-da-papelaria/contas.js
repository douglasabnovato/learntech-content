// A faxina das sete linhas do caderno, uma por uma. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CADERNO = [
    ["03/02", "caderno", 2, "31,80"],
    ["03/02", "Caderno ", 1, "15,90"],
    ["03/02", "lápis", 10, "12,00"],
    ["04/02", "caneta", 3, ""],
    ["04/02", "borracha", 1, "4000"],
    ["04/02", "lápis", 10, "12,00"],
    ["04/02", "lápis", 10, "12,00"],
  ].map(([dia, produto, qtd, valor], i) => ({ linha: i + 1, dia, produto, qtd, valor }));
  const dinheiro = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const lido = (v) => (v.valor === "" ? null : Number(v.valor.replace(",", ".")));
  const limpo = (v) => v.produto.trim().toLowerCase();
  const soma = (l) => l.reduce((s, v) => s + (lido(v) ?? 0), 0);
  const mostrar = (v, estado = "") => item(`${v.linha}. ${limpo(v)}`, v.valor === "" ? "vazio" : v.valor, estado);
  // Como está no caderno, entre aspas quando a maiúscula ou o espaço fazem diferença.
  const comoVeio = (v) => item(`${v.linha}. ${v.produto === limpo(v) ? v.produto : `"${v.produto}"`}`, v.valor === "" ? "vazio" : v.valor, "");
  const cadaUma = [
    "Tudo certo: 2 cadernos por 31,80.",
    "Tirando o espaço e a maiúscula, é o mesmo caderno da linha 1.",
    "Tudo certo: 10 lápis por 12,00.",
    "Não há valor. Vazio não é zero: a caneta custou, e ninguém anotou.",
    "Uma borracha por 4.000? Passa do limite de 200 por peça.",
    "Tudo certo: é outro dia, e não a mesma venda da linha 3.",
    "É igual à linha 6. Pode ser repetida ou outra venda. O programa aponta, e não apaga.",
  ];

  const CODIGO = ["para cada linha do caderno:", "  arruma o nome do produto", "  sem valor? dúvida", "  preço alto demais? dúvida", "  igual a outra? dúvida", "  senão, vai para as limpas"];

  const maiuscula = (t) => t[0].toUpperCase() + t.slice(1);

  return motor({
    faxina: {
      titulo: "A faxina, linha a linha",
      codigo: CODIGO,
      rodar(foto) {
        const limpas = [];
        const duvidas = [];
        const vistas = new Set();
        const ver = (linha, texto, faltam, nova) =>
          foto(
            linha,
            texto,
            [
              { nome: "No caderno", itens: faltam.map(comoVeio) },
              { nome: "Limpas", itens: limpas.map((v) => mostrar(v, v === nova ? "atual" : "")) },
              { nome: "Dúvidas, para a Dona Nair", itens: duvidas.map((v) => mostrar(v, v === nova ? "atual" : "marcado")) },
            ],
            [conta("Soma das limpas", dinheiro(soma(limpas))), conta("Soma de tudo, sem faxina", dinheiro(soma(CADERNO)))],
          );
        ver(0, "São sete linhas, como vieram. A soma de tudo dá 4.083,70. Dá para confiar?", CADERNO);
        CADERNO.forEach((v, i) => {
          const chave = [v.dia, limpo(v), v.qtd, v.valor].join(";");
          const motivo = lido(v) === null ? 2 : lido(v) / v.qtd > 200 ? 3 : vistas.has(chave) ? 4 : 0;
          vistas.add(chave);
          (motivo ? duvidas : limpas).push(v);
          ver(motivo || (v.produto === limpo(v) ? 5 : 1), `${maiuscula(CODIGO[motivo || (v.produto === limpo(v) ? 5 : 1)].trim())} · Linha ${v.linha}. ${cadaUma[i]}`, CADERNO.slice(i + 1), v);
        });
        ver(0, `São ${limpas.length} limpas, que somam ${dinheiro(soma(limpas))}, e ${duvidas.length} dúvidas. O caderno continua como estava.`, []);
      },
    },
    respostas: {
      titulo: "As respostas da Dona Nair",
      codigo: ["pergunta a quem anotou", "  corrige o valor e anota", "  confirma que são duas vendas", "  continua sem valor, e diz isso"],
      rodar(foto) {
        const limpas = [1, 2, 3, 6].map((n) => CADERNO[n - 1]);
        const duvidas = [4, 5, 7].map((n) => CADERNO[n - 1]);
        const ver = (linha, texto, nova) =>
          foto(
            linha,
            texto,
            [
              { nome: "Limpas", itens: limpas.map((v) => mostrar(v, v === nova ? "atual" : "")) },
              { nome: "Dúvidas", itens: duvidas.map((v) => mostrar(v, v === nova ? "atual" : "marcado")) },
            ],
            [conta("Soma das limpas", dinheiro(soma(limpas)))],
          );
        ver(0, "Há três dúvidas. Quem decide é quem anotou, e não o programa.");
        const borracha = { ...CADERNO[4], valor: "4,00" };
        duvidas.splice(1, 1);
        limpas.push(borracha);
        ver(1, "A borracha custou 4,00. O caderno fica como estava, e a correção é anotada.", borracha);
        const lapis = duvidas.pop();
        limpas.push(lapis);
        ver(2, "As duas vendas de lápis existiram. Apagar a linha 7 teria perdido 12 reais.", lapis);
        ver(3, `Da caneta, ninguém lembra. A soma é ${dinheiro(soma(limpas))}, com um aviso: falta o valor de uma venda.`, duvidas[0]);
      },
    },
    zero: {
      titulo: "Vazio trocado por zero",
      codigo: ["junta os preços da caneta", "  deixa o vazio de fora", "  troca o vazio por zero", "compara as duas médias"],
      rodar(foto) {
        const PRECOS = [3, 3, null, 3];
        const ver = (linha, texto, lista, saida) => foto(linha, texto, [{ nome: "Preço da caneta em quatro vendas", itens: lista.map(([v, e]) => item(v, "", e)) }], saida.map(([n, v]) => conta(n, v)));
        const comTres = PRECOS.filter((v) => v !== null).reduce((s, v) => s + v, 0) / 3;
        const comZero = PRECOS.reduce((s, v) => s + (v ?? 0), 0) / 4;
        const linha = (vazio, estado, outros = "") => PRECOS.map((v) => (v === null ? [vazio, estado] : [dinheiro(v), outros]));
        ver(0, "Quatro vendas de caneta. Numa delas, ninguém anotou o preço.", linha("vazio", "marcado"), [["Média", "?"]]);
        ver(1, "Sem o vazio, são 9 reais em 3 vendas: a média é 3,00.", linha("vazio", "", "marcado"), [["Média de 3 vendas", dinheiro(comTres)]]);
        ver(2, "Com zero no lugar, são 9 reais em 4 vendas: a média cai para 2,25.", linha("0,00", "atual"), [["Média de 3 vendas", dinheiro(comTres)], ["Média com o zero", dinheiro(comZero)]]);
        ver(3, "Nenhuma caneta ficou mais barata. Foi a troca que derrubou a média.", linha("0,00", "atual"), [["Média de 3 vendas", dinheiro(comTres)], ["Média com o zero", dinheiro(comZero)]]);
      },
    },
  });
})();
