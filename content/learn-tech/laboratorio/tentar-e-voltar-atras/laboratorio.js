// Mostra cada chamada, cada marca e cada volta, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    saltos: {
      titulo: "Os saltos que cabem no tabuleiro",
      codigo: ["int m[3][3] = {0};", "int dl[4] = {1, 2, -1, 2};", "int dc[4] = {2, 1, 2, -1};", "for (int i = 0; i < 4; i++) {", "  int l = dl[i];", "  int c = dc[i];", "  if (l >= 0 && c >= 0) {", "    m[l][c] = 1;", "  }", "}"],
      variaveis: ["i", "l", "c"],
      rodar(passo) {
        passo(1, "Um tabuleiro de 3 por 3. O cavalo está no canto, na linha 0 e coluna 0.", { cria: { m: [[0, 0, 0], [0, 0, 0], [0, 0, 0]] } });
        passo(2, "Quanto a linha muda em cada salto. São 4 dos 8 saltos possíveis.", { cria: { dl: [1, 2, "−1", 2] } });
        passo(3, "E quanto a coluna muda. O cavalo anda 2 para um lado e 1 para o outro.", { cria: { dc: [2, 1, 2, "−1"] } });
        passo(4, "O primeiro salto.", { muda: { i: 0 }, teste: true });
        passo(5, "Desce 1 linha.", { muda: { l: 1 }, le: ["dl[0]"] });
        passo(6, "E anda 2 colunas.", { muda: { c: 2 }, le: ["dc[0]"] });
        passo(7, "A casa existe? Linha 1 e coluna 2: sim.", { teste: true });
        passo(8, "O cavalo pode ir para lá.", { poe: { "m[1][2]": 1 } });
        passo(4, "O segundo salto.", { muda: { i: 1, l: NADA, c: NADA }, teste: true });
        passo(5, "Desce 2 linhas.", { muda: { l: 2 }, le: ["dl[1]"] });
        passo(6, "E anda 1 coluna.", { muda: { c: 1 }, le: ["dc[1]"] });
        passo(7, "Linha 2 e coluna 1: existe.", { teste: true });
        passo(8, "Mais uma casa possível.", { poe: { "m[2][1]": 1 } });
        passo(4, "O terceiro salto.", { muda: { i: 2, l: NADA, c: NADA }, teste: true });
        passo(5, "Sobe 1 linha.", { muda: { l: "−1" }, le: ["dl[2]"] });
        passo(6, "E anda 2 colunas.", { muda: { c: 2 }, le: ["dc[2]"] });
        passo(7, "A linha −1 não existe. Este salto não serve.", { teste: false });
        passo(4, "O quarto salto.", { muda: { i: 3, l: NADA, c: NADA }, teste: true });
        passo(5, "Desce 2 linhas.", { muda: { l: 2 }, le: ["dl[3]"] });
        passo(6, "E volta 1 coluna.", { muda: { c: "−1" }, le: ["dc[3]"] });
        passo(7, "A coluna −1 não existe.", { teste: false });
        passo(4, "Fim. Do canto, só 2 saltos cabem. Num tabuleiro de verdade, o programa também confere se a casa passou do outro lado e se já foi pisada.", { muda: { i: 4, l: NADA, c: NADA }, teste: false });
      },
    },
    rainha: {
      titulo: "A rainha cabe aqui?",
      codigo: ["int q[3] = {1, 3, 0};", "int c = 2, cabe = 1;", "for (int k = 0; k < 3; k++) {", "  int d = 3 - k;", "  if (q[k] == c) {", "    cabe = 0;", "  }", "  if (q[k] + d == c) {", "    cabe = 0;", "  }", "  if (q[k] - d == c) {", "    cabe = 0;", "  }", "}"],
      variaveis: ["c", "cabe", "k", "d"],
      rodar(passo) {
        passo(1, "Três rainhas já estão no tabuleiro, uma por linha. O vetor guarda a coluna de cada uma.", { cria: { q: [1, 3, 0] } });
        passo(2, "A quarta rainha pode ficar na linha 3, coluna 2? Supomos que sim, até achar um ataque.", { muda: { c: 2, cabe: 1 } });
        passo(3, "A rainha da linha 0.", { muda: { k: 0 }, teste: true });
        passo(4, "Ela está 3 linhas acima.", { muda: { d: 3 } });
        passo(5, "Está na mesma coluna? 1 e 2: não.", { le: ["q[0]"], teste: false });
        passo(8, "Ela ataca na diagonal. Três linhas abaixo, chega à coluna 1 + 3 = 4. Não é a 2.", { le: ["q[0]"], teste: false });
        passo(11, "Na outra diagonal, chega à coluna 1 − 3 = −2. Também não.", { le: ["q[0]"], teste: false });
        passo(3, "A rainha da linha 1.", { muda: { k: 1, d: NADA }, teste: true });
        passo(4, "Está 2 linhas acima.", { muda: { d: 2 } });
        passo(5, "Mesma coluna? 3 e 2: não.", { le: ["q[1]"], teste: false });
        passo(8, "Uma diagonal chega à coluna 5.", { le: ["q[1]"], teste: false });
        passo(11, "A outra, à coluna 1. Não é a 2.", { le: ["q[1]"], teste: false });
        passo(3, "A rainha da linha 2.", { muda: { k: 2, d: NADA }, teste: true });
        passo(4, "Está logo acima.", { muda: { d: 1 } });
        passo(5, "Mesma coluna? 0 e 2: não.", { le: ["q[2]"], teste: false });
        passo(8, "Uma diagonal chega à coluna 1.", { le: ["q[2]"], teste: false });
        passo(11, "A outra, à coluna −1.", { le: ["q[2]"], teste: false });
        passo(3, "Ninguém ataca: `cabe` continua 1. As 4 rainhas estão no tabuleiro. Não foi preciso olhar a linha, porque há uma rainha em cada uma.", { muda: { k: 3, d: NADA }, teste: false });
      },
    },
    soma: {
      titulo: "Com ele ou sem ele",
      codigo: ["int da(int v[], int i, int f) {", "  if (f == 0) {", "    return 1;", "  }", "  if (i == 2 || f < 0) {", "    return 0;", "  }", "  if (da(v, i + 1, f - v[i])) {", "    return 1;", "  }", "  return da(v, i + 1, f);", "}", "int main(void) {", "  int v[2] = {4, 3};", '  printf("%d\\n", da(v, 0, 3));', "}"],
      variaveis: ["da.i", "da.f"],
      rodar(passo) {
        passo(14, "Queremos escolher valores que somem 3.", { cria: { v: [4, 3] } });
        passo(15, "A função pergunta: dá para fazer 3, começando na posição 0?");
        passo(1, "O i é a posição, e o f é quanto falta.", { muda: { "da.i": 0, "da.f": 3 } });
        passo(2, "Já chegou? Falta 3: não.", { teste: false });
        passo(5, "Acabaram os valores, ou passou do alvo? Não.", { teste: false });
        passo(8, "Primeira tentativa: com o 4. Falta 3 − 4.");
        passo(1, "Uma chamada nova, na posição 1. Falta −1.", { muda: { "da.i": 1, "da.f": "−1" }, le: ["v[0]"] });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Passou do alvo? Sim.", { teste: true });
        passo(6, "Este caminho não serve.");
        passo(8, "De volta à posição 0: o f é 3 de novo. Com o 4, não deu.", { muda: { "da.i": 0, "da.f": 3 }, teste: false, volta: true });
        passo(11, "Segunda tentativa: sem o 4. Continua faltando 3.");
        passo(1, "Posição 1, e falta 3.", { muda: { "da.i": 1 } });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Acabou, ou passou do alvo? Não.", { teste: false });
        passo(8, "Com o 3. Falta 3 − 3.");
        passo(1, "Agora falta 0.", { muda: { "da.i": 2, "da.f": 0 }, le: ["v[1]"] });
        passo(2, "Já chegou? Sim!", { teste: true });
        passo(3, "A resposta é 1: deu certo.");
        passo(8, "De volta à posição 1. Com o 3, deu.", { muda: { "da.i": 1, "da.f": 3 }, teste: true, volta: true });
        passo(9, "Não precisa tentar sem ele: passa o 1 adiante.");
        passo(11, "De volta à posição 0, que também passa o 1.", { muda: { "da.i": 0 }, volta: true });
        passo(15, "A resposta é 1. Cada valor teve duas escolhas: com ele ou sem ele.", { muda: { "da.i": NADA, "da.f": NADA }, volta: true, tela: "1\n" });
      },
    },
    nada: {
      titulo: "Quando nenhum caminho serve",
      codigo: ["int da(int v[], int i, int f) {", "  if (f == 0) {", "    return 1;", "  }", "  if (i == 2 || f < 0) {", "    return 0;", "  }", "  if (da(v, i + 1, f - v[i])) {", "    return 1;", "  }", "  return da(v, i + 1, f);", "}", "int main(void) {", "  int v[2] = {4, 3};", '  printf("%d\\n", da(v, 0, 2));', "}"],
      variaveis: ["da.i", "da.f"],
      rodar(passo) {
        passo(14, "Os mesmos valores. Agora, o alvo é 2.", { cria: { v: [4, 3] } });
        passo(15, "Dá para fazer 2?");
        passo(1, "Começa na posição 0, e faltam 2.", { muda: { "da.i": 0, "da.f": 2 } });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Pode continuar.", { teste: false });
        passo(8, "Com o 4.");
        passo(1, "Falta −2.", { muda: { "da.i": 1, "da.f": "−2" }, le: ["v[0]"] });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Passou do alvo.", { teste: true });
        passo(6, "Não serve.");
        passo(8, "Com o 4, não deu.", { muda: { "da.i": 0, "da.f": 2 }, teste: false, volta: true });
        passo(11, "Então, sem o 4.");
        passo(1, "Posição 1, e ainda faltam 2.", { muda: { "da.i": 1 } });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Pode continuar.", { teste: false });
        passo(8, "Com o 3.");
        passo(1, "Falta −1.", { muda: { "da.i": 2, "da.f": "−1" }, le: ["v[1]"] });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Passou do alvo.", { teste: true });
        passo(6, "Não serve.");
        passo(8, "Com o 3, não deu.", { muda: { "da.i": 1, "da.f": 2 }, teste: false, volta: true });
        passo(11, "Então, sem o 3.");
        passo(1, "Posição 2: não há mais valores.", { muda: { "da.i": 2 } });
        passo(2, "Já chegou? Não. Faltam 2.", { teste: false });
        passo(5, "Acabaram os valores.", { teste: true });
        passo(6, "Não serve.");
        passo(11, "A posição 1 tentou tudo, e responde 0.", { muda: { "da.i": 1 }, volta: true });
        passo(11, "A posição 0 também.", { muda: { "da.i": 0 }, volta: true });
        passo(15, "A resposta é 0. Só dá para dizer que não existe depois de tentar todos os caminhos que ainda podiam servir.", { muda: { "da.i": NADA, "da.f": NADA }, volta: true, tela: "0\n" });
      },
    },
    pedras: {
      titulo: "Marcar, tentar e desmarcar",
      codigo: ["int vai(int p[], int i) {", "  if (i > 3) {", "    return 0;", "  }", "  p[i] = 1;", "  if (i == 3) {", "    return 1;", "  }", "  if (vai(p, i + 2)) {", "    return 1;", "  }", "  if (vai(p, i + 3)) {", "    return 1;", "  }", "  p[i] = 0;", "  return 0;", "}", "int main(void) {", "  int p[4] = {0};", '  printf("%d\\n", vai(p, 0));', "}"],
      variaveis: ["vai.i"],
      rodar(passo) {
        passo(19, "Quatro pedras num rio. O 1 vai marcar as pedras do caminho.", { cria: { p: [0, 0, 0, 0] } });
        passo(20, "De 0 até 3, pulando 2 ou 3 pedras de cada vez.");
        passo(1, "Na pedra 0.", { muda: { "vai.i": 0 } });
        passo(2, "Passou da última? Não.", { teste: false });
        passo(5, "Marca a pedra 0.", { poe: { "p[0]": 1 } });
        passo(6, "Chegou? Não.", { teste: false });
        passo(9, "Primeiro, o pulo de 2.");
        passo(1, "Na pedra 2.", { muda: { "vai.i": 2 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Marca a pedra 2.", { poe: { "p[2]": 1 } });
        passo(6, "Chegou? Não.", { teste: false });
        passo(9, "Mais um pulo de 2.");
        passo(1, "Pedra 4?", { muda: { "vai.i": 4 } });
        passo(2, "Ela não existe.", { teste: true });
        passo(3, "Não serve.");
        passo(9, "De volta à pedra 2.", { muda: { "vai.i": 2 }, teste: false, volta: true });
        passo(12, "Tenta o pulo de 3.");
        passo(1, "Pedra 5?", { muda: { "vai.i": 5 } });
        passo(2, "Também não existe.", { teste: true });
        passo(3, "Não serve.");
        passo(12, "Da pedra 2, nenhum pulo serve.", { muda: { "vai.i": 2 }, teste: false, volta: true });
        passo(15, "Antes de voltar, desmarca a pedra 2: ela não faz parte do caminho.", { poe: { "p[2]": 0 } });
        passo(16, "E avisa que não deu.");
        passo(9, "De volta à pedra 0. O pulo de 2 falhou.", { muda: { "vai.i": 0 }, teste: false, volta: true });
        passo(12, "Então, o pulo de 3.");
        passo(1, "Na pedra 3.", { muda: { "vai.i": 3 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Marca a pedra 3.", { poe: { "p[3]": 1 } });
        passo(6, "Chegou? Sim!", { teste: true });
        passo(7, "Avisa que deu certo.");
        passo(12, "De volta à pedra 0. Deu certo.", { muda: { "vai.i": 0 }, teste: true, volta: true });
        passo(13, "Ela também avisa, sem desmarcar nada.");
        passo(20, "As marcas mostram o caminho: pedras 0 e 3.", { muda: { "vai.i": NADA }, volta: true, tela: "1\n" });
      },
    },
    conta: {
      titulo: "Contar todas as respostas",
      codigo: ["int g(int v[], int i, int f) {", "  if (f == 0) {", "    return 1;", "  }", "  if (i == 2 || f < 0) {", "    return 0;", "  }", "  int a = g(v, i + 1, f - v[i]);", "  int b = g(v, i + 1, f);", "  return a + b;", "}", "int main(void) {", "  int v[2] = {2, 2};", '  printf("%d\\n", g(v, 0, 2));', "}"],
      variaveis: ["g.i", "g.f", "g.a", "g.b"],
      rodar(passo) {
        passo(13, "Dois valores iguais. De quantos jeitos dá para fazer 2?", { cria: { v: [2, 2] } });
        passo(14, "Agora, a função se chama g, e devolve quantos jeitos existem.");
        passo(1, "Posição 0, e faltam 2.", { muda: { "g.i": 0, "g.f": 2 } });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Pode continuar.", { teste: false });
        passo(8, "Conta os jeitos com o primeiro 2.");
        passo(1, "Falta 0.", { muda: { "g.i": 1, "g.f": 0 }, le: ["v[0]"] });
        passo(2, "Já chegou? Sim.", { teste: true });
        passo(3, "É 1 jeito.");
        passo(8, "Com ele, 1 jeito. Só que não paramos aqui.", { muda: { "g.i": 0, "g.f": 2, "g.a": 1 }, volta: true });
        passo(9, "Conta também os jeitos sem ele.");
        passo(1, "Posição 1, e faltam 2.", { muda: { "g.i": 1 } });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Pode continuar.", { teste: false });
        passo(8, "Com o segundo 2.");
        passo(1, "Falta 0.", { muda: { "g.i": 2, "g.f": 0 }, le: ["v[1]"] });
        passo(2, "Já chegou? Sim.", { teste: true });
        passo(3, "É 1 jeito.");
        passo(8, "Guarda esse 1.", { muda: { "g.i": 1, "g.f": 2 }, volta: true });
        passo(9, "E sem o segundo 2?");
        passo(1, "Não há mais valores.", { muda: { "g.i": 2 } });
        passo(2, "Já chegou? Não.", { teste: false });
        passo(5, "Acabaram os valores.", { teste: true });
        passo(6, "São 0 jeitos.");
        passo(9, "Guarda esse 0.", { muda: { "g.i": 1, "g.b": 0 }, volta: true });
        passo(10, "Na posição 1: 1 + 0.");
        passo(9, "De volta à posição 0: sem o primeiro 2, há 1 jeito.", { muda: { "g.i": 0, "g.b": 1 }, volta: true });
        passo(10, "No total: 1 + 1.");
        passo(14, "São 2 jeitos. Para achar um, o programa para no primeiro. Para contar, percorre todos os que ainda podem servir.", { muda: { "g.i": NADA, "g.f": NADA, "g.a": NADA, "g.b": NADA }, volta: true, tela: "2\n" });
      },
    },
    guia: {
      titulo: "Escolher a casa com menos saídas",
      codigo: ["int s[4] = {3, 5, 2, 4};", "int melhor = 0;", "for (int i = 1; i < 4; i++) {", "  if (s[i] < s[melhor]) {", "    melhor = i;", "  }", "}", 'printf("%d\\n", melhor);'],
      variaveis: ["melhor", "i"],
      rodar(passo) {
        passo(1, "O cavalo pode ir para 4 casas. O vetor diz quantas saídas cada uma tem.", { cria: { s: [3, 5, 2, 4] } });
        passo(2, "Começa supondo que a melhor é a casa 0.", { muda: { melhor: 0 } });
        passo(3, "Olha a casa 1.", { muda: { i: 1 }, teste: true });
        passo(4, "5 é menor que 3? Não.", { le: ["s[0]", "s[1]"], teste: false });
        passo(3, "A casa 2.", { muda: { i: 2 }, teste: true });
        passo(4, "2 é menor que 3? Sim.", { le: ["s[0]", "s[2]"], teste: true });
        passo(5, "A melhor passa a ser a casa 2.", { muda: { melhor: 2 } });
        passo(3, "A casa 3.", { muda: { i: 3 }, teste: true });
        passo(4, "4 é menor que 2? Não.", { le: ["s[2]", "s[3]"], teste: false });
        passo(3, "Acabaram as casas.", { muda: { i: 4 }, teste: false });
        passo(8, "O cavalo vai para a casa 2, a que tem menos saídas. As casas difíceis são visitadas antes de ficarem presas. Isso ajuda muito, mas não garante.", { muda: { i: NADA }, tela: "2\n" });
      },
    },
    marca: {
      titulo: "Erro: não desmarcar ao voltar",
      codigo: ["int vai(int p[], int i) {", "  if (i > 3) {", "    return 0;", "  }", "  p[i] = 1;", "  if (i == 3) {", "    return 1;", "  }", "  if (vai(p, i + 2)) {", "    return 1;", "  }", "  if (vai(p, i + 3)) {", "    return 1;", "  }", "  return 0;", "}", "int main(void) {", "  int p[4] = {0};", "  vai(p, 0);", '  printf("%d\\n", p[2]);', "}"],
      variaveis: ["vai.i"],
      rodar(passo) {
        passo(18, "As mesmas pedras. Falta uma linha no código.", { cria: { p: [0, 0, 0, 0] } });
        passo(19, "Procura o caminho.");
        passo(1, "Na pedra 0.", { muda: { "vai.i": 0 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Marca a pedra 0.", { poe: { "p[0]": 1 } });
        passo(6, "Chegou? Não.", { teste: false });
        passo(9, "O pulo de 2.");
        passo(1, "Na pedra 2.", { muda: { "vai.i": 2 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Marca a pedra 2.", { poe: { "p[2]": 1 } });
        passo(6, "Chegou? Não.", { teste: false });
        passo(9, "Mais um pulo de 2.");
        passo(1, "Pedra 4?", { muda: { "vai.i": 4 } });
        passo(2, "Não existe.", { teste: true });
        passo(3, "Não serve.");
        passo(9, "De volta à pedra 2.", { muda: { "vai.i": 2 }, teste: false, volta: true });
        passo(12, "O pulo de 3.");
        passo(1, "Pedra 5?", { muda: { "vai.i": 5 } });
        passo(2, "Não existe.", { teste: true });
        passo(3, "Não serve.");
        passo(12, "Da pedra 2, nada serve.", { muda: { "vai.i": 2 }, teste: false, volta: true });
        passo(15, "Volta sem desmarcar. A pedra 2 continua com 1.");
        passo(9, "De volta à pedra 0.", { muda: { "vai.i": 0 }, teste: false, volta: true });
        passo(12, "O pulo de 3.");
        passo(1, "Na pedra 3.", { muda: { "vai.i": 3 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Marca a pedra 3.", { poe: { "p[3]": 1 } });
        passo(6, "Chegou? Sim!", { teste: true });
        passo(7, "Avisa que deu certo.");
        passo(12, "De volta à pedra 0. Deu certo.", { muda: { "vai.i": 0 }, teste: true, volta: true });
        passo(13, "E avisa também.");
        passo(19, "O caminho foi achado: de 0 para 3.", { muda: { "vai.i": NADA }, volta: true });
        passo(20, "Só que a pedra 2 aparece como parte dele. Antes do último `return 0`, desmarque: `p[i] = 0`.", { le: ["p[2]"], tela: "1\n", falha: "a pedra 2 ficou marcada, e o caminho não passa por ela", errada: "tela" });
      },
    },
    ignora: {
      titulo: "Erro: ignorar a resposta da chamada",
      codigo: ["int vai(int i) {", "  if (i > 3) {", "    return 0;", "  }", "  if (i == 3) {", "    return 1;", "  }", "  vai(i + 3);", "  return 0;", "}", "int main(void) {", '  printf("%d\\n", vai(0));', "}"],
      variaveis: ["vai.i"],
      rodar(passo) {
        passo(12, "De 0 até 3, só com o pulo de 3. Um pulo basta.");
        passo(1, "Na pedra 0.", { muda: { "vai.i": 0 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Chegou? Não.", { teste: false });
        passo(8, "Pula para a pedra 3.");
        passo(1, "Na pedra 3.", { muda: { "vai.i": 3 } });
        passo(2, "Existe.", { teste: false });
        passo(5, "Chegou? Sim!", { teste: true });
        passo(6, "Devolve 1: deu certo.");
        passo(8, "De volta à pedra 0. Ninguém guardou nem testou o 1.", { muda: { "vai.i": 0 }, volta: true });
        passo(9, "O programa segue, e devolve 0.");
        passo(12, "O caminho existia, e a resposta se perdeu na volta. Use `return vai(i + 3)`.", { muda: { "vai.i": NADA }, volta: true, tela: "0\n", falha: "há um caminho, e a resposta deveria ser 1", errada: "tela" });
      },
    },
    ordem: {
      titulo: "Erro: olhar a casa antes de ver se ela existe",
      codigo: ["int vai(int p[], int i) {", "  if (p[i] == 1 || i > 2) {", "    return 0;", "  }", "  p[i] = 1;", "  return vai(p, i + 1);", "}", "int main(void) {", "  int p[3] = {0};", '  printf("%d\\n", vai(p, 0));', "}"],
      variaveis: ["vai.i"],
      rodar(passo) {
        passo(9, "Três casas em fila. O 1 marca as já pisadas.", { cria: { p: [0, 0, 0] } });
        passo(10, "Anda de uma em uma.");
        passo(1, "Na casa 0.", { muda: { "vai.i": 0 } });
        passo(2, "Já foi pisada, ou não existe? Não.", { le: ["p[0]"], teste: false });
        passo(5, "Marca a casa 0.", { poe: { "p[0]": 1 } });
        passo(6, "Vai para a próxima.");
        passo(1, "Na casa 1.", { muda: { "vai.i": 1 } });
        passo(2, "Já foi pisada, ou não existe? Não.", { le: ["p[1]"], teste: false });
        passo(5, "Marca a casa 1.", { poe: { "p[1]": 1 } });
        passo(6, "Vai para a próxima.");
        passo(1, "Na casa 2.", { muda: { "vai.i": 2 } });
        passo(2, "Já foi pisada, ou não existe? Não.", { le: ["p[2]"], teste: false });
        passo(5, "Marca a casa 2.", { poe: { "p[2]": 1 } });
        passo(6, "Vai para a próxima.");
        passo(1, "Casa 3? Ela não existe.", { muda: { "vai.i": 3 } });
        passo(2, "A primeira pergunta já olha dentro do vetor. Troque a ordem: `i > 2 || p[i] == 1`. Se a primeira der sim, o C não faz a segunda.", { falha: "a posição 3 não existe", errada: "p[3]" });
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
