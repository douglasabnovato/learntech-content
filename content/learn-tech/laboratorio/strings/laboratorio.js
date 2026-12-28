// Mostra um texto como uma fila de letras que termina em \0.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // letras("sol", 6) são as 6 caixas: s, o, l e três vezes o \0.
  const letras = (palavra, n) => Array.from({ length: n }, (_, i) => palavra[i] ?? "\\0");
  // ate("s", 3) são as posições s[0] a s[3].
  const ate = (nome, fim, inicio = 0) => Array.from({ length: fim - inicio + 1 }, (_, i) => `${nome}[${inicio + i}]`);
  // pondo("s", "ar", 3) são as letras de "ar" e o \0, a partir da posição 3.
  const pondo = (nome, palavra, inicio = 0) => Object.fromEntries(letras(palavra, palavra.length + 1).map((c, i) => [`${nome}[${inicio + i}]`, c]));

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    criar: {
      titulo: "Um texto é um vetor",
      codigo: ['char s[6] = "sol";', 'printf("%c\\n", s[0]);', "s[0] = 'g';", 'printf("%s\\n", s);'],
      rodar(passo) {
        passo(1, "Uma letra em cada caixa. O \\0 marca o fim. É um caractere só, escrito com dois sinais, como o `\\n`.", { cria: { s: letras("sol", 6) } });
        passo(2, "Uma letra só: `%c` e a posição.", { le: ["s[0]"], tela: "s\n" });
        passo(3, "Troca uma letra. Uma letra vai entre aspas simples, e um texto, entre aspas duplas.", { poe: { "s[0]": "g" } });
        passo(4, "O `%s` mostra letra por letra até achar o \\0. O \\0 não aparece.", { le: ate("s", 3), tela: "gol\n" });
      },
    },
    tamanho: {
      titulo: "Contar até o fim do texto",
      codigo: ['char s[6] = "sol";', "int n = 0;", "while (s[n] != '\\0') {", "  n++;", "}", 'printf("%d\\n", n);'],
      variaveis: ["n"],
      rodar(passo) {
        passo(1, "São 6 caixas, mas quantas letras?", { cria: { s: letras("sol", 6) } });
        passo(2, "O n conta as letras e também é a posição.", { muda: { n: 0 } });
        ["s", "o", "l"].forEach((c, i) => {
          passo(3, `A letra ${c} é diferente de \\0? Sim.`, { le: [`s[${i}]`], teste: true });
          passo(4, ["Uma letra.", "Duas.", "Três."][i], { muda: { n: i + 1 } });
        });
        passo(3, "Achou o \\0. O laço para sem saber quantas caixas o vetor tem.", { le: ["s[3]"], teste: false });
        passo(6, "São 3 letras. A função `strlen(s)` faz esta mesma conta.", { tela: "3\n" });
      },
    },
    semLugar: {
      titulo: "Erro: sem lugar para o \\0",
      codigo: ['char s[3] = "sol";', 'printf("%s\\n", s);'],
      rodar(passo) {
        passo(1, "Três letras em três caixas. O C aceita, mas não sobrou lugar para o \\0.", { cria: { s: ["s", "o", "l"] } });
        passo(2, "O `%s` procura o \\0 e passa do fim do vetor. O certo é uma caixa a mais: `char s[4]`.", { le: ["s[0]", "s[1]", "s[2]"], falha: "o texto não tem onde terminar", errada: "s[3]" });
      },
    },
    igual: {
      titulo: "Erro: comparar textos com ==",
      codigo: ['char a[4] = "sim";', 'char b[4] = "sim";', "if (a == b) {", '  printf("Iguais\\n");', "} else {", '  printf("Diferentes\\n");', "}"],
      rodar(passo) {
        passo(1, "Um texto.", { cria: { a: letras("sim", 4) } });
        passo(2, "Outro texto, com as mesmas letras, em outras caixas.", { cria: { b: letras("sim", 4) } });
        passo(3, "Com vetores, o == pergunta se são as mesmas caixas, e não se as letras são iguais. Não são.", { teste: false });
        passo(6, "Nenhuma letra foi olhada. Para comparar o conteúdo, use `strcmp`.", { tela: "Diferentes\n", falha: "os textos são iguais, e a tela diz o contrário", errada: "tela" });
      },
    },
    comparar: {
      titulo: "Comparar com strcmp",
      codigo: ['char a[4] = "sim";', 'char b[4] = "sim";', "int r = strcmp(a, b);", "if (r == 0) {", '  printf("Iguais\\n");', "}"],
      variaveis: ["r"],
      rodar(passo) {
        passo(1, "Um texto.", { cria: { a: letras("sim", 4) } });
        passo(2, "O outro.", { cria: { b: letras("sim", 4) } });
        passo(3, "O `strcmp` compara letra com letra até achar uma diferença ou o \\0. Não achou diferença: devolve 0.", { muda: { r: 0 }, le: [...ate("a", 3), ...ate("b", 3)] });
        passo(4, "Cuidado: 0 quer dizer iguais. Leia como \"nenhuma diferença\".", { teste: true });
        passo(5, "Agora sim. Se fossem diferentes, o sinal de r diria qual vem antes.", { tela: "Iguais\n" });
      },
    },
    juntar: {
      titulo: "Juntar dois textos",
      codigo: ['char s[7] = "sol";', 'strcat(s, "ar");', 'printf("%s\\n", s);'],
      rodar(passo) {
        passo(1, "Sobram caixas: serão necessárias.", { cria: { s: letras("sol", 7) } });
        passo(2, "O `strcat` acha o \\0, escreve por cima dele e põe outro no fim. 3 letras, mais 2, mais o \\0: precisa de 6 caixas.", { poe: pondo("s", "ar", 3), le: ate("s", 2) });
        passo(3, "Se não coubesse, ele passaria do fim do vetor sem avisar. Quem confere é você.", { le: ate("s", 5), tela: "solar\n" });
      },
    },
    palavra: {
      titulo: "Erro: o sobrenome sumiu",
      codigo: ['char nome[6] = "";', 'scanf("%5s", nome);', 'printf("Oi, %s\\n", nome);'],
      teclas: ["E", "v", "a", "espaço", "L", "u", "z", "Enter"],
      rodar(passo) {
        passo(1, "Um texto vazio: o \\0 já está na primeira caixa.", { cria: { nome: letras("", 6) } });
        passo(2, "O `%s` lê uma palavra e para no espaço. O 5 é o máximo de letras: sobra uma caixa para o \\0. O nome vai sem &.", { poe: pondo("nome", "Eva"), agora: [0, 1, 2] });
        passo(3, "O resto ficou na fila do teclado. Para ler a linha toda, use `fgets`.", { le: ate("nome", 3), usadas: [0, 1, 2], tela: "Oi, Eva\n", falha: "a pessoa digitou Eva Luz", errada: "tela" });
      },
    },
    linha: {
      titulo: "Ler uma linha com fgets",
      codigo: ['char s[7] = "";', "fgets(s, 7, stdin);", "int n = strlen(s);", "if (n > 0 && s[n-1] == '\\n') {", "  s[n-1] = '\\0';", "}", 'printf("Oi, %s!\\n", s);'],
      variaveis: ["n"],
      teclas: ["E", "v", "a", "Enter"],
      rodar(passo) {
        passo(1, "Sete caixas.", { cria: { s: letras("", 7) } });
        passo(2, "O `fgets` lê até o Enter, com espaços e tudo, e nunca passa de 7 caixas. O Enter vem junto.", { poe: { "s[0]": "E", "s[1]": "v", "s[2]": "a", "s[3]": "Enter", "s[4]": "\\0" }, agora: [0, 1, 2, 3] });
        passo(3, "Quatro: o Enter conta como letra.", { muda: { n: 4 }, le: ate("s", 4), usadas: [0, 1, 2, 3] });
        passo(4, "A última letra está em n − 1. É o Enter? Sim. No código, ele se escreve `'\\n'`.", { le: ["s[3]"], teste: true, usadas: [0, 1, 2, 3] });
        passo(5, "Põe o \\0 no lugar do Enter. O texto ficou mais curto.", { poe: { "s[3]": "\\0" }, usadas: [0, 1, 2, 3] });
        passo(7, "Sem a troca, a exclamação cairia na linha de baixo.", { le: ate("s", 3), usadas: [0, 1, 2, 3], tela: "Oi, Eva!\n" });
      },
    },
    numero: {
      titulo: "Uma letra também é um número",
      codigo: ["char c = 'd';", 'printf("%d\\n", c);', "int k = c - 'a';", "c = 'A' + k;", 'printf("%c\\n", c);'],
      variaveis: ["c", "k"],
      rodar(passo) {
        passo(1, "O computador guarda números. Cada letra tem o seu, numa tabela.", { muda: { c: "d" } });
        passo(2, "Com `%d`, aparece o número da letra d.", { tela: "100\n" });
        passo(3, "As letras vêm em ordem: a é 97, b é 98, c é 99, d é 100. O d está 3 depois do a.", { muda: { k: 3 } });
        passo(4, "Três depois do A está o D. Não é preciso decorar os números.", { muda: { c: "D" } });
        passo(5, "A letra ficou maiúscula. A função `toupper` faz isso.", { tela: "D\n" });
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
