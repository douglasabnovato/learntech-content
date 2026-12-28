// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const juntar = (nomes) => (nomes.length === 1 ? String(nomes[0]) : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`);
  const faixa = (de, ate) => Array.from({ length: ate - de + 1 }, (_, i) => de + i);
  const dizer = (letra) => (letra === " " ? "espaço" : letra);

  // O texto e, embaixo dele, o padrão, que começa na posição inicio. As marcas trazem posições do texto:
  // iguais e diferente foram comparadas agora; sabidas são iguais sem comparar; janela e errado só destacam.
  function alinhar(texto, padrao, inicio, { iguais = [], diferente = null, sabidas = [], janela = [], errado = [] } = {}) {
    const estado = (i) => (errado.includes(i) ? "errado" : i === diferente ? "atual" : iguais.includes(i) || janela.includes(i) ? "marcado" : "");
    const casas = (letras, de) => [...letras].map((letra, j) => ({ letra, coluna: de + j, estado: estado(de + j) }));
    const sinais = [...iguais.map((coluna) => ({ coluna, sinal: "=" })), ...sabidas.map((coluna) => ({ coluna, sinal: "•" }))];
    if (diferente !== null) sinais.push({ coluna: diferente, sinal: "≠" });
    const partes = [`Texto: ${[...texto].map(dizer).join(" ")}`];
    const cabem = texto.length - inicio;
    if (padrao) partes.push(`Padrão ${padrao}, a partir da posição ${inicio}${cabem < padrao.length ? `: só as ${cabem} primeiras letras cabem no texto` : ""}`);
    const lista = (nome, posicoes) => posicoes.length && partes.push(`${nome}: ${juntar(posicoes)}`);
    lista("Iguais nas posições", iguais);
    lista("Já se sabe que são iguais", sabidas);
    if (diferente !== null) partes.push(`Diferente na posição ${diferente}`);
    lista("Em destaque", janela);
    lista("Erro nas posições", errado);
    return { tipo: "alinhado", nome: padrao ? "Texto e padrão" : "Texto", texto: casas(texto, 0), padrao: casas(padrao, inicio), sinais, descricao: `${partes.join(". ")}.` };
  }

  // Colunas com um nome em cima e um valor embaixo. As marcas trazem índices de coluna.
  function tabela(nome, rotulos, valores, { atual = [], errado = null } = {}) {
    return { tipo: "tabela", nome, colunas: rotulos.map((rotulo, i) => ({ rotulo, valor: String(valores[i]), estado: i === errado ? "errado" : atual.includes(i) ? "atual" : "" })) };
  }

  const BRUTA = ["for (cada inicio) {", "  compara letra por letra;", "  se todas são iguais, achou;", "}"];
  const PREFIXO = ["while (j > 0 && p[i] != p[j])", "  j = prefixo[j - 1];", "if (p[i] == p[j]) j++;", "prefixo[i] = j;"];
  const KMP = ["if (t[i] == p[j]) j++, i++;", "else if (j == 0) i++;", "else j = prefixo[j - 1];", "if (j == m) achou;"];
  const HORSPOOL = ["compara de trás para a frente;", "se todas são iguais, achou;", "inicio += salto[última da janela];"];
  const SALTO = ["salto de toda letra = m;", "for (j = 0; j < m - 1; j++)", "  salto[p[j]] = m - 1 - j;"];
  const MASCARA = ["estado = (estado << 1) | 1;", "estado = estado & mascara[t[i]];", "if (último bit ligado) achou;"];
  const KARP = ["resto = resto da janela;", "if (resto != restoDoPadrao)", "  continue;", "confere letra por letra;"];

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    bruta: {
      titulo: "Força bruta: tentar em cada posição",
      codigo: BRUTA,
      rodar(foto) {
        const [t, p] = ["ANANANAS", "ANANAS"];
        foto(1, "Onde está ANANAS neste texto? Começamos na posição 0. Cinco letras são iguais, e a sexta não.", [alinhar(t, p, 0, { iguais: faixa(0, 4), diferente: 5 })], { comparações: 6 });
        foto(1, "O padrão anda uma casa e recomeça do zero. A primeira letra já é diferente.", [alinhar(t, p, 1, { diferente: 1 })], { comparações: 7 });
        foto(2, "Mais uma casa. Agora as seis são iguais: achou na posição 2. Várias letras do texto foram lidas duas vezes.", [alinhar(t, p, 2, { iguais: faixa(2, 7) })], { comparações: 13 });
      },
    },
    piorCaso: {
      titulo: "Força bruta: quando ela sofre",
      codigo: BRUTA,
      rodar(foto) {
        const [t, p] = ["AAAAAAAA", "AAAB"];
        foto(1, "Um texto muito repetido. A diferença só aparece na última letra do padrão.", [alinhar(t, p, 0, { iguais: faixa(0, 2), diferente: 3 })], { comparações: 4 });
        foto(1, "Anda uma casa, e as mesmas letras são lidas de novo.", [alinhar(t, p, 1, { iguais: faixa(1, 3), diferente: 4 })], { comparações: 8 });
        foto(1, "Depois de 5 tentativas, são 20 comparações para 8 letras, e o padrão nem estava lá.", [alinhar(t, p, 4, { iguais: faixa(4, 6), diferente: 7 })], { comparações: 20 });
      },
    },
    prefixo: {
      titulo: "KMP: a tabela de prefixos",
      codigo: PREFIXO,
      rodar(foto) {
        const p = "ANANAS";
        const letras = [...p];
        foto(3, "O padrão é comparado com ele mesmo. Em ANA, o maior começo que também é fim é o A, com 1 letra.", [alinhar(p, p, 2, { iguais: [2] }), tabela("Prefixo", letras, [0, 0, 1, "?", "?", "?"], { atual: [2] })], { i: 2, j: 1 });
        foto(3, "Em ANAN é o AN, com 2. Em ANANA é o ANA, com 3.", [alinhar(p, p, 2, { iguais: [2, 3, 4] }), tabela("Prefixo", letras, [0, 0, 1, 2, 3, "?"], { atual: [3, 4] })], { i: 4, j: 3 });
        foto(3, "O S não continua nenhum começo do padrão. O valor dele é 0, e a tabela está pronta.", [alinhar(p, p, 2, { sabidas: [2, 3, 4], diferente: 5 }), tabela("Prefixo", letras, [0, 0, 1, 2, 3, 0], { atual: [5] })], { i: 5, j: 0 });
      },
    },
    kmp: {
      titulo: "KMP: o texto nunca volta",
      codigo: KMP,
      rodar(foto) {
        const [t, p] = ["ANANANAS", "ANANAS"];
        const prefixo = (marcas) => tabela("Prefixo", [...p], [0, 0, 1, 2, 3, 0], marcas);
        foto(0, "Cinco letras são iguais, ANANA. A sexta não é. Até aqui, igual à força bruta.", [alinhar(t, p, 0, { iguais: faixa(0, 4), diferente: 5 }), prefixo()], { i: 5, j: 5, comparações: 6 });
        foto(2, "Casaram 5 letras, e a quinta casa da tabela diz 3. As 3 últimas letras lidas já são o começo do padrão: o ponto marca o que não precisa ser comparado de novo. Ele anda 2 casas, e o i não volta.", [alinhar(t, p, 2, { sabidas: [2, 3, 4] }), prefixo({ atual: [4] })], { i: 5, j: 3, comparações: 6 });
        foto(3, "A comparação continua de onde parou. Mais 3 letras iguais, e achou na posição 2. Foram 9 comparações, e não 13.", [alinhar(t, p, 2, { sabidas: [2, 3, 4], iguais: [5, 6, 7] }), prefixo()], { i: 8, j: 6, comparações: 9 });
      },
    },
    doZero: {
      titulo: "Erro: recomeçar o padrão do zero",
      codigo: ["if (t[i] == p[j]) j++;", "else j = 0;", "i++;"],
      rodar(foto) {
        const [t, p] = ["ANANANAS", "ANANAS"];
        foto(0, "Cinco letras são iguais, e a sexta não. Este programa não tem a tabela.", [alinhar(t, p, 0, { iguais: faixa(0, 4), diferente: 5 })], { i: 5, j: 5 });
        foto(1, "Ele zera o j e continua no texto. O padrão pulou da posição 0 para a 6. Só 2 letras dele ainda cabem no texto.", [alinhar(t, p, 6, { iguais: [6], diferente: 7 })], { i: 7, j: 1 });
        foto(2, "O texto acabou. O padrão começava na posição 2, e foi pulado.", [alinhar(t, p, 2, { errado: faixa(2, 7) })], { i: 8, j: 0 }, "ANANAS está no texto e não foi achado");
      },
    },
    saltos: {
      titulo: "Horspool: a tabela de saltos",
      codigo: SALTO,
      rodar(foto) {
        const doPadrao = (marcas) => tabela("Padrão, com as posições", ["0", "1", "2", "3"], [..."MALA"], marcas);
        const saltos = (valores, marcas) => tabela("Saltos", ["M", "A", "L", "outras"], valores, marcas);
        foto(0, "O padrão é MALA, com 4 letras. Se a letra do texto não está nele, dá para pular o padrão inteiro: 4 casas.", [doPadrao(), saltos(["?", "?", "?", 4], { atual: [3] })], { m: 4 });
        foto(2, "Se está, o salto é a distância até o fim. Da posição 0 até a 3, o M salta 3. O A da posição 1 salta 2, e o L salta 1.", [doPadrao({ atual: [0, 1, 2] }), saltos([3, 2, 1, 4], { atual: [0, 1, 2] })], { m: 4 });
        foto(1, "O último A não conta: o j para antes dele. A distância dele até o fim é 0, e um salto de 0 não sai do lugar.", [doPadrao({ atual: [3] }), saltos([3, 2, 1, 4])], { m: 4 });
      },
    },
    horspool: {
      titulo: "Horspool: pular letras sem ler",
      codigo: HORSPOOL,
      rodar(foto) {
        const [t, p] = ["VI UMA MALA", "MALA"];
        const saltos = (atual) => tabela("Saltos", ["M", "A", "L", "outras"], [3, 2, 1, 4], { atual });
        foto(2, "A comparação começa pela última letra: U não é A. O U não está no padrão, e o salto é de 4 casas.", [alinhar(t, p, 0, { diferente: 3 }), saltos([3])], { comparações: 1 });
        foto(2, "O M também não é A. Mas ele está no padrão. O salto de 3 casas põe o M do padrão embaixo dele.", [alinhar(t, p, 4, { diferente: 7 }), saltos([0])], { comparações: 2 });
        foto(1, "De trás para a frente, as 4 letras são iguais: achou na posição 7. São 11 letras no texto, e 6 delas nem foram lidas.", [alinhar(t, p, 7, { iguais: faixa(7, 10) }), saltos([])], { comparações: 6 });
      },
    },
    saltoZero: {
      titulo: "Erro: contar a última letra",
      codigo: ["for (j = 0; j < m; j++)", "  salto[p[j]] = m - 1 - j;", "inicio += salto[última da janela];"],
      rodar(foto) {
        const [t, p] = ["LAMA MALA", "MALA"];
        const saltos = (marcas) => tabela("Saltos", ["M", "A", "L", "outras"], [3, 0, 1, 4], marcas);
        foto(1, "Este programa vai até j < m, e não até m - 1. A última letra é um A, e o salto dele virou 0.", [saltos({ atual: [1] })]);
        foto(2, "O A é igual, e o M é diferente do L. A última letra da janela é o A: o padrão anda 0 casas.", [alinhar(t, p, 0, { iguais: [3], diferente: 2 }), saltos({ atual: [1] })], { inicio: 0 });
        foto(2, "Na volta seguinte, tudo se repete, no mesmo lugar.", [alinhar(t, p, 0, { iguais: [3], diferente: 2 }), saltos({ errado: 1 })], { inicio: 0 }, "o padrão não anda, e o programa não termina");
      },
    },
    mascaras: {
      titulo: "Shift-And: um bit para cada letra",
      codigo: ["for (j = 0; j < m; j++)", "  mascara[p[j]] |= 1 << j;"],
      rodar(foto) {
        const de = (nome, valores, marcas) => tabela(nome, ["A", "N", "A"], valores, marcas);
        foto(1, "O padrão é ANA. A máscara do A marca com 1 as posições em que o padrão tem A: a primeira e a terceira.", [de("Máscara do A", [1, 0, 1], { atual: [0, 2] })]);
        foto(1, "A máscara do N marca a segunda. Toda outra letra tem só zeros. Cada máscara cabe num número inteiro.", [de("Máscara do A", [1, 0, 1]), de("Máscara do N", [0, 1, 0], { atual: [1] }), de("Máscara das outras", [0, 0, 0])]);
      },
    },
    shiftAnd: {
      titulo: "Shift-And: buscar com contas de bits",
      codigo: MASCARA,
      rodar(foto) {
        const t = "BANANA";
        const estado = (valores, atual = []) => tabela("Estado: que começos do padrão terminam aqui?", ["A", "AN", "ANA"], valores, { atual });
        foto(1, "Procurando ANA. O B não está no padrão: nenhum começo termina nele.", [alinhar(t, "", 0, { janela: [0] }), estado([0, 0, 0])], { i: 0 });
        foto(1, "Com o A, a primeira casa liga: o começo “A” termina aqui.", [alinhar(t, "", 0, { janela: [1] }), estado([1, 0, 0], [0])], { i: 1 });
        foto(0, "Chega o N. Primeiro, a marca anda uma casa, e a primeira casa liga: outro ANA poderia começar aqui.", [alinhar(t, "", 0, { janela: [2] }), estado([1, 1, 0], [0, 1])], { i: 2 });
        foto(1, "A máscara do N só tem a segunda casa. A primeira apaga, e sobra o começo “AN”.", [alinhar(t, "", 0, { janela: [2] }), estado([0, 1, 0], [1])], { i: 2 });
        foto(2, "Com o A, a última casa liga: achou, da posição 1 à 3. A primeira casa também liga, porque este A pode começar outro ANA.", [alinhar(t, "", 0, { janela: [3] }), estado([1, 0, 1], [0, 2])], { i: 3 });
        foto(2, "E começou mesmo: depois do N e do A, outro ANA termina na posição 5. Os dois dividem o A do meio.", [alinhar(t, "", 0, { janela: [5] }), estado([1, 0, 1], [0, 2])], { i: 5 });
      },
    },
    karp: {
      titulo: "Rabin-Karp: comparar números",
      codigo: KARP,
      rodar(foto) {
        const [t, p] = ["14231", "31"];
        const restos = (janela) => ({ "resto da janela": janela, "resto do padrão": 9 });
        foto(2, "Procurando 31. O resto de 31 dividido por 11 é 9. O da primeira janela, 14, é 3. Os restos são diferentes: não é ela.", [alinhar(t, p, 0, { janela: [0, 1] })], restos(3));
        foto(0, "A janela anda: sai o 1 e entra o 2. Com uma conta só, o 14 vira 42: (14 - 10) · 10 + 2. O resto de 42 é 9, igual ao do padrão.", [alinhar(t, p, 1, { janela: [1, 2] })], restos(9));
        foto(3, "Restos iguais não garantem nada. Conferindo as letras, o 4 não é 3. Foi coincidência.", [alinhar(t, p, 1, { diferente: 1 })], restos(9));
        foto(3, "O 23 tem resto 1, e a janela passa direto. O 31 tem resto 9, e as letras conferem: achou na posição 3.", [alinhar(t, p, 3, { iguais: [3, 4] })], restos(9));
      },
    },
    semConferir: {
      titulo: "Erro: confiar no resto",
      codigo: ["if (resto == restoDoPadrao)", "  achou;", "// falta conferir as letras"],
      rodar(foto) {
        const [t, p] = ["14231", "31"];
        foto(0, "O resto de 42 por 11 é 9. O de 31 também é 9.", [alinhar(t, p, 1, { janela: [1, 2] })], { "resto da janela": 9, "resto do padrão": 9 });
        foto(1, "Este programa para aqui e responde: posição 1.", [alinhar(t, p, 1, { errado: [1, 2] })], { resposta: 1 }, "na posição 1 está o 42, e não o 31");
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
