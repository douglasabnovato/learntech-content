// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const no = (chave, esq = null, dir = null) => ({ chave, esq, dir, vermelho: false });
  const v = (chave, esq = null, dir = null) => ({ chave, esq, dir, vermelho: true });
  const altura = (p) => (p ? 1 + Math.max(altura(p.esq), altura(p.dir)) : -1);
  const diferenca = (p) => altura(p.esq) - altura(p.dir);

  // Cada giro devolve quem subiu.
  function paraDireita(p) {
    const e = p.esq;
    p.esq = e.dir;
    e.dir = p;
    return e;
  }
  function paraEsquerda(p) {
    const d = p.dir;
    p.dir = d.esq;
    d.esq = p;
    return d;
  }

  // O que vai ao lado de cada nó: [no desenho, para o leitor de tela].
  const ALTURA = (p) => [String(altura(p)), `, altura ${altura(p)}`];
  const COR = (p) => (p.vermelho ? ["V", ", vermelho"] : ["P", ", preto"]);
  const NADA = () => ["", ""];

  // Cada nó ganha uma coluna, da esquerda para a direita, e um nível.
  function desenho(nome, raiz, nota, { atual = [], marcados = [], errado = null } = {}) {
    const nos = [];
    const linhas = [];
    const frases = [];
    const andar = (p, nivel) => {
      if (!p) return null;
      const e = andar(p.esq, nivel + 1);
      const [curta, falada] = nota(p);
      const eu = { valor: String(p.chave), coluna: nos.length, nivel, nota: curta, estado: p.chave === errado ? "errado" : atual.includes(p.chave) ? "atual" : marcados.includes(p.chave) ? "marcado" : "" };
      nos.push(eu);
      const d = andar(p.dir, nivel + 1);
      for (const filho of [e, d]) if (filho) linhas.push([eu, filho]);
      const lados = [e && `${e.valor} à esquerda`, d && `${d.valor} à direita`].filter(Boolean).join(" e ");
      frases.push([nivel, `${eu.valor}${falada}, ${lados ? `tem ${lados}` : "sem filhos"}.`]);
      return eu;
    };
    andar(raiz, 0);
    const destaque = nos.filter((n) => n.estado).map((n) => n.valor);
    const fim = destaque.length ? ` Em destaque: ${destaque.join(", ").replace(/, (\d+)$/, " e $1")}.` : "";
    return { nome, nos, linhas, descricao: `${nome}. ${frases.sort((a, b) => a[0] - b[0]).map(([, f]) => f).join(" ")}${fim}` };
  }

  const GIRO = ["e = p->esq;", "p->esq = e->dir;", "e->dir = p;", "p = e;"];
  const AVL = ["if (diferenca(p) == 2) {", "  if (diferenca(p->esq) < 0)", "    subirDireita(p->esq);", "  subirEsquerda(p);", "} else if (diferenca(p) == -2) {", "  if (diferenca(p->dir) > 0)", "    subirEsquerda(p->dir);", "  subirDireita(p);", "}"];
  const RUBRO = ["se pai e tio são vermelhos:", "  pai e tio ficam pretos", "  o avô fica vermelho", "se o tio é preto ou não existe:", "  se há joelho: gira no pai", "  gira no avô", "  quem subiu fica preto", "  o avô fica vermelho", "a raiz fica preta"];
  const SPLAY = ["enquanto o nó tem avô:", "  se os três estão em linha:", "    sobe o pai", "    sobe o nó", "  senão:", "    sobe o nó, duas vezes", "se só tem pai: sobe o nó"];
  const fila = () => no(5, no(4, no(3, no(2, no(1)))));

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    girar: {
      titulo: "Girar: muda a forma, e não a ordem",
      codigo: GIRO,
      rodar(foto) {
        let p = no(40, no(20, no(10), no(30)), no(50));
        foto(0, "Uma árvore de busca: menores à esquerda, maiores à direita. O 20 vai subir, e o 40 vai descer.", [desenho("Antes", p, NADA, { atual: [20, 40] })]);
        foto(1, "O 30 está entre o 20 e o 40. Ele é o único que troca de pai: sai do 20 e vai para a esquerda do 40.", [desenho("Antes", p, NADA, { atual: [30], marcados: [20, 40] })]);
        p = paraDireita(p);
        foto(3, "Pronto: o 20 subiu, e o 40 é filho dele. Da esquerda para a direita, a ordem é a mesma: 10, 20, 30, 40, 50.", [desenho("Depois", p, NADA, { atual: [20, 40], marcados: [30] })]);
      },
    },
    umGiro: {
      titulo: "AVL: três em linha, um giro",
      codigo: AVL,
      rodar(foto) {
        let p = no(10, null, no(20));
        foto(0, "Numa AVL, os dois lados de cada nó têm quase a mesma altura. O número pequeno é a altura do nó, e um lado vazio vale −1. No 10, a diferença é −1 − 0 = −1: pode.", [desenho("AVL", p, ALTURA)], { "diferença no 10": diferenca(p) });
        p.dir.dir = no(30);
        foto(4, "Entrou o 30. Agora, no 10, a diferença é −1 − 1 = −2: não pode. É preciso girar.", [desenho("AVL", p, ALTURA, { atual: [30], marcados: [10] })], { "diferença no 10": diferenca(p) });
        p = paraEsquerda(p);
        foto(7, "O 10, o 20 e o 30 estão em linha: basta um giro. O 20 sobe, e a altura volta a ser 1.", [desenho("AVL", p, ALTURA, { atual: [20], marcados: [10, 30] })], { "diferença no 20": diferenca(p) });
      },
    },
    doisGiros: {
      titulo: "AVL: um joelho, dois giros",
      codigo: AVL,
      rodar(foto) {
        let p = no(30, no(10, null, no(20)));
        foto(0, "Entraram 30, 10 e 20. No 30, a diferença é 1 − (−1) = 2: não pode.", [desenho("AVL", p, ALTURA, { atual: [20], marcados: [30] })], { "diferença no 30": diferenca(p) });
        foto(1, "O caminho até o 20 vai para a esquerda e depois para a direita: é um joelho. No 10, a diferença é −1.", [desenho("AVL", p, ALTURA, { marcados: [30, 10, 20] })], { "diferença no 10": diferenca(p.esq) });
        p.esq = paraEsquerda(p.esq);
        foto(2, "Primeiro giro, embaixo: o 20 sobe no lugar do 10. Agora, os três estão em linha.", [desenho("AVL", p, ALTURA, { atual: [20], marcados: [10] })], { "diferença no 30": diferenca(p) });
        p = paraDireita(p);
        foto(3, "Segundo giro, em cima: o 20 sobe no lugar do 30. A árvore está equilibrada.", [desenho("AVL", p, ALTURA, { atual: [20], marcados: [30] })], { "diferença no 20": diferenca(p) });
      },
    },
    remover: {
      titulo: "AVL: remover também desequilibra",
      codigo: AVL,
      rodar(foto) {
        let p = no(20, no(10), no(30, null, no(40)));
        foto(0, "O 10 vai sair. Hoje, a diferença no 20 é 0 − 1 = −1: pode.", [desenho("AVL", p, ALTURA, { atual: [10] })], { "diferença no 20": diferenca(p) });
        p.esq = null;
        foto(4, "Sem o 10, a esquerda do 20 ficou vazia. A diferença é −1 − 1 = −2: não pode.", [desenho("AVL", p, ALTURA, { marcados: [20] })], { "diferença no 20": diferenca(p) });
        p = paraEsquerda(p);
        foto(7, "O 20, o 30 e o 40 estão em linha: o 30 sobe. A árvore inteira ficou mais baixa. Se houvesse nós acima dela, eles também seriam conferidos.", [desenho("AVL", p, ALTURA, { atual: [30], marcados: [20, 40] })], { "diferença no 30": diferenca(p) });
      },
    },
    joelho: {
      titulo: "Erro: um giro só no joelho",
      codigo: ["if (diferenca(p) == 2)", "  subirEsquerda(p);", "// falta olhar se há joelho"],
      rodar(foto) {
        let p = no(30, no(10, null, no(20)));
        foto(0, "A diferença no 30 é 2. Este programa gira uma vez só, sem ver que há um joelho.", [desenho("AVL", p, ALTURA, { marcados: [30, 10, 20] })], { "diferença no 30": diferenca(p) });
        p = paraDireita(p);
        foto(1, "O 10 subiu, e o 20 foi parar embaixo do 30. O joelho só mudou de lado: agora, o desequilíbrio está no 10.", [desenho("AVL", p, ALTURA, { marcados: [30, 20], errado: 10 })], { "diferença no 10": diferenca(p) }, "a diferença no 10 é −2");
      },
    },
    pintar: {
      titulo: "Rubro-negra: tio vermelho, só pintar",
      codigo: RUBRO,
      rodar(foto) {
        const p = no(20, v(10), v(30));
        foto(8, "Numa rubro-negra, cada nó é preto (P) ou vermelho (V). Um vermelho não pode ter filho vermelho. E todo caminho até o fim passa pelo mesmo número de pretos.", [desenho("Rubro-negra", p, COR)]);
        p.dir.dir = v(40);
        foto(0, "Entrou o 40, vermelho. O pai dele, o 30, também é vermelho: não pode. O tio, que é o irmão do pai, é o 10, e é vermelho.", [desenho("Rubro-negra", p, COR, { atual: [40], marcados: [30, 10] })]);
        p.esq.vermelho = p.dir.vermelho = false;
        p.vermelho = true;
        foto(2, "Não é preciso girar. O pai e o tio ficam pretos, e o avô, o 20, fica vermelho.", [desenho("Rubro-negra", p, COR, { atual: [10, 30, 20] })]);
        p.vermelho = false;
        foto(8, "O 20 é a raiz, e a raiz volta a ser preta. Todo caminho tem 2 pretos. Se o 20 tivesse um pai vermelho, o conserto seguiria para cima.", [desenho("Rubro-negra", p, COR, { atual: [20] })]);
      },
    },
    tioPreto: {
      titulo: "Rubro-negra: tio preto, girar",
      codigo: RUBRO,
      rodar(foto) {
        const p = no(20, no(10), no(30, null, v(40)));
        p.dir.dir.esq = v(35);
        foto(3, "Entrou o 35, vermelho, embaixo do 40, que também é vermelho. O tio não existe, e um lugar vazio conta como preto: é preciso girar.", [desenho("Rubro-negra", p, COR, { atual: [35], marcados: [40, 30] })]);
        p.dir.dir = paraDireita(p.dir.dir);
        foto(4, "O 30, o 40 e o 35 fazem um joelho. Primeiro giro, no pai: o 35 sobe no lugar do 40.", [desenho("Rubro-negra", p, COR, { atual: [35], marcados: [40] })]);
        p.dir = paraEsquerda(p.dir);
        foto(5, "Segundo giro, no avô: o 35 sobe no lugar do 30. Falta acertar as cores.", [desenho("Rubro-negra", p, COR, { atual: [35], marcados: [30] })]);
        p.dir.vermelho = false;
        p.dir.esq.vermelho = true;
        foto(7, "Quem subiu, o 35, fica preto. O avô, o 30, fica vermelho. Todo caminho tem 2 pretos, e o conserto acabou.", [desenho("Rubro-negra", p, COR, { atual: [35, 30] })]);
      },
    },
    nascePreto: {
      titulo: "Erro: o nó novo nasce preto",
      codigo: ["No novo(chave);", "novo.vermelho = false;"],
      rodar(foto) {
        const p = no(20, v(10), v(30));
        foto(0, "Todo caminho passa por 1 preto, que é o 20. Vai entrar o 40.", [desenho("Rubro-negra", p, COR, { marcados: [20] })]);
        p.dir.dir = no(40);
        foto(1, "Neste programa, o nó novo nasce preto. Só o caminho que chega ao 40 ganhou um preto. Vermelho, ele não mudaria a conta.", [desenho("Rubro-negra", p, COR, { marcados: [20], errado: 40 })], {}, "o caminho até o 40 tem 2 pretos, e os outros têm 1");
      },
    },
    splay: {
      titulo: "Splay: o que foi usado sobe",
      codigo: SPLAY,
      rodar(foto) {
        let p = fila();
        foto(0, "A splay não guarda altura nem cor. Entraram 1, 2, 3, 4 e 5, e ela virou uma fila. Vamos buscar o 1.", [desenho("Splay", p, NADA, { atual: [1] })], { altura: altura(p) });
        foto(1, "O 1, o pai 2 e o avô 3 estão em linha. Primeiro sobe o pai, e só depois o nó.", [desenho("Splay", p, NADA, { atual: [1], marcados: [2, 3] })], { altura: altura(p) });
        p.esq.esq = paraDireita(p.esq.esq);
        foto(2, "O 2 subiu no lugar do 3.", [desenho("Splay", p, NADA, { atual: [2], marcados: [1, 3] })], { altura: altura(p) });
        p.esq.esq = paraDireita(p.esq.esq);
        foto(3, "O 1 subiu no lugar do 2. Agora, o pai dele é o 4, e o avô é o 5: em linha outra vez.", [desenho("Splay", p, NADA, { atual: [1], marcados: [4, 5] })], { altura: altura(p) });
        p = paraDireita(paraDireita(p));
        foto(3, "Subiram o 4 e depois o 1, que chegou à raiz. Quem for buscar o 1 de novo acha na hora. E a árvore ficou mais baixa.", [desenho("Splay", p, NADA, { atual: [1] })], { altura: altura(p) });
      },
    },
    umPorUm: {
      titulo: "Erro: subir sempre só o nó",
      codigo: ["enquanto o nó tem pai:", "  sobe o nó"],
      rodar(foto) {
        let p = fila();
        foto(0, "Este programa também leva o 1 até a raiz, mas sem olhar o avô: ele sobe um nível por vez.", [desenho("Splay", p, NADA, { atual: [1] })], { altura: altura(p) });
        p.esq.esq.esq = paraDireita(p.esq.esq.esq);
        p.esq.esq = paraDireita(p.esq.esq);
        foto(1, "Dois giros depois, o 1 passou pelo 2 e pelo 3.", [desenho("Splay", p, NADA, { atual: [1], marcados: [2, 3] })], { altura: altura(p) });
        p.esq = paraDireita(p.esq);
        p = paraDireita(p);
        foto(1, "O 1 chegou à raiz, mas os outros continuam em fila. Uma busca do 2, agora, vai passar pelos 5 nós.", [desenho("Splay", p, NADA, { atual: [1], marcados: [5, 4, 3], errado: 2 })], { altura: altura(p) }, "a altura continua 4, e poderia ser 3");
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, desenhos, variaveis = {}, falha = null) => fotos.push({ linha, texto, falha, desenhos, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor).replace("-", "−") })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
