// Mostra a fila, a separação e o sorteio passo a passo, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    janela: {
      titulo: "Só os dois primeiros",
      codigo: ["int v[4] = {5, 8, 2, 9};", "int f[2] = {8, 5};", "for (int i = 2; i < 4; i++) {", "  if (v[i] > f[1]) {", "    int j = 1;", "    if (v[i] > f[0]) {", "      f[1] = f[0];", "      j = 0;", "    }", "    f[j] = v[i];", "  }", "}"],
      variaveis: ["i", "j"],
      rodar(passo) {
        passo(1, "Quatro pontuações. Só interessam as duas maiores.", { cria: { v: [5, 8, 2, 9] } });
        passo(2, "A fila guarda os dois primeiros, do maior para o menor. O 5 e o 8 já entraram.", { cria: { f: [8, 5] } });
        passo(3, "O próximo é o 2.", { muda: { i: 2 }, teste: true });
        passo(4, "2 passa do último da fila, o 5? Não. Ele é esquecido, com uma comparação só.", { le: ["v[2]", "f[1]"], teste: false });
        passo(3, "O próximo é o 9.", { muda: { i: 3 }, teste: true });
        passo(4, "9 passa do 5? Sim. Vai entrar na fila.", { le: ["v[3]", "f[1]"], teste: true });
        passo(5, "Por enquanto, o lugar dele é o último.", { muda: { j: 1 } });
        passo(6, "E passa do primeiro, o 8? Sim.", { le: ["v[3]", "f[0]"], teste: true });
        passo(7, "O 8 desce um lugar. O 5 sai da fila.", { le: ["f[0]"], poe: { "f[1]": 8 } });
        passo(8, "O lugar do 9 passa a ser o primeiro.", { muda: { j: 0 } });
        passo(10, "O 9 entra.", { le: ["v[3]"], poe: { "f[0]": 9 } });
        passo(3, "Fim. Os dois primeiros são 9 e 8. O vetor não foi ordenado, e nem precisava estar guardado: bastava ver um valor de cada vez.", { muda: { i: 4, j: NADA }, teste: false });
      },
    },
    entra: {
      titulo: "Abrir lugar na fila",
      codigo: ["int f[4] = {9, 7, 4, 0};", "int x = 8;", "int i = 3;", "while (i > 0 && f[i - 1] < x) {", "  f[i] = f[i - 1];", "  i--;", "}", "f[i] = x;"],
      variaveis: ["x", "i"],
      rodar(passo) {
        passo(1, "Uma fila em ordem, com o último lugar livre.", { cria: { f: [9, 7, 4, 0] } });
        passo(2, "O 8 quer entrar.", { muda: { x: 8 } });
        passo(3, "Começa pelo lugar livre, no fim.", { muda: { i: 3 } });
        passo(4, "O vizinho da esquerda, o 4, é menor que o 8? Sim.", { le: ["f[2]"], teste: true });
        passo(5, "O 4 anda uma casa para a direita.", { le: ["f[2]"], poe: { "f[3]": 4 } });
        passo(6, "O lugar em vista passa a ser o 2.", { muda: { i: 2 } });
        passo(4, "O 7 é menor que o 8? Sim.", { le: ["f[1]"], teste: true });
        passo(5, "O 7 também anda.", { le: ["f[1]"], poe: { "f[2]": 7 } });
        passo(6, "O lugar em vista passa a ser o 1.", { muda: { i: 1 } });
        passo(4, "O 9 é menor que o 8? Não. O laço para.", { le: ["f[0]"], teste: false });
        passo(8, "O 8 entra no lugar 1. Só andou quem era menor do que ele.", { poe: { "f[1]": 8 } });
      },
    },
    ficha: {
      titulo: "O placar com nome e pontos",
      codigo: ["typedef struct {", "  char n;", "  int p;", "} Par;", "Par f[3] = {{'A', 9}, {'B', 5}};", "Par x = {'C', 7};", "int i = 2;", "while (i > 0 && f[i-1].p < x.p) {", "  f[i] = f[i - 1];", "  i--;", "}", "f[i] = x;"],
      variaveis: ["i"],
      rodar(passo) {
        passo(5, "Cada lugar do placar guarda um par: a letra do jogador e os pontos. O terceiro está livre.", { cria: { f: [{ n: "A", p: 9 }, { n: "B", p: 5 }, { n: "\\0", p: 0 }] } });
        passo(6, "Chega o jogador C, com 7 pontos.", { cria: { x: { n: "C", p: 7 } } });
        passo(7, "Começa pelo lugar livre.", { muda: { i: 2 } });
        passo(8, "O B, com 5 pontos, tem menos que o C? Sim.", { le: ["f[1].p", "x.p"], teste: true });
        passo(9, "A ficha inteira do B anda: a letra e os pontos vão juntos.", { le: ["f[1].n", "f[1].p"], poe: { "f[2].n": "B", "f[2].p": 5 } });
        passo(10, "O lugar em vista passa a ser o 1.", { muda: { i: 1 } });
        passo(8, "O A, com 9, tem menos que o C? Não.", { le: ["f[0].p", "x.p"], teste: false });
        passo(12, "O C entra. Com dois vetores separados, seria fácil mover os pontos e esquecer a letra.", { le: ["x.n", "x.p"], poe: { "f[1].n": "C", "f[1].p": 7 } });
      },
    },
    separa: {
      titulo: "Menores para um lado",
      codigo: ["int v[5] = {6, 3, 8, 2, 5};", "int m = 0;", "for (int i = 0; i < 4; i++) {", "  if (v[i] < v[4]) {", "    int g = v[i];", "    v[i] = v[m];", "    v[m] = g;", "    m++;", "  }", "}", "int g = v[4];", "v[4] = v[m];", "v[m] = g;"],
      variaveis: ["m", "i", "g"],
      rodar(passo) {
        passo(1, "Quem ficaria no meio, se o vetor estivesse em ordem? O último valor, o 5, será o pivô.", { cria: { v: [6, 3, 8, 2, 5] } });
        passo(2, "O m marca onde vai o próximo valor menor que o pivô.", { muda: { m: 0 } });
        passo(3, "Olha a posição 0.", { muda: { i: 0 }, teste: true });
        passo(4, "6 é menor que 5? Não. Fica onde está.", { le: ["v[0]", "v[4]"], teste: false });
        passo(3, "A posição 1.", { muda: { i: 1 }, teste: true });
        passo(4, "3 é menor que 5? Sim.", { le: ["v[1]", "v[4]"], teste: true });
        passo(5, "Guarda o 3.", { muda: { g: 3 }, le: ["v[1]"] });
        passo(6, "O 6 vai para a posição dele.", { le: ["v[0]"], poe: { "v[1]": 6 } });
        passo(7, "E o 3 vai para a posição m.", { poe: { "v[0]": 3 } });
        passo(8, "Já há um menor na esquerda.", { muda: { m: 1 } });
        passo(3, "A posição 2.", { muda: { i: 2, g: NADA }, teste: true });
        passo(4, "8 é menor que 5? Não.", { le: ["v[2]", "v[4]"], teste: false });
        passo(3, "A posição 3.", { muda: { i: 3 }, teste: true });
        passo(4, "2 é menor que 5? Sim.", { le: ["v[3]", "v[4]"], teste: true });
        passo(5, "Guarda o 2.", { muda: { g: 2 }, le: ["v[3]"] });
        passo(6, "O 6 vai para a posição dele.", { le: ["v[1]"], poe: { "v[3]": 6 } });
        passo(7, "E o 2 vai para a posição m.", { poe: { "v[1]": 2 } });
        passo(8, "São dois menores na esquerda.", { muda: { m: 2 } });
        passo(3, "Acabou. Falta pôr o pivô no lugar.", { muda: { i: 4, g: NADA }, teste: false });
        passo(11, "Guarda o pivô.", { muda: { i: NADA, g: 5 }, le: ["v[4]"] });
        passo(12, "O 8 vai para o fim.", { le: ["v[2]"], poe: { "v[4]": 8 } });
        passo(13, "O 5 fica na posição 2, e dali não sai mais. Para achar o segundo menor, basta procurar na esquerda, e o lado direito é abandonado.", { poe: { "v[2]": 5 } });
      },
    },
    embaralha: {
      titulo: "Embaralhar sem favorecer ninguém",
      codigo: ["int v[4] = {1, 2, 3, 4};", "int s[4] = {0, 1, 0, 2};", "for (int i = 3; i > 0; i--) {", "  int j = s[i];", "  int g = v[i];", "  v[i] = v[j];", "  v[j] = g;", "}"],
      variaveis: ["i", "j", "g"],
      rodar(passo) {
        passo(1, "Quatro cartas, em ordem.", { cria: { v: [1, 2, 3, 4] } });
        passo(2, "Os números sorteados. Para a posição i, o sorteio vai de 0 até i.", { cria: { s: [0, 1, 0, 2] } });
        passo(3, "Começa pela última posição.", { muda: { i: 3 }, teste: true });
        passo(4, "O sorteio deu 2.", { muda: { j: 2 }, le: ["s[3]"] });
        passo(5, "Guarda a carta 4.", { muda: { g: 4 }, le: ["v[3]"] });
        passo(6, "A carta 3 vai para o fim.", { le: ["v[2]"], poe: { "v[3]": 3 } });
        passo(7, "E a 4 vai para a posição 2. A última posição está decidida.", { poe: { "v[2]": 4 } });
        passo(3, "Agora, a posição 2.", { muda: { i: 2, j: NADA, g: NADA }, teste: true });
        passo(4, "O sorteio deu 0.", { muda: { j: 0 }, le: ["s[2]"] });
        passo(5, "Guarda a carta 4.", { muda: { g: 4 }, le: ["v[2]"] });
        passo(6, "A carta 1 vem para cá.", { le: ["v[0]"], poe: { "v[2]": 1 } });
        passo(7, "E a 4 vai para o começo.", { poe: { "v[0]": 4 } });
        passo(3, "A posição 1.", { muda: { i: 1, j: NADA, g: NADA }, teste: true });
        passo(4, "O sorteio deu 1: a própria posição.", { muda: { j: 1 }, le: ["s[1]"] });
        passo(5, "Guarda a carta 2.", { muda: { g: 2 }, le: ["v[1]"] });
        passo(6, "Ela fica onde está.", { poe: { "v[1]": 2 } });
        passo(7, "E volta para o mesmo lugar. Isso também precisa poder acontecer.", { poe: { "v[1]": 2 } });
        passo(3, "A posição 0 não precisa de sorteio: só sobrou uma carta. Foram 4 × 3 × 2 = 24 resultados possíveis, um para cada ordem.", { muda: { i: 0, j: NADA, g: NADA }, teste: false });
      },
    },
    guarda: {
      titulo: "Sortear sem saber quantos virão",
      codigo: ["int v[4] = {11, 12, 13, 14};", "int s[4] = {0, 1, 0, 2};", "int g = 0;", "for (int i = 0; i < 4; i++) {", "  if (s[i] == 0) {", "    g = v[i];", "  }", "}", 'printf("%d\\n", g);'],
      variaveis: ["g", "i"],
      rodar(passo) {
        passo(1, "Os participantes chegam um por um. O programa não sabe quantos são.", { cria: { v: [11, 12, 13, 14] } });
        passo(2, "Os números sorteados. Na chegada i, o sorteio vai de 0 até i.", { cria: { s: [0, 1, 0, 2] } });
        passo(3, "Ainda não há ganhador.", { muda: { g: 0 } });
        passo(4, "Chega o primeiro.", { muda: { i: 0 }, teste: true });
        passo(5, "O sorteio deu 0? Sim. Com um só participante, não podia ser outro número.", { le: ["s[0]"], teste: true });
        passo(6, "O 11 fica guardado.", { muda: { g: 11 }, le: ["v[0]"] });
        passo(4, "Chega o segundo.", { muda: { i: 1 }, teste: true });
        passo(5, "O sorteio deu 0? Não, deu 1. A chance era de 1 em 2.", { le: ["s[1]"], teste: false });
        passo(4, "Chega o terceiro.", { muda: { i: 2 }, teste: true });
        passo(5, "O sorteio deu 0? Sim. A chance era de 1 em 3.", { le: ["s[2]"], teste: true });
        passo(6, "O 13 toma o lugar do 11.", { muda: { g: 13 }, le: ["v[2]"] });
        passo(4, "Chega o quarto.", { muda: { i: 3 }, teste: true });
        passo(5, "O sorteio deu 0? Não. A chance era de 1 em 4.", { le: ["s[3]"], teste: false });
        passo(4, "Não chega mais ninguém.", { muda: { i: 4 }, teste: false });
        passo(9, "O ganhador é o 13. Quem chegou primeiro ganha com chance 1 × 1/2 × 2/3 × 3/4, que dá 1/4. A conta dá 1/4 para todos.", { muda: { i: NADA }, tela: "13\n" });
      },
    },
    resto: {
      titulo: "O resto da divisão favorece alguns",
      codigo: ["int c[3] = {0};", "for (int r = 0; r < 5; r++) {", "  c[r % 3]++;", "}"],
      variaveis: ["r"],
      rodar(passo) {
        passo(1, "Um gerador dá números de 0 a 4, todos com a mesma chance. Queremos sortear entre 3 pessoas, com o resto da divisão por 3.", { cria: { c: [0, 0, 0] } });
        passo(2, "O gerador deu 0.", { muda: { r: 0 }, teste: true });
        passo(3, "O resto é 0: um caso para a pessoa 0.", { poe: { "c[0]": 1 } });
        passo(2, "Se desse 1.", { muda: { r: 1 }, teste: true });
        passo(3, "Um caso para a pessoa 1.", { poe: { "c[1]": 1 } });
        passo(2, "Se desse 2.", { muda: { r: 2 }, teste: true });
        passo(3, "Um caso para a pessoa 2.", { poe: { "c[2]": 1 } });
        passo(2, "Se desse 3.", { muda: { r: 3 }, teste: true });
        passo(3, "O resto volta a 0: mais um caso para a pessoa 0.", { poe: { "c[0]": 2 } });
        passo(2, "Se desse 4.", { muda: { r: 4 }, teste: true });
        passo(3, "Mais um para a pessoa 1.", { poe: { "c[1]": 2 } });
        passo(2, "São 5 casos para 3 pessoas, e a pessoa 2 ficou com menos. O conserto é jogar fora o 3 e o 4, e sortear de novo.", { muda: { r: 5 }, teste: false });
      },
    },
    perde: {
      titulo: "Erro: empurrar a fila pela ponta errada",
      codigo: ["int f[4] = {9, 7, 4, 0};", "for (int i = 1; i < 3; i++) {", "  f[i + 1] = f[i];", "}", "f[1] = 8;"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "O 8 precisa entrar no lugar 1. O 7 e o 4 vão andar uma casa.", { cria: { f: [9, 7, 4, 0] } });
        passo(2, "Começa pelo 7.", { muda: { i: 1 }, teste: true });
        passo(3, "O 7 anda, e cai por cima do 4.", { le: ["f[1]"], poe: { "f[2]": 7 } });
        passo(2, "Agora, o lugar 2.", { muda: { i: 2 }, teste: true });
        passo(3, "Ali já não está o 4. O que anda é uma cópia do 7.", { le: ["f[2]"], poe: { "f[3]": 7 } });
        passo(2, "Fim do laço.", { muda: { i: 3 }, teste: false });
        passo(5, "O 8 entra, mas o 4 sumiu. Comece pela ponta livre: `for (int i = 2; i > 0; i--)`.", { muda: { i: NADA }, poe: { "f[1]": 8 }, falha: "o 4 sumiu da fila, e o 7 aparece duas vezes", errada: "f[3]" });
      },
    },
    empate: {
      titulo: "Erro: quem chega depois passa na frente",
      codigo: ["typedef struct {", "  char n;", "  int p;", "} Par;", "Par f[3] = {{'A', 9}, {'B', 5}};", "Par x = {'C', 5};", "int i = 2;", "while (i > 0 && f[i-1].p <= x.p) {", "  f[i] = f[i - 1];", "  i--;", "}", "f[i] = x;"],
      variaveis: ["i"],
      rodar(passo) {
        passo(5, "O mesmo placar.", { cria: { f: [{ n: "A", p: 9 }, { n: "B", p: 5 }, { n: "\\0", p: 0 }] } });
        passo(6, "Chega o jogador C, com 5 pontos: um empate com o B.", { cria: { x: { n: "C", p: 5 } } });
        passo(7, "Começa pelo lugar livre.", { muda: { i: 2 } });
        passo(8, "O B tem 5 ou menos? Sim, por causa do `<=`.", { le: ["f[1].p", "x.p"], teste: true });
        passo(9, "A ficha do B anda.", { le: ["f[1].n", "f[1].p"], poe: { "f[2].n": "B", "f[2].p": 5 } });
        passo(10, "O lugar em vista passa a ser o 1.", { muda: { i: 1 } });
        passo(8, "O A tem 5 ou menos? Não.", { le: ["f[0].p", "x.p"], teste: false });
        passo(12, "O C ficou na frente do B, que chegou antes. Troque o `<=` por `<`.", { le: ["x.n", "x.p"], poe: { "f[1].n": "C", "f[1].p": 5 }, falha: "no empate, quem chegou antes deveria ficar na frente", errada: "f[1].n" });
      },
    },
    fica: {
      titulo: "Erro: a carta que nunca fica no lugar",
      codigo: ["int v[2] = {1, 2};", "for (int i = 1; i > 0; i--) {", "  int j = 7 % i;", "  int g = v[i];", "  v[i] = v[j];", "  v[j] = g;", "}", 'printf("%d %d\\n", v[0], v[1]);'],
      variaveis: ["i", "j", "g"],
      rodar(passo) {
        passo(1, "Duas cartas. Há duas ordens possíveis, e cada uma deveria sair em metade das vezes.", { cria: { v: [1, 2] } });
        passo(2, "A posição 1.", { muda: { i: 1 }, teste: true });
        passo(3, "O número sorteado foi 7. O resto da divisão por 1 é 0, e seria 0 com qualquer outro número.", { muda: { j: 0 } });
        passo(4, "Guarda a carta 2.", { muda: { g: 2 }, le: ["v[1]"] });
        passo(5, "A carta 1 vai para o fim.", { le: ["v[0]"], poe: { "v[1]": 1 } });
        passo(6, "E a 2, para o começo.", { poe: { "v[0]": 2 } });
        passo(2, "Fim do laço.", { muda: { i: 0, j: NADA, g: NADA }, teste: false });
        passo(8, "As cartas sempre trocam de lugar. Use `7 % (i + 1)`: o sorteio precisa incluir a própria posição.", { muda: { i: NADA }, le: ["v[0]", "v[1]"], tela: "2 1\n", falha: "a ordem 1 2 nunca pode sair", errada: "tela" });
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
