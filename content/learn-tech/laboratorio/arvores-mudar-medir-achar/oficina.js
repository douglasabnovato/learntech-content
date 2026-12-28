// Roda os programas e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Oficina = (() => {
  const no = (valor, esq = null, dir = null) => ({ valor, esq, dir });

  // Cada nó ganha uma coluna, na ordem da esquerda para a direita, e um nível.
  // Um nó solto continua no lugar, mas sem a linha que o ligava ao pai.
  function desenhar(raiz, { atual = [], lidos = [], errado = [], solto = null, rotulos = {} }) {
    const [nos, linhas, frases] = [[], [], []];
    const andar = (p, nivel) => {
      if (!p) return null;
      const e = andar(p.esq, nivel + 1);
      const estado = errado.includes(p.valor) ? "errado" : atual.includes(p.valor) ? "atual" : lidos.includes(p.valor) ? "marcado" : "";
      const eu = { valor: String(p.valor), coluna: nos.length, nivel, estado, rotulo: rotulos[p.valor] ?? "" };
      nos.push(eu);
      const d = andar(p.dir, nivel + 1);
      const filhos = [[e, "esquerda"], [d, "direita"]].filter(([f]) => f && f.valor !== String(solto));
      for (const [filho] of filhos) linhas.push([eu, filho]);
      if (filhos.length > 0) frases.push([nivel, `${eu.valor} tem ${filhos.map(([f, lado]) => `${f.valor} à ${lado}`).join(" e ")}. `]);
      return eu;
    };
    andar(raiz, 0);
    const pais = frases.sort((a, b) => a[0] - b[0]).map(([, frase]) => frase).join("");
    const fim = solto === null ? "" : ` O ${solto} está solto.`;
    return { nos, linhas, descricao: nos.length === 0 ? "Árvore vazia." : `Raiz ${raiz.valor}. ${pais}`.trim() + fim };
  }

  // Uma árvore comum: os valores não seguem ordem nenhuma.
  const COMUM = () => no(7, no(2, no(5), no(9)), no(4, null, no(1)));
  const DE_BUSCA = () => no(50, no(30, no(20, null, no(25)), no(40)), no(70));
  const lista = (v) => v.join(", ") || "vazio";

  // Cada cena recebe foto(linha, texto, raiz, marcas, variaveis, falha).
  const CENAS = {
    espelhar: {
      titulo: "Espelhar a árvore",
      codigo: ["void espelhar(No* p) {", "  if (p == nullptr) return;", "  std::swap(p->esq, p->dir);", "  espelhar(p->esq.get());", "  espelhar(p->dir.get());", "}"],
      rodar(foto) {
        const raiz = no(50, no(30, no(20), no(40)), no(70, null, no(80)));
        const prontos = [];
        foto(0, "Cada nó vai trocar o filho da esquerda com o da direita.", raiz, {});
        const andar = (p) => {
          if (!p) return;
          if (p.esq || p.dir) {
            [p.esq, p.dir] = [p.dir, p.esq];
            const dois = p.esq && p.dir;
            const rotulos = Object.fromEntries([p.esq, p.dir].filter(Boolean).map((filho) => [filho.valor, dois ? "trocou" : "mudou"]));
            foto(2, dois ? `O ${p.valor} troca os filhos. Cada filho leva junto tudo o que está abaixo dele.` : `O ${p.valor} só tem um filho: ele muda de lado.`, raiz, { atual: [p.valor], lidos: [...prontos], rotulos });
          }
          prontos.push(p.valor);
          andar(p.esq);
          andar(p.dir);
        };
        andar(raiz);
        foto(5, "Pronto. Agora, os maiores estão à esquerda. Lida em ordem, a árvore dá os valores do maior para o menor.", raiz, { lidos: prontos });
      },
    },
    medias: {
      titulo: "A média de cada nível",
      codigo: ["fila.push(raiz);", "while (!fila.empty()) {", "  size_t n = fila.size();", "  // tira n nós e soma", "  // cada um põe os filhos na fila", "  medias.push_back(soma / n);", "}"],
      rodar(foto) {
        const raiz = COMUM();
        let fila = [raiz];
        const medias = [];
        const lidos = [];
        const valores = (nos) => nos.map((p) => p.valor);
        const variaveis = () => ({ fila: lista(valores(fila)), médias: lista(medias) });
        foto(0, "A fila começa só com a raiz.", raiz, { atual: [7] }, variaveis());
        while (fila.length > 0) {
          const nivel = fila;
          foto(2, nivel.length === 1 ? "A fila tem 1 nó: é o nível inteiro." : `A fila tem ${nivel.length} nós: é o nível inteiro, e nada mais.`, raiz, { atual: valores(nivel), lidos: [...lidos] }, variaveis());
          const soma = valores(nivel).reduce((a, b) => a + b, 0);
          fila = nivel.flatMap((p) => [p.esq, p.dir].filter(Boolean));
          medias.push(soma / nivel.length);
          lidos.push(...valores(nivel));
          foto(5, `A soma é ${soma}, e a média, ${medias.at(-1)}. ${fila.length > 0 ? "Os filhos já estão na fila." : "Ninguém tem filhos: a fila acabou."}`, raiz, { atual: valores(fila), lidos: [...lidos] }, variaveis());
        }
      },
    },
    caminho: {
      titulo: "O caminho até um valor",
      codigo: ["bool procurar(p, x, caminho) {", "  if (p == nullptr) return false;", "  caminho.push_back(p->valor);", "  if (p->valor == x) return true;", "  // procura à esquerda e à direita", "  caminho.pop_back();", "  return false;", "}"],
      rodar(foto) {
        const raiz = COMUM();
        const x = 1;
        let nos = [];
        const mostrar = (l, t, atual) => foto(l, t, raiz, { atual, lidos: nos }, { x, caminho: lista(nos) });
        mostrar(0, "Esta árvore não é de busca: não dá para saber de que lado o 1 está. É preciso tentar.", []);
        const procurar = (p) => {
          if (!p) return false;
          nos = [...nos, p.valor];
          mostrar(p.valor === x ? 3 : 2, p.valor === x ? "Achou o 1. O que ficou anotado é o caminho desde a raiz." : `Entra no ${p.valor} e o anota no caminho.`, [p.valor]);
          if (p.valor === x || procurar(p.esq) || procurar(p.dir)) return true;
          nos = nos.slice(0, -1);
          mostrar(5, `O 1 não está ${p.esq || p.dir ? "abaixo do" : "no"} ${p.valor}. Apaga o ${p.valor} e volta.`, []);
          return false;
        };
        procurar(raiz);
      },
    },
    semApagar: {
      titulo: "Erro: não apagar ao voltar",
      codigo: ["caminho.push_back(p->valor);", "if (p->valor == x) return true;", "// procura à esquerda e à direita", "// faltou caminho.pop_back()", "return false;"],
      rodar(foto) {
        const raiz = COMUM();
        foto(0, "Procuramos o 1. O programa entra no 7, no 2 e no 5.", raiz, { atual: [5], lidos: [7, 2] }, { caminho: "7, 2, 5" });
        foto(4, "O 5 não é o 1, e o programa volta sem apagar. Depois, faz o mesmo com o 9 e com o 2.", raiz, { lidos: [7, 2, 5, 9] }, { caminho: "7, 2, 5, 9" });
        foto(1, "Achou o 1. Mas o 2, o 5 e o 9 não estão entre ele e a raiz.", raiz, { atual: [1], lidos: [7, 4], errado: [2, 5, 9] }, { caminho: "7, 2, 5, 9, 4, 1" }, "a lista mostra por onde passou, e não o caminho");
      },
    },
    comum: {
      titulo: "O ancestral comum de dois nós",
      codigo: ["ateA = caminho(raiz, 5);", "ateB = caminho(raiz, 9);", "// andam juntos enquanto iguais", "// o último igual é a resposta"],
      rodar(foto) {
        const raiz = COMUM();
        const [ateA, ateB] = [[7, 2, 5], [7, 2, 9]];
        const variaveis = (comum) => ({ "até o 5": lista(ateA), "até o 9": lista(ateB), ...(comum ? { comum } : {}) });
        foto(0, "Qual é o nó mais baixo que está acima do 5 e do 9? Primeiro, o caminho até o 5.", raiz, { atual: [5], lidos: [7, 2] }, { "até o 5": lista(ateA) });
        foto(1, "Depois, o caminho até o 9.", raiz, { atual: [9], lidos: [7, 2] }, variaveis());
        foto(2, "Os dois começam no 7.", raiz, { atual: [7], lidos: [5, 9] }, variaveis(7));
        foto(2, "Os dois passam pelo 2.", raiz, { atual: [2], lidos: [5, 9] }, variaveis(2));
        foto(3, "Agora um vai para o 5, e o outro, para o 9. O último igual foi o 2: é a resposta.", raiz, { atual: [2], lidos: [5, 9] }, variaveis(2));
      },
    },
    menor: {
      titulo: "Tirar o menor da árvore de busca",
      codigo: ["Elo* p = &raiz;", "while ((*p)->esq)", "  p = &(*p)->esq;", "int menor = (*p)->valor;", "Elo resto = std::move((*p)->dir);", "*p = std::move(resto);"],
      rodar(foto) {
        const raiz = DE_BUSCA();
        foto(0, "Numa árvore de busca, os menores ficam à esquerda. Começa na raiz.", raiz, { atual: [50] });
        foto(2, "O 50 tem filho à esquerda: desce para o 30.", raiz, { atual: [30], lidos: [50] });
        foto(2, "O 30 também tem: desce para o 20.", raiz, { atual: [20], lidos: [50, 30] });
        foto(3, "O 20 não tem ninguém à esquerda: é o menor. Mas ele tem um filho à direita.", raiz, { atual: [20], lidos: [25] }, { menor: 20 });
        raiz.esq.esq = no(25);
        foto(5, "O 25 sobe para o lugar do 20. Ele é maior que o 20 e menor que o 30: a ordem continua certa.", raiz, { atual: [25], lidos: [30] }, { menor: 20 });
      },
    },
    perdeFilho: {
      titulo: "Erro: esquecer o filho do menor",
      codigo: ["while (p->esq) {", "  pai = p;", "  p = p->esq.get();", "}", "pai->esq = nullptr;"],
      rodar(foto) {
        const raiz = DE_BUSCA();
        foto(2, "Chegou ao 20, que é o menor. O pai dele é o 30.", raiz, { atual: [20], lidos: [30] });
        raiz.esq.esq = no(25);
        foto(4, "O 30 ficou sem filho à esquerda. O 20 saiu e levou o 25, que estava abaixo dele.", raiz, { errado: [25], solto: 25 }, {}, "era para tirar um valor, e saíram dois");
      },
    },
    preencher: {
      titulo: "Preencher de 1 a 7",
      codigo: ["Elo preencher(int p, int q) {", "  if (p > q) return nullptr;", "  int meio = p + (q - p) / 2;", "  Elo no = make_unique<No>(meio);", "  // esquerda: p a meio-1, se há", "  // direita: meio+1 a q, se há", "  return no;", "}"],
      rodar(foto) {
        const feitos = [];
        let raiz = null;
        const variaveis = (p, q) => ({ p, q });
        foto(0, "Queremos uma árvore de busca baixa, com todos os números de 1 a 7.", raiz, {}, variaveis(1, 7));
        const montar = (p, q, ligar) => {
          if (p > q) return;
          const meio = p + Math.trunc((q - p) / 2);
          const novo = no(meio);
          ligar(novo);
          foto(3, p === q ? `De ${p} a ${q}, só há o ${meio}: é uma folha.` : `De ${p} a ${q}, o do meio é o ${meio}. Os menores vão para a esquerda, e os maiores, para a direita.`, raiz, { atual: [meio], lidos: [...feitos] }, variaveis(p, q));
          feitos.push(meio);
          montar(p, meio - 1, (x) => (novo.esq = x));
          montar(meio + 1, q, (x) => (novo.dir = x));
        };
        montar(1, 7, (x) => (raiz = x));
        foto(6, "São 7 nós em 3 níveis. Inserindo 1, 2, 3… em ordem, seriam 7 níveis.", raiz, { lidos: feitos });
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, raiz, marcas, variaveis = {}, falha = null) =>
      fotos.push({ linha, texto, falha, arvore: desenhar(raiz, marcas), saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
