// Mostra cada comparação entre valores de um vetor, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    maior: {
      titulo: "Achar o maior: n − 1 comparações",
      codigo: ["int v[4] = {6, 9, 2, 7};", "int maior = v[0];", "for (int i = 1; i < 4; i++) {", "  if (v[i] > maior) {", "    maior = v[i];", "  }", "}"],
      variaveis: ["maior", "i"],
      rodar(passo) {
        passo(1, "Quatro valores. Quantas comparações entre eles são precisas para ter certeza do maior?", { cria: { v: [6, 9, 2, 7] } });
        passo(2, "O primeiro é o maior até agora. Ninguém foi comparado ainda.", { muda: { maior: 6 }, le: ["v[0]"] });
        passo(3, "A partir do segundo.", { muda: { i: 1 }, teste: true });
        passo(4, "Comparação 1: 9 é maior que 6? Sim.", { le: ["v[1]"], teste: true });
        passo(5, "O maior passa a ser 9.", { muda: { maior: 9 }, le: ["v[1]"] });
        passo(3, "Próximo.", { muda: { i: 2 }, teste: true });
        passo(4, "Comparação 2: 2 é maior que 9? Não.", { le: ["v[2]"], teste: false });
        passo(3, "Próximo.", { muda: { i: 3 }, teste: true });
        passo(4, "Comparação 3: 7 é maior que 9? Não.", { le: ["v[3]"], teste: false });
        passo(3, "Fim: 3 comparações para 4 valores. Com menos não dá: cada um dos outros precisa perder ao menos uma vez.", { muda: { i: 4 }, teste: false });
      },
    },
    duas: {
      titulo: "Maior e menor: duas perguntas para cada um",
      codigo: ["int v[4] = {6, 9, 2, 7};", "int maior = v[0];", "int menor = v[0];", "for (int i = 1; i < 4; i++) {", "  if (v[i] > maior) {", "    maior = v[i];", "  }", "  if (v[i] < menor) {", "    menor = v[i];", "  }", "}"],
      variaveis: ["maior", "menor", "i"],
      rodar(passo) {
        passo(1, "Agora, o maior e o menor na mesma volta.", { cria: { v: [6, 9, 2, 7] } });
        passo(2, "O primeiro começa como o maior.", { muda: { maior: 6 }, le: ["v[0]"] });
        passo(3, "E também como o menor.", { muda: { menor: 6 }, le: ["v[0]"] });
        passo(4, "A partir do segundo.", { muda: { i: 1 }, teste: true });
        passo(5, "Comparação 1: 9 é maior que 6? Sim.", { le: ["v[1]"], teste: true });
        passo(6, "O maior é 9.", { muda: { maior: 9 }, le: ["v[1]"] });
        passo(8, "Comparação 2: 9 é menor que 6? Já dava para saber que não.", { le: ["v[1]"], teste: false });
        passo(4, "Próximo.", { muda: { i: 2 }, teste: true });
        passo(5, "Comparação 3: 2 é maior que 9? Não.", { le: ["v[2]"], teste: false });
        passo(8, "Comparação 4: 2 é menor que 6? Sim.", { le: ["v[2]"], teste: true });
        passo(9, "O menor é 2.", { muda: { menor: 2 }, le: ["v[2]"] });
        passo(4, "Próximo.", { muda: { i: 3 }, teste: true });
        passo(5, "Comparação 5: 7 é maior que 9? Não.", { le: ["v[3]"], teste: false });
        passo(8, "Comparação 6: 7 é menor que 2? Não.", { le: ["v[3]"], teste: false });
        passo(4, "Fim: 6 comparações. São duas para cada valor depois do primeiro.", { muda: { i: 4 }, teste: false });
      },
    },
    sorte: {
      titulo: "Com else, num dia de sorte",
      codigo: ["int v[4] = {2, 6, 7, 9};", "int maior = v[0];", "int menor = v[0];", "for (int i = 1; i < 4; i++) {", "  if (v[i] > maior) {", "    maior = v[i];", "  } else if (v[i] < menor) {", "    menor = v[i];", "  }", "}"],
      variaveis: ["maior", "menor", "i"],
      rodar(passo) {
        passo(1, "Os mesmos valores, já em ordem crescente.", { cria: { v: [2, 6, 7, 9] } });
        passo(2, "O primeiro começa como o maior.", { muda: { maior: 2 }, le: ["v[0]"] });
        passo(3, "E como o menor.", { muda: { menor: 2 }, le: ["v[0]"] });
        passo(4, "A partir do segundo.", { muda: { i: 1 }, teste: true });
        passo(5, "Comparação 1: 6 é maior que 2? Sim.", { le: ["v[1]"], teste: true });
        passo(6, "O maior é 6. Por causa do else, a segunda pergunta é pulada.", { muda: { maior: 6 }, le: ["v[1]"] });
        passo(4, "Próximo.", { muda: { i: 2 }, teste: true });
        passo(5, "Comparação 2: 7 é maior que 6? Sim.", { le: ["v[2]"], teste: true });
        passo(6, "O maior é 7.", { muda: { maior: 7 }, le: ["v[2]"] });
        passo(4, "Próximo.", { muda: { i: 3 }, teste: true });
        passo(5, "Comparação 3: 9 é maior que 7? Sim.", { le: ["v[3]"], teste: true });
        passo(6, "O maior é 9.", { muda: { maior: 9 }, le: ["v[3]"] });
        passo(4, "Fim: só 3 comparações. É o melhor caso.", { muda: { i: 4 }, teste: false });
      },
    },
    azar: {
      titulo: "Com else, num dia de azar",
      codigo: ["int v[4] = {9, 7, 6, 2};", "int maior = v[0];", "int menor = v[0];", "for (int i = 1; i < 4; i++) {", "  if (v[i] > maior) {", "    maior = v[i];", "  } else if (v[i] < menor) {", "    menor = v[i];", "  }", "}"],
      variaveis: ["maior", "menor", "i"],
      rodar(passo) {
        passo(1, "O mesmo código. Agora, em ordem decrescente.", { cria: { v: [9, 7, 6, 2] } });
        passo(2, "O primeiro começa como o maior, e é mesmo.", { muda: { maior: 9 }, le: ["v[0]"] });
        passo(3, "E como o menor.", { muda: { menor: 9 }, le: ["v[0]"] });
        passo(4, "A partir do segundo.", { muda: { i: 1 }, teste: true });
        passo(5, "Comparação 1: 7 é maior que 9? Não.", { le: ["v[1]"], teste: false });
        passo(7, "Comparação 2: 7 é menor que 9? Sim.", { le: ["v[1]"], teste: true });
        passo(8, "O menor é 7.", { muda: { menor: 7 }, le: ["v[1]"] });
        passo(4, "Próximo.", { muda: { i: 2 }, teste: true });
        passo(5, "Comparação 3: 6 é maior que 9? Não.", { le: ["v[2]"], teste: false });
        passo(7, "Comparação 4: 6 é menor que 7? Sim.", { le: ["v[2]"], teste: true });
        passo(8, "O menor é 6.", { muda: { menor: 6 }, le: ["v[2]"] });
        passo(4, "Próximo.", { muda: { i: 3 }, teste: true });
        passo(5, "Comparação 5: 2 é maior que 9? Não.", { le: ["v[3]"], teste: false });
        passo(7, "Comparação 6: 2 é menor que 6? Sim.", { le: ["v[3]"], teste: true });
        passo(8, "O menor é 2.", { muda: { menor: 2 }, le: ["v[3]"] });
        passo(4, "Fim: 6 comparações, como sem o else. É o pior caso.", { muda: { i: 4 }, teste: false });
      },
    },
    pares: {
      titulo: "Comparar em pares",
      codigo: ["int v[4] = {9, 6, 2, 7};", "int menor = v[0];", "int maior = v[1];", "if (menor > maior) {", "  menor = v[1];", "  maior = v[0];", "}", "int p = v[2];", "int g = v[3];", "if (p > g) {", "  p = v[3];", "  g = v[2];", "}", "if (p < menor) {", "  menor = p;", "}", "if (g > maior) {", "  maior = g;", "}"],
      variaveis: ["menor", "maior", "p", "g"],
      rodar(passo) {
        passo(1, "Outra ideia: comparar os valores dois a dois, antes de tudo.", { cria: { v: [9, 6, 2, 7] } });
        passo(2, "No primeiro par, supomos que o menor vem antes.", { muda: { menor: 9 }, le: ["v[0]"] });
        passo(3, "E o maior, depois.", { muda: { maior: 6 }, le: ["v[1]"] });
        passo(4, "Comparação 1: 9 é maior que 6? Sim, estão trocados.", { teste: true });
        passo(5, "O menor é 6.", { muda: { menor: 6 }, le: ["v[1]"] });
        passo(6, "E o maior é 9.", { muda: { maior: 9 }, le: ["v[0]"] });
        passo(8, "No outro par, o pequeno é o p.", { muda: { p: 2 }, le: ["v[2]"] });
        passo(9, "E o grande é o g.", { muda: { g: 7 }, le: ["v[3]"] });
        passo(10, "Comparação 2: 2 é maior que 7? Não, já estão certos.", { teste: false });
        passo(14, "Comparação 3: só o pequeno pode ser o menor. 2 é menor que 6? Sim.", { teste: true });
        passo(15, "O menor é 2.", { muda: { menor: 2 } });
        passo(17, "Comparação 4: só o grande pode ser o maior. 7 é maior que 9? Não. Foram 4 comparações, e não 6, com qualquer ordem.", { teste: false });
      },
    },
    laco: {
      titulo: "Em pares, com qualquer tamanho",
      codigo: ["int v[5] = {6, 9, 2, 3, 7};", "int menor = v[0];", "int maior = v[0];", "for (int i = 1; i < 5; i += 2) {", "  int p = v[i];", "  int g = v[i + 1];", "  if (p > g) {", "    p = v[i + 1];", "    g = v[i];", "  }", "  if (p < menor) {", "    menor = p;", "  }", "  if (g > maior) {", "    maior = g;", "  }", "}"],
      variaveis: ["menor", "maior", "i", "p", "g"],
      rodar(passo) {
        passo(1, "São 5 valores. Um fica sem par.", { cria: { v: [6, 9, 2, 3, 7] } });
        passo(2, "O que sobra é o primeiro: ele começa como o menor.", { muda: { menor: 6 }, le: ["v[0]"] });
        passo(3, "E como o maior.", { muda: { maior: 6 }, le: ["v[0]"] });
        passo(4, "O i anda de 2 em 2. O primeiro par está nas posições 1 e 2.", { muda: { i: 1 }, teste: true });
        passo(5, "O p recebe o da esquerda.", { muda: { p: 9 }, le: ["v[1]"] });
        passo(6, "E o g, o da direita.", { muda: { g: 2 }, le: ["v[2]"] });
        passo(7, "Comparação 1: 9 é maior que 2? Sim, estão trocados.", { teste: true });
        passo(8, "O pequeno é 2.", { muda: { p: 2 }, le: ["v[2]"] });
        passo(9, "O grande é 9.", { muda: { g: 9 }, le: ["v[1]"] });
        passo(11, "Comparação 2: 2 é menor que 6? Sim.", { teste: true });
        passo(12, "O menor é 2.", { muda: { menor: 2 } });
        passo(14, "Comparação 3: 9 é maior que 6? Sim.", { teste: true });
        passo(15, "O maior é 9.", { muda: { maior: 9 } });
        passo(4, "O par das posições 3 e 4.", { muda: { i: 3, p: NADA, g: NADA }, teste: true });
        passo(5, "O da esquerda.", { muda: { p: 3 }, le: ["v[3]"] });
        passo(6, "O da direita.", { muda: { g: 7 }, le: ["v[4]"] });
        passo(7, "Comparação 4: 3 é maior que 7? Não.", { teste: false });
        passo(11, "Comparação 5: 3 é menor que 2? Não.", { teste: false });
        passo(14, "Comparação 6: 7 é maior que 9? Não.", { teste: false });
        passo(4, "Fim: 6 comparações. Com duas perguntas para cada um, seriam 8.", { muda: { i: 5, p: NADA, g: NADA }, teste: false });
      },
    },
    segundo: {
      titulo: "O maior e o segundo maior",
      codigo: ["int v[4] = {6, 3, 9, 7};", "int a = v[0];", "int b = v[1];", "if (b > a) {", "  a = v[1];", "  b = v[0];", "}", "for (int i = 2; i < 4; i++) {", "  if (v[i] > a) {", "    b = a;", "    a = v[i];", "  } else if (v[i] > b) {", "    b = v[i];", "  }", "}"],
      variaveis: ["a", "b", "i"],
      rodar(passo) {
        passo(1, "Queremos os dois maiores: o a será o primeiro, e o b, o segundo.", { cria: { v: [6, 3, 9, 7] } });
        passo(2, "Os dois primeiros valores entram no pódio.", { muda: { a: 6 }, le: ["v[0]"] });
        passo(3, "Falta conferir a ordem.", { muda: { b: 3 }, le: ["v[1]"] });
        passo(4, "3 é maior que 6? Não. A ordem está certa.", { teste: false });
        passo(8, "Agora os outros.", { muda: { i: 2 }, teste: true });
        passo(9, "9 é maior que o primeiro, 6? Sim.", { le: ["v[2]"], teste: true });
        passo(10, "Antes de trocar, o antigo primeiro desce para segundo.", { muda: { b: 6 } });
        passo(11, "E o 9 sobe.", { muda: { a: 9 }, le: ["v[2]"] });
        passo(8, "Próximo.", { muda: { i: 3 }, teste: true });
        passo(9, "7 é maior que 9? Não.", { le: ["v[3]"], teste: false });
        passo(12, "E é maior que o segundo, 6? Sim.", { le: ["v[3]"], teste: true });
        passo(13, "O segundo passa a ser 7. O primeiro não muda.", { muda: { b: 7 }, le: ["v[3]"] });
        passo(8, "Fim: 9 e 7. Quem perde do primeiro ainda pode ser o segundo.", { muda: { i: 4 }, teste: false });
      },
    },
    zero: {
      titulo: "Erro: começar o maior com zero",
      codigo: ["int v[3] = {-4, -2, -7};", "int maior = 0;", "for (int i = 0; i < 3; i++) {", "  if (v[i] > maior) {", "    maior = v[i];", "  }", "}", 'printf("%d\\n", maior);'],
      variaveis: ["maior", "i"],
      rodar(passo) {
        passo(1, "São temperaturas, todas abaixo de zero.", { cria: { v: ["−4", "−2", "−7"] } });
        passo(2, "O maior começa com um valor inventado.", { muda: { maior: 0 } });
        passo(3, "Desde o primeiro.", { muda: { i: 0 }, teste: true });
        passo(4, "−4 é maior que 0? Não.", { le: ["v[0]"], teste: false });
        passo(3, "Próximo.", { muda: { i: 1 }, teste: true });
        passo(4, "−2 é maior que 0? Não. E este é o maior de verdade.", { le: ["v[1]"], teste: false });
        passo(3, "Próximo.", { muda: { i: 2 }, teste: true });
        passo(4, "−7 é maior que 0? Não.", { le: ["v[2]"], teste: false });
        passo(3, "Acabou, e ninguém entrou.", { muda: { i: 3 }, teste: false });
        passo(8, "A resposta nem está no vetor. Comece com um valor que existe: `maior = v[0]`.", { muda: { i: NADA }, tela: "0\n", falha: "nenhum dos valores é 0", errada: "tela" });
      },
    },
    inventado: {
      titulo: "Erro: usar o else com começo inventado",
      codigo: ["int v[3] = {3, 5, 8};", "int maior = 0, menor = 100;", "for (int i = 0; i < 3; i++) {", "  if (v[i] > maior) {", "    maior = v[i];", "  } else if (v[i] < menor) {", "    menor = v[i];", "  }", "}", 'printf("%d\\n", menor);'],
      variaveis: ["maior", "menor", "i"],
      rodar(passo) {
        passo(1, "São notas de 0 a 100.", { cria: { v: [3, 5, 8] } });
        passo(2, "Parece seguro: nenhuma nota sai dessa faixa.", { muda: { maior: 0, menor: 100 } });
        passo(3, "Desde a primeira.", { muda: { i: 0 }, teste: true });
        passo(4, "3 é maior que 0? Sim.", { le: ["v[0]"], teste: true });
        passo(5, "O maior é 3. O else pula a outra pergunta, e o 3 nunca é testado como menor.", { muda: { maior: 3 }, le: ["v[0]"] });
        passo(3, "Próxima.", { muda: { i: 1 }, teste: true });
        passo(4, "5 é maior que 3? Sim.", { le: ["v[1]"], teste: true });
        passo(5, "O maior é 5.", { muda: { maior: 5 }, le: ["v[1]"] });
        passo(3, "Próxima.", { muda: { i: 2 }, teste: true });
        passo(4, "8 é maior que 5? Sim.", { le: ["v[2]"], teste: true });
        passo(5, "O maior é 8.", { muda: { maior: 8 }, le: ["v[2]"] });
        passo(3, "Acabou.", { muda: { i: 3 }, teste: false });
        passo(10, "O else só vale se a primeira nota já for o maior e o menor. Comece os dois com `v[0]`.", { muda: { i: NADA }, tela: "100\n", falha: "o menor é 3, e não 100", errada: "tela" });
      },
    },
    sobra: {
      titulo: "Erro: esquecer quem ficou sem par",
      codigo: ["int v[3] = {6, 9, 2};", "for (int i = 0; i < 3; i += 2) {", "  int p = v[i];", "  int g = v[i + 1];", '  printf("%d %d\\n", p, g);', "}"],
      variaveis: ["i", "p", "g"],
      rodar(passo) {
        passo(1, "São 3 valores. O laço vai formar os pares.", { cria: { v: [6, 9, 2] } });
        passo(2, "O primeiro par.", { muda: { i: 0 }, teste: true });
        passo(3, "O da esquerda.", { muda: { p: 6 }, le: ["v[0]"] });
        passo(4, "O da direita.", { muda: { g: 9 }, le: ["v[1]"] });
        passo(5, "Até aqui, tudo certo.", { tela: "6 9\n" });
        passo(2, "2 é menor que 3, e o laço entra de novo.", { muda: { i: 2, p: NADA, g: NADA }, teste: true });
        passo(3, "O da esquerda é o último valor.", { muda: { p: 2 }, le: ["v[2]"] });
        passo(4, "Ele não tem par. Pare antes, com `i + 1 < 3`, e cuide de quem sobrou fora do laço.", { falha: "a posição 3 não existe", errada: "v[3]" });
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
