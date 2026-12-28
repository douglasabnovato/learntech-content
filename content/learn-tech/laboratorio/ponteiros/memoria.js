// Um modelo pequeno da memória de um programa C++: a pilha e o heap, com endereços.
// Ele avisa dos erros que o C++ de verdade deixa passar em silêncio.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Memoria = (() => {
  const TAMANHO = { char: 1, int: 4, float: 4 };
  // Neste modelo, um ponteiro ocupa 8 bytes, como num computador de 64 bits.
  const tamanhoDe = (tipo) => (tipo.endsWith("*") ? 8 : TAMANHO[tipo]);

  class Falha extends Error {}

  class Memoria {
    constructor() {
      this.blocos = [];
      this.proximo = { pilha: 1000, heap: 5000 };
    }

    // Cada bloco começa num endereço múltiplo de 8, como fazem os alocadores comuns.
    #reservar(area, tipo, n, dados) {
      const bloco = {
        area, tipo, n, base: this.proximo[area], valores: Array(n).fill(null), vivo: true, ...dados,
      };
      this.proximo[area] += Math.ceil((n * tamanhoDe(tipo)) / 8) * 8;
      this.blocos.push(bloco);
      return bloco.base;
    }

    variavel(quadro, nome, tipo, valor = null) {
      const base = this.#reservar("pilha", tipo, 1, { quadro, nome });
      this.#bloco(base).valores[0] = valor;
      return base;
    }

    vetorLocal(quadro, nome, tipo, valores) {
      const base = this.#reservar("pilha", tipo, valores.length, { quadro, nome });
      this.#bloco(base).valores = [...valores];
      return base;
    }

    novo(tipo, n = null) {
      if (n !== null && (!Number.isInteger(n) || n < 0)) throw new Falha("tamanho de vetor inválido");
      return this.#reservar("heap", tipo, n ?? 1, { emVetor: n !== null });
    }

    #bloco(base) {
      return this.blocos.find((b) => b.base === base);
    }

    // O acesso v[i]: parte do endereço base do bloco e anda i elementos.
    #acesso(base, i) {
      if (base === null) throw new Falha("o ponteiro não aponta para nada");
      const b = this.#bloco(base);
      if (!b) throw new Falha(`o endereço ${base} não é deste programa`);
      if (!b.vivo) throw new Falha(`o bloco em ${base} já foi devolvido`);
      if (i < 0 || i >= b.n) throw new Falha(`a posição ${i} fica fora do bloco, que vai de 0 a ${b.n - 1}`);
      return b;
    }

    ler(base, i = 0) {
      const valor = this.#acesso(base, i).valores[i];
      if (valor === null) throw new Falha("a posição ainda não recebeu valor");
      return valor;
    }

    gravar(base, valor, i = 0) {
      this.#acesso(base, i).valores[i] = valor;
    }

    endereco(base, i = 0) {
      return base + i * tamanhoDe(this.#acesso(base, i).tipo);
    }

    liberar(base, comColchetes = false) {
      if (base === null) return;
      const b = this.#bloco(base);
      if (!b || b.area !== "heap") throw new Falha("delete só vale para o que veio de new");
      if (!b.vivo) throw new Falha(`o bloco em ${base} já tinha sido devolvido`);
      if (b.emVetor !== comColchetes)
        throw new Falha(b.emVetor ? "new[] pede delete[]" : "new sem colchetes pede delete sem colchetes");
      b.vivo = false;
    }

    // Fim de uma função: as variáveis dela somem da pilha. O heap não muda.
    sair(quadro) {
      for (const b of this.blocos) if (b.quadro === quadro) b.vivo = false;
    }

    // Blocos vivos do heap a que nenhum ponteiro vivo chega.
    perdidos() {
      const alcancados = new Set();
      const seguir = (b) => {
        if (!b.tipo.endsWith("*")) return;
        for (const v of b.valores) {
          const alvo = this.#bloco(v);
          if (alvo?.vivo && !alcancados.has(alvo)) {
            alcancados.add(alvo);
            seguir(alvo);
          }
        }
      };
      for (const b of this.blocos) if (b.area === "pilha" && b.vivo) seguir(b);
      return this.blocos.filter((b) => b.area === "heap" && b.vivo && !alcancados.has(b));
    }

    foto() {
      const perdidos = new Set(this.perdidos());
      return this.blocos
        .filter((b) => b.area === "heap" || b.vivo)
        .map((b) => ({ ...b, valores: [...b.valores], tamanho: tamanhoDe(b.tipo), perdido: perdidos.has(b) }));
    }
  }

  // Cada cena é uma lista de [linha de código, ação, explicação].
  const CENAS = {
    ponteiro: {
      titulo: "Um ponteiro guarda um endereço",
      passos: (m, v) => [
        ["int x = 6;", () => (v.x = m.variavel("main", "x", "int", 6)), "x ganha um lugar na pilha, com um endereço e o valor 6."],
        ["int *p = &x;", () => (v.p = m.variavel("main", "p", "int*", v.x)), "p também é uma variável. O valor dela é o endereço de x."],
        ["*p = *p + 1;", () => m.gravar(m.ler(v.p), m.ler(m.ler(v.p)) + 1), "*p segue o endereço: lê 6, soma 1 e grava em x. O valor de p não muda."],
      ],
    },
    funcao: {
      titulo: "Uma função que muda as variáveis de quem chamou",
      passos: (m, v) => [
        ["int q, r;", () => { v.q = m.variavel("main", "q", "int"); v.r = m.variavel("main", "r", "int"); }, "q e r existem, mas ainda não receberam valor."],
        ["divisao(20, 3, &q, &r);", () => { v.pq = m.variavel("divisao", "pq", "int*", v.q); v.pr = m.variavel("divisao", "pr", "int*", v.r); }, "A função recebe cópias dos endereços de q e de r."],
        ["*pq = 20 / 3;", () => m.gravar(m.ler(v.pq), 6), "O quociente vai para o endereço recebido, que é o de q."],
        ["*pr = 20 % 3;", () => m.gravar(m.ler(v.pr), 2), "O resto vai para r. Assim, a função entrega dois resultados."],
        ["}  // fim de divisao", () => m.sair("divisao"), "pq e pr somem da pilha. q e r continuam, com os valores novos."],
      ],
    },
    vetor: {
      titulo: "Um vetor com o tamanho decidido na hora",
      passos: (m, v) => [
        ["int n = 3;", () => (v.n = m.variavel("main", "n", "int", 3)), "Num programa de verdade, n viria do teclado."],
        ["float *v = new float[n];", () => (v.v = m.variavel("main", "v", "float*", m.novo("float", 3))), "new[] reserva 3 posições seguidas no heap. v guarda o endereço da primeira."],
        ["v[0] = 1.5;", () => m.gravar(m.ler(v.v), 1.5, 0), "v[0] é o próprio endereço guardado em v."],
        ["v[2] = 4;", () => m.gravar(m.ler(v.v), 4, 2), "v[2] anda 2 posições de 4 bytes. v[1] continua sem valor."],
        ["delete[] v;", () => m.liberar(m.ler(v.v), true), "O bloco volta para o sistema. v ainda guarda o endereço antigo, que não vale mais."],
        ["v = nullptr;", () => m.gravar(v.v, null), "Com nullptr, fica claro que v não aponta para nada."],
      ],
    },
    fora: {
      titulo: "Erro: gravar depois do fim do vetor",
      passos: (m, v) => [
        ["float *r = new float[3];", () => (v.r = m.variavel("main", "r", "float*", m.novo("float", 3))), "O bloco tem as posições 0, 1 e 2."],
        ["r[2] = 9;", () => m.gravar(m.ler(v.r), 9, 2), "A última posição válida é a 2."],
        ["r[3] = 1;", () => m.gravar(m.ler(v.r), 1, 3), "O C++ não avisa. O programa pode parecer certo e falhar bem depois."],
      ],
    },
    vazamento: {
      titulo: "Erro: perder o endereço de um bloco",
      passos: (m, v) => [
        ["int *p = new int;", () => (v.p = m.variavel("main", "p", "int*", m.novo("int"))), "p é o único que sabe onde está o bloco."],
        ["*p = 10;", () => m.gravar(m.ler(v.p), 10), "O bloco guarda 10."],
        ["p = new int;", () => m.gravar(v.p, m.novo("int")), "p passou a apontar para o bloco novo. Ninguém mais alcança o antigo, e não há como devolvê-lo: é um vazamento."],
      ],
    },
    solto: {
      titulo: "Erro: usar um bloco já devolvido",
      passos: (m, v) => [
        ["int *p = new int;", () => (v.p = m.variavel("main", "p", "int*", m.novo("int"))), "p aponta para um bloco do heap."],
        ["int *q = p;", () => (v.q = m.variavel("main", "q", "int*", m.ler(v.p))), "q é uma cópia do endereço. O bloco continua sendo um só."],
        ["*p = 10;", () => m.gravar(m.ler(v.p), 10), "O valor 10 aparece para p e para q."],
        ["delete p;", () => m.liberar(m.ler(v.p)), "O bloco foi devolvido. p e q ainda guardam o endereço dele."],
        ["*q = 11;", () => m.gravar(m.ler(v.q), 11), "O lugar pode já ter outro dono. O C++ não avisa."],
      ],
    },
    duplo: {
      titulo: "Erro: devolver o mesmo bloco duas vezes",
      passos: (m, v) => [
        ["int *p = new int;", () => (v.p = m.variavel("main", "p", "int*", m.novo("int"))), "Um new pede exatamente um delete."],
        ["delete p;", () => m.liberar(m.ler(v.p)), "Até aqui está certo."],
        ["delete p;", () => m.liberar(m.ler(v.p)), "O segundo delete pode estragar o controle do heap."],
      ],
    },
  };

  // Roda a cena e devolve uma foto da memória depois de cada linha.
  function rodar(nome) {
    const m = new Memoria();
    const fotos = [];
    for (const [codigo, acao, texto] of CENAS[nome].passos(m, {})) {
      let falha = null;
      try {
        acao();
      } catch (e) {
        if (!(e instanceof Falha)) throw e;
        falha = e.message;
      }
      fotos.push({ codigo, texto, falha, blocos: m.foto() });
    }
    return { titulo: CENAS[nome].titulo, fotos };
  }

  return { Memoria, Falha, rodar, cenas: Object.keys(CENAS) };
})();
