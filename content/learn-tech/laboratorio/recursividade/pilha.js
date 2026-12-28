// Roda as funções recursivas e fotografa a pilha a cada chamada e a cada volta.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Pilha = (() => {
  class Estouro extends Error {}

  // A pilha do desenho é pequena, para o estouro caber na tela. A de um programa real aguenta milhares de chamadas.
  const LUGARES = 6;

  class Execucao {
    fotos = [];
    pilha = [];
    saida = [];

    fotografar(linha, texto, falha = null) {
      this.fotos.push({ linha, texto, falha, pilha: this.pilha.map((c) => ({ ...c })).reverse(), saida: [...this.saida] });
    }
    chamar(nome, linha, texto) {
      if (this.pilha.length === LUGARES) {
        this.fotografar(linha, `A chamada ${nome} não cabe mais. Aqui a pilha tem ${LUGARES} lugares. Num programa de verdade são muito mais, mas também acabam.`, "a pilha estourou");
        throw new Estouro();
      }
      if (this.pilha.length > 0) this.pilha.at(-1).estado = "esperando";
      this.pilha.push({ nome, estado: "rodando" });
      this.fotografar(linha, texto);
    }
    // Tira a chamada do topo e anota a resposta. A chamada de baixo volta a rodar.
    responder(valor, linha, texto) {
      const { nome } = this.pilha.pop();
      if (this.pilha.length > 0) this.pilha.at(-1).estado = "rodando";
      const vez = 1 + this.saida.filter((s) => s.nome === nome).length;
      this.saida.push({ nome, valor: String(valor), ...(vez > 1 && { nota: `${vez}ª vez` }) });
      this.fotografar(linha, texto);
      return valor;
    }
    terminar(linha, texto) {
      this.pilha.pop();
      if (this.pilha.length > 0) this.pilha.at(-1).estado = "rodando";
      this.fotografar(linha, texto);
    }
    mostrar(valor, linha, texto) {
      this.saida.push({ nome: "cout", valor: String(valor) });
      this.fotografar(linha, texto);
    }
  }

  const V = [3, 8, 15, 21, 34, 40, 57];

  const FUNCOES = {
    fatorial(x, n) {
      x.chamar(`fatorial(${n})`, 0, n === 0 ? "O 0 é o caso base: a resposta já é conhecida." : `Para saber ${n}!, falta saber ${n - 1}!.`);
      if (n === 0) return x.responder(1, 1, "O caso base responde 1. A partir daqui, a pilha começa a esvaziar.");
      const menor = FUNCOES.fatorial(x, n - 1);
      return x.responder(n * menor, 2, `${n} · ${menor} = ${n * menor}.`);
    },
    potencia(x, b, n) {
      x.chamar(`potencia(${b}, ${n})`, 0, n === 0 ? "Expoente zero é o caso base." : `Primeiro, a potência com metade do expoente: ${Math.floor(n / 2)}.`);
      if (n === 0) return x.responder(1, 1, "Qualquer número elevado a zero vale 1.");
      const m = FUNCOES.potencia(x, b, Math.floor(n / 2));
      if (n % 2 === 0) return x.responder(m * m, 3, `${n} é par: ${m} · ${m} = ${m * m}.`);
      return x.responder(m * m * b, 4, `${n} é ímpar: ${m} · ${m} · ${b} = ${m * m * b}.`);
    },
    mdc(x, a, b) {
      x.chamar(`mdc(${a}, ${b})`, 0, b === 0 ? "O segundo número é zero: caso base." : `O resto de ${a} por ${b} é ${a % b}. O problema vira mdc(${b}, ${a % b}).`);
      if (b === 0) return x.responder(a, 1, `O maior divisor comum é ${a}.`);
      const r = FUNCOES.mdc(x, b, a % b);
      return x.responder(r, 2, `Só repassa a resposta, ${r}.`);
    },
    fibonacci(x, n) {
      x.chamar(`fibonacci(${n})`, 0, n <= 2 ? "Os dois primeiros termos são o caso base." : `Precisa de fibonacci(${n - 1}) e de fibonacci(${n - 2}).`);
      if (n <= 2) return x.responder(1, 1, "Responde 1.");
      const a = FUNCOES.fibonacci(x, n - 1);
      const b = FUNCOES.fibonacci(x, n - 2);
      return x.responder(a + b, 2, `${a} + ${b} = ${a + b}.`);
    },
    busca(x, valor, inicio, fim) {
      const nome = `busca(${valor}, ${inicio}, ${fim})`;
      if (inicio > fim) {
        x.chamar(nome, 0, "O trecho ficou vazio: caso base.");
        return x.responder(-1, 1, "O valor não está no vetor.");
      }
      const meio = Math.floor((inicio + fim) / 2);
      x.chamar(nome, 0, `Do início ${inicio} ao fim ${fim}: ${V.slice(inicio, fim + 1).join(", ")}. No meio está ${V[meio]}.`);
      if (V[meio] === valor) return x.responder(meio, 3, `Achou na posição ${meio}.`);
      const r = V[meio] < valor ? FUNCOES.busca(x, valor, meio + 1, fim) : FUNCOES.busca(x, valor, inicio, meio - 1);
      return x.responder(r, V[meio] < valor ? 4 : 5, `Só repassa a resposta, ${r}.`);
    },
    antes(x, a, b) {
      x.chamar(`subir(${a}, ${b})`, 0, a > b ? "O intervalo acabou: caso base." : "O intervalo ainda tem números.");
      if (a > b) return x.terminar(1, "Volta sem mostrar nada.");
      x.mostrar(a, 2, `Mostra ${a} antes de chamar a próxima.`);
      FUNCOES.antes(x, a + 1, b);
      x.terminar(4, `subir(${a}, ${b}) não tem mais nada a fazer.`);
    },
    depois(x, a, b) {
      x.chamar(`descer(${a}, ${b})`, 0, a > b ? "O intervalo acabou: caso base." : `O ${a} fica guardado: ele só aparece na volta.`);
      if (a > b) return x.terminar(1, "Volta sem mostrar nada.");
      FUNCOES.depois(x, a + 1, b);
      x.mostrar(a, 3, `De volta a descer(${a}, ${b}), que agora mostra ${a}.`);
      x.terminar(4, `descer(${a}, ${b}) terminou.`);
    },
    semBase(x, n) {
      x.chamar(`somar(${n})`, 0, n === 0 ? "Era para parar aqui, mas ninguém conferiu." : `Chama somar(${n - 1}) sem perguntar se já acabou.`);
      return x.responder(n + FUNCOES.semBase(x, n - 1), 1, "");
    },
  };

  const RESPOSTAS = "Respostas";
  const TELA = "Na tela";

  const CENAS = {
    fatorial: {
      titulo: "Fatorial: a pilha cresce e depois diminui",
      saida: RESPOSTAS,
      codigo: ["int fatorial(int n) {", "    if (n == 0) return 1;", "    return n * fatorial(n - 1);", "}"],
      rodar: (x) => FUNCOES.fatorial(x, 4),
    },
    potencia: {
      titulo: "Potência: cortar o problema ao meio",
      saida: RESPOSTAS,
      codigo: ["int potencia(int x, int n) {", "    if (n == 0) return 1;", "    int m = potencia(x, n / 2);", "    if (n % 2 == 0) return m * m;", "    return m * m * x;", "}"],
      rodar: (x) => FUNCOES.potencia(x, 2, 10),
    },
    mdc: {
      titulo: "Maior divisor comum: o método de Euclides",
      saida: RESPOSTAS,
      codigo: ["int mdc(int a, int b) {", "    if (b == 0) return a;", "    return mdc(b, a % b);", "}"],
      rodar: (x) => FUNCOES.mdc(x, 84, 30),
    },
    busca: {
      titulo: "Busca binária: jogar metade fora",
      saida: RESPOSTAS,
      codigo: ["int busca(int x, int i, int f) {", "    if (i > f) return -1;", "    int m = i + (f - i) / 2;", "    if (v[m] == x) return m;", "    if (v[m] < x) return busca(x, m + 1, f);", "    return busca(x, i, m - 1);", "}"],
      rodar: (x) => FUNCOES.busca(x, 34, 0, V.length - 1),
    },
    fibonacci: {
      titulo: "Fibonacci: a mesma conta, várias vezes",
      saida: RESPOSTAS,
      codigo: ["int fibonacci(int n) {", "    if (n <= 2) return 1;", "    return fibonacci(n - 1) + fibonacci(n - 2);", "}"],
      rodar: (x) => FUNCOES.fibonacci(x, 5),
    },
    antes: {
      titulo: "Mostrar antes da chamada: 1 2 3",
      saida: TELA,
      codigo: ["void subir(int a, int b) {", "    if (a > b) return;", "    cout << a << ' ';", "    subir(a + 1, b);", "}"],
      rodar: (x) => FUNCOES.antes(x, 1, 3),
    },
    depois: {
      titulo: "Mostrar depois da chamada: 3 2 1",
      saida: TELA,
      codigo: ["void descer(int a, int b) {", "    if (a > b) return;", "    descer(a + 1, b);", "    cout << a << ' ';", "}"],
      rodar: (x) => FUNCOES.depois(x, 1, 3),
    },
    semBase: {
      titulo: "Erro: faltou o caso base",
      saida: RESPOSTAS,
      codigo: ["int somar(int n) {", "    return n + somar(n - 1);", "}"],
      rodar: (x) => FUNCOES.semBase(x, 3),
    },
  };

  function rodar(nome) {
    const { titulo, codigo, saida, rodar: acao } = CENAS[nome];
    const x = new Execucao();
    try {
      acao(x);
    } catch (e) {
      if (!(e instanceof Estouro)) throw e;
    }
    return { titulo, codigo, tituloDaSaida: saida, fotos: x.fotos };
  }

  return { rodar, cenas: Object.keys(CENAS), LUGARES };
})();
