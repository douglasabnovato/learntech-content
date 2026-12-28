// Roda as operações de grafo e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Grafos = (() => {
  // Posições em colunas e linhas; a página transforma em pixels.
  const G = { orientado: false, lugares: [[0, 1], [1, 0], [1, 2], [2, 1], [2, 2.4], [3, 0.6], [3, 2]], arestas: [[0, 1], [0, 2], [1, 3], [2, 3], [2, 4], [3, 5]] };
  const TAREFAS = { orientado: true, lugares: [[0, 0], [0, 1.6], [1.3, 0], [1.3, 1.6], [2.6, 0.8]], arestas: [[0, 2], [1, 2], [1, 3], [2, 4], [3, 4]] };
  const QUADRADO = [[0, 0], [1.5, 0], [0, 1.4], [1.5, 1.4]];

  const vizinhos = ({ orientado, arestas }, u) =>
    arestas.flatMap(([a, b]) => (a === u ? [b] : !orientado && b === u ? [a] : []));
  const lista = (v) => (v.length < 2 ? v.join("") : `${v.slice(0, -1).join(", ")} e ${v.at(-1)}`);
  const texto = (v, vazio) => v.join(", ") || vazio;

  function desenho(grafo, { atual = -1, marcados = [], usadas = [], notas = [], tabelas = false }, rotulo) {
    const n = grafo.lugares.length;
    const mesma = ([a, b], [c, d]) => (a === c && b === d) || (!grafo.orientado && a === d && b === c);
    const listas = grafo.lugares.map((_, u) => vizinhos(grafo, u));
    const verbo = grafo.orientado ? "aponta para" : "é vizinho de";
    const frases = listas.map((l, u) => (l.length ? `${u} ${verbo} ${lista(l)}` : grafo.orientado ? `${u} não aponta para ninguém` : `${u} está isolado`));
    const numeros = notas.flatMap((x, v) => (x === "" ? [] : [`${v} com ${x}`]));
    return {
      rotulo: rotulo && `Número acima: ${rotulo}`,
      orientado: grafo.orientado,
      nos: grafo.lugares.map(([x, y], v) => ({ v, x, y, nota: String(notas[v] ?? ""), estado: v === atual ? "atual" : marcados.includes(v) ? "marcado" : "" })),
      arestas: grafo.arestas.map(([de, para]) => ({ de, para, usada: usadas.some((u) => mesma([de, para], u)) })),
      descricao: `${frases.join(". ")}.${numeros.length ? ` Número acima, ${rotulo}: ${numeros.join(", ")}.` : ""}`,
      matriz: tabelas ? listas.map((l) => Array.from({ length: n }, (_, v) => (l.includes(v) ? 1 : 0))) : null,
      listas: tabelas ? listas : null,
    };
  }

  function inserirArestas(orientado, arestas, dizer) {
    return (foto) => {
      const grafo = { orientado, lugares: QUADRADO, arestas: [] };
      foto(0, "Quatro vértices e nenhuma aresta. A matriz já ocupa 16 casas, e as listas estão vazias.", grafo, { tabelas: true }, {});
      arestas.forEach(([u, v], i) => {
        grafo.arestas.push([u, v]);
        foto(orientado ? 1 : 2, dizer(u, v, i), { ...grafo, arestas: grafo.arestas.slice() }, { marcados: [u, v], usadas: [[u, v]], tabelas: true }, {});
      });
    };
  }

  const CODIGO_LARGURA = ["fila.entrar(s); visto[s] = true;", "while (!fila.vazia()) {", "  int u = fila.sair();", "  for (int v : vizinhos(u))", "    if (!visto[v]) {", "      visto[v] = true;", "      fila.entrar(v);", "    }", "}"];

  // Cada cena recebe foto(linha, texto, grafo, marcas, saida, falha).
  const CENAS = {
    representar: {
      titulo: "A mesma aresta na matriz e na lista",
      codigo: ["// inserir a aresta (u, v)", "m[u][v] = 1;  lista[u].push_back(v);", "m[v][u] = 1;  lista[v].push_back(u);"],
      rodar: inserirArestas(false, [[0, 1], [0, 2], [1, 2], [2, 3]], (u, v, i) =>
        i === 3 ? "A aresta (2, 3) fecha o grafo. São 4 arestas: 8 casas com 1 na matriz e 8 valores nas listas." : `A aresta (${u}, ${v}) vale nos dois sentidos. Por isso, ela aparece duas vezes na matriz e duas vezes nas listas.`),
    },
    orientado: {
      titulo: "Com setas: a aresta tem um sentido só",
      codigo: ["// inserir a seta de u para v", "m[u][v] = 1;  lista[u].push_back(v);"],
      rodar: inserirArestas(true, [[0, 1], [1, 3], [3, 0]], (u, v, i) =>
        i === 2 ? "A seta de 3 para 0 fecha um ciclo: 0, 1, 3 e 0 de novo. Ninguém chega ao 2." : `A seta sai do ${u} e chega ao ${v}. A volta não existe: a linha ${v}, coluna ${u}, continua com 0.`),
    },
    largura: {
      titulo: "Em largura: primeiro os mais próximos",
      codigo: CODIGO_LARGURA,
      rodar(foto) {
        const fila = [0];
        const visto = [0];
        const saiu = [];
        const usadas = [];
        const mostrar = (l, t, atual) => foto(l, t, G, { atual, marcados: visto.slice(), usadas: usadas.slice() }, { fila: texto(fila, "vazia"), visitados: texto(saiu, "nenhum") });
        mostrar(0, "Começamos no 0. Ele entra na fila já marcado.", -1);
        while (fila.length) {
          const u = fila.shift();
          saiu.push(u);
          const novos = vizinhos(G, u).filter((v) => !visto.includes(v));
          for (const v of novos) {
            visto.push(v);
            fila.push(v);
            usadas.push([u, v]);
          }
          const fim = fila.length === 0 ? " A fila acabou. O 6 não foi visitado: não há caminho até ele." : "";
          mostrar(novos.length ? 6 : 2, `Sai o ${u}. ${novos.length ? `${novos.length > 1 ? "Entram" : "Entra"} ${lista(novos)}.` : "Todos os vizinhos dele já foram marcados."}${fim}`, u);
        }
      },
    },
    profundidade: {
      titulo: "Em profundidade: ir até o fim e voltar",
      codigo: ["void visitar(int u) {", "  visto[u] = true;", "  for (int v : vizinhos(u))", "    if (!visto[v]) visitar(v);", "}"],
      rodar(foto) {
        const pilha = [];
        const visto = [];
        const usadas = [];
        const mostrar = (l, t, atual) => foto(l, t, G, { atual, marcados: visto.slice(), usadas: usadas.slice() }, { "chamadas abertas": texto(pilha, "nenhuma"), visitados: texto(visto, "nenhum") });
        mostrar(0, "O grafo é o mesmo da cena em largura. Agora cada vértice chama o primeiro vizinho ainda não visitado.", -1);
        const visitar = (u) => {
          pilha.push(u);
          visto.push(u);
          mostrar(1, `Visita o ${u}.`, u);
          for (const v of vizinhos(G, u)) {
            if (visto.includes(v)) continue;
            usadas.push([u, v]);
            visitar(v);
          }
          pilha.pop();
          mostrar(4, pilha.length ? `O ${u} não tem mais vizinhos novos. Volta para o ${pilha.at(-1)}.` : "O 0 terminou. A ordem foi 0, 1, 3, 2, 4, 5. Em largura, foi 0, 1, 2, 3, 4, 5.", pilha.at(-1) ?? -1);
        };
        visitar(0);
      },
    },
    caminho: {
      titulo: "O caminho com menos arestas, do 0 ao 5",
      rotulo: "distância até o 0",
      codigo: ["dist[v] = dist[u] + 1;", "anterior[v] = u;", "// no fim, voltar do destino:", "for (int v = 5; v != -1; v = anterior[v])", "  caminho.push_back(v);", "reverse(caminho.begin(), caminho.end());"],
      rodar(foto) {
        const dist = { 0: 0 };
        const anterior = {};
        const mostrar = (l, t, m, caminho = "?") => foto(l, t, G, { ...m, notas: G.lugares.map((_, v) => dist[v] ?? "") }, { caminho });
        mostrar(0, "O número acima de cada vértice é a distância até o 0, contada em arestas.", { marcados: [0] });
        for (let d = 0, camada = [0]; camada.length; d++) {
          const nova = [];
          for (const u of camada) {
            for (const v of vizinhos(G, u)) {
              if (v in dist) continue;
              dist[v] = d + 1;
              anterior[v] = u;
              nova.push(v);
            }
          }
          if (nova.length) mostrar(1, `À distância ${d + 1}: ${lista(nova)}. ${d === 1 ? "O 3 foi achado pelo 1, que saiu da fila antes do 2." : "Cada um guarda por quem foi achado."}`, { marcados: nova, usadas: nova.map((v) => [anterior[v], v]) });
          camada = nova;
        }
        const volta = [];
        for (let v = 5; v !== undefined; v = anterior[v]) {
          volta.push(v);
          mostrar(4, v === 0 ? "Chegamos ao 0." : `O ${v} foi achado pelo ${anterior[v]}.`, { atual: v, marcados: volta.slice(), usadas: volta.slice(1).map((x, i) => [x, volta[i]]) }, volta.join(", "));
        }
        volta.reverse();
        mostrar(5, "Virando a ordem, o caminho é 0, 1, 3, 5: três arestas. O caminho 0, 2, 3, 5 também tem três. A busca acha um dos menores.", { marcados: volta, usadas: volta.slice(1).map((x, i) => [volta[i], x]) }, volta.join(", "));
      },
    },
    semMarcar: {
      titulo: "Erro: não marcar quem já foi visitado",
      codigo: ["void visitar(int u) {", "  cout << u;", "  for (int v : vizinhos(u))", "    visitar(v);  // sem perguntar nada", "}"],
      rodar(foto) {
        const t = { orientado: false, lugares: [[0, 1], [1.2, 0], [1.2, 2]], arestas: [[0, 1], [0, 2], [1, 2]] };
        const saiu = [];
        const TEXTOS = ["Visita o 0.", "O primeiro vizinho do 0 é o 1.", "O primeiro vizinho do 1 é o 0. Ele já foi visitado, mas ninguém percebeu.", "De novo o 1.", "E de novo o 0. O 2 nunca será visitado, e a pilha de chamadas cresce até estourar."];
        TEXTOS.forEach((frase, i) => {
          saiu.push(i % 2);
          foto(i === 0 ? 1 : 3, frase, t, { atual: i % 2, usadas: i ? [[0, 1]] : [] }, { "na tela": saiu.join(", "), "chamadas abertas": String(i + 1) }, i === 4 ? "a busca não termina" : null);
        });
      },
    },
    marcarTarde: {
      titulo: "Erro: marcar só ao sair da fila",
      codigo: ["int u = fila.sair();", "visto[u] = true;  // tarde demais", "for (int v : vizinhos(u))", "  if (!visto[v]) fila.entrar(v);"],
      rodar(foto) {
        const fila = [0];
        const visto = [];
        const mostrar = (l, t, atual, falha) => foto(l, t, G, { atual, marcados: visto.slice() }, { fila: texto(fila, "vazia") }, falha);
        mostrar(0, "O 0 está na fila, mas ainda não foi marcado.", -1);
        const DIZER = { 0: "Sai o 0. O 1 e o 2 entram.", 1: "Sai o 1. O 3 entra, sem marca.", 2: "Sai o 2. O 3 continua sem marca e entra de novo, junto com o 4." };
        for (const u of [0, 1, 2]) {
          fila.shift();
          visto.push(u);
          fila.push(...vizinhos(G, u).filter((v) => !visto.includes(v)));
          mostrar(3, DIZER[u], u, u === 2 ? "o 3 está duas vezes na fila e será visitado duas vezes" : null);
        }
      },
    },
    dependencias: {
      titulo: "Em que ordem fazer as tarefas?",
      rotulo: "quantas tarefas faltam antes",
      codigo: ["// começa com quem não espera ninguém", "while (!livres.vazia()) {", "  int u = livres.sair();", "  for (int v : vizinhos(u))", "    if (--faltam[v] == 0) livres.entrar(v);", "}"],
      rodar(foto) {
        const faltam = [0, 0, 2, 1, 2];
        const livres = [0, 1];
        const feitas = [];
        const mostrar = (l, t, atual, usadas = []) => foto(l, t, TAREFAS, { atual, marcados: feitas.slice(), usadas, notas: faltam.slice() }, { livres: texto(livres, "nenhuma"), feitas: texto(feitas, "nenhuma") });
        mostrar(0, "A seta de 0 para 2 diz que a tarefa 0 vem antes da 2. O número acima é quantas ainda faltam antes dela.", -1);
        while (livres.length) {
          const u = livres.shift();
          feitas.push(u);
          const liberadas = [];
          for (const v of vizinhos(TAREFAS, u)) if (--faltam[v] === 0) liberadas.push(v);
          livres.push(...liberadas);
          const fim = u === 4 ? " Todas foram feitas, e nenhuma seta aponta para trás." : liberadas.length ? ` ${liberadas.length > 1 ? "Ficam livres" : "Fica livre"}: ${lista(liberadas)}.` : " Ninguém ficou livre ainda.";
          mostrar(4, `Faz a ${u}.${fim}`, u, vizinhos(TAREFAS, u).map((v) => [u, v]));
        }
      },
    },
  };

  function rodar(nome) {
    const { titulo, codigo, rotulo = "", rodar: acao } = CENAS[nome];
    const fotos = [];
    acao((linha, frase, grafo, marcas, saida, falha = null) =>
      fotos.push({ linha, texto: frase, falha, grafo: desenho(grafo, marcas, rotulo), saida: Object.entries(saida).map(([n, valor]) => ({ nome: n, valor })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
