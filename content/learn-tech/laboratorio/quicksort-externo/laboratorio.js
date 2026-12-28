// Mostra cada leitura, cada gravação e a área, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    entra: {
      titulo: "Um número entra na área",
      codigo: ["int area[4] = {2, 5, 8, 0};", "int x = 4, i = 3;", "while (i > 0 && area[i - 1] > x) {", "  area[i] = area[i - 1];", "  i--;", "}", "area[i] = x;"],
      variaveis: ["x", "i"],
      rodar(passo) {
        passo(1, "A área fica sempre em ordem. O último lugar está livre.", { cria: { area: [2, 5, 8, 0] } });
        passo(2, "Chegou o 4. Começamos pelo lugar livre.", { muda: { x: 4, i: 3 } });
        passo(3, "O vizinho 8 é maior que 4? Sim.", { le: ["area[2]"], teste: true });
        passo(4, "O 8 anda um lugar.", { le: ["area[2]"], poe: { "area[3]": 8 } });
        passo(5, "Vamos para o lugar que ele deixou.", { muda: { i: 2 } });
        passo(3, "O vizinho 5 é maior que 4? Sim.", { le: ["area[1]"], teste: true });
        passo(4, "O 5 anda.", { le: ["area[1]"], poe: { "area[2]": 5 } });
        passo(5, "Mais um lugar para a esquerda.", { muda: { i: 1 } });
        passo(3, "O vizinho 2 é maior que 4? Não.", { le: ["area[0]"], teste: false });
        passo(7, "O 4 entra aqui. A área continua em ordem.", { poe: { "area[1]": 4 } });
      },
    },
    destino: {
      titulo: "Para onde vai cada número",
      codigo: ["int lido[3] = {9, 1, 5};", "char vai[3] = {'-', '-', '-'};", "int menor = 3, maior = 7;", "for (int i = 0; i < 3; i++) {", "  int x = lido[i];", "  if (x > maior) {", "    vai[i] = 'D';", "  } else if (x < menor) {", "    vai[i] = 'E';", "  } else {", "    vai[i] = 'A';", "  }", "}"],
      variaveis: ["i", "x"],
      rodar(passo) {
        passo(1, "Três números que acabaram de ser lidos.", { cria: { lido: [9, 1, 5] } });
        passo(2, "Aonde cada um vai: E para os menores, D para os maiores, e A para a área.", { cria: { vai: ["-", "-", "-"] } });
        passo(3, "O 3 já saiu para os menores, e o 7, para os maiores.");
        passo(4, "O primeiro.", { muda: { i: 0 }, teste: true });
        passo(5, "É o 9.", { muda: { x: 9 }, le: ["lido[0]"] });
        passo(6, "É maior que 7? Sim.", { teste: true });
        passo(7, "Vai direto para os maiores, sem passar pela área.", { poe: { "vai[0]": "D" } });
        passo(4, "O segundo.", { muda: { i: 1, x: NADA }, teste: true });
        passo(5, "É o 1.", { muda: { x: 1 }, le: ["lido[1]"] });
        passo(6, "É maior que 7? Não.", { teste: false });
        passo(8, "É menor que 3? Sim.", { teste: true });
        passo(9, "Vai direto para os menores.", { poe: { "vai[1]": "E" } });
        passo(4, "O terceiro.", { muda: { i: 2, x: NADA }, teste: true });
        passo(5, "É o 5.", { muda: { x: 5 }, le: ["lido[2]"] });
        passo(6, "É maior que 7? Não.", { teste: false });
        passo(8, "É menor que 3? Não.", { teste: false });
        passo(11, "Está entre os dois: entra na área.", { poe: { "vai[2]": "A" } });
        passo(4, "Acabaram. Só o 5 ocupou memória.", { muda: { i: 3, x: NADA }, teste: false });
      },
    },
    sai: {
      titulo: "Área cheia: sai o menor",
      codigo: ["int disco[4] = {6, 9, 3, 8};", "int area[3] = {4, 6, 9};", "int na = 3, grava = 0;", "disco[grava] = area[0];", "grava++;", "for (int i = 1; i < na; i++) {", "  area[i - 1] = area[i];", "}", "na--;"],
      variaveis: ["i", "na"],
      rodar(passo) {
        passo(1, "O disco. O lugar 0 já foi lido e está livre.", { cria: { disco: [6, 9, 3, 8] } });
        passo(2, "A área, em ordem e cheia.", { cria: { area: [4, 6, 9] } });
        passo(3, "São 3 números na área. A gravação da esquerda é no lugar 0.", { muda: { na: 3 } });
        passo(4, "O menor da área, o 4, vai para o disco.", { le: ["area[0]"], poe: { "disco[0]": 4 } });
        passo(5, "A próxima gravação será no lugar 1.");
        passo(6, "Os outros precisam andar.", { muda: { i: 1 }, teste: true });
        passo(7, "O 6 anda para o lugar 0.", { le: ["area[1]"], poe: { "area[0]": 6 } });
        passo(6, "Falta um.", { muda: { i: 2 }, teste: true });
        passo(7, "O 9 anda também.", { le: ["area[2]"], poe: { "area[1]": 9 } });
        passo(6, "Todos andaram.", { muda: { i: 3 }, teste: false });
        passo(9, "Agora são 2 números. O 9 do lugar 2 é resto e será trocado pelo próximo.", { muda: { i: NADA, na: 2 } });
      },
    },
    ponta: {
      titulo: "De que ponta ler",
      codigo: ["int livreE[3] = {1, 0, 2};", "int livreD[3] = {1, 1, 0};", "char le[3] = {'-', '-', '-'};", "int vez = 1;", "for (int i = 0; i < 3; i++) {", "  if (livreE[i] == 0) {", "    vez = 1;", "  } else if (livreD[i] == 0) {", "    vez = 0;", "  }", "  if (vez == 1) {", "    le[i] = 'E';", "  } else {", "    le[i] = 'D';", "  }", "  vez = 1 - vez;", "}"],
      variaveis: ["vez", "i"],
      rodar(passo) {
        passo(1, "Quantos lugares já lidos e livres há na esquerda, em três momentos.", { cria: { livreE: [1, 0, 2] } });
        passo(2, "E na direita.", { cria: { livreD: [1, 1, 0] } });
        passo(3, "De que ponta foi cada leitura.", { cria: { le: ["-", "-", "-"] } });
        passo(4, "Em geral, as pontas se revezam. Agora é a vez da esquerda.", { muda: { vez: 1 } });
        passo(5, "O primeiro momento.", { muda: { i: 0 }, teste: true });
        passo(6, "A esquerda está sem lugar livre? Não.", { le: ["livreE[0]"], teste: false });
        passo(8, "A direita está sem lugar livre? Não.", { le: ["livreD[0]"], teste: false });
        passo(11, "É a vez da esquerda? Sim.", { teste: true });
        passo(12, "Lê da esquerda.", { poe: { "le[0]": "E" } });
        passo(16, "Troca a vez.", { muda: { vez: 0 } });
        passo(5, "O segundo.", { muda: { i: 1 }, teste: true });
        passo(6, "A esquerda está sem lugar livre? Sim.", { le: ["livreE[1]"], teste: true });
        passo(7, "Então a leitura tem de ser nela, para abrir um.", { muda: { vez: 1 } });
        passo(11, "É a vez da esquerda? Sim.", { teste: true });
        passo(12, "Lê da esquerda de novo.", { poe: { "le[1]": "E" } });
        passo(16, "Troca a vez.", { muda: { vez: 0 } });
        passo(5, "O terceiro.", { muda: { i: 2 }, teste: true });
        passo(6, "A esquerda está sem lugar livre? Não.", { le: ["livreE[2]"], teste: false });
        passo(8, "A direita está sem lugar livre? Sim.", { le: ["livreD[2]"], teste: true });
        passo(9, "A leitura tem de ser na direita.");
        passo(11, "É a vez da esquerda? Não.", { teste: false });
        passo(14, "Lê da direita.", { poe: { "le[2]": "D" } });
        passo(16, "Troca a vez.", { muda: { vez: 1 } });
        passo(5, "Acabou. Assim, sempre há onde gravar, dos dois lados.", { muda: { i: 3 }, teste: false });
      },
    },
    separa: {
      titulo: "As pontas do disco, com dois lugares",
      codigo: ["int v[4] = {3, 4, 1, 2};", "int area[2] = {2, 3};", "int e = 1, d = 2;", "int ge = 0, gd = 3;", "v[ge] = area[0];", "ge++;", "area[0] = area[1];", "area[1] = v[e];", "e++;", "v[gd] = area[1];", "gd--;"],
      variaveis: ["e", "d", "ge", "gd"],
      rodar(passo) {
        passo(1, "O disco tem quatro números. A memória só guarda dois.", { cria: { v: [3, 4, 1, 2] } });
        passo(2, "O 3 e o 2 já foram lidos, um de cada ponta. Os lugares 0 e 3 estão livres.", { cria: { area: [2, 3] } });
        passo(3, "Falta ler do lugar 1 ao 2.", { muda: { e: 1, d: 2 } });
        passo(4, "Aqui serão as próximas gravações, uma em cada ponta.", { muda: { ge: 0, gd: 3 } });
        passo(5, "A área está cheia: o menor, o 2, vai para a esquerda.", { le: ["area[0]"], poe: { "v[0]": 2 } });
        passo(6, "A gravação da esquerda anda.", { muda: { ge: 1 } });
        passo(7, "O 3 fica na área.", { le: ["area[1]"], poe: { "area[0]": 3 } });
        passo(8, "Lê o 4, da esquerda, que estava sem lugar livre.", { le: ["v[1]"], poe: { "area[1]": 4 } });
        passo(9, "A leitura anda.", { muda: { e: 2 } });
        passo(10, "A área encheu de novo: agora sai o maior, o 4, para a direita.", { le: ["area[1]"], poe: { "v[3]": 4 } });
        passo(11, "A gravação da direita anda. Falta ler o 1. Nada foi perdido: gravar sempre vem atrás de ler.", { muda: { gd: 2 } });
      },
    },
    volta: {
      titulo: "O meio volta para o disco",
      codigo: ["int v[5] = {1, 2, 3, 9, 7};", "int area[2] = {4, 6};", "int ge = 2;", "for (int i = 0; i < 2; i++) {", "  v[ge + i] = area[i];", "}"],
      variaveis: ["i", "ge"],
      rodar(passo) {
        passo(1, "Tudo foi lido. O 1 e o 2 são os menores, e o 7, o maior. O 3 e o 9 são restos.", { cria: { v: [1, 2, 3, 9, 7] } });
        passo(2, "Na área ficaram o 4 e o 6, já em ordem.", { cria: { area: [4, 6] } });
        passo(3, "O meio começa no lugar 2.", { muda: { ge: 2 } });
        passo(4, "Dois números para gravar.", { muda: { i: 0 }, teste: true });
        passo(5, "O 4 volta.", { le: ["area[0]"], poe: { "v[2]": 4 } });
        passo(4, "Falta um.", { muda: { i: 1 }, teste: true });
        passo(5, "O 6 volta.", { le: ["area[1]"], poe: { "v[3]": 6 } });
        passo(4, "Pronto: o 4 e o 6 estão no lugar certo para sempre. Só as duas pontas ainda serão ordenadas.", { muda: { i: 2 }, teste: false });
      },
    },
    voltas: {
      titulo: "Quantas voltas no disco",
      codigo: ["int n = 200, area = 20;", "int voltas = 0;", "while (n > 1) {", "  voltas++;", "  if (n < area) {", "    n = 0;", "  } else {", "    n = (n - area + 2) / 2;", "  }", "}", 'printf("%d\\n", voltas);'],
      variaveis: ["n", "voltas"],
      rodar(passo) {
        passo(1, "São 200 números no disco, e 20 cabem na área.", { muda: { n: 200 } });
        passo(2, "Quantas vezes o disco foi lido.", { muda: { voltas: 0 } });
        passo(3, "Há o que ordenar.", { teste: true });
        passo(4, "Uma volta.", { muda: { voltas: 1 } });
        passo(5, "Tudo cabe na área, com um lugar de sobra? Não.", { teste: false });
        passo(8, "Ficam 19 no lugar, e cada ponta tem até metade do resto: 91.", { muda: { n: 91 } });
        passo(3, "Há o que ordenar.", { teste: true });
        passo(4, "Mais uma.", { muda: { voltas: 2 } });
        passo(5, "Os 91 cabem? Não.", { teste: false });
        passo(8, "Cada ponta fica com até 36.", { muda: { n: 36 } });
        passo(3, "Há o que ordenar.", { teste: true });
        passo(4, "A terceira.", { muda: { voltas: 3 } });
        passo(5, "Os 36 cabem? Não.", { teste: false });
        passo(8, "Cada ponta fica com até 9.", { muda: { n: 9 } });
        passo(3, "Há o que ordenar.", { teste: true });
        passo(4, "A quarta.", { muda: { voltas: 4 } });
        passo(5, "Os 9 cabem? Sim.", { teste: true });
        passo(6, "São ordenados na memória, e não sobra nada.", { muda: { n: 0 } });
        passo(3, "Acabou.", { teste: false });
        passo(11, "No máximo 4 voltas, se as pontas saírem iguais.", { tela: "4\n" });
      },
    },
    cima: {
      titulo: "Erro: gravar onde ainda não leu",
      codigo: ["int v[4] = {8, 5, 2, 6};", "int e = 0, d = 3, maior = 7;", "int x = v[e];", "e++;", "if (x > maior) {", "  v[d] = x;", "  d--;", "}"],
      variaveis: ["x", "e", "d"],
      rodar(passo) {
        passo(1, "O disco.", { cria: { v: [8, 5, 2, 6] } });
        passo(2, "A leitura começa nas pontas, e o 7 já saiu para os maiores.", { muda: { e: 0, d: 3 } });
        passo(3, "Lê o 8, da esquerda.", { muda: { x: 8 }, le: ["v[0]"] });
        passo(4, "A leitura anda.", { muda: { e: 1 } });
        passo(5, "O 8 é maior que 7? Sim.", { teste: true });
        passo(6, "Grava na direita.", { poe: { "v[3]": 8 } });
        passo(7, "O 6 estava ali e ainda não tinha sido lido. Só grave numa ponta depois de ler dela.", { muda: { d: 2 }, falha: "o 6 foi perdido antes de ser lido", errada: "v[3]" });
      },
    },
    zero: {
      titulo: "Erro: comparar antes de alguém sair",
      codigo: ["int lido[3] = {5, 3, 8};", "char vai[3] = {'-', '-', '-'};", "int maior = 0;", "for (int i = 0; i < 3; i++) {", "  if (lido[i] > maior) {", "    vai[i] = 'D';", "  }", "}"],
      variaveis: ["maior", "i"],
      rodar(passo) {
        passo(1, "Os três primeiros números lidos.", { cria: { lido: [5, 3, 8] } });
        passo(2, "Aonde cada um vai.", { cria: { vai: ["-", "-", "-"] } });
        passo(3, "O programa começou `maior` com 0, mas ninguém saiu ainda.", { muda: { maior: 0 } });
        passo(4, "O primeiro número.", { muda: { i: 0 }, teste: true });
        passo(5, "O 5 é maior que 0? Sim.", { le: ["lido[0]"], teste: true });
        passo(6, "Foi para os maiores.", { poe: { "vai[0]": "D" } });
        passo(4, "O segundo.", { muda: { i: 1 }, teste: true });
        passo(5, "O 3 é maior que 0? Sim.", { le: ["lido[1]"], teste: true });
        passo(6, "Foi também.", { poe: { "vai[1]": "D" } });
        passo(4, "O terceiro.", { muda: { i: 2 }, teste: true });
        passo(5, "O 8 é maior que 0? Sim.", { le: ["lido[2]"], teste: true });
        passo(6, "Foi também.", { poe: { "vai[2]": "D" } });
        passo(4, "A área nunca foi usada, e nada foi separado. Só compare com `maior` depois que um número sair para a direita.", { muda: { i: 3 }, teste: false, falha: "todos foram para os maiores", errada: "maior" });
      },
    },
    esquece: {
      titulo: "Erro: deixar a área na memória",
      codigo: ["int v[5] = {1, 2, 3, 9, 7};", "int area[2] = {4, 6};", 'printf("em ordem:");', "for (int i = 0; i < 5; i++) {", '  printf(" %d", v[i]);', "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "As pontas estão separadas. No meio há dois restos.", { cria: { v: [1, 2, 3, 9, 7] } });
        passo(2, "O 4 e o 6 ainda estão na memória.", { cria: { area: [4, 6] } });
        passo(3, "O programa já vai mostrar o resultado.", { tela: "em ordem:" });
        passo(4, "O primeiro.", { muda: { i: 0 }, teste: true });
        passo(5, "É o 1.", { le: ["v[0]"], tela: " 1" });
        passo(4, "O segundo.", { muda: { i: 1 }, teste: true });
        passo(5, "É o 2.", { le: ["v[1]"], tela: " 2" });
        passo(4, "O terceiro.", { muda: { i: 2 }, teste: true });
        passo(5, "É o 3, que é resto.", { le: ["v[2]"], tela: " 3" });
        passo(4, "O quarto.", { muda: { i: 3 }, teste: true });
        passo(5, "É o 9, outro resto.", { le: ["v[3]"], tela: " 9" });
        passo(4, "O quinto.", { muda: { i: 4 }, teste: true });
        passo(5, "É o 7.", { le: ["v[4]"], tela: " 7" });
        passo(4, "Sumiram o 4 e o 6, e apareceram dois restos. Antes de seguir, grave a área no meio: `v[2 + i] = area[i]`.", { muda: { i: 5 }, teste: false, falha: "o 4 e o 6 não voltaram para o disco", errada: "tela" });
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
