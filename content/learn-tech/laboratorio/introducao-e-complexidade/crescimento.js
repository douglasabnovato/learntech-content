// Conta as operações dos algoritmos, sem tela.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Crescimento = (() => {
  const formatar = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });

  // Roda o algoritmo e devolve quantas vezes ele chamou passo().
  function contar(algoritmo, n) {
    let total = 0;
    algoritmo(n, () => total++);
    return total;
  }

  const LACOS = {
    constante: (n, passo) => { passo(); },
    logaritmo: (n, passo) => { for (let i = 1; i < n; i *= 2) passo(); },
    linear: (n, passo) => { for (let i = 0; i < n; i++) passo(); },
    nLogN: (n, passo) => { for (let i = 0; i < n; i++) for (let j = 1; j < n; j *= 2) passo(); },
    quadratico: (n, passo) => { for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) passo(); },
    triangular: (n, passo) => { for (let i = 0; i < n; i++) for (let j = i; j < n; j++) passo(); },
    exponencial: (n, passo) => { for (let s = 0; s < 2 ** n; s++) passo(); },
  };

  // 1 + x + ... + x^n. Uma operação é uma multiplicação.
  const SOMAS = {
    direta(x, n, passo) {
      let soma = 0;
      for (let i = 0; i <= n; i++) {
        let termo = 1;
        for (let j = 0; j < i; j++) { passo(); termo *= x; }
        soma += termo;
      }
      return soma;
    },
    horner(x, n, passo) {
      let soma = 1;
      for (let i = 0; i < n; i++) { passo(); soma = soma * x + 1; }
      return soma;
    },
    formula(x, n, passo) {
      if (x === 1) return n + 1;
      let potencia = 1;
      let base = x;
      for (let resta = n + 1; resta > 0; ) {
        if (resta % 2 === 1) { passo(); potencia *= base; }
        resta = Math.floor(resta / 2);
        if (resta > 0) { passo(); base *= base; }
      }
      return (potencia - 1) / (x - 1);
    },
  };

  // Procura num vetor em que a posição i guarda o valor i. Uma operação é uma comparação de valor.
  const BUSCAS = {
    linear(n, valor, passo) {
      for (let i = 0; i < n; i++) { passo(); if (i === valor) return i; }
      return -1;
    },
    binaria(n, valor, passo) {
      let inicio = 0;
      let fim = n - 1;
      while (inicio <= fim) {
        const meio = Math.floor((inicio + fim) / 2);
        passo();
        if (meio === valor) return meio;
        if (meio < valor) inicio = meio + 1;
        else fim = meio - 1;
      }
      return -1;
    },
  };

  const DOBRANDO = [4, 8, 16, 32];

  const CENAS = {
    constante: {
      titulo: "O(1): ler uma posição",
      codigo: ["x = v[i];  // 1 operação"],
      ns: DOBRANDO,
      fim: "Com 32 ou com 32 milhões de elementos, é uma operação só.",
    },
    logaritmo: {
      titulo: "O(log n): o i dobra a cada volta",
      codigo: ["for (int i = 1; i < n; i *= 2)", "    k++;  // 1 operação"],
      ns: DOBRANDO,
      fim: "Cada vez que o n dobra, o trabalho ganha uma operação só.",
    },
    linear: {
      titulo: "O(n): um laço",
      codigo: ["for (int i = 0; i < n; i++)", "    k++;  // 1 operação"],
      ns: DOBRANDO,
      fim: "O trabalho cresce no mesmo ritmo do n.",
    },
    nLogN: {
      titulo: "O(n log n): um laço que dobra dentro de um laço comum",
      codigo: ["for (int i = 0; i < n; i++)", "    for (int j = 1; j < n; j *= 2)", "        k++;  // 1 operação"],
      ns: DOBRANDO,
      fim: "Cresce um pouco mais depressa que o n. É a ordem das boas ordenações.",
    },
    quadratico: {
      titulo: "O(n²): um laço dentro do outro",
      codigo: ["for (int i = 0; i < n; i++)", "    for (int j = 0; j < n; j++)", "        k++;  // 1 operação"],
      ns: DOBRANDO,
      fim: "Dobrar o n custa sempre 4 vezes mais.",
    },
    triangular: {
      titulo: "Também O(n²): o laço de dentro encolhe",
      codigo: ["for (int i = 0; i < n; i++)", "    for (int j = i; j < n; j++)", "        k++;  // 1 operação"],
      ns: DOBRANDO,
      fim: "É cerca de metade das operações dos dois laços completos. Mesmo assim, dobrar o n custa quase 4 vezes mais.",
    },
    exponencial: {
      titulo: "O(2ⁿ): testar todas as senhas de n bits",
      codigo: ["for (long long s = 0; s < (1LL << n); s++)", "    testar(s);  // 1 operação"],
      ns: [4, 5, 6, 7, 8],
      fim: "Aqui o n nem dobrou: bastou somar 1 para o trabalho dobrar.",
    },
    somas: {
      titulo: "Três jeitos de somar 1 + x + x² + … + xⁿ",
      codigo: ["somaDireta(x, n);   // refaz cada potência", "somaHorner(x, n);   // aproveita a anterior", "somaFormula(x, n);  // usa a fórmula"],
      ns: DOBRANDO,
      casos: {
        somaDireta: (n) => contar((m, p) => SOMAS.direta(2, m, p), n),
        somaHorner: (n) => contar((m, p) => SOMAS.horner(2, m, p), n),
        somaFormula: (n) => contar((m, p) => SOMAS.formula(2, m, p), n),
      },
      unidade: "multiplicações",
      fim: "Os três dão a mesma resposta. A diferença é só o trabalho.",
    },
    buscas: {
      titulo: "Procurar um valor que não está no vetor",
      codigo: ["buscaLinear(v, valor);   // olha um por um", "buscaBinaria(v, valor);  // corta ao meio"],
      ns: [8, 64, 1024, 1048576],
      casos: {
        buscaLinear: (n) => contar((m, p) => BUSCAS.linear(m, m, p), n),
        buscaBinaria: (n) => contar((m, p) => BUSCAS.binaria(m, m, p), n),
      },
      unidade: "comparações",
      fim: "A busca binária só funciona com o vetor em ordem.",
    },
  };

  const vezes = (n, um, varios) => `${formatar(n)} ${n === 1 ? um : varios}`;

  function compararComAnterior(n, antes, passos, passosAntes) {
    const pergunta = n === 2 * antes ? "O n dobrou" : `O n cresceu ${formatar(n - antes)}`;
    if (passos === passosAntes) return `${pergunta}, e o trabalho não mudou.`;
    const razao = passos / passosAntes;
    if (passos - passosAntes === 1) return `${pergunta}, e o trabalho ganhou 1 operação.`;
    return `${pergunta}, e o trabalho ficou ${formatar(razao)} vezes maior.`;
  }

  // Cada foto traz o n, o texto e as barras. A largura vai de 0 a 1.
  function rodar(nome) {
    const { titulo, codigo, ns, casos, unidade = "operações", fim } = CENAS[nome];
    const fotos = ns.map((n, i) => {
      let texto;
      let barras;
      if (casos) {
        barras = Object.entries(casos).map(([rotulo, f]) => ({ rotulo, passos: f(n) }));
        texto = `Com n = ${formatar(n)}, compare as ${unidade} de cada jeito.`;
      } else {
        barras = ns.slice(0, i + 1).map((m) => ({ rotulo: `n = ${m}`, passos: contar(LACOS[nome], m) }));
        const passos = barras[i].passos;
        texto = `Com n = ${n}, ${passos === 1 ? "é" : "são"} ${vezes(passos, "operação", "operações")}.`;
        if (i > 0) texto += ` ${compararComAnterior(n, ns[i - 1], passos, barras[i - 1].passos)}`;
      }
      if (i === ns.length - 1) texto += ` ${fim}`;
      const maior = casos ? Math.max(...barras.map((b) => b.passos)) : contar(LACOS[nome], ns.at(-1));
      const escala = `Barra cheia: ${vezes(maior, unidade.replace("ões", "ão"), unidade)}.`;
      return { n, texto, escala, barras: barras.map((b) => ({ ...b, largura: b.passos / maior, valor: formatar(b.passos) })) };
    });
    return { titulo, codigo, unidade, fotos };
  }

  return { contar, LACOS, SOMAS, BUSCAS, rodar, cenas: Object.keys(CENAS) };
})();
