// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const CASA = 34;
  const VAO = 14;
  const juntar = (nomes) => (nomes.length === 1 ? String(nomes[0]) : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`);
  const faixa = (de, ate) => Array.from({ length: ate - de + 1 }, (_, i) => de + i);
  const estadoDe = (quem, { atual = [], marcados = [], errado = [] }) => (errado.includes(quem) ? "errado" : atual.includes(quem) ? "atual" : marcados.includes(quem) ? "marcado" : "");

  // Uma fila de letras, com a posição em cima de cada uma. As marcas trazem posições.
  function letras(nome, texto, marcas = {}) {
    const casas = [...texto].map((letra, i) => ({ letra, coluna: i, estado: estadoDe(i, marcas) }));
    const destaque = casas.filter((c) => c.estado).map((c) => c.coluna);
    return { tipo: "letras", nome, casas, descricao: `${nome}: ${[...texto].join(" ") || "nada"}.${destaque.length ? ` Em destaque: ${destaque.length === 1 ? "posição" : "posições"} ${juntar(destaque)}.` : ""}` };
  }

  // Colunas com um nome em cima e um valor embaixo. As marcas trazem nomes de coluna.
  function tabela(nome, colunas, marcas = {}) {
    return { tipo: "tabela", nome, colunas: colunas.map(([rotulo, valor]) => ({ rotulo: String(rotulo), valor: String(valor), estado: estadoDe(rotulo, marcas) })) };
  }

  // Uma ou mais árvores, lado a lado. Folha: { letra, vezes }. Outro nó: { vezes, filhos: [esq, dir] }.
  // As marcas trazem letras, nas folhas, e somas, nos outros nós.
  function floresta(nome, raizes, marcas = {}) {
    const nos = [];
    const linhas = [];
    let livre = 0;
    const andar = (p, nivel) => {
      const filhos = (p.filhos ?? []).map((f) => andar(f, nivel + 1));
      const valor = String(p.letra ?? p.vezes);
      const eu = { valor, nivel, rotulo: p.letra ? `${p.vezes}` : "", estado: estadoDe(p.letra ?? p.vezes, marcas) };
      if (filhos.length > 0) eu.x = (filhos[0].x + filhos[1].x) / 2;
      else {
        eu.x = livre + CASA / 2;
        livre += CASA + VAO;
      }
      nos.push(eu);
      filhos.forEach((f, bit) => linhas.push({ pai: eu, filho: f, rotulo: String(bit) }));
      return eu;
    };
    raizes.forEach((r) => andar(r, 0));
    // Para o leitor de tela, primeiro as raízes e depois uma frase para cada soma, de cima para baixo.
    const contar = (p) => (p.letra ? `${p.letra}, ${p.vezes} ${p.vezes === 1 ? "vez" : "vezes"}` : `soma ${p.vezes}`);
    const andares = [...raizes];
    for (const p of andares) andares.push(...(p.filhos ?? []));
    const frases = andares.filter((p) => p.filhos).map((p) => `Soma ${p.vezes}: no 0, ${contar(p.filhos[0])}; no 1, ${contar(p.filhos[1])}`);
    if (raizes.length > 1) frases.unshift(raizes.map(contar).join("; "));
    const destaque = nos.filter((n) => n.estado).map((n) => n.valor);
    return { tipo: "arvore", nome, nos, linhas, descricao: `${nome}. ${frases.join(". ")}.${destaque.length ? ` Em destaque: ${juntar(destaque)}.` : ""}` };
  }

  // A árvore de ARARAQUARA.
  const folha = (letra, vezes) => ({ letra, vezes });
  const soma = (a, b) => ({ vezes: a.vezes + b.vezes, filhos: [a, b] });
  const [A, Q, R, U] = [folha("A", 5), folha("Q", 1), folha("R", 3), folha("U", 1)];
  const QU = soma(Q, U);
  const QUR = soma(QU, R);
  const PRONTA = soma(A, QUR);
  const CODIGOS = [["A", "0"], ["R", "11"], ["Q", "100"], ["U", "101"]];

  const REPETIR = ["conta as letras iguais seguidas;", "if (vezes >= 3)", "  escreve o número e a letra;", "else", "  escreve as letras;"];
  const HUFFMAN = ["conta cada letra;", "while (há mais de uma árvore) {", "  tira as duas de menor soma;", "  junta as duas numa só;", "}"];
  const LER = ["no = raiz;", "for (cada bit)", "  no = bit == 0 ? no->esq : no->dir;", "  if (é folha) { escreve; no = raiz; }"];
  const LZ = ["procura para trás o maior trecho igual;", "escreve (volta, copia, próxima);", "anda copia + 1 letras;"];
  const DESLZ = ["for (k = 0; k < copia; k++)", "  s += s[s.size() - volta];", "s += proxima;"];
  const DOCUMENTOS = [[1, "o gato viu o rato"], [2, "o rato viu o queijo"], [3, "o gato comeu o queijo"]];
  const INTERSECAO = ["while (há itens nas duas listas) {", "  if (x[i] < y[j]) i++;", "  else if (y[j] < x[i]) j++;", "  else { achou; i++; j++; }", "}"];

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    repeticoes: {
      titulo: "Repetições: 4A em vez de AAAA",
      codigo: REPETIR,
      rodar(foto) {
        const t = "AAAABBBCCD";
        foto(2, "Quatro letras A seguidas viram duas: o número 4 e o A.", [letras("Texto", t, { marcados: faixa(0, 3) }), letras("Código", "4A", { atual: [0, 1] })]);
        foto(2, "Três letras B viram 3B. Já economizou uma.", [letras("Texto", t, { marcados: faixa(4, 6) }), letras("Código", "4A3B", { atual: [2, 3] })]);
        foto(4, "Dois C viram os mesmos dois C: 2C não economiza nada. O D também fica como está, porque 1D gastaria uma letra a mais. De 10 letras, ficaram 7.", [letras("Texto", t, { marcados: [7, 8, 9] }), letras("Código", "4A3BCCD", { atual: [4, 5, 6] })]);
      },
    },
    contarTudo: {
      titulo: "Erro: contar também o que não se repete",
      codigo: ["conta as letras iguais seguidas;", "escreve o número e a letra;"],
      rodar(foto) {
        foto(1, "Este programa escreve sempre o número. O B de BANANA vira 1B.", [letras("Texto", "BANANA", { marcados: [0] }), letras("Código", "1B", { atual: [0, 1] })]);
        foto(1, "Nenhuma letra se repete em seguida. Cada uma virou duas.", [letras("Texto", "BANANA"), letras("Código", "1B1A1N1A1N1A", { errado: faixa(0, 11) })], { "letras no texto": 6, "letras no código": 12 }, "o código ficou com o dobro do tamanho do texto");
      },
    },
    montar: {
      titulo: "Huffman: montar a árvore",
      codigo: HUFFMAN,
      rodar(foto) {
        foto(0, "ARARAQUARA tem 5 A, 3 R, 1 Q e 1 U. Cada letra começa como uma árvore de um nó só.", [floresta("Árvores", [A, Q, R, U])]);
        foto(3, "As duas menores são o Q e o U. Elas viram uma árvore com soma 2. Uma fica do lado do 0, e a outra, do lado do 1.", [floresta("Árvores", [A, R, QU], { atual: [2], marcados: ["Q", "U"] })]);
        foto(3, "Agora as menores são a de soma 2 e o R, com 3. Juntas, somam 5.", [floresta("Árvores", [A, QUR], { atual: [5], marcados: [2, "R"] })]);
        foto(3, "Sobraram o A, com 5, e a de soma 5. Juntas, 10: é o tamanho do texto. O A, que mais aparece, ficou perto da raiz.", [floresta("Árvore", [PRONTA], { atual: [10], marcados: ["A", 5] })]);
      },
    },
    codificar: {
      titulo: "Huffman: ler os códigos na árvore",
      codigo: ["desce da raiz até a letra;", "junta os bits do caminho;", "troca cada letra pelo código;"],
      rodar(foto) {
        foto(1, "O código de uma letra é o caminho até ela. Para o U: 1, 0 e 1.", [floresta("Árvore", [PRONTA], { atual: ["U"], marcados: [2, 5, 10] }), tabela("Códigos", [["U", "101"]], { atual: ["U"] })]);
        foto(1, "A letra mais comum tem o código mais curto. O Q e o U, raros, têm os mais longos.", [floresta("Árvore", [PRONTA]), tabela("Códigos", CODIGOS)]);
        foto(2, "ARARAQUARA cabe em 17 bits. Com 2 bits para cada letra seriam 20, e com 8, 80. Falta contar a tabela, que também precisa ir junto.", [tabela("Texto em bits", [..."ARARAQUARA"].map((l) => [l, Object.fromEntries(CODIGOS)[l]])), tabela("Códigos", CODIGOS)], { bits: 17 });
      },
    },
    decodificar: {
      titulo: "Huffman: voltar dos bits para as letras",
      codigo: LER,
      rodar(foto) {
        const bits = "110101";
        foto(2, "Os bits são 110101. Do 1, a leitura vai para a direita. Do outro 1, para a direita de novo: chegou ao R.", [letras("Bits", bits, { marcados: [0, 1] }), floresta("Árvore", [PRONTA], { atual: ["R"], marcados: [10, 5] })], { saída: "R" });
        foto(3, "É uma folha: escreve o R e volta para a raiz. O próximo bit é 0, e à esquerda está o A.", [letras("Bits", bits, { marcados: [2] }), floresta("Árvore", [PRONTA], { atual: ["A"], marcados: [10] })], { saída: "RA" });
        foto(3, "Os três últimos bits, 101, levam ao U. Não foi preciso nenhum separador: chegar numa folha já diz que a letra acabou.", [letras("Bits", bits, { marcados: [3, 4, 5] }), floresta("Árvore", [PRONTA], { atual: ["U"], marcados: [10, 5, 2] })], { saída: "RAU" });
      },
    },
    ambiguo: {
      titulo: "Erro: um código é o começo do outro",
      codigo: ["codigo['A'] = \"0\";", "codigo['R'] = \"1\";", "codigo['Q'] = \"01\";", "lê os bits 01"],
      rodar(foto) {
        foto(2, "Estes códigos são ainda mais curtos, e foram escolhidos sem árvore. O do A é o começo do código do Q.", [tabela("Códigos", [["A", "0"], ["R", "1"], ["Q", "01"]], { marcados: ["A", "Q"] })]);
        foto(3, "O arquivo tem 01. É AR ou é Q? Na árvore de Huffman isso não acontece, porque as letras ficam só nas folhas.", [letras("Bits", "01", { errado: [0, 1] }), tabela("Códigos", [["A", "0"], ["R", "1"], ["Q", "01"]])], { "uma leitura": "AR", "outra leitura": "Q" }, "não dá para saber qual era o texto");
      },
    },
    lz: {
      titulo: "LZ77: apontar para o que já passou",
      codigo: LZ,
      rodar(foto) {
        const t = "TARTARUGA";
        const trios = (n, marcas) => tabela("Código", [["1º", "0, 0, T"], ["2º", "0, 0, A"], ["3º", "0, 0, R"], ["4º", "3, 3, U"], ["5º", "0, 0, G"], ["6º", "0, 0, A"]].slice(0, n), marcas);
        foto(1, "No começo não há nada para trás. As três primeiras letras saem como estão: volte 0, copie 0 e escreva a letra.", [letras("Texto", t, { atual: [0, 1, 2] }), trios(3, { atual: ["1º", "2º", "3º"] })]);
        foto(0, "Na posição 3 vem TAR, e ele já apareceu 3 casas atrás.", [letras("Texto", t, { atual: [3, 4, 5], marcados: [0, 1, 2] }), trios(3)], { volta: 3, copia: 3 });
        foto(1, "Um trio só cobre 4 letras: volte 3, copie 3 e escreva o U.", [letras("Texto", t, { atual: [3, 4, 5, 6], marcados: [0, 1, 2] }), trios(4, { atual: ["4º"] })], { volta: 3, copia: 3 });
        foto(1, "O G é novo. O último A já apareceu, mas todo trio termina com uma letra, e só sobrou ela.", [letras("Texto", t, { atual: [7, 8] }), trios(6, { atual: ["5º", "6º"] })]);
      },
    },
    copia: {
      titulo: "LZ77: copiar o que a cópia escreve",
      codigo: DESLZ,
      rodar(foto) {
        const trio = tabela("Trio", [["volta", 2], ["copia", 3], ["próxima", "D"]]);
        foto(1, "Já saiu BAN. O trio manda voltar 2 casas e copiar 3 letras. Mas só existem 2 letras dali para a frente.", [letras("Saída", "BAN", { marcados: [1, 2] }), trio], { k: 0 });
        foto(1, "Copiando uma letra por vez, dá certo. As duas primeiras são o A e o N.", [letras("Saída", "BANAN", { atual: [3, 4], marcados: [1, 2] }), trio], { k: 1 });
        foto(1, "A terceira é o A que a própria cópia acabou de escrever.", [letras("Saída", "BANANA", { atual: [5], marcados: [3] }), trio], { k: 2 });
        foto(2, "Por fim, a próxima letra, o D.", [letras("Saída", "BANANAD", { atual: [6] }), trio]);
      },
    },
    voltaDemais: {
      titulo: "Erro: acreditar no número do arquivo",
      codigo: ["// falta conferir a volta", "for (k = 0; k < copia; k++)", "  s += s[s.size() - volta];"],
      rodar(foto) {
        const trio = (marcas) => tabela("Trio", [["volta", 9], ["copia", 3], ["próxima", "D"]], marcas);
        foto(0, "O arquivo está estragado: manda voltar 9 casas, e só saíram 3 letras.", [letras("Saída", "BAN"), trio({ marcados: ["volta"] })], { "s.size()": 3 });
        foto(2, "3 menos 9 é antes do começo. O programa lê uma memória que não é do texto.", [letras("Saída", "BAN"), trio({ errado: ["volta"] })], { "s.size()": 3 }, "leitura fora do texto, e o resultado é imprevisível");
      },
    },
    indice: {
      titulo: "Índice: da palavra ao documento",
      codigo: ["for (cada documento)", "  for (cada palavra dele)", "    põe o documento na lista;"],
      rodar(foto) {
        const doc = (marcas) => tabela("Documentos", DOCUMENTOS, marcas);
        foto(2, "Três textos. O primeiro entra no índice: cada palavra ganha uma lista, com o número 1.", [doc({ atual: [1] }), tabela("Índice", [["gato", 1], ["o", 1], ["rato", 1], ["viu", 1]], { atual: ["gato", "o", "rato", "viu"] })]);
        foto(2, "No segundo, o queijo é novo. As outras já tinham lista e ganham mais um número.", [doc({ atual: [2] }), tabela("Índice", [["gato", 1], ["o", "1, 2"], ["queijo", 2], ["rato", "1, 2"], ["viu", "1, 2"]], { atual: ["o", "queijo", "rato", "viu"] })]);
        const pronto = [["comeu", 3], ["gato", "1, 3"], ["o", "1, 2, 3"], ["queijo", "2, 3"], ["rato", "1, 2"], ["viu", "1, 2"]];
        foto(2, "Com o terceiro, o índice está pronto. As palavras ficam em ordem alfabética, e os números de cada lista também estão em ordem.", [doc({ atual: [3] }), tabela("Índice", pronto, { atual: ["comeu", "gato", "o", "queijo"] })]);
        foto(2, "Para saber onde está “gato”, basta ler a lista dele: 1 e 3. Nenhum texto é relido.", [doc({ marcados: [1, 3] }), tabela("Índice", pronto, { marcados: ["gato"] })]);
      },
    },
    nosDois: {
      titulo: "Índice: gato E queijo",
      codigo: INTERSECAO,
      rodar(foto) {
        const listas = (i, j) => [tabela("gato", [["0", 1], ["1", 3]], { atual: [String(i)] }), tabela("queijo", [["0", 2], ["1", 3]], { atual: [String(j)] })];
        foto(1, "As duas listas estão em ordem. O 1 é menor que o 2: o documento 1 não tem queijo. Anda o i.", listas(0, 0), { i: 0, j: 0, achados: "nenhum" });
        foto(2, "O 2 é menor que o 3: o documento 2 não tem gato. Anda o j.", listas(1, 0), { i: 1, j: 0, achados: "nenhum" });
        foto(3, "Os dois são 3: achou. Cada lista foi lida uma vez só.", listas(1, 1), { i: 1, j: 1, achados: 3 });
      },
    },
    frase: {
      titulo: "Índice: uma frase exata",
      codigo: ["procura os documentos com as duas;", "for (cada posição da primeira)", "  a segunda está na posição + 1?"],
      rodar(foto) {
        const doc = (n, marcas) => tabela(`Documento ${n}`, DOCUMENTOS[n - 1][1].split(" ").map((p, i) => [String(i), p]), marcas);
        foto(0, "Onde está a frase “rato viu”? As duas palavras estão nos documentos 1 e 2. Mas juntas, e nesta ordem?", [doc(1, { marcados: ["2", "4"] }), doc(2, { marcados: ["1", "2"] })]);
        foto(2, "O índice guarda também as posições. No documento 1, o rato está na 4, e o viu, na 2. Não serve.", [doc(1, { atual: ["4"], marcados: ["2"] })], { rato: 4, viu: 2 });
        foto(2, "No documento 2, o rato está na 1, e o viu, na 2, logo depois. Achou.", [doc(2, { atual: ["1", "2"] })], { rato: 1, viu: 2 });
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, desenhos, variaveis = {}, falha = null) => fotos.push({ linha, texto, falha, desenhos, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
