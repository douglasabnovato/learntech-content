// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const CASA = 34;
  const VAO = 14;
  const juntar = (nomes) => (nomes.length === 1 ? String(nomes[0]) : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`);
  const estadoDe = (quem, { atual = [], marcados = [], errado = [] }) => (errado.includes(quem) ? "errado" : atual.includes(quem) ? "atual" : marcados.includes(quem) ? "marcado" : "");

  // Colunas com um nome em cima e um valor embaixo. As marcas trazem nomes de coluna.
  function tabela(nome, colunas, marcas = {}) {
    return { tipo: "tabela", nome, colunas: colunas.map(([rotulo, valor]) => ({ rotulo: String(rotulo), valor: String(valor), estado: estadoDe(rotulo, marcas) })) };
  }

  // Um nó: { id, valor, chamado, embaixo, fim, filhos: [{ lado, rotulo, no }] }. As marcas trazem ids.
  // O lado é -1, 0 ou 1. Sem lado, os filhos se repartem dos dois lados do pai.
  function arvore(nome, raiz, marcas) {
    const nos = [];
    const linhas = [];
    let livre = 0;
    const andar = (p, nivel) => {
      const lados = p.filhos.map((f) => f.lado);
      const filhos = p.filhos.map((f) => andar(f.no, nivel + 1));
      const eu = { valor: p.valor, nivel, embaixo: p.embaixo ?? "", fim: p.fim ?? false, estado: estadoDe(p.id, marcas) };
      const centro = filhos[lados.indexOf(0)];
      if (centro) eu.x = centro.x;
      else if (filhos.length > 0) eu.x = (filhos[0].x + filhos.at(-1).x) / 2;
      else {
        eu.x = livre + CASA / 2;
        livre += CASA + VAO;
      }
      nos.push(eu);
      filhos.forEach((filho, i) => linhas.push({ pai: eu, filho, rotulo: p.filhos[i].rotulo ?? "" }));
      return eu;
    };
    andar(raiz, 0);
    const chamar = (p) => p.chamado ?? p.valor;
    // Para o leitor de tela, uma frase para cada nó com filhos, de cima para baixo.
    const andares = [raiz];
    for (const p of andares) andares.push(...p.filhos.map((f) => f.no));
    const frases = andares.filter((p) => p.filhos.length > 0).map((p) => `${p === raiz ? raiz.abre : p.frase}: ${p.filhos.map((f) => `${f.dito ?? ""}${chamar(f.no)}${f.no.fim ? ", fim de palavra" : ""}`).join("; ")}`);
    if (frases.length === 0) frases.push(chamar(raiz));
    const destaque = andares.filter((p) => estadoDe(p.id, marcas)).map((p) => p.dito ?? chamar(p));
    return { tipo: "arvore", nome, nos, linhas, descricao: `${nome}. ${frases.join(". ")}.${destaque.length ? ` Em destaque: ${juntar(destaque)}.` : ""}` };
  }

  // A trie com estas palavras. O id de cada nó é o caminho até ele. semMarca traz caminhos sem fim de palavra.
  function trie(palavras, marcas = {}, semMarca = []) {
    const raiz = { id: "", valor: "raiz", abre: "Raiz", filhos: [] };
    for (const palavra of [...palavras, ...semMarca]) {
      let no = raiz;
      for (let i = 0; i < palavra.length; i++) {
        let passo = no.filhos.find((f) => f.no.valor === palavra[i]);
        if (!passo) {
          passo = { no: { id: palavra.slice(0, i + 1), dito: palavra.slice(0, i + 1), frase: `Em ${palavra.slice(0, i + 1)}`, valor: palavra[i], filhos: [] } };
          no.filhos.push(passo);
          no.filhos.sort((a, b) => (a.no.valor < b.no.valor ? -1 : 1));
        }
        no = passo.no;
      }
      no.fim = palavras.includes(palavra);
    }
    return arvore("Trie", raiz, marcas);
  }

  // A árvore ternária, com as palavras na ordem de chegada. O id também é o caminho de letras.
  function ternaria(palavras, marcas = {}) {
    const topo = { filhos: [] };
    const SAIDAS = { "-1": ["<", "menor "], 0: ["=", "depois "], 1: [">", "maior "] };
    const ir = (no, lado, id) => {
      let passo = no.filhos.find((f) => f.lado === lado);
      if (!passo) {
        passo = { lado, rotulo: SAIDAS[lado][0], dito: SAIDAS[lado][1], no: { id, dito: id, abre: `Raiz, ${id}`, frase: `Em ${id}`, valor: id.at(-1), filhos: [] } };
        no.filhos.push(passo);
        no.filhos.sort((a, b) => a.lado - b.lado);
      }
      return passo.no;
    };
    for (const palavra of palavras) {
      let no = topo;
      for (let i = 0; i < palavra.length; i++) {
        const id = palavra.slice(0, i + 1);
        no = ir(no, 0, id);
        while (no.valor !== palavra[i]) no = ir(no, palavra[i] < no.valor ? -1 : 1, id);
      }
      no.fim = true;
    }
    return arvore("Árvore ternária", topo.filhos[0].no, marcas);
  }

  // As chaves da Patricia. Ligar monta um nó que olha um bit.
  const CHAVES = { A: "0010", B: "0110", C: "1001", D: "1011" };
  const folha = (letra) => ({ id: letra, valor: letra, chamado: `${letra}, ${CHAVES[letra]}`, dito: letra, embaixo: CHAVES[letra], filhos: [] });
  const ligar = (bit, zero, um) => ({ id: bit, valor: `bit ${bit}`, abre: `Raiz, bit ${bit}`, frase: `Bit ${bit}`, filhos: [{ rotulo: "0", dito: "no 0, ", no: zero }, { rotulo: "1", dito: "no 1, ", no: um }] });
  const patricia = (raiz, marcas = {}) => arvore("Árvore Patricia", raiz, marcas);
  const PRONTA = ligar(0, ligar(1, folha("A"), folha("B")), ligar(2, folha("C"), folha("D")));
  const procurada = (chave, marcas) => tabela(`Chave procurada, ${chave}, bit por bit`, [...chave].map((b, i) => [i, b]), marcas);

  const INSERIR = ["no = raiz;", "for (cada letra)", "  no = o filho com a letra;", "  // se não há, cria", "no->fim = true;"];
  const BUSCAR = ["no = raiz;", "for (cada letra)", "  no = o filho com a letra;", "  if (não há) return false;", "return no->fim;"];
  const REMOVER = ["desce até o fim da palavra;", "no->fim = false;", "while (sem marca e sem filhos)", "  apaga o nó e sobe;"];
  const TERNARIA = ["if (letra < no->letra)", "  no = no->menor;", "else if (letra > no->letra)", "  no = no->maior;", "else { no = no->meio; i++; }"];
  const PATRICIA = ["acha o primeiro bit diferente;", "cria um nó com o índice dele;", "liga a chave nova e o resto;"];
  const DESCER = ["while (não é folha)", "  olha o bit que o nó diz;", "return folha == chave;"];

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    inserir: {
      titulo: "Trie: inserir palavras",
      codigo: INSERIR,
      rodar(foto) {
        foto(4, "A palavra “mar” cria um nó para cada letra. A borda dupla marca o fim de uma palavra.", [trie(["mar"], { atual: ["m", "ma", "mar"] })]);
        foto(4, "“mapa” aproveita o m e o a. Só o p e o último a são novos.", [trie(["mar", "mapa"], { atual: ["map", "mapa"], marcados: ["m", "ma"] })]);
        foto(4, "“sol” não aproveita nada, e começa outro ramo na raiz. São 10 letras em 8 nós, sem contar a raiz.", [trie(["mar", "mapa", "sol"], { atual: ["s", "so", "sol"] })]);
      },
    },
    buscar: {
      titulo: "Trie: buscar uma palavra",
      codigo: BUSCAR,
      rodar(foto) {
        const t = (marcas) => trie(["mar", "mapa", "sol"], marcas);
        foto(2, "Procurando “mapa”. A raiz tem o m, e o m tem o a.", [t({ atual: ["ma"], marcados: ["m"] })], { "letras lidas": 2 });
        foto(4, "Depois, o p e o a. O último nó tem a borda dupla: a palavra está guardada. São 4 letras, mesmo com milhares de palavras na trie.", [t({ atual: ["mapa"], marcados: ["m", "ma", "map"] })], { "letras lidas": 4 });
        foto(3, "E “mel”? O m só tem o a. Não há um e: a palavra não está, e a busca parou na segunda letra.", [t({ atual: ["m"] })], { "letras lidas": 2 });
      },
    },
    prefixo: {
      titulo: "Trie: completar o que foi digitado",
      codigo: ["no = desce pelo prefixo;", "visita tudo embaixo dele;", "cada fim é uma palavra;"],
      rodar(foto) {
        const t = (marcas) => trie(["mar", "mapa", "sol"], marcas);
        foto(0, "Alguém digitou “ma”. A busca desce duas letras.", [t({ atual: ["ma"], marcados: ["m"] })]);
        foto(2, "Tudo o que está embaixo começa com “ma”. Há dois fins de palavra: “mapa” e “mar”. O ramo do s nem foi visitado.", [t({ atual: ["mapa", "mar"], marcados: ["ma", "map"] })], { sugestões: "mapa, mar" });
      },
    },
    semMarca: {
      titulo: "Erro: esquecer a marca de fim",
      codigo: ["no = desce pela palavra;", "return no != nullptr;"],
      rodar(foto) {
        foto(0, "Só “solar” foi guardada. Procurando “sol”: as três letras estão lá, no começo de “solar”.", [trie(["solar"], { atual: ["sol"], marcados: ["s", "so"] })]);
        foto(1, "Este programa só pergunta se chegou a um nó. Ele não vê que falta a borda dupla.", [trie(["solar"], { errado: ["sol"] })], { resposta: "true" }, "respondeu que “sol” está guardada, e ela não está");
      },
    },
    remover: {
      titulo: "Trie: remover uma palavra",
      codigo: REMOVER,
      rodar(foto) {
        foto(1, "Tirando “solar”. Primeiro, o r perde a marca de fim.", [trie(["sol"], { atual: ["solar"] }, ["solar"])]);
        foto(3, "O r não tem marca nem filhos: sai. O a de cima fica igual, e sai também.", [trie(["sol"], { marcados: ["sol"] })]);
        foto(2, "O l tem a marca, porque é o fim de “sol”. A subida para aqui.", [trie(["sol"], { atual: ["sol"] })]);
      },
    },
    removerDemais: {
      titulo: "Erro: apagar o nó de outra palavra",
      codigo: ["desce até o fim da palavra;", "apaga o último nó;"],
      rodar(foto) {
        foto(0, "Tirando “sol”. O fim dela é o l, mas “solar” também passa por ele.", [trie(["sol", "solar"], { atual: ["sol"], marcados: ["sola", "solar"] })]);
        foto(1, "Com o l, foi embora tudo o que estava embaixo dele. Bastava tirar a marca de fim.", [trie([], { errado: ["so"] }, ["so"])], {}, "“solar” também sumiu");
      },
    },
    ternaria: {
      titulo: "Ternária: três saídas em cada nó",
      codigo: TERNARIA,
      rodar(foto) {
        foto(4, "A palavra “mar”. A saída do meio, com =, leva à próxima letra.", [ternaria(["mar"], { atual: ["m", "ma", "mar"] })]);
        foto(3, "“mel”: o m é igual. O e é maior que o a, e sai pela direita, com >. Ele ainda é a segunda letra.", [ternaria(["mar", "mel"], { atual: ["me", "mel"], marcados: ["m", "ma"] })]);
        foto(3, "“sol”: o s é maior que o m. Sai pela direita da raiz.", [ternaria(["mar", "mel", "sol"], { atual: ["s", "so", "sol"], marcados: ["m"] })]);
        foto(1, "“dia”: o d é menor que o m. Sai pela esquerda, com <. Cada nó tem só três ponteiros, e não um para cada letra do alfabeto.", [ternaria(["mar", "mel", "sol", "dia"], { atual: ["d", "di", "dia"], marcados: ["m"] })]);
      },
    },
    buscarTernaria: {
      titulo: "Ternária: buscar uma palavra",
      codigo: TERNARIA,
      rodar(foto) {
        const t = (marcas) => ternaria(["mar", "mel", "sol", "dia"], marcas);
        foto(4, "Procurando “mel”. O m é igual ao da raiz: desce pelo meio e passa para a segunda letra.", [t({ atual: ["m"] })], { letra: "m", "nós visitados": 1 });
        foto(3, "O e é maior que o a. Vai para a direita, com a mesma letra.", [t({ atual: ["ma"], marcados: ["m"] })], { letra: "e", "nós visitados": 2 });
        foto(4, "O e é igual. O l também, e tem a borda dupla: achou. Foram 4 nós para 3 letras.", [t({ atual: ["me", "mel"], marcados: ["m", "ma"] })], { letra: "l", "nós visitados": 4 });
      },
    },
    ordem: {
      titulo: "Ternária: a ordem de chegada importa",
      codigo: ["for (cada palavra)", "  inserir(palavra);", "buscar(\"dor\");"],
      rodar(foto) {
        const caminho = { atual: ["d", "do", "dor"] };
        foto(2, "As palavras chegaram em ordem alfabética. Cada primeira letra ficou à direita da anterior, e achar “dor” passa por 6 nós.", [ternaria(["ar", "bom", "cor", "dor"], { ...caminho, marcados: ["a", "b", "c"] })], { "nós visitados": 6 });
        foto(2, "As mesmas palavras, com “cor” primeiro. Agora são 4 nós. É o que acontece numa árvore de busca comum: embaralhar a entrada ajuda.", [ternaria(["cor", "ar", "bom", "dor"], { ...caminho, marcados: ["c"] })], { "nós visitados": 4 });
      },
    },
    patricia: {
      titulo: "Patricia: pular o que não decide nada",
      codigo: PATRICIA,
      rodar(foto) {
        foto(2, "Agora as chaves são bits. Com uma só, a árvore é uma folha, que guarda a chave inteira. A é 0010.", [patricia(folha("A"), { atual: ["A"] })]);
        foto(1, "D é 1011. O bit 0 já é diferente do de A. O nó novo diz: olhe o bit 0.", [patricia(ligar(0, folha("A"), folha("D")), { atual: [0, "D"], marcados: ["A"] })]);
        foto(1, "C é 1001. Ela só difere de D no bit 2. O bit 1 é igual nas duas, e nenhum nó pergunta por ele.", [patricia(ligar(0, folha("A"), ligar(2, folha("C"), folha("D"))), { atual: [2, "C"], marcados: ["D"] })]);
        foto(1, "B é 0110, e difere de A no bit 1. A árvore tem 7 nós. Com um nó para cada bit, seriam 14.", [patricia(PRONTA, { atual: [1, "B"], marcados: ["A"] })]);
      },
    },
    buscarPatricia: {
      titulo: "Patricia: buscar uma chave",
      codigo: DESCER,
      rodar(foto) {
        foto(1, "Procurando 1001. A raiz manda olhar o bit 0. Ele é 1: direita.", [procurada("1001", { atual: [0] }), patricia(PRONTA, { atual: [0] })]);
        foto(1, "O nó seguinte manda olhar o bit 2. Ele é 0: esquerda. O bit 1 foi pulado.", [procurada("1001", { atual: [2] }), patricia(PRONTA, { atual: [2], marcados: [0] })]);
        foto(2, "Chegou à folha C. Falta conferir a chave inteira: 1001 é igual a 1001. Está guardada.", [procurada("1001", { atual: [0, 1, 2, 3] }), patricia(PRONTA, { atual: ["C"], marcados: [0, 2] })], { resposta: "true" });
      },
    },
    semConferir: {
      titulo: "Erro: não conferir a folha",
      codigo: ["while (não é folha)", "  olha o bit que o nó diz;", "return true;"],
      rodar(foto) {
        foto(1, "Procurando 1111, que não foi guardada. O bit 0 é 1, e o bit 2 é 1. A busca chega à folha D.", [procurada("1111", { marcados: [0, 2] }), patricia(PRONTA, { atual: ["D"], marcados: [0, 2] })]);
        foto(2, "D é 1011. O bit 1 é diferente, mas nenhum nó mandou olhar para ele.", [procurada("1111", { errado: [1] }), patricia(PRONTA, { errado: ["D"] })], { resposta: "true" }, "respondeu que 1111 está guardada, e ela não está");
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
