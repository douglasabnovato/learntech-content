// Mostra cada contagem e cada passada, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    conta: {
      titulo: "Contar em vez de comparar",
      codigo: ["int v[4] = {2, 0, 2, 1};", "int c[3] = {0};", "for (int i = 0; i < 4; i++) {", "  c[v[i]]++;", "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "Quatro notas, de 0 a 2.", { cria: { v: [2, 0, 2, 1] } });
        passo(2, "Um contador para cada nota possível.", { cria: { c: [0, 0, 0] } });
        passo(3, "A primeira nota.", { muda: { i: 0 }, teste: true });
        passo(4, "É um 2: o contador 2 aumenta. A nota virou posição do vetor.", { le: ["v[0]"], poe: { "c[2]": 1 } });
        passo(3, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(4, "É um 0: o contador 0 aumenta.", { le: ["v[1]"], poe: { "c[0]": 1 } });
        passo(3, "A terceira.", { muda: { i: 2 }, teste: true });
        passo(4, "Outro 2.", { le: ["v[2]"], poe: { "c[2]": 2 } });
        passo(3, "A quarta.", { muda: { i: 3 }, teste: true });
        passo(4, "É um 1.", { le: ["v[3]"], poe: { "c[1]": 1 } });
        passo(3, "Fim. Há um 0, um 1 e dois 2. Nenhuma nota foi comparada com outra.", { muda: { i: 4 }, teste: false });
      },
    },
    escreve: {
      titulo: "Da contagem para a ordem",
      codigo: ["int c[3] = {1, 1, 2};", "int v[4] = {0};", "int k = 0;", "for (int x = 0; x < 3; x++) {", "  for (int j = 0; j < c[x]; j++) {", "    v[k] = x;", "    k++;", "  }", "}"],
      variaveis: ["k", "x", "j"],
      rodar(passo) {
        passo(1, "A contagem: um 0, um 1 e dois 2.", { cria: { c: [1, 1, 2] } });
        passo(2, "O vetor que vai receber as notas em ordem.", { cria: { v: [0, 0, 0, 0] } });
        passo(3, "A próxima posição livre.", { muda: { k: 0 } });
        passo(4, "Começa pela menor nota, o 0.", { muda: { x: 0 }, teste: true });
        passo(5, "Há um 0 para escrever.", { muda: { j: 0 }, le: ["c[0]"], teste: true });
        passo(6, "Escreve o 0.", { poe: { "v[0]": 0 } });
        passo(7, "Avança a posição livre.", { muda: { k: 1 } });
        passo(5, "Não há mais nenhum.", { muda: { j: 1 }, le: ["c[0]"], teste: false });
        passo(4, "Agora, a nota 1.", { muda: { x: 1, j: NADA }, teste: true });
        passo(5, "Há um.", { muda: { j: 0 }, le: ["c[1]"], teste: true });
        passo(6, "Escreve o 1.", { poe: { "v[1]": 1 } });
        passo(7, "Avança.", { muda: { k: 2 } });
        passo(5, "Não há mais.", { muda: { j: 1 }, le: ["c[1]"], teste: false });
        passo(4, "A nota 2.", { muda: { x: 2, j: NADA }, teste: true });
        passo(5, "Há dois. Este é o primeiro.", { muda: { j: 0 }, le: ["c[2]"], teste: true });
        passo(6, "Escreve o 2.", { poe: { "v[2]": 2 } });
        passo(7, "Avança.", { muda: { k: 3 } });
        passo(5, "Falta mais um.", { muda: { j: 1 }, le: ["c[2]"], teste: true });
        passo(6, "Escreve o outro 2.", { poe: { "v[3]": 2 } });
        passo(7, "Avança.", { muda: { k: 4 } });
        passo(5, "Acabaram.", { muda: { j: 2 }, le: ["c[2]"], teste: false });
        passo(4, "Fim: 0, 1, 2, 2. Serve para números soltos. Se cada nota tem um nome, é preciso levar a ficha junto.", { muda: { x: 3, j: NADA }, teste: false });
      },
    },
    comeco: {
      titulo: "Onde cada valor começa",
      codigo: ["int c[4] = {1, 3, 0, 2};", "int p[4] = {0};", "for (int x = 1; x < 4; x++) {", "  p[x] = p[x - 1] + c[x - 1];", "}"],
      variaveis: ["x"],
      rodar(passo) {
        passo(1, "A contagem: um 0, três 1, nenhum 2 e dois 3.", { cria: { c: [1, 3, 0, 2] } });
        passo(2, "Aqui vai a posição em que cada valor começa. O 0 começa na posição 0.", { cria: { p: [0, 0, 0, 0] } });
        passo(3, "Onde começa o 1?", { muda: { x: 1 }, teste: true });
        passo(4, "Onde o 0 começa, mais a quantidade de 0: 0 + 1.", { le: ["c[0]", "p[0]"], poe: { "p[1]": 1 } });
        passo(3, "Onde começa o 2?", { muda: { x: 2 }, teste: true });
        passo(4, "Depois dos três 1: 1 + 3.", { le: ["c[1]", "p[1]"], poe: { "p[2]": 4 } });
        passo(3, "Onde começa o 3?", { muda: { x: 3 }, teste: true });
        passo(4, "No mesmo lugar do 2, porque não há nenhum 2: 4 + 0.", { le: ["c[2]", "p[2]"], poe: { "p[3]": 4 } });
        passo(3, "Fim. O 0 vai para a posição 0, os 1 vão da 1 à 3, e os 3 começam na 4.", { muda: { x: 4 }, teste: false });
      },
    },
    turma: {
      titulo: "Ordenar fichas sem trocar os iguais",
      codigo: ["typedef struct {", "  char n;", "  int p;", "} Par;", "Par f[3] = {", "  {'A', 1}, {'B', 0}, {'C', 1}", "};", "Par s[3] = {0};", "int p[2] = {0, 1};", "for (int i = 0; i < 3; i++) {", "  int n = f[i].p;", "  s[p[n]] = f[i];", "  p[n]++;", "}"],
      variaveis: ["i", "n"],
      rodar(passo) {
        passo(5, "Três fichas: a letra do aluno e os pontos. O A e o C empatam, e o A veio antes.", { cria: { f: [{ n: "A", p: 1 }, { n: "B", p: 0 }, { n: "C", p: 1 }] } });
        passo(8, "O vetor que recebe as fichas em ordem.", { cria: { s: [{ n: "\\0", p: 0 }, { n: "\\0", p: 0 }, { n: "\\0", p: 0 }] } });
        passo(9, "Onde cada valor começa: os pontos 0, na posição 0, e os pontos 1, na posição 1.", { cria: { p: [0, 1] } });
        passo(10, "A primeira ficha.", { muda: { i: 0 }, teste: true });
        passo(11, "O A tem 1 ponto.", { muda: { n: 1 }, le: ["f[0].p"] });
        passo(12, "Vai para a posição 1. A ficha inteira é copiada.", { le: ["f[0].n", "f[0].p", "p[1]"], poe: { "s[1].n": "A", "s[1].p": 1 } });
        passo(13, "A próxima ficha com 1 ponto vai para a posição 2.", { poe: { "p[1]": 2 } });
        passo(10, "A segunda ficha.", { muda: { i: 1, n: NADA }, teste: true });
        passo(11, "O B tem 0 pontos.", { muda: { n: 0 }, le: ["f[1].p"] });
        passo(12, "Vai para a posição 0.", { le: ["f[1].n", "f[1].p", "p[0]"], poe: { "s[0].n": "B", "s[0].p": 0 } });
        passo(13, "A posição do 0 também anda.", { poe: { "p[0]": 1 } });
        passo(10, "A terceira ficha.", { muda: { i: 2, n: NADA }, teste: true });
        passo(11, "O C tem 1 ponto.", { muda: { n: 1 }, le: ["f[2].p"] });
        passo(12, "Vai para a posição 2, logo depois do A.", { le: ["f[2].n", "f[2].p", "p[1]"], poe: { "s[2].n": "C", "s[2].p": 1 } });
        passo(13, "Anda de novo.", { poe: { "p[1]": 3 } });
        passo(10, "Fim: B, A e C. No empate, quem chegou antes ficou na frente. Uma ordenação assim se chama estável.", { muda: { i: 3, n: NADA }, teste: false });
      },
    },
    digitos: {
      titulo: "Separar os algarismos",
      codigo: ["int x = 472;", "while (x > 0) {", '  printf("%d\\n", x % 10);', "  x /= 10;", "}"],
      variaveis: ["x"],
      rodar(passo) {
        passo(1, "Um número de três algarismos.", { muda: { x: 472 } });
        passo(2, "Ainda há algarismos? Sim.", { teste: true });
        passo(3, "O resto da divisão por 10 é a unidade.", { tela: "2\n" });
        passo(4, "A divisão por 10 joga a unidade fora.", { muda: { x: 47 } });
        passo(2, "Ainda há? Sim.", { teste: true });
        passo(3, "Sai o 7, que era a dezena.", { tela: "7\n" });
        passo(4, "Sobra o 4.", { muda: { x: 4 } });
        passo(2, "Ainda há? Sim.", { teste: true });
        passo(3, "Sai o 4.", { tela: "4\n" });
        passo(4, "Não sobra nada.", { muda: { x: 0 } });
        passo(2, "Ainda há? Não. Os algarismos saem do último para o primeiro, e é essa a ordem de que o radix precisa.", { teste: false });
      },
    },
    unidades: {
      titulo: "Primeira passada: as unidades",
      codigo: ["int v[3] = {21, 12, 11};", "int s[3] = {0};", "int p[3] = {0, 0, 2};", "for (int i = 0; i < 3; i++) {", "  int d = v[i] % 10;", "  s[p[d]] = v[i];", "  p[d]++;", "}"],
      variaveis: ["i", "d"],
      rodar(passo) {
        passo(1, "Três números. Primeiro, vamos olhar só as unidades.", { cria: { v: [21, 12, 11] } });
        passo(2, "O vetor que recebe a passada.", { cria: { s: [0, 0, 0] } });
        passo(3, "Quem termina em 1 começa na posição 0. Quem termina em 2, na posição 2.", { cria: { p: [0, 0, 2] } });
        passo(4, "O primeiro número.", { muda: { i: 0 }, teste: true });
        passo(5, "21 termina em 1.", { muda: { d: 1 }, le: ["v[0]"] });
        passo(6, "Vai para a posição 0.", { le: ["v[0]", "p[1]"], poe: { "s[0]": 21 } });
        passo(7, "O próximo que termina em 1 vai para a 1.", { poe: { "p[1]": 1 } });
        passo(4, "O segundo.", { muda: { i: 1, d: NADA }, teste: true });
        passo(5, "12 termina em 2.", { muda: { d: 2 }, le: ["v[1]"] });
        passo(6, "Vai para a posição 2.", { le: ["v[1]", "p[2]"], poe: { "s[2]": 12 } });
        passo(7, "A posição do 2 anda.", { poe: { "p[2]": 3 } });
        passo(4, "O terceiro.", { muda: { i: 2, d: NADA }, teste: true });
        passo(5, "11 termina em 1.", { muda: { d: 1 }, le: ["v[2]"] });
        passo(6, "Vai para a posição 1, depois do 21.", { le: ["v[2]", "p[1]"], poe: { "s[1]": 11 } });
        passo(7, "Anda.", { poe: { "p[1]": 2 } });
        passo(4, "Fim da passada: 21, 11 e 12. As unidades estão em ordem. Os números, ainda não.", { muda: { i: 3, d: NADA }, teste: false });
      },
    },
    dezenas: {
      titulo: "Segunda passada: as dezenas",
      codigo: ["int v[3] = {21, 11, 12};", "int s[3] = {0};", "int p[3] = {0, 0, 2};", "for (int i = 0; i < 3; i++) {", "  int d = v[i] / 10;", "  s[p[d]] = v[i];", "  p[d]++;", "}"],
      variaveis: ["i", "d"],
      rodar(passo) {
        passo(1, "O resultado da primeira passada. Agora, só as dezenas.", { cria: { v: [21, 11, 12] } });
        passo(2, "O vetor que recebe a passada.", { cria: { s: [0, 0, 0] } });
        passo(3, "Dezena 1 começa na posição 0. Dezena 2, na posição 2.", { cria: { p: [0, 0, 2] } });
        passo(4, "O primeiro número.", { muda: { i: 0 }, teste: true });
        passo(5, "21 tem dezena 2.", { muda: { d: 2 }, le: ["v[0]"] });
        passo(6, "Vai para a posição 2.", { le: ["v[0]", "p[2]"], poe: { "s[2]": 21 } });
        passo(7, "A posição da dezena 2 anda.", { poe: { "p[2]": 3 } });
        passo(4, "O segundo.", { muda: { i: 1, d: NADA }, teste: true });
        passo(5, "11 tem dezena 1.", { muda: { d: 1 }, le: ["v[1]"] });
        passo(6, "Vai para a posição 0.", { le: ["v[1]", "p[1]"], poe: { "s[0]": 11 } });
        passo(7, "O próximo com dezena 1 vai para a 1.", { poe: { "p[1]": 1 } });
        passo(4, "O terceiro.", { muda: { i: 2, d: NADA }, teste: true });
        passo(5, "12 tem dezena 1.", { muda: { d: 1 }, le: ["v[2]"] });
        passo(6, "Vai para a posição 1, depois do 11.", { le: ["v[2]", "p[1]"], poe: { "s[1]": 12 } });
        passo(7, "Anda.", { poe: { "p[1]": 2 } });
        passo(4, "Em ordem: 11, 12 e 21. O 11 e o 12 empatam na dezena, e a ordem das unidades foi mantida. Por isso cada passada precisa ser estável.", { muda: { i: 3, d: NADA }, teste: false });
      },
    },
    espia: {
      titulo: "Achar o defeito com uma linha a mais",
      codigo: ["int v[3] = {4, 6, 2};", "int s = 0;", "for (int i = 1; i < 3; i++) {", "  s += v[i];", '  printf("%d: %d\\n", i, s);', "}"],
      variaveis: ["s", "i"],
      rodar(passo) {
        passo(1, "A soma deveria dar 12, e o programa diz 8. Onde está o defeito?", { cria: { v: [4, 6, 2] } });
        passo(2, "A soma começa em 0. Até aqui, tudo certo.", { muda: { s: 0 } });
        passo(3, "O laço começa.", { muda: { i: 1 }, teste: true });
        passo(4, "Soma um valor.", { muda: { s: 6 }, le: ["v[1]"] });
        passo(5, "A linha a mais mostra o i e a soma. O primeiro i que aparece é 1, e não 0.", { tela: "1: 6\n" });
        passo(3, "A segunda volta.", { muda: { i: 2 }, teste: true });
        passo(4, "Soma mais um.", { muda: { s: 8 }, le: ["v[2]"] });
        passo(5, "Aparecem duas linhas, e são três valores.", { tela: "2: 8\n" });
        passo(3, "O 4, da posição 0, nunca entrou. O defeito está no começo do laço: `int i = 0`. Corrija, confira de novo e apague a linha a mais.", { muda: { i: 3 }, teste: false });
      },
    },
    fora: {
      titulo: "Erro: um valor fora da faixa",
      codigo: ["int v[3] = {1, 3, 0};", "int c[3] = {0};", "for (int i = 0; i < 3; i++) {", "  c[v[i]]++;", "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "Três notas. O programa espera notas de 0 a 2.", { cria: { v: [1, 3, 0] } });
        passo(2, "Três contadores: posições 0, 1 e 2.", { cria: { c: [0, 0, 0] } });
        passo(3, "A primeira nota.", { muda: { i: 0 }, teste: true });
        passo(4, "É um 1: conta.", { le: ["v[0]"], poe: { "c[1]": 1 } });
        passo(3, "A segunda.", { muda: { i: 1 }, teste: true });
        passo(4, "É um 3, e não há contador para ele. Confira antes de contar: `if (v[i] >= 0 && v[i] < 3)`.", { le: ["v[1]"], falha: "a posição 3 não existe", errada: "c[3]" });
      },
    },
    parada: {
      titulo: "Erro: a posição que não anda",
      codigo: ["typedef struct {", "  char n;", "  int p;", "} Par;", "Par f[3] = {", "  {'A', 1}, {'B', 0}, {'C', 1}", "};", "Par s[3] = {0};", "int p[2] = {0, 1};", "for (int i = 0; i < 3; i++) {", "  int n = f[i].p;", "  s[p[n]] = f[i];", "}"],
      variaveis: ["i", "n"],
      rodar(passo) {
        passo(5, "As mesmas três fichas. Falta uma linha no código.", { cria: { f: [{ n: "A", p: 1 }, { n: "B", p: 0 }, { n: "C", p: 1 }] } });
        passo(8, "O vetor que recebe as fichas.", { cria: { s: [{ n: "\\0", p: 0 }, { n: "\\0", p: 0 }, { n: "\\0", p: 0 }] } });
        passo(9, "Onde cada valor começa.", { cria: { p: [0, 1] } });
        passo(10, "A primeira ficha.", { muda: { i: 0 }, teste: true });
        passo(11, "O A tem 1 ponto.", { muda: { n: 1 }, le: ["f[0].p"] });
        passo(12, "Vai para a posição 1.", { le: ["f[0].n", "f[0].p", "p[1]"], poe: { "s[1].n": "A", "s[1].p": 1 } });
        passo(10, "A segunda ficha.", { muda: { i: 1, n: NADA }, teste: true });
        passo(11, "O B tem 0 pontos.", { muda: { n: 0 }, le: ["f[1].p"] });
        passo(12, "Vai para a posição 0.", { le: ["f[1].n", "f[1].p", "p[0]"], poe: { "s[0].n": "B", "s[0].p": 0 } });
        passo(10, "A terceira ficha.", { muda: { i: 2, n: NADA }, teste: true });
        passo(11, "O C tem 1 ponto.", { muda: { n: 1 }, le: ["f[2].p"] });
        passo(12, "Vai para a posição 1, por cima do A.", { le: ["f[2].n", "f[2].p", "p[1]"], poe: { "s[1].n": "C", "s[1].p": 1 } });
        passo(10, "O A sumiu, e a última posição ficou vazia. Depois de copiar, avance: `p[n]++`.", { muda: { i: 3, n: NADA }, teste: false, falha: "a ficha do A foi apagada pela do C", errada: "s[1].n" });
      },
    },
    trocada: {
      titulo: "Erro: as dezenas antes das unidades",
      codigo: ["int v[3] = {12, 11, 21};", "int s[3] = {0};", "int p[3] = {0, 0, 2};", "for (int i = 0; i < 3; i++) {", "  int d = v[i] % 10;", "  s[p[d]] = v[i];", "  p[d]++;", "}"],
      variaveis: ["i", "d"],
      rodar(passo) {
        passo(1, "Aqui, a passada das dezenas foi feita primeiro: 12, 11 e 21. Falta a das unidades.", { cria: { v: [12, 11, 21] } });
        passo(2, "O vetor que recebe a passada.", { cria: { s: [0, 0, 0] } });
        passo(3, "Final 1 começa na posição 0. Final 2, na posição 2.", { cria: { p: [0, 0, 2] } });
        passo(4, "O primeiro número.", { muda: { i: 0 }, teste: true });
        passo(5, "12 termina em 2.", { muda: { d: 2 }, le: ["v[0]"] });
        passo(6, "Vai para a posição 2.", { le: ["v[0]", "p[2]"], poe: { "s[2]": 12 } });
        passo(7, "Anda.", { poe: { "p[2]": 3 } });
        passo(4, "O segundo.", { muda: { i: 1, d: NADA }, teste: true });
        passo(5, "11 termina em 1.", { muda: { d: 1 }, le: ["v[1]"] });
        passo(6, "Vai para a posição 0.", { le: ["v[1]", "p[1]"], poe: { "s[0]": 11 } });
        passo(7, "Anda.", { poe: { "p[1]": 1 } });
        passo(4, "O terceiro.", { muda: { i: 2, d: NADA }, teste: true });
        passo(5, "21 termina em 1.", { muda: { d: 1 }, le: ["v[2]"] });
        passo(6, "Vai para a posição 1.", { le: ["v[2]", "p[1]"], poe: { "s[1]": 21 } });
        passo(7, "Anda.", { poe: { "p[1]": 2 } });
        passo(4, "O 21 ficou antes do 12: a última passada manda mais que as outras. Comece pelas unidades e termine na casa que vale mais.", { muda: { i: 3, d: NADA }, teste: false, falha: "11, 21 e 12 não estão em ordem", errada: "s[1]" });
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
