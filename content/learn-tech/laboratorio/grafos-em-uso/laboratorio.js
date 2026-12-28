// Mostra cada fila, cada grupo e cada casa, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    espera: {
      titulo: "Quantas tarefas cada uma espera",
      codigo: ["int a[3] = {1, 1, 2};", "int b[3] = {2, 3, 3};", "int falta[4] = {0};", "for (int i = 0; i < 3; i++) {", "  falta[b[i]]++;", "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "Cada regra é uma seta: a tarefa de `a` vem antes da tarefa de `b`.", { cria: { a: [1, 1, 2] } });
        passo(2, "As setas são 1 → 2, 1 → 3 e 2 → 3.", { cria: { b: [2, 3, 3] } });
        passo(3, "Quantas setas chegam em cada tarefa. O lugar 0 não é usado.", { cria: { falta: [0, 0, 0, 0] } });
        passo(4, "A primeira seta.", { muda: { i: 0 }, teste: true });
        passo(5, "Ela chega na tarefa 2.", { le: ["b[0]"], poe: { "falta[2]": 1 } });
        passo(4, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(5, "Chega na 3.", { le: ["b[1]"], poe: { "falta[3]": 1 } });
        passo(4, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(5, "Também chega na 3.", { le: ["b[2]"], poe: { "falta[3]": 2 } });
        passo(4, "Fim: a 1 não espera ninguém, a 2 espera uma, e a 3 espera duas.", { muda: { i: 3 }, teste: false });
      },
    },
    ordem: {
      titulo: "Pôr as tarefas em ordem",
      codigo: ["int a[3] = {1, 1, 2};", "int b[3] = {2, 3, 3};", "int falta[4] = {0, 0, 1, 2};", "int f[3] = {1, 0, 0};", "int ini = 0, fim = 1;", "while (ini < fim) {", "  int t = f[ini];", "  ini++;", "  for (int i = 0; i < 3; i++) {", "    if (a[i] == t) {", "      falta[b[i]]--;", "      if (falta[b[i]] == 0) {", "        f[fim] = b[i];", "        fim++;", "      }", "    }", "  }", "}"],
      variaveis: ["ini", "fim", "t", "i"],
      rodar(passo) {
        passo(1, "As mesmas setas: de onde saem.", { cria: { a: [1, 1, 2] } });
        passo(2, "E aonde chegam.", { cria: { b: [2, 3, 3] } });
        passo(3, "Quantas cada tarefa espera, já contadas.", { cria: { falta: [0, 0, 1, 2] } });
        passo(4, "A fila começa com a tarefa 1, que não espera ninguém.", { cria: { f: [1, 0, 0] } });
        passo(5, "`ini` é quem sai, e `fim` é o próximo lugar vago.", { muda: { ini: 0, fim: 1 } });
        passo(6, "Há alguém na fila.", { teste: true });
        passo(7, "Sai a tarefa 1. Ela está feita.", { muda: { t: 1 }, le: ["f[0]"] });
        passo(8, "A frente da fila anda.", { muda: { ini: 1 } });
        passo(9, "A primeira seta.", { muda: { i: 0 }, teste: true });
        passo(10, "Ela sai da tarefa 1? Sim.", { le: ["a[0]"], teste: true });
        passo(11, "A tarefa 2 espera uma a menos.", { le: ["b[0]"], poe: { "falta[2]": 0 } });
        passo(12, "A 2 não espera mais ninguém? Sim, está livre.", { le: ["b[0]", "falta[2]"], teste: true });
        passo(13, "A 2 entra na fila.", { le: ["b[0]"], poe: { "f[1]": 2 } });
        passo(14, "O fim da fila anda.", { muda: { fim: 2 } });
        passo(9, "A segunda seta.", { muda: { i: 1 }, teste: true });
        passo(10, "Sai da 1? Sim.", { le: ["a[1]"], teste: true });
        passo(11, "A 3 espera uma a menos.", { le: ["b[1]"], poe: { "falta[3]": 1 } });
        passo(12, "A 3 está livre? Não, ainda falta uma.", { le: ["b[1]", "falta[3]"], teste: false });
        passo(9, "A terceira seta.", { muda: { i: 2 }, teste: true });
        passo(10, "Sai da 1? Não.", { le: ["a[2]"], teste: false });
        passo(9, "Acabaram as setas.", { muda: { i: 3 }, teste: false });
        passo(6, "Há alguém na fila.", { muda: { t: NADA, i: NADA }, teste: true });
        passo(7, "Sai a 2.", { muda: { t: 2 }, le: ["f[1]"] });
        passo(8, "A frente anda.", { muda: { ini: 2 } });
        passo(9, "De novo, da primeira seta.", { muda: { i: 0 }, teste: true });
        passo(10, "Sai da 2? Não.", { le: ["a[0]"], teste: false });
        passo(9, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(10, "Sai da 2? Não.", { le: ["a[1]"], teste: false });
        passo(9, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(10, "Sai da 2? Sim.", { le: ["a[2]"], teste: true });
        passo(11, "A 3 não espera mais nada.", { le: ["b[2]"], poe: { "falta[3]": 0 } });
        passo(12, "A 3 está livre? Sim.", { le: ["b[2]", "falta[3]"], teste: true });
        passo(13, "Entra na fila.", { le: ["b[2]"], poe: { "f[2]": 3 } });
        passo(14, "O fim anda.", { muda: { fim: 3 } });
        passo(9, "Acabaram as setas.", { muda: { i: 3 }, teste: false });
        passo(6, "Há alguém na fila.", { muda: { t: NADA, i: NADA }, teste: true });
        passo(7, "Sai a 3.", { muda: { t: 3 }, le: ["f[2]"] });
        passo(8, "A frente anda.", { muda: { ini: 3 } });
        passo(9, "A primeira seta.", { muda: { i: 0 }, teste: true });
        passo(10, "Sai da 3? Não.", { le: ["a[0]"], teste: false });
        passo(9, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(10, "Sai da 3? Não.", { le: ["a[1]"], teste: false });
        passo(9, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(10, "Sai da 3? Não.", { le: ["a[2]"], teste: false });
        passo(9, "Acabaram as setas.", { muda: { i: 3 }, teste: false });
        passo(6, "A fila esvaziou. A ordem é 1, 2, 3, e as três saíram: não há ciclo.", { muda: { t: NADA, i: NADA }, teste: false });
      },
    },
    vai: {
      titulo: "Até onde se chega por mão única",
      codigo: ["int de[3] = {2, 1, 4};", "int para[3] = {3, 2, 1};", "int visto[5] = {0, 1, 0, 0, 0};", "int mudou = 1;", "while (mudou == 1) {", "  mudou = 0;", "  for (int i = 0; i < 3; i++) {", "    int d = de[i], p = para[i];", "    if (visto[d] > visto[p]) {", "      visto[p] = 1;", "      mudou = 1;", "    }", "  }", "}"],
      variaveis: ["mudou", "i"],
      rodar(passo) {
        passo(1, "Ruas de mão única: de onde saem.", { cria: { de: [2, 1, 4] } });
        passo(2, "E aonde chegam. São 2 → 3, 1 → 2 e 4 → 1.", { cria: { para: [3, 2, 1] } });
        passo(3, "Estamos na esquina 1. O 1 marca quem já foi visto.", { cria: { visto: [0, 1, 0, 0, 0] } });
        passo(4, "`mudou` diz se vale a pena olhar as ruas outra vez.", { muda: { mudou: 1 } });
        passo(5, "Vale.", { teste: true });
        passo(6, "Até agora, nada mudou nesta passada.", { muda: { mudou: 0 } });
        passo(7, "A primeira rua.", { muda: { i: 0 }, teste: true });
        passo(8, "Vai da 2 para a 3.", { le: ["de[0]", "para[0]"] });
        passo(9, "A saída foi vista, e a chegada, não? Não: ninguém chegou à 2 ainda.", { le: ["visto[2]", "visto[3]"], teste: false });
        passo(7, "A segunda rua.", { muda: { i: 1 }, teste: true });
        passo(8, "Vai da 1 para a 2.", { le: ["de[1]", "para[1]"] });
        passo(9, "Dá para usar esta rua? Sim.", { le: ["visto[1]", "visto[2]"], teste: true });
        passo(10, "A 2 foi vista.", { poe: { "visto[2]": 1 } });
        passo(11, "Algo mudou.", { muda: { mudou: 1 } });
        passo(7, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(8, "Vai da 4 para a 1.", { le: ["de[2]", "para[2]"] });
        passo(9, "Dá para usar? Não: ninguém chegou à 4.", { le: ["visto[1]", "visto[4]"], teste: false });
        passo(7, "Fim da passada.", { muda: { i: 3 }, teste: false });
        passo(5, "Houve mudança. Vamos olhar de novo.", { muda: { i: NADA }, teste: true });
        passo(6, "Nada mudou nesta passada.", { muda: { mudou: 0 } });
        passo(7, "A primeira rua, outra vez.", { muda: { i: 0 }, teste: true });
        passo(8, "Da 2 para a 3.", { le: ["de[0]", "para[0]"] });
        passo(9, "Agora dá? Sim, a 2 já foi vista.", { le: ["visto[2]", "visto[3]"], teste: true });
        passo(10, "A 3 foi vista.", { poe: { "visto[3]": 1 } });
        passo(11, "Algo mudou.", { muda: { mudou: 1 } });
        passo(7, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(8, "Da 1 para a 2.", { le: ["de[1]", "para[1]"] });
        passo(9, "Há novidade? Não, a 2 já foi vista.", { le: ["visto[1]", "visto[2]"], teste: false });
        passo(7, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(8, "Da 4 para a 1.", { le: ["de[2]", "para[2]"] });
        passo(9, "Dá para usar? Não.", { le: ["visto[1]", "visto[4]"], teste: false });
        passo(7, "Fim da passada.", { muda: { i: 3 }, teste: false });
        passo(5, "Houve mudança. Mais uma vez.", { muda: { i: NADA }, teste: true });
        passo(6, "Nada mudou nesta passada.", { muda: { mudou: 0 } });
        passo(7, "A primeira.", { muda: { i: 0 }, teste: true });
        passo(8, "Da 2 para a 3.", { le: ["de[0]", "para[0]"] });
        passo(9, "Há novidade? Não.", { le: ["visto[2]", "visto[3]"], teste: false });
        passo(7, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(8, "Da 1 para a 2.", { le: ["de[1]", "para[1]"] });
        passo(9, "Há novidade? Não.", { le: ["visto[1]", "visto[2]"], teste: false });
        passo(7, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(8, "Da 4 para a 1.", { le: ["de[2]", "para[2]"] });
        passo(9, "Dá para usar? Não.", { le: ["visto[1]", "visto[4]"], teste: false });
        passo(7, "Fim da passada.", { muda: { i: 3 }, teste: false });
        passo(5, "Nada mudou, e acabou. Da 1 não se chega à 4, embora a 4 chegue à 1: na mão única, ir e voltar são perguntas diferentes.", { muda: { i: NADA }, teste: false });
      },
    },
    raiz: {
      titulo: "Subir até quem representa o grupo",
      codigo: ["int pai[5] = {0, 1, 1, 2, 4};", "int x = 3;", "while (pai[x] != x) {", "  x = pai[x];", "}", 'printf("%d\\n", x);'],
      variaveis: ["x"],
      rodar(passo) {
        passo(1, "Cada pessoa aponta para alguém do grupo. Quem aponta para si mesmo representa o grupo.", { cria: { pai: [0, 1, 1, 2, 4] } });
        passo(2, "Quem representa o grupo da pessoa 3?", { muda: { x: 3 } });
        passo(3, "A 3 aponta para a 2, e não para si.", { le: ["pai[3]"], teste: true });
        passo(4, "Sobe para a 2.", { muda: { x: 2 }, le: ["pai[3]"] });
        passo(3, "A 2 aponta para a 1.", { le: ["pai[2]"], teste: true });
        passo(4, "Sobe para a 1.", { muda: { x: 1 }, le: ["pai[2]"] });
        passo(3, "A 1 aponta para si mesma. Chegou.", { le: ["pai[1]"], teste: false });
        passo(6, "A 1 representa o grupo de 1, 2 e 3. A 4 está sozinha.", { tela: "1\n" });
      },
    },
    junta: {
      titulo: "Juntar dois grupos com uma seta",
      codigo: ["int pai[5] = {0, 1, 1, 3, 3};", "int x = 2, y = 4;", "while (pai[x] != x) {", "  x = pai[x];", "}", "while (pai[y] != y) {", "  y = pai[y];", "}", "if (x != y) {", "  pai[y] = x;", "}"],
      variaveis: ["x", "y"],
      rodar(passo) {
        passo(1, "Dois grupos: 1 e 2, com a 1 na frente, e 3 e 4, com a 3.", { cria: { pai: [0, 1, 1, 3, 3] } });
        passo(2, "A 2 e a 4 viraram amigas. Os dois grupos vão virar um.", { muda: { x: 2, y: 4 } });
        passo(3, "A 2 não representa o grupo dela.", { le: ["pai[2]"], teste: true });
        passo(4, "Sobe para a 1.", { muda: { x: 1 }, le: ["pai[2]"] });
        passo(3, "A 1 representa o grupo.", { le: ["pai[1]"], teste: false });
        passo(6, "A 4 não representa o dela.", { le: ["pai[4]"], teste: true });
        passo(7, "Sobe para a 3.", { muda: { y: 3 }, le: ["pai[4]"] });
        passo(6, "A 3 representa.", { le: ["pai[3]"], teste: false });
        passo(9, "São grupos diferentes? Sim.", { teste: true });
        passo(10, "Basta uma seta: a 3 passa a apontar para a 1. A 4 vem junto, porque aponta para a 3.", { poe: { "pai[3]": 1 } });
      },
    },
    cabos: {
      titulo: "Do cabo mais barato ao mais caro",
      codigo: ["int a[3] = {2, 1, 1};", "int b[3] = {3, 3, 2};", "int custo[3] = {1, 2, 4};", "int g[4] = {0, 1, 2, 3};", "int total = 0;", "for (int i = 0; i < 3; i++) {", "  int x = g[a[i]], y = g[b[i]];", "  if (x != y) {", "    total += custo[i];", "    for (int k = 1; k < 4; k++) {", "      if (g[k] == y) {", "        g[k] = x;", "      }", "    }", "  }", "}"],
      variaveis: ["total", "i", "x", "y"],
      rodar(passo) {
        passo(1, "Três cabos possíveis entre os pontos 1, 2 e 3, do mais barato para o mais caro.", { cria: { a: [2, 1, 1] } });
        passo(2, "Eles ligam 2 e 3, 1 e 3, e 1 e 2.", { cria: { b: [3, 3, 2] } });
        passo(3, "O preço de cada um.", { cria: { custo: [1, 2, 4] } });
        passo(4, "O grupo de cada ponto. No começo, cada um está sozinho.", { cria: { g: [0, 1, 2, 3] } });
        passo(5, "Nada foi gasto.", { muda: { total: 0 } });
        passo(6, "O cabo mais barato.", { muda: { i: 0 }, teste: true });
        passo(7, "Ele liga os grupos 2 e 3.", { muda: { x: 2, y: 3 }, le: ["a[0]", "b[0]", "g[2]", "g[3]"] });
        passo(8, "São diferentes? Sim, o cabo é útil.", { teste: true });
        passo(9, "Compra por 1.", { muda: { total: 1 }, le: ["custo[0]"] });
        passo(10, "Agora os dois grupos viram um só. O ponto 1.", { teste: true });
        passo(11, "É do grupo 3? Não.", { le: ["g[1]"], teste: false });
        passo(10, "O ponto 2.", { teste: true });
        passo(11, "É do grupo 3? Não.", { le: ["g[2]"], teste: false });
        passo(10, "O ponto 3.", { teste: true });
        passo(11, "É do grupo 3? Sim.", { le: ["g[3]"], teste: true });
        passo(12, "Passa para o grupo 2.", { poe: { "g[3]": 2 } });
        passo(10, "Todos os pontos foram olhados.", { teste: false });
        passo(6, "O segundo cabo.", { muda: { i: 1, x: NADA, y: NADA }, teste: true });
        passo(7, "Ele liga os grupos 1 e 2.", { muda: { x: 1, y: 2 }, le: ["a[1]", "b[1]", "g[1]", "g[3]"] });
        passo(8, "São diferentes? Sim.", { teste: true });
        passo(9, "Compra por 2. O total é 3.", { muda: { total: 3 }, le: ["custo[1]"] });
        passo(10, "O ponto 1.", { teste: true });
        passo(11, "É do grupo 2? Não.", { le: ["g[1]"], teste: false });
        passo(10, "O ponto 2.", { teste: true });
        passo(11, "É do grupo 2? Sim.", { le: ["g[2]"], teste: true });
        passo(12, "Passa para o grupo 1.", { poe: { "g[2]": 1 } });
        passo(10, "O ponto 3.", { teste: true });
        passo(11, "É do grupo 2? Sim.", { le: ["g[3]"], teste: true });
        passo(12, "Passa para o grupo 1.", { poe: { "g[3]": 1 } });
        passo(10, "Todos olhados.", { teste: false });
        passo(6, "O cabo mais caro.", { muda: { i: 2, x: NADA, y: NADA }, teste: true });
        passo(7, "As duas pontas já estão no grupo 1.", { muda: { x: 1, y: 1 }, le: ["a[2]", "b[2]", "g[1]", "g[2]"] });
        passo(8, "São diferentes? Não. Este cabo só fecharia um ciclo.", { teste: false });
        passo(6, "Os três pontos estão ligados por 3, com dois cabos.", { muda: { i: 3, x: NADA, y: NADA }, teste: false });
      },
    },
    vizinhos: {
      titulo: "Os quatro lados de uma casa",
      codigo: ["int p[2][2] = {{0, -1}, {-1, 9}};", "int dl[4] = {-1, 0, 1, 0};", "int dc[4] = {0, 1, 0, -1};", "for (int d = 0; d < 4; d++) {", "  int l = 0 + dl[d];", "  int c = 0 + dc[d];", "  if (l >= 0 && c >= 0) {", "    if (p[l][c] == -1) {", "      p[l][c] = p[0][0] + 1;", "    }", "  }", "}"],
      variaveis: ["d", "l", "c"],
      rodar(passo) {
        passo(1, "Um labirinto de 2 por 2. O 0 é onde estamos, −1 é casa não visitada, e 9 é parede.", { cria: { p: [[0, "−1"], ["−1", 9]] } });
        passo(2, "Quanto a linha muda em cada direção: cima, direita, baixo e esquerda.", { cria: { dl: ["−1", 0, 1, 0] } });
        passo(3, "Quanto a coluna muda.", { cria: { dc: [0, 1, 0, "−1"] } });
        passo(4, "Para cima.", { muda: { d: 0 }, teste: true });
        passo(5, "Da linha 0, vai para a −1.", { muda: { l: "−1" }, le: ["dl[0]"] });
        passo(6, "A coluna não muda.", { muda: { c: 0 }, le: ["dc[0]"] });
        passo(7, "A casa existe? Não. Nem olhamos o que há nela.", { teste: false });
        passo(4, "Para a direita.", { muda: { d: 1, l: NADA, c: NADA }, teste: true });
        passo(5, "A linha não muda.", { muda: { l: 0 }, le: ["dl[1]"] });
        passo(6, "Vai para a coluna 1.", { muda: { c: 1 }, le: ["dc[1]"] });
        passo(7, "A casa existe? Sim.", { teste: true });
        passo(8, "Ainda não foi visitada? Sim, pode entrar.", { le: ["p[0][1]"], teste: true });
        passo(9, "Fica a um passo do começo.", { le: ["p[0][0]"], poe: { "p[0][1]": 1 } });
        passo(4, "Para baixo.", { muda: { d: 2, l: NADA, c: NADA }, teste: true });
        passo(5, "Vai para a linha 1.", { muda: { l: 1 }, le: ["dl[2]"] });
        passo(6, "A coluna não muda.", { muda: { c: 0 }, le: ["dc[2]"] });
        passo(7, "A casa existe? Sim.", { teste: true });
        passo(8, "Ainda não foi visitada? Sim.", { le: ["p[1][0]"], teste: true });
        passo(9, "Também fica a um passo.", { le: ["p[0][0]"], poe: { "p[1][0]": 1 } });
        passo(4, "Para a esquerda.", { muda: { d: 3, l: NADA, c: NADA }, teste: true });
        passo(5, "A linha não muda.", { muda: { l: 0 }, le: ["dl[3]"] });
        passo(6, "Vai para a coluna −1.", { muda: { c: "−1" }, le: ["dc[3]"] });
        passo(7, "A casa existe? Não.", { teste: false });
        passo(4, "As quatro direções foram olhadas. No programa, as casas novas entram na fila, e cada uma repete isto.", { muda: { d: 4, l: NADA, c: NADA }, teste: false });
      },
    },
    parte: {
      titulo: "Erro: puxar só uma pessoa do grupo",
      codigo: ["int pai[5] = {0, 1, 1, 3, 3};", "int x = 1, y = 4;", "pai[y] = x;", "while (pai[y] != y) {", "  y = pai[y];", "}", 'printf("%d %d\\n", y, pai[3]);'],
      variaveis: ["x", "y"],
      rodar(passo) {
        passo(1, "Dois grupos: 1 e 2, com a 1 na frente, e 3 e 4, com a 3.", { cria: { pai: [0, 1, 1, 3, 3] } });
        passo(2, "A 1 e a 4 viraram amigas.", { muda: { x: 1, y: 4 } });
        passo(3, "O programa puxou só a 4.", { poe: { "pai[4]": 1 } });
        passo(4, "Quem representa a 4? Ela aponta para a 1.", { le: ["pai[4]"], teste: true });
        passo(5, "Sobe para a 1.", { muda: { y: 1 }, le: ["pai[4]"] });
        passo(4, "A 1 representa o grupo.", { le: ["pai[1]"], teste: false });
        passo(7, "A 4 foi para o grupo da 1, mas a 3 ficou para trás. Suba até quem representa cada grupo e mude a seta dele: `pai[3] = 1`.", { le: ["pai[3]"], tela: "1 3\n", falha: "a 3 e a 4 eram do mesmo grupo, e agora estão separadas", errada: "tela" });
      },
    },
    ciclo: {
      titulo: "Erro: esquecer que pode haver ciclo",
      codigo: ["int falta[4] = {0, 0, 1, 1};", "int f[3] = {0};", "int fim = 0;", "for (int t = 1; t <= 3; t++) {", "  if (falta[t] == 0) {", "    f[fim] = t;", "    fim++;", "  }", "}", 'printf("prontas: %d\\n", fim);'],
      variaveis: ["fim", "t"],
      rodar(passo) {
        passo(1, "A tarefa 2 espera a 3, e a 3 espera a 2.", { cria: { falta: [0, 0, 1, 1] } });
        passo(2, "A fila.", { cria: { f: [0, 0, 0] } });
        passo(3, "Ninguém entrou ainda.", { muda: { fim: 0 } });
        passo(4, "A tarefa 1.", { muda: { t: 1 }, teste: true });
        passo(5, "Está livre? Sim.", { le: ["falta[1]"], teste: true });
        passo(6, "Entra na fila.", { poe: { "f[0]": 1 } });
        passo(7, "O fim anda.", { muda: { fim: 1 } });
        passo(4, "A tarefa 2.", { muda: { t: 2 }, teste: true });
        passo(5, "Está livre? Não.", { le: ["falta[2]"], teste: false });
        passo(4, "A tarefa 3.", { muda: { t: 3 }, teste: true });
        passo(5, "Está livre? Não.", { le: ["falta[3]"], teste: false });
        passo(4, "Acabaram as tarefas. A 1 não libera ninguém.", { muda: { t: 4 }, teste: false });
        passo(10, "Faltou avisar que a 2 e a 3 nunca vão sair. Se `fim` for menor que a quantidade de tarefas, há um ciclo.", { muda: { t: NADA }, tela: "prontas: 1\n", falha: "duas tarefas ficaram de fora, sem nenhum aviso", errada: "tela" });
      },
    },
    fora: {
      titulo: "Erro: olhar a casa sem ver se existe",
      codigo: ["int p[2][2] = {{0, -1}, {-1, 9}};", "int l = 0, c = 0;", "l--;", "if (p[l][c] == -1 && l >= 0) {", "  p[l][c] = 1;", "}"],
      variaveis: ["l", "c"],
      rodar(passo) {
        passo(1, "O mesmo labirinto. Estamos na casa da linha 0 e da coluna 0.", { cria: { p: [[0, "−1"], ["−1", 9]] } });
        passo(2, "A posição.", { muda: { l: 0, c: 0 } });
        passo(3, "Vamos para cima: a linha passa a −1.", { muda: { l: "−1" } });
        passo(4, "O programa leu `p[-1][0]`, que não existe. Troque a ordem: com `l >= 0` primeiro, o `&&` nem olha o segundo teste.", { falha: "a linha −1 não existe", errada: "l" });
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
