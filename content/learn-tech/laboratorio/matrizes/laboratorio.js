// Mostra uma matriz como uma tabela, com a linha e a coluna de cada casa.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (uma matriz nova), poe (casas que mudaram), le (casas lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a casa, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    criar: {
      titulo: "Criar e usar uma matriz",
      codigo: ["int m[2][3] = {", "  {5, 8, 2},", "  {1, 9, 4}", "};", 'printf("%d\\n", m[1][2]);', "m[0][1] = 7;", 'printf("%d\\n", m[0][1]);'],
      rodar(passo) {
        passo(1, "O número da linha fica à esquerda, e o da coluna, em cima. Os dois começam no 0.", { cria: { m: [[5, 8, 2], [1, 9, 4]] } });
        passo(5, "Primeiro a linha, depois a coluna: linha 1, coluna 2.", { le: ["m[1][2]"], tela: "4\n" });
        passo(6, "Linha 0, coluna 1.", { poe: { "m[0][1]": 7 } });
        passo(7, "Uma casa da matriz é usada como uma variável qualquer.", { le: ["m[0][1]"], tela: "7\n" });
      },
    },
    mostrar: {
      titulo: "Mostrar a matriz inteira",
      codigo: ["int m[2][2] = {{1, 2}, {3, 4}};", "for (int i = 0; i < 2; i++) {", "  for (int j = 0; j < 2; j++) {", '    printf("%d ", m[i][j]);', "  }", '  printf("\\n");', "}"],
      variaveis: ["i", "j"],
      rodar(passo) {
        const m = [[1, 2], [3, 4]];
        passo(1, "Duas linhas, duas colunas.", { cria: { m } });
        m.forEach((valores, i) => {
          passo(2, ["O i escolhe a linha. Começa na 0.", "Linha 1."][i], { muda: { i, j: NADA }, teste: true });
          valores.forEach((x, j) => {
            passo(3, [["O j anda pelas colunas dessa linha.", "O i fica parado, e o j anda."], ["O j nasce de novo, em 0.", "Coluna 1."]][i][j], { muda: { j }, teste: true });
            passo(4, `Linha ${i}, coluna ${j}.`, { le: [`m[${i}][${j}]`], tela: `${x} ` });
          });
          passo(3, "A linha acabou.", { muda: { j: 2 }, teste: false });
          passo(6, ["Desce para a linha de baixo, na tela.", "Este `printf` está fora do laço do j: roda uma vez por linha."][i], { muda: { j: NADA }, tela: "\n" });
        });
        passo(2, "Não há linha 2. Acabou.", { muda: { i: 2 }, teste: false });
      },
    },
    linha: {
      titulo: "Somar uma linha",
      codigo: ["int m[2][3] = {", "  {5, 8, 2},", "  {1, 9, 4}", "};", "int s = 0;", "for (int j = 0; j < 3; j++) {", "  s = s + m[1][j];", "}", 'printf("%d\\n", s);'],
      variaveis: ["s", "j"],
      rodar(passo) {
        passo(1, "Quanto dá a linha 1?", { cria: { m: [[5, 8, 2], [1, 9, 4]] } });
        passo(5, "O acumulador começa em zero.", { muda: { s: 0 } });
        [1, 10, 14].forEach((s, j) => {
          passo(6, ["A linha está fixa. Só a coluna anda: um laço basta.", "Próxima coluna.", "A última."][j], { muda: { j }, teste: true });
          passo(7, [`0 + 1 = 1.`, "1 + 9 = 10.", "10 + 4 = 14."][j], { muda: { s }, le: [`m[1][${j}]`] });
        });
        passo(6, "São 3 colunas: 0, 1 e 2.", { muda: { j: 3 }, teste: false });
        passo(9, "As casas lidas ficaram lado a lado.", { muda: { j: NADA }, tela: "14\n" });
      },
    },
    coluna: {
      titulo: "Somar uma coluna",
      codigo: ["int m[3][2] = {", "  {5, 8},", "  {1, 9},", "  {3, 4}", "};", "int s = 0;", "for (int i = 0; i < 3; i++) {", "  s = s + m[i][0];", "}", 'printf("%d\\n", s);'],
      variaveis: ["s", "i"],
      rodar(passo) {
        passo(1, "Três linhas, duas colunas. Quanto dá a coluna 0?", { cria: { m: [[5, 8], [1, 9], [3, 4]] } });
        passo(6, "O acumulador começa em zero.", { muda: { s: 0 } });
        [5, 6, 9].forEach((s, i) => {
          passo(7, ["Agora a coluna está fixa, e a linha anda.", "Desce uma linha.", "Desce mais uma."][i], { muda: { i }, teste: true });
          passo(8, ["0 + 5 = 5.", "5 + 1 = 6.", "6 + 3 = 9."][i], { muda: { s }, le: [`m[${i}][0]`] });
        });
        passo(7, "O limite é 3, o número de linhas. Com o número de colunas, faltaria uma.", { muda: { i: 3 }, teste: false });
        passo(10, "As casas lidas ficaram uma embaixo da outra.", { muda: { i: NADA }, tela: "9\n" });
      },
    },
    diagonal: {
      titulo: "Seguir a diagonal",
      codigo: ["int m[3][3] = {", "  {5, 8, 2},", "  {1, 9, 4},", "  {3, 6, 7}", "};", "for (int i = 0; i < 3; i++) {", '  printf("%d ", m[i][i]);', "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "Uma matriz quadrada: 3 por 3.", { cria: { m: [[5, 8, 2], [1, 9, 4], [3, 6, 7]] } });
        [5, 9, 7].forEach((x, i) => {
          passo(6, ["Que casas têm a linha igual à coluna?", "Desce uma e anda uma.", "De novo."][i], { muda: { i }, teste: true });
          passo(7, `O mesmo i nas duas posições: linha ${i}, coluna ${i}.`, { le: [`m[${i}][${i}]`], tela: `${x} ` });
        });
        passo(6, "Um laço só. A outra diagonal é `m[i][2 - i]`.", { muda: { i: 3 }, teste: false });
      },
    },
    virar: {
      titulo: "Trocar linhas por colunas",
      codigo: ["int m[2][2] = {{1, 2}, {3, 4}};", "int t[2][2];", "for (int i = 0; i < 2; i++) {", "  for (int j = 0; j < 2; j++) {", "    t[j][i] = m[i][j];", "  }", "}"],
      variaveis: ["i", "j"],
      rodar(passo) {
        const m = [[1, 2], [3, 4]];
        passo(1, "A linha 0 de m vai virar a coluna 0 de t.", { cria: { m } });
        passo(2, "Outra matriz, ainda sem valores.", { cria: { t: [[null, null], [null, null]] } });
        m.forEach((valores, i) => {
          passo(3, [`Linha 0 de m.`, "Linha 1 de m."][i], { muda: { i, j: NADA }, teste: true });
          valores.forEach((x, j) => {
            passo(4, `Coluna ${j}.`, { muda: { j }, teste: true });
            passo(5, i === j ? `Linha e coluna iguais: o ${x} fica no mesmo lugar.` : `O ${x} sai da linha ${i}, coluna ${j}, e vai para a linha ${j}, coluna ${i}.`, { poe: { [`t[${j}][${i}]`]: x }, le: [`m[${i}][${j}]`] });
          });
          passo(4, "Acabou a linha.", { muda: { j: 2 }, teste: false });
        });
        passo(3, "Pronto. Só mudou a ordem dos dois números entre colchetes.", { muda: { i: 2, j: NADA }, teste: false });
      },
    },
    funcao: {
      titulo: "Uma função recebe a matriz",
      codigo: ["void zerar(int x[][2], int i) {", "  for (int j = 0; j < 2; j++) {", "    x[i][j] = 0;", "  }", "}", "int main(void) {", "  int m[2][2] = {{5, 8},", "                 {1, 9}};", "  zerar(m, 1);", "}"],
      variaveis: ["zerar.i", "zerar.j"],
      rodar(passo) {
        passo(7, "A função vai zerar uma linha desta matriz.", { cria: { m: [[5, 8], [1, 9]] } });
        passo(9, "Chama zerar. A matriz vai sem colchetes.");
        passo(1, "No parâmetro, o número de colunas é obrigatório: `x[][2]`. O x é outro nome para as casas de m.", { muda: { "zerar.i": 1 } });
        passo(2, "Só a coluna anda.", { muda: { "zerar.j": 0 }, teste: true });
        passo(3, "Muda `x[1][0]`, que é a mesma casa que `m[1][0]`.", { poe: { "m[1][0]": 0 } });
        passo(2, "Próxima.", { muda: { "zerar.j": 1 }, teste: true });
        passo(3, "E a última da linha.", { poe: { "m[1][1]": 0 } });
        passo(2, "Acabou.", { muda: { "zerar.j": 2 }, teste: false });
        passo(9, "A matriz não foi copiada: m ficou mudada, como o vetor no capítulo 4.", { muda: { "zerar.i": NADA, "zerar.j": NADA }, volta: true });
      },
    },
    trocado: {
      titulo: "Erro: linha e coluna trocadas",
      codigo: ["int m[2][2] = {{5, 8}, {1, 9}};", "// linha 1, coluna 0:", 'printf("%d\\n", m[0][1]);'],
      rodar(passo) {
        passo(1, "A casa da linha 1, coluna 0, tem o 1.", { cria: { m: [[5, 8], [1, 9]] } });
        passo(3, "Leu a linha 0, coluna 1. A casa existe, e por isso ninguém reclama. O certo é `m[1][0]`.", { le: ["m[0][1]"], tela: "8\n", falha: "era para aparecer 1", errada: "tela" });
      },
    },
    semRecomecar: {
      titulo: "Erro: a coluna não recomeça",
      codigo: ["int m[2][2] = {{1, 2}, {3, 4}};", "int s = 0, j = 0;", "for (int i = 0; i < 2; i++) {", "  while (j < 2) {", "    s = s + m[i][j];", "    j++;", "  }", "}", 'printf("%d\\n", s);'],
      variaveis: ["s", "j", "i"],
      rodar(passo) {
        passo(1, "A soma de tudo é 10.", { cria: { m: [[1, 2], [3, 4]] } });
        passo(2, "O j nasce aqui, fora dos laços.", { muda: { s: 0, j: 0 } });
        passo(3, "Linha 0.", { muda: { i: 0 }, teste: true });
        [1, 3].forEach((s, j) => {
          passo(4, `Coluna ${j}.`, { teste: true });
          passo(5, ["0 + 1 = 1.", "1 + 2 = 3."][j], { muda: { s }, le: [`m[0][${j}]`] });
          passo(6, "Próxima coluna.", { muda: { j: j + 1 } });
        });
        passo(4, "Acabou a linha 0.", { teste: false });
        passo(3, "Linha 1. E o j? Continua em 2.", { muda: { i: 1 }, teste: true });
        passo(4, "2 é menor que 2? Não. A linha 1 foi pulada.", { teste: false });
        passo(3, "Acabaram as linhas.", { muda: { i: 2 }, teste: false });
        passo(9, "Faltou `j = 0;` antes do `while`. O `for` com o j dentro evita este erro.", { muda: { i: NADA }, tela: "3\n", falha: "a soma é 10", errada: "tela" });
      },
    },
  };

  const texto = (valor) => (typeof valor === "number" ? String(valor).replace("-", "−") : valor);
  // De { v: [5, 8] } para [["v[0]", 5], ["v[1]", 8]], e de { p: { x: 1 } } para [["p.x", 1]].
  function achatar(nome, valor) {
    if (Array.isArray(valor)) return valor.flatMap((x, i) => achatar(`${nome}[${i}]`, x));
    if (valor !== null && typeof valor === "object") return Object.entries(valor).flatMap(([k, x]) => achatar(`${nome}.${k}`, x));
    return [[nome, valor]];
  }

  // Em que função está cada linha do código. Uma cena sem funções fica toda no main.
  function donos(codigo) {
    let dono = "main";
    return codigo.map((linha) => (dono = linha.match(/^\w+ (\w+)\(.*\) \{$/)?.[1] ?? dono));
  }

  function rodar(qual) {
    const { titulo, codigo, variaveis = [], teclas = [], rodar: acao } = CENAS[qual];
    const dono = donos(codigo);
    const fotos = [];
    const formas = {}; // o desenho de cada vetor, matriz ou estrutura
    let guardado = {}; // "v[0]" -> valor
    let valores = variaveis.map(() => NADA);
    let mesa = [];
    let tela = "";

    // O que vai na página: caixas em fila, ou uma tabela com linhas e colunas.
    function desenho(nome, estado) {
      const forma = formas[nome];
      const casa = (onde) => ({ valor: texto(guardado[onde] ?? "?"), estado: estado(onde) });
      if (!Array.isArray(forma)) {
        // Uma estrutura dentro de outra vira colunas como "saida.hora".
        const colunas = achatar("", forma).map(([onde]) => onde.slice(1));
        return { nome, colunas, linhas: [{ rotulo: null, casas: colunas.map((k) => casa(`${nome}.${k}`)) }] };
      }
      if (typeof forma[0] !== "object") {
        const casas = forma.map((_, i) => ({ indice: i, ...casa(`${nome}[${i}]`) }));
        // Uma posição que não existe só aparece no passo em que o programa a usa.
        if (estado(`${nome}[${forma.length}]`)) casas.push({ indice: forma.length, valor: "fora", estado: "errado" });
        return { nome, casas };
      }
      const colunas = Object.keys(forma[0]);
      const campo = (k) => (Array.isArray(forma[0]) ? `[${k}]` : `.${k}`);
      return { nome, colunas, linhas: forma.map((_, i) => ({ rotulo: String(i), casas: colunas.map((k) => casa(`${nome}[${i}]${campo(k)}`)) })) };
    }

    acao((linha, narra, { muda = {}, cria = {}, poe = {}, le = [], teste = null, volta = false, tela: escreve = "", usadas = [], agora = [], falha = null, errada = null, some = [] } = {}) => {
      for (const nome of Object.keys(muda)) if (!variaveis.includes(nome)) throw new Error(`${qual}: não há ${nome}`);
      Object.assign(formas, cria);
      const criadas = Object.entries(cria).flatMap(([nome, valor]) => achatar(nome, valor));
      for (const onde of [...Object.keys(poe), ...le]) if (!(onde in guardado)) throw new Error(`${qual}: não há ${onde}`);
      for (const nome of some) delete formas[nome];
      guardado = { ...guardado, ...Object.fromEntries(criadas), ...poe };
      const novas = new Set([...criadas.map(([onde]) => onde), ...Object.keys(poe)]);
      const estado = (onde) => (onde === errada ? "errado" : novas.has(onde) ? "novo" : le.includes(onde) ? "lido" : "");
      valores = variaveis.map((nome, i) => (nome in muda ? texto(muda[nome]) : valores[i]));
      mesa = [...mesa, { linha, volta, valores, teste, novas: variaveis.map((nome, i) => nome in muda && valores[i] !== NADA), erradas: variaveis.map((nome) => nome === errada) }];
      tela += escreve;
      const tecla = (i) => (agora.includes(i) ? "atual" : usadas.includes(i) ? "marcado" : "");
      fotos.push({
        linha, texto: narra, falha, mesa, tela, funcao: dono[linha - 1], telaErrada: errada === "tela",
        memoria: Object.keys(formas).map((nome) => desenho(nome, estado)),
        criou: criadas.length > 0,
        poe: Object.keys(poe), le,
        teclas: teclas.map((valor, i) => ({ valor, estado: tecla(i) })),
      });
    });
    return {
      titulo, codigo, variaveis, funcoes: new Set(dono).size, fotos,
      temTela: tela !== "", temTeclas: teclas.length > 0, temTeste: mesa.some((m) => m.teste !== null), temMemoria: fotos.some((f) => f.memoria.length > 0),
    };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
