// O mesmo texto em quatro bancos, o vazio no CSV e a prova de que a tabela chegou inteira. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const montar = (regras, casos) => ({
    regras: regras.map(([rotulo, campo]) => ({ rotulo, casas: casos.map((c) => (c[campo] ? 1 : 0)) })),
    separa: casos.map(() => false),
  });

  const bancos = [
    { nome: "Oracle 19c", vazio: true, junta: true, servidor: true, texto: "Aqui, '' vira NULL. É o único dos quatro que faz isso." },
    { nome: "MySQL 8.0", vazio: false, junta: false, servidor: true, texto: "Aqui, || quer dizer “ou”, se a opção de juntar textos não estiver ligada." },
    { nome: "PostgreSQL", vazio: false, junta: true, servidor: true, texto: "'' continua sendo um texto, só que vazio, e || junta." },
    { nome: "SQLite", vazio: false, junta: true, servidor: false, texto: "Mora dentro do programa, e deixa só um escrever de cada vez." },
  ];
  const gradeBancos = montar([["'' vira NULL", "vazio"], ["|| junta", "junta"], ["É servidor", "servidor"]], bancos);

  // A regra do PostgreSQL: nada é NULL, e "" é texto vazio. Aspas só quando é preciso.
  const celula = (v) => (v === null ? "" : v === "" || /[",\n]/.test(v) ? `"${v.replaceAll('"', '""')}"` : v);
  const valores = [
    ["Juiz de Fora", "Texto simples", "Vai como está."],
    ["São Paulo, centro", "Texto com vírgula", "Sem as aspas, a vírgula abriria uma coluna nova."],
    ['Bar do "Zé"', "Texto com aspas", "Cada aspa de dentro é escrita duas vezes."],
    [null, "Vazio (NULL)", "Nada entre as vírgulas: volta como NULL."],
    ["", "Texto vazio", "Duas aspas: volta como um texto sem nenhuma letra."],
  ].map(([valor, nome, texto]) => ({ valor, nome, texto, arquivo: celula(valor), aspas: celula(valor).startsWith('"'), nulo: valor === null }));
  const gradeCsv = montar([["Leva aspas", "aspas"], ["Volta NULL", "nulo"]], valores);

  // A tabela de rotas do capítulo, e cinco jeitos de ela chegar.
  const precos = [200, 220, 3000, null, 800, 300];
  const medir = (l) => [l.length, l.reduce((t, x) => t + (x ?? 0), 0), l.filter((x) => x === null).length];
  const origem = medir(precos);
  const chegadas = [
    ["Inteira", precos, "Os três números batem."],
    ["Falta uma rota", precos.slice(0, 5), "Mudam as linhas e a soma."],
    ["Um preço mudou", [200, 200, ...precos.slice(2)], "Só a soma muda. Contar as linhas não bastava."],
    ["O vazio virou zero", precos.map((p) => p ?? 0), "Linhas e soma iguais! Só a conta dos vazios pega."],
    ["Dois preços trocados", [220, 200, ...precos.slice(2)], "Nenhum dos três pega. Por isso se comparam também algumas linhas."],
  ].map(([nome, lista, texto]) => {
    const m = medir(lista);
    return { nome, texto, m, linhas: m[0] !== origem[0], soma: m[1] !== origem[1], vazios: m[2] !== origem[2] };
  });
  const gradeProva = montar([["Linhas mudam", "linhas"], ["Soma muda", "soma"], ["Vazios mudam", "vazios"]], chegadas);

  return motor({
    bancos: {
      titulo: "O mesmo texto em quatro bancos",
      controle: "Banco",
      legenda: "1 é sim, e 0 é não. Pela documentação de cada um; só o SQLite foi executado por nós.",
      valores: faixa(0, bancos.length - 1, 1),
      inicio: 0,
      mostrar: (v) => bancos[v].nome,
      foto(v) {
        const b = bancos[v];
        return {
          texto: b.texto,
          conta: [`'' → ${b.vazio ? "NULL" : "texto vazio"}`, `'a' || 'b' → ${b.junta ? "ab" : "“ou”, e não junta"}`],
          barras: [sim("'' vira NULL", b.vazio), sim("|| junta", b.junta), sim("É servidor", b.servidor)],
          grade: gradeBancos,
        };
      },
    },
    csv: {
      titulo: "O vazio dentro do CSV",
      controle: "Valor na tabela",
      legenda: "1 é sim, e 0 é não. O NULL e o texto vazio só se separam pelas aspas.",
      valores: faixa(0, valores.length - 1, 1),
      inicio: 0,
      mostrar: (v) => valores[v].nome,
      foto(v) {
        const x = valores[v];
        return {
          texto: x.texto,
          conta: [`na tabela: ${x.valor === null ? "NULL" : x.valor || "(texto vazio)"}`, `no arquivo: ${x.arquivo || "(nada)"}`],
          barras: [sim("Leva aspas", x.aspas), sim("Volta NULL", x.nulo)],
          grade: gradeCsv,
        };
      },
    },
    prova: {
      titulo: "Chegou inteiro?",
      controle: "Como a tabela chegou",
      legenda: "1 é que o número mudou no destino, e 0, que bateu. Na origem: 6 linhas, soma 4.520 e 1 vazio.",
      valores: faixa(0, chegadas.length - 1, 1),
      inicio: 0,
      mostrar: (v) => chegadas[v].nome,
      foto(v) {
        const c = chegadas[v];
        return {
          texto: c.texto,
          conta: ["origem:  6 | 4.520 | 1", `destino: ${c.m[0]} | ${numero(c.m[1])} | ${c.m[2]}`],
          barras: [sim("Linhas mudam", c.linhas), sim("Soma muda", c.soma), sim("Vazios mudam", c.vazios)],
          grade: gradeProva,
        };
      },
    },
    virgula: {
      titulo: "A vírgula sem condição",
      controle: "Passageiros na tabela",
      legenda: "Linha cheia: FROM passageiro, reserva, sem condição. Linha tracejada: com a condição.",
      valores: faixa(1, 7, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 passageiro" : `${n} passageiros`),
      foto(n) {
        // Reservas de cada passageiro do banco de estudo, do 1 ao 7.
        const certas = [2, 3, 1, 1, 2, 1, 0].slice(0, n).reduce((t, x) => t + x, 0);
        return {
          texto: n === 7 ? "70 linhas no lugar de 10. Com 1.500 passageiros e 4.000 reservas, seriam 6 milhões." : "Cada passageiro combina com as 10 reservas, suas ou não.",
          conta: [`sem condição: ${n} × 10 = ${10 * n}`, `com a condição: ${certas}`],
          barras: [barra("Sem condição", 10 * n, 70, String(10 * n)), barra("Com condição", certas, 70, String(certas))],
          ys: [10 * n, certas],
        };
      },
    },
  });
})();
