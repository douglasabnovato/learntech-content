// Mostra cada conta, cada lugar e cada busca, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    colide: {
      titulo: "Só o resto: duas chaves juntas",
      codigo: ["int k[3] = {12, 7, 23};", "int t[5] = {0};", "int livre = 1;", "for (int i = 0; i < 3; i++) {", "  int h = k[i] % 5;", "  if (t[h] != 0) {", "    livre = 0;", "  }", "  t[h] = k[i];", "}"],
      variaveis: ["livre", "i", "h"],
      rodar(passo) {
        passo(1, "Três chaves que não mudam nunca. Queremos um lugar só para cada uma.", { cria: { k: [12, 7, 23] } });
        passo(2, "Cinco lugares. Aqui, o 0 quer dizer vazio.", { cria: { t: [0, 0, 0, 0, 0] } });
        passo(3, "Supomos que ninguém vai colidir.", { muda: { livre: 1 } });
        passo(4, "A primeira chave.", { muda: { i: 0 }, teste: true });
        passo(5, "O resto de 12 por 5 é 2.", { muda: { h: 2 }, le: ["k[0]"] });
        passo(6, "O lugar 2 está ocupado? Não.", { le: ["t[2]"], teste: false });
        passo(9, "O 12 fica nele.", { le: ["k[0]"], poe: { "t[2]": 12 } });
        passo(4, "A segunda.", { muda: { i: 1, h: NADA }, teste: true });
        passo(5, "O resto de 7 por 5 também é 2.", { muda: { h: 2 }, le: ["k[1]"] });
        passo(6, "O lugar está ocupado? Sim.", { le: ["t[2]"], teste: true });
        passo(7, "Houve uma colisão.", { muda: { livre: 0 } });
        passo(9, "O 7 cai por cima do 12.", { le: ["k[1]"], poe: { "t[2]": 7 } });
        passo(4, "A terceira.", { muda: { i: 2, h: NADA }, teste: true });
        passo(5, "O resto é 3.", { muda: { h: 3 }, le: ["k[2]"] });
        passo(6, "Ocupado? Não.", { le: ["t[3]"], teste: false });
        passo(9, "O 23 fica no lugar 3.", { le: ["k[2]"], poe: { "t[3]": 23 } });
        passo(4, "Esta conta não serve para estas chaves. Em vez de tratar a colisão, vamos trocar a conta.", { muda: { i: 3, h: NADA }, teste: false });
      },
    },
    outra: {
      titulo: "Com outro multiplicador, cada uma no seu",
      codigo: ["int k[3] = {12, 7, 23};", "int t[5] = {0};", "int livre = 1;", "for (int i = 0; i < 3; i++) {", "  int h = k[i] * 3 % 31 % 5;", "  if (t[h] != 0) {", "    livre = 0;", "  }", "  t[h] = k[i];", "}"],
      variaveis: ["livre", "i", "h"],
      rodar(passo) {
        passo(1, "As mesmas três chaves.", { cria: { k: [12, 7, 23] } });
        passo(2, "A tabela vazia.", { cria: { t: [0, 0, 0, 0, 0] } });
        passo(3, "Supomos que ninguém vai colidir.", { muda: { livre: 1 } });
        passo(4, "A primeira chave.", { muda: { i: 0 }, teste: true });
        passo(5, "Agora, multiplicamos antes: 12 × 3 = 36. O resto por 31 é 5, e o resto por 5 é 0.", { muda: { h: 0 }, le: ["k[0]"] });
        passo(6, "O lugar 0 está ocupado? Não.", { le: ["t[0]"], teste: false });
        passo(9, "O 12 fica nele.", { le: ["k[0]"], poe: { "t[0]": 12 } });
        passo(4, "A segunda.", { muda: { i: 1, h: NADA }, teste: true });
        passo(5, "7 × 3 = 21. O resto por 31 é 21, e o resto por 5 é 1.", { muda: { h: 1 }, le: ["k[1]"] });
        passo(6, "Ocupado? Não.", { le: ["t[1]"], teste: false });
        passo(9, "O 7 fica no lugar 1.", { le: ["k[1]"], poe: { "t[1]": 7 } });
        passo(4, "A terceira.", { muda: { i: 2, h: NADA }, teste: true });
        passo(5, "23 × 3 = 69. O resto por 31 é 7, e o resto por 5 é 2.", { muda: { h: 2 }, le: ["k[2]"] });
        passo(6, "Ocupado? Não.", { le: ["t[2]"], teste: false });
        passo(9, "O 23 fica no lugar 2.", { le: ["k[2]"], poe: { "t[2]": 23 } });
        passo(4, "Nenhuma colisão: para estas chaves, o hash é perfeito. O multiplicador 3 foi achado tentando 1, 2 e 3.", { muda: { i: 3, h: NADA }, teste: false });
      },
    },
    busca: {
      titulo: "Procurar: uma conta e uma comparação",
      codigo: ["int t[5] = {12, 7, 23, 0, 0};", "int x[3] = {23, 10, 8};", "for (int i = 0; i < 3; i++) {", "  int h = x[i] * 3 % 31 % 5;", "  if (t[h] == x[i]) {", '    printf("%d esta\\n", x[i]);', "  } else {", '    printf("%d nao\\n", x[i]);', "  }", "}"],
      variaveis: ["i", "h"],
      rodar(passo) {
        passo(1, "A tabela pronta, com o multiplicador 3.", { cria: { t: [12, 7, 23, 0, 0] } });
        passo(2, "Três números para procurar.", { cria: { x: [23, 10, 8] } });
        passo(3, "O primeiro é o 23.", { muda: { i: 0 }, teste: true });
        passo(4, "A conta dá 2.", { muda: { h: 2 }, le: ["x[0]"] });
        passo(5, "Quem está no lugar 2 é o 23? Sim.", { le: ["t[2]", "x[0]"], teste: true });
        passo(6, "Achou, com uma comparação.", { le: ["x[0]"], tela: "23 esta\n" });
        passo(3, "Agora, o 10.", { muda: { i: 1, h: NADA }, teste: true });
        passo(4, "30 dividido por 31 deixa resto 30, e o resto por 5 é 0.", { muda: { h: 0 }, le: ["x[1]"] });
        passo(5, "Quem está no lugar 0 é o 10? Não, é o 12.", { le: ["t[0]", "x[1]"], teste: false });
        passo(8, "O 10 não está na tabela. Não é preciso olhar mais nenhum lugar.", { le: ["x[1]"], tela: "10 nao\n" });
        passo(3, "Agora, o 8.", { muda: { i: 2, h: NADA }, teste: true });
        passo(4, "A conta dá 4.", { muda: { h: 4 }, le: ["x[2]"] });
        passo(5, "No lugar 4 está o 8? Não, está vazio.", { le: ["t[4]", "x[2]"], teste: false });
        passo(8, "Também não está.", { le: ["x[2]"], tela: "8 nao\n" });
        passo(3, "Fim. Achando ou não, cada busca fez uma conta e olhou um lugar.", { muda: { i: 3, h: NADA }, teste: false });
      },
    },
    chance: {
      titulo: "A chance de ninguém colidir",
      codigo: ["double p = 1;", "for (int i = 0; i < 4; i++) {", "  p = p * (10 - i) / 10;", "}"],
      variaveis: ["p", "i"],
      rodar(passo) {
        passo(1, "Dez lugares e quatro chaves sorteadas. A chance começa em 1, que é a certeza.", { muda: { p: "1.0" } });
        passo(2, "A primeira chave.", { muda: { i: 0 }, teste: true });
        passo(3, "Ela pode cair em qualquer um dos 10 lugares.");
        passo(2, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(3, "Sobraram 9 lugares livres em 10.", { muda: { p: "0.9" } });
        passo(2, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(3, "Sobraram 8 em 10.", { muda: { p: "0.72" } });
        passo(2, "A quarta.", { muda: { i: 3 }, teste: true });
        passo(3, "Sobraram 7 em 10.", { muda: { p: "0.504" } });
        passo(2, "Com só 4 chaves em 10 lugares, a chance de ninguém colidir já caiu para perto da metade. Com mais chaves, é preciso muito mais espaço.", { muda: { i: 4 }, teste: false });
      },
    },
    grupos: {
      titulo: "Primeiro nível: separar em grupos",
      codigo: ["int k[4] = {12, 7, 23, 9};", "int c[4] = {0};", "for (int i = 0; i < 4; i++) {", "  c[k[i] % 4]++;", "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "Agora são quatro chaves, e queremos gastar menos espaço.", { cria: { k: [12, 7, 23, 9] } });
        passo(2, "Quatro grupos, um para cada resto da divisão por 4.", { cria: { c: [0, 0, 0, 0] } });
        passo(3, "A primeira chave.", { muda: { i: 0 }, teste: true });
        passo(4, "O resto de 12 por 4 é 0.", { le: ["k[0]"], poe: { "c[0]": 1 } });
        passo(3, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(4, "O resto de 7 é 3.", { le: ["k[1]"], poe: { "c[3]": 1 } });
        passo(3, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(4, "O resto de 23 também é 3. Não faz mal: aqui, colidir só forma um grupo.", { le: ["k[2]"], poe: { "c[3]": 2 } });
        passo(3, "A quarta.", { muda: { i: 3 }, teste: true });
        passo(4, "O resto de 9 é 1.", { le: ["k[3]"], poe: { "c[1]": 1 } });
        passo(3, "Fim: um grupo com duas chaves, dois com uma e um vazio.", { muda: { i: 4 }, teste: false });
      },
    },
    lugares: {
      titulo: "Quantos lugares cada grupo ganha",
      codigo: ["int c[4] = {1, 1, 0, 2};", "int l[4] = {0};", "int onde[4] = {0};", "int soma = 0;", "for (int g = 0; g < 4; g++) {", "  l[g] = c[g] * c[g];", "  onde[g] = soma;", "  soma += l[g];", "}"],
      variaveis: ["soma", "g"],
      rodar(passo) {
        passo(1, "Quantas chaves há em cada grupo.", { cria: { c: [1, 1, 0, 2] } });
        passo(2, "Quantos lugares cada grupo vai ganhar.", { cria: { l: [0, 0, 0, 0] } });
        passo(3, "Onde começam os lugares dele.", { cria: { onde: [0, 0, 0, 0] } });
        passo(4, "Quantos lugares já foram dados.", { muda: { soma: 0 } });
        passo(5, "O grupo 0.", { muda: { g: 0 }, teste: true });
        passo(6, "Uma chave ganha 1 × 1 lugar.", { le: ["c[0]"], poe: { "l[0]": 1 } });
        passo(7, "Começa no lugar 0.", { poe: { "onde[0]": 0 } });
        passo(8, "Já foi dado um lugar.", { muda: { soma: 1 }, le: ["l[0]"] });
        passo(5, "O grupo 1.", { muda: { g: 1 }, teste: true });
        passo(6, "Também ganha 1.", { le: ["c[1]"], poe: { "l[1]": 1 } });
        passo(7, "Começa no lugar 1.", { poe: { "onde[1]": 1 } });
        passo(8, "São dois lugares.", { muda: { soma: 2 }, le: ["l[1]"] });
        passo(5, "O grupo 2.", { muda: { g: 2 }, teste: true });
        passo(6, "Sem chaves, não ganha nenhum lugar.", { le: ["c[2]"], poe: { "l[2]": 0 } });
        passo(7, "O começo não importa: ninguém vai para lá.", { poe: { "onde[2]": 2 } });
        passo(8, "Continuam dois.", { le: ["l[2]"] });
        passo(5, "O grupo 3.", { muda: { g: 3 }, teste: true });
        passo(6, "Duas chaves ganham 2 × 2 = 4 lugares. Com essa folga, é fácil achar um multiplicador sem colisão.", { le: ["c[3]"], poe: { "l[3]": 4 } });
        passo(7, "Começa no lugar 2.", { poe: { "onde[3]": 2 } });
        passo(8, "São seis lugares.", { muda: { soma: 6 }, le: ["l[3]"] });
        passo(5, "No total, 6 lugares para 4 chaves. Numa tabela só, com o quadrado das chaves, seriam 16.", { muda: { g: 4 }, teste: false });
      },
    },
    niveis: {
      titulo: "Segundo nível: achar em dois passos",
      codigo: ["int l[4] = {1, 1, 0, 4};", "int onde[4] = {0, 1, 2, 2};", "int a[4] = {1, 1, 1, 3};", "int t[6] = {12, 9, 0, 7, 0, 23};", "int x = 23;", "int g = x % 4;", "int h = x * a[g] % 31 % l[g];", "if (t[onde[g] + h] == x) {", '  printf("achou\\n");', "}"],
      variaveis: ["x", "g", "h"],
      rodar(passo) {
        passo(1, "Quantos lugares cada grupo tem.", { cria: { l: [1, 1, 0, 4] } });
        passo(2, "Onde cada grupo começa.", { cria: { onde: [0, 1, 2, 2] } });
        passo(3, "O multiplicador de cada grupo.", { cria: { a: [1, 1, 1, 3] } });
        passo(4, "As chaves, todas num vetor só. O grupo 3 usa os lugares de 2 a 5.", { cria: { t: [12, 9, 0, 7, 0, 23] } });
        passo(5, "Vamos procurar o 23.", { muda: { x: 23 } });
        passo(6, "Primeira conta: o resto por 4 é 3. É o grupo 3.", { muda: { g: 3 } });
        passo(7, "Segunda conta, com o multiplicador do grupo: 69, depois 7, depois 3.", { muda: { h: 3 }, le: ["l[3]", "a[3]"] });
        passo(8, "O lugar é 2 + 3 = 5. É o 23 que está lá? Sim.", { le: ["onde[3]", "t[5]"], teste: true });
        passo(9, "Duas contas e uma comparação, com 4 chaves ou com 4 milhões.", { tela: "achou\n" });
      },
    },
    confia: {
      titulo: "Erro: acreditar no lugar sem comparar",
      codigo: ["int t[5] = {12, 7, 23, 0, 0};", "int x = 10;", "int h = x * 3 % 31 % 5;", "if (t[h] != 0) {", '  printf("%d esta\\n", x);', "}"],
      variaveis: ["x", "h"],
      rodar(passo) {
        passo(1, "A tabela perfeita para o 12, o 7 e o 23.", { cria: { t: [12, 7, 23, 0, 0] } });
        passo(2, "Vamos procurar o 10, que não está nela.", { muda: { x: 10 } });
        passo(3, "A conta dá 0.", { muda: { h: 0 } });
        passo(4, "O lugar 0 está ocupado? Sim, pelo 12.", { le: ["t[0]"], teste: true });
        passo(5, "O programa disse que o 10 está na tabela. Um número de fora também ganha um lugar. Compare a chave: `if (t[h] == x)`.", { tela: "10 esta\n", falha: "o 10 não está na tabela", errada: "tela" });
      },
    },
    vazio: {
      titulo: "Erro: a chave que parece vazio",
      codigo: ["int k[2] = {0, 5};", "int t[5] = {0};", "int livre = 1;", "for (int i = 0; i < 2; i++) {", "  int h = k[i] % 5;", "  if (t[h] != 0) {", "    livre = 0;", "  }", "  t[h] = k[i];", "}", 'printf("%d\\n", livre);'],
      variaveis: ["livre", "i", "h"],
      rodar(passo) {
        passo(1, "Duas chaves, e uma delas é o 0.", { cria: { k: [0, 5] } });
        passo(2, "A tabela, com 0 no lugar do vazio.", { cria: { t: [0, 0, 0, 0, 0] } });
        passo(3, "Supomos que ninguém vai colidir.", { muda: { livre: 1 } });
        passo(4, "A primeira chave.", { muda: { i: 0 }, teste: true });
        passo(5, "O resto de 0 por 5 é 0.", { muda: { h: 0 }, le: ["k[0]"] });
        passo(6, "O lugar 0 está ocupado? Não.", { le: ["t[0]"], teste: false });
        passo(9, "O 0 é guardado, e o lugar continua parecendo vazio.", { le: ["k[0]"], poe: { "t[0]": 0 } });
        passo(4, "A segunda.", { muda: { i: 1, h: NADA }, teste: true });
        passo(5, "O resto de 5 por 5 também é 0.", { muda: { h: 0 }, le: ["k[1]"] });
        passo(6, "Ocupado? Não, é o que o programa pensa.", { le: ["t[0]"], teste: false });
        passo(9, "O 5 apaga o 0.", { le: ["k[1]"], poe: { "t[0]": 5 } });
        passo(4, "Fim do laço.", { muda: { i: 2, h: NADA }, teste: false });
        passo(11, "O programa diz que não houve colisão. Marque o vazio com um valor que nunca é chave, como −1.", { muda: { i: NADA }, tela: "1\n", falha: "o 0 e o 5 foram para o mesmo lugar, e a resposta deveria ser 0", errada: "tela" });
      },
    },
    repetida: {
      titulo: "Erro: procurar com uma chave repetida",
      codigo: ["int k[2] = {7, 7};", "int serve = 0;", "for (int a = 1; a < 4; a++) {", "  int h = k[0] * a % 31 % 5;", "  if (k[1] * a % 31 % 5 != h) {", "    serve = a;", "  }", "}", 'printf("%d\\n", serve);'],
      variaveis: ["serve", "a"],
      rodar(passo) {
        passo(1, "Alguém digitou a mesma chave duas vezes.", { cria: { k: [7, 7] } });
        passo(2, "Ainda não há um multiplicador que sirva.", { muda: { serve: 0 } });
        passo(3, "Tenta o 1.", { muda: { a: 1 }, teste: true });
        passo(4, "A primeira chave vai para o lugar 2.", { le: ["k[0]"] });
        passo(5, "A segunda vai para outro lugar? Não.", { le: ["k[1]"], teste: false });
        passo(3, "Tenta o 2.", { muda: { a: 2 }, teste: true });
        passo(4, "A primeira vai para o 4.", { le: ["k[0]"] });
        passo(5, "A segunda vai para outro? Não.", { le: ["k[1]"], teste: false });
        passo(3, "Tenta o 3.", { muda: { a: 3 }, teste: true });
        passo(4, "A primeira vai para o 1.", { le: ["k[0]"] });
        passo(5, "A segunda vai para outro? Não. Muda o lugar, mas as duas vão juntas.", { le: ["k[1]"], teste: false });
        passo(3, "Três tentativas, e nada.", { muda: { a: 4 }, teste: false });
        passo(9, "Chaves iguais dão sempre a mesma conta. Sem limite, o laço nunca pararia. Confira as repetidas antes, e limite as tentativas.", { muda: { a: NADA }, tela: "0\n", falha: "nenhum multiplicador separa duas chaves iguais", errada: "tela" });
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
