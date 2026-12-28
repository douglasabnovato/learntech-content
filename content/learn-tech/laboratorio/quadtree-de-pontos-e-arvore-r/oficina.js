// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const CASA = 34;
  const VAO = 14;
  const juntar = (nomes) => (nomes.length === 1 ? String(nomes[0]) : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`);
  // As marcas trazem nomes: { atual: ["E"], marcados: ["R1"], errado: "E" }.
  const estadoDe = (nome, { atual = [], marcados = [], errado = null }) => (nome === errado ? "errado" : atual.includes(nome) ? "atual" : marcados.includes(nome) ? "marcado" : "");
  const destaques = (lista) => {
    const nomes = lista.filter((c) => c.estado).map((c) => c.nome);
    return nomes.length ? ` Em destaque: ${juntar(nomes)}.` : "";
  };

  // O mapa vai de 0 a 100 nos dois eixos. O y cresce para cima.
  function mapa({ linhas = [], formas = [], caixas = [], pontos = [], janela = null }, marcas) {
    const marcar = (lista) => lista.map((c) => ({ ...c, estado: estadoDe(c.nome, marcas) }));
    const m = { tipo: "mapa", nome: "Mapa", linhas, formas, caixas: marcar(caixas), pontos: marcar(pontos), janela };
    const daCaixa = ([x1, y1, x2, y2]) => `de (${x1}, ${y1}) a (${x2}, ${y2})`;
    const partes = [...m.pontos.map((p) => `${p.nome} em (${p.x}, ${p.y})`), ...m.caixas.map((c) => `${c.nome} ${daCaixa(c.caixa)}`)];
    if (janela) partes.push(`Janela ${daCaixa(janela)}`);
    m.descricao = `Mapa. ${partes.join("; ")}.${destaques([...m.pontos, ...m.caixas])}`;
    return m;
  }

  // Põe as folhas lado a lado, e cada pai no meio dos filhos. x é o centro do nó.
  // Cada nó é { nomes, filhos: [{ no, casa, rotulo }] }: o filho sai de uma casa do pai.
  function arvore(nome, raiz, marcas, contar) {
    const nos = [];
    const linhas = [];
    let livre = 0;
    const andar = (p, nivel) => {
      const filhos = p.filhos.map((f) => ({ ...f, eu: andar(f.no, nivel + 1) }));
      const largura = p.nomes.length * CASA;
      const eu = { nivel, casas: p.nomes.map((n) => ({ nome: n, estado: estadoDe(n, marcas) })) };
      if (filhos.length > 0) eu.x = (filhos[0].eu.x + filhos.at(-1).eu.x) / 2;
      else {
        eu.x = livre + largura / 2;
        livre += largura + VAO;
      }
      nos.push(eu);
      for (const f of filhos) linhas.push({ pai: eu, filho: f.eu, x: eu.x - largura / 2 + (f.casa + 0.5) * CASA, rotulo: f.rotulo });
      return eu;
    };
    andar(raiz, 0);
    nos.sort((a, b) => a.nivel - b.nivel);
    return { tipo: "arvore", nome, nos, linhas, descricao: `${nome}. ${contar(raiz).join("; ")}.${destaques(nos.flatMap((n) => n.casas))}` };
  }

  const LADOS = ["NO", "NE", "SO", "SE"];
  const PONTOS = { A: [40, 50], B: [70, 80], C: [20, 20], D: [80, 30], E: [60, 60] };
  // Insere os pontos, na ordem. Cada nó guarda também o pedaço do mapa que é dele.
  function quadtree(pontos) {
    const nova = (nome, p, regiao) => ({ nome, p, regiao, filhos: [null, null, null, null] });
    let raiz = null;
    for (const [nome, p] of Object.entries(pontos)) {
      if (!raiz) {
        raiz = nova(nome, p, [0, 0, 100, 100]);
        continue;
      }
      for (let no = raiz; ; ) {
        const [cx, cy] = no.p;
        const [x1, y1, x2, y2] = no.regiao;
        const [leste, norte] = [p[0] >= cx, p[1] >= cy];
        const q = (norte ? 0 : 2) + (leste ? 1 : 0);
        if (!no.filhos[q]) {
          no.filhos[q] = nova(nome, p, [leste ? cx : x1, norte ? cy : y1, leste ? x2 : cx, norte ? y2 : cy]);
          break;
        }
        no = no.filhos[q];
      }
    }
    return raiz;
  }
  // O mapa e a árvore, com as mesmas marcas.
  function desenharQuadtree(pontos, marcas = {}, janela = null) {
    const linhas = [];
    const cortar = ({ p: [x, y], regiao: [x1, y1, x2, y2], filhos }) => {
      linhas.push([x, y1, x, y2], [x1, y, x2, y]);
      filhos.filter(Boolean).forEach(cortar);
    };
    const paraArvore = (no) => ({ nomes: [no.nome], filhos: no.filhos.flatMap((f, q) => (f ? [{ no: paraArvore(f), casa: 0, rotulo: LADOS[q] }] : [])) });
    const contar = (no) => no.filhos.flatMap((f) => [`${f.no.nomes[0]} no ${f.rotulo} de ${no.nomes[0]}`, ...contar(f.no)]);
    const raiz = quadtree(pontos);
    cortar(raiz);
    const lista = Object.entries(pontos).map(([nome, [x, y]]) => ({ nome, x, y }));
    return [mapa({ linhas, pontos: lista, janela }, marcas), arvore("Quadtree", paraArvore(raiz), marcas, (r) => [`Raiz: ${r.nomes[0]}`, ...contar(r)])];
  }

  const CAIXAS = { A: [5, 60, 20, 75], B: [15, 80, 30, 95], C: [70, 10, 85, 25], D: [60, 30, 75, 45], E: [30, 50, 45, 60], F: [40, 40, 65, 55] };
  const envolver = (nomes) => nomes.map((n) => CAIXAS[n]).reduce((a, b) => [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])]);
  // folhas: uma lista de nomes por folha. Com mais de uma, a raiz guarda R1, R2…
  // antigas troca a caixa de uma folha, para mostrar o passo antes de ela crescer.
  function desenharArvoreR(folhas, marcas = {}, { janela = null, antigas = {} } = {}) {
    const nomes = folhas.map((_, i) => `R${i + 1}`);
    const deNos = folhas.length > 1 ? folhas.map((f, i) => ({ nome: nomes[i], caixa: antigas[nomes[i]] ?? envolver(f), deNo: true, direita: i > 0 })) : [];
    const caixas = [...deNos, ...folhas.flat().map((nome) => ({ nome, caixa: CAIXAS[nome], deNo: false, direita: false }))];
    const daFolha = (f) => ({ nomes: f, filhos: [] });
    const raiz = folhas.length > 1 ? { nomes, filhos: folhas.map((f, i) => ({ no: daFolha(f), casa: i, rotulo: "" })) } : daFolha(folhas[0]);
    const contar = (r) => [`Raiz: ${juntar(r.nomes)}`, ...r.filhos.map((f) => `Em ${r.nomes[f.casa]}: ${juntar(f.no.nomes)}`)];
    return [mapa({ caixas, janela }, marcas), arvore("Árvore R", raiz, marcas, contar)];
  }

  const FORMAS = { A: [[10, 20], [50, 20], [10, 70]], B: [[70, 40], [70, 85], [35, 85]], C: [[75, 10], [95, 10], [85, 30]] };
  function desenharFormas(marcas = {}, comCaixas = true) {
    const formas = Object.entries(FORMAS).map(([nome, pontos]) => ({ nome, pontos }));
    const caixas = formas.map(({ nome, pontos }) => {
      const [xs, ys] = [pontos.map((p) => p[0]), pontos.map((p) => p[1])];
      return { nome: `Caixa de ${nome}`, caixa: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)], deNo: true, direita: false, muda: true };
    });
    const m = mapa({ formas, caixas: comCaixas ? caixas : [] }, marcas);
    m.descricao = `Mapa com três triângulos, A, B e C, que não se tocam.${comCaixas ? m.descricao.replace("Mapa.", "") : ""}`;
    return [m];
  }

  const INSERIR = ["while (no) {", "  q = quadrante(no->ponto, p);", "  no = no->filhos[q];", "}", "põe p no lugar vazio"];
  const LADO = ["leste = p.x >= centro.x;", "norte = p.y >= centro.y;"];
  const JANELA = ["if (!no) return;", "if (o ponto está na janela) achou;", "for (cada quadrante)", "  if (a janela entra nele)", "    busca no filho de lá;"];
  const INSERIR_R = ["escolhe o filho que cresce menos", "põe a caixa na folha", "aumenta as caixas do caminho", "if (o nó passou de M)", "  divide em dois"];
  const BUSCAR_R = ["for (cada entrada do nó)", "  if (a caixa toca a janela)", "    desce, ou achou, se é folha;"];

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    dividir: {
      titulo: "Cada ponto divide o mapa em quatro",
      codigo: INSERIR,
      rodar(foto) {
        const { A, B, C } = PONTOS;
        foto(4, "O primeiro ponto, A, fica na raiz. Ele divide o mapa em quatro: noroeste (NO), nordeste (NE), sudoeste (SO) e sudeste (SE).", desenharQuadtree({ A }, { atual: ["A"] }));
        foto(4, "O B está acima e à direita do A: nordeste. Ele vira o filho NE e divide só o pedaço dele.", desenharQuadtree({ A, B }, { atual: ["B"], marcados: ["A"] }));
        foto(4, "O C está abaixo e à esquerda do A: sudoeste.", desenharQuadtree({ A, B, C }, { atual: ["C"], marcados: ["A"] }));
      },
    },
    inserir: {
      titulo: "Inserir: descer até um lugar vazio",
      codigo: INSERIR,
      rodar(foto) {
        const { E, ...antes } = PONTOS;
        foto(0, "Vai entrar o E, em (60, 60). A busca do lugar começa na raiz.", desenharQuadtree(antes, { marcados: ["A"] }), { x: 60, y: 60 });
        foto(1, "O 60 passa do 40 no x, e passa do 50 no y. Do A, o caminho é o nordeste, e lá está o B.", desenharQuadtree(antes, { marcados: ["B"] }), { x: 60, y: 60, q: "NE" });
        foto(1, "O B está em (70, 80). O E fica à esquerda e abaixo dele: sudoeste. Ali não há ninguém.", desenharQuadtree(antes, { marcados: ["B"] }), { x: 60, y: 60, q: "SO" });
        foto(4, "O E entra como filho SO do B. Foram 2 comparações de ponto.", desenharQuadtree({ ...antes, E }, { atual: ["E"], marcados: ["A", "B"] }), { x: 60, y: 60 });
      },
    },
    naLinha: {
      titulo: "E se o ponto cai na linha?",
      codigo: LADO,
      rodar(foto) {
        const { E, B, ...antes } = PONTOS;
        const F = [40, 20];
        foto(0, "Vai entrar o F, em (40, 20). O x é igual ao do A: ele está bem em cima da linha. Aqui, a regra é: empate no x vai para leste.", desenharQuadtree(antes, { marcados: ["A"] }), { "p.x": 40, "centro.x": 40 });
        foto(1, "O 20 é menor que o 50: sul. Então é sudeste, e o F desce até o D. Lá, ele vai para o sudoeste.", desenharQuadtree({ ...antes, F }, { atual: ["F"], marcados: ["A", "D"] }), { "p.y": 20, "centro.y": 50 });
        foto(0, "A regra poderia ser outra. O que não pode é a busca usar uma e a inserção usar outra: o ponto se perderia.", desenharQuadtree({ ...antes, F }, { atual: ["F"] }));
      },
    },
    janela: {
      titulo: "Buscar os pontos de uma janela",
      codigo: JANELA,
      rodar(foto) {
        const j = [55, 20, 90, 65];
        foto(1, "Quais pontos estão na área pintada? O A está fora. Mas a janela entra em dois quadrantes dele: o NE e o SE.", desenharQuadtree(PONTOS, { marcados: ["A"] }, j), { "nós visitados": 1, achados: "nenhum" });
        foto(4, "No NE está o B, também fora. A janela entra no SO e no SE dele. O SE é vazio; no SO está o E: achou.", desenharQuadtree(PONTOS, { atual: ["E"], marcados: ["B"] }, j), { "nós visitados": 3, achados: "E" });
        foto(4, "No SE está o D: achou. O C nem foi visitado, porque a janela não entra no SO do A.", desenharQuadtree(PONTOS, { atual: ["D", "E"] }, j), { "nós visitados": 4, achados: "E e D" });
      },
    },
    fila: {
      titulo: "A ordem de chegada muda a árvore",
      codigo: INSERIR,
      rodar(foto) {
        const [P, Q, R, S] = [[10, 10], [30, 30], [55, 55], [75, 75]];
        foto(4, "Quatro pontos chegam em ordem, de baixo para cima e da esquerda para a direita. Cada um cai no NE do anterior.", desenharQuadtree({ P, Q, R, S }, { atual: ["S"] }), { níveis: 4 });
        foto(4, "Os mesmos pontos, com o R primeiro. A árvore ficou mais baixa. A quadtree de pontos não se equilibra sozinha.", desenharQuadtree({ R, P, Q, S }, { atual: ["R"] }), { níveis: 3 });
      },
    },
    umQuadrante: {
      titulo: "Erro: descer num quadrante só",
      codigo: ["// como na busca de um ponto", "q = quadrante(no->ponto, meio);", "busca(no->filhos[q]);"],
      rodar(foto) {
        const j = [55, 20, 90, 65];
        foto(0, "Este programa olha só o meio da janela, que é perto de (72, 42), como se buscasse um ponto.", desenharQuadtree(PONTOS, { marcados: ["A"] }, j));
        foto(1, "O meio está no SE do A. A busca desce até o D, que está na janela.", desenharQuadtree(PONTOS, { atual: ["D"] }, j), { achados: "D" });
        foto(2, "A busca termina ali. A janela também entra no NE do A, e ninguém foi olhar.", desenharQuadtree(PONTOS, { marcados: ["D"], errado: "E" }, j), { achados: "D" }, "o E está na janela e não foi achado");
      },
    },
    filtro: {
      titulo: "Primeiro a caixa, depois o objeto",
      codigo: ["if (!a.caixa.toca(b.caixa))", "  return false;", "return tocaDeVerdade(a, b);"],
      rodar(foto) {
        foto(0, "Estes objetos se tocam? Com três lados é fácil. O contorno de um município pode ter milhares de pontos.", desenharFormas({}, false));
        foto(1, "Cada objeto ganha uma caixa, a menor que o envolve. As caixas do A e do C não se tocam. Então os objetos também não.", desenharFormas({ marcados: ["Caixa de A", "Caixa de C"] }), { comparações: "4, no máximo" });
        foto(2, "As caixas do A e do B se tocam, mas os objetos não. A caixa só descarta: aqui, é preciso conferir os objetos.", desenharFormas({ marcados: ["Caixa de A", "Caixa de B"] }));
      },
    },
    encher: {
      titulo: "Árvore R: a folha cheia se divide",
      codigo: INSERIR_R,
      rodar(foto) {
        foto(1, "Cada letra é a caixa de um objeto. Nesta árvore, um nó tem no máximo 3 entradas. A raiz já está cheia.", desenharArvoreR([["A", "B", "C"]]), { M: 3 });
        foto(3, "Com o D, são 4. O nó precisa virar dois, com pelo menos 2 entradas em cada um.", desenharArvoreR([["A", "B", "C", "D"]], { atual: ["D"] }), { M: 3 });
        foto(4, "Fica a divisão em que as duas caixas têm a menor área somada: A com B, e C com D. A raiz nova guarda as duas caixas, R1 e R2.", desenharArvoreR([["A", "B"], ["D", "C"]], { atual: ["R1", "R2"] }), { M: 3 });
      },
    },
    escolher: {
      titulo: "Árvore R: a caixa que cresce menos",
      codigo: INSERIR_R,
      rodar(foto) {
        const antes = { R1: envolver(["A", "B"]) };
        foto(0, "Vai entrar o E, de (30, 50) a (45, 60). Para envolver o E, a área da R1 cresce 925, e a da R2, 1.875. Ele vai para a R1.", desenharArvoreR([["A", "B"], ["D", "C"]], { marcados: ["R1"] }), { "R1 cresce": "925", "R2 cresce": "1.875" });
        foto(1, "O E entrou na folha. A caixa R1 ainda é a antiga, e o E ficou para fora.", desenharArvoreR([["A", "B", "E"], ["D", "C"]], { atual: ["E"], marcados: ["R1"] }, { antigas: antes }));
        foto(2, "A R1 cresce até envolver os três. Isso se repete em cada nível, até a raiz.", desenharArvoreR([["A", "B", "E"], ["D", "C"]], { atual: ["R1"], marcados: ["E"] }));
      },
    },
    sobrepor: {
      titulo: "Árvore R: a busca pode abrir vários nós",
      codigo: BUSCAR_R,
      rodar(foto) {
        const [folhas, janela] = [[["A", "B", "E"], ["D", "C", "F"]], [35, 45, 50, 58]];
        foto(0, "Entrou também o F, na R2. Agora as caixas R1 e R2 têm um pedaço em comum. Na árvore B, isso não acontece.", desenharArvoreR(folhas, { atual: ["F"], marcados: ["R1", "R2"] }));
        foto(1, "Quais caixas tocam a área pintada? Ela toca a R1 e a R2: é preciso abrir as duas.", desenharArvoreR(folhas, { marcados: ["R1", "R2"] }, { janela }), { "nós visitados": 1, achados: "nenhum" });
        foto(2, "Na R1, só o E toca a janela. Na R2, só o F.", desenharArvoreR(folhas, { marcados: ["E", "F"] }, { janela }), { "nós visitados": 3, achados: "E e F" });
      },
    },
    semCrescer: {
      titulo: "Erro: a caixa do pai não cresceu",
      codigo: ["folha->entradas.push_back(e);", "// falta aumentar a caixa do pai", "busca a janela"],
      rodar(foto) {
        const [folhas, antigas] = [[["A", "B", "E"], ["D", "C"]], { R1: envolver(["A", "B"]) }];
        foto(0, "O E entrou na folha da R1, mas este programa não mexeu na caixa dela.", desenharArvoreR(folhas, { atual: ["E"], marcados: ["R1"] }, { antigas }));
        foto(2, "A busca pinta uma área em cima do E. Ela não toca nem a R1 nem a R2, e nenhuma folha é aberta.", desenharArvoreR(folhas, { marcados: ["R1", "R2"], errado: "E" }, { antigas, janela: [32, 48, 42, 57] }), { "nós visitados": 1, achados: "nenhum" }, "o E está na árvore e não foi achado");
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
