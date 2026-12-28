// O custo de ir à memória, e onde começa a próxima instrução. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // Em batidas do relógio: somar custa 1; ir à memória, 5, para trazer ou para levar.
  const junto = (cestas, memoria) => cestas * (2 * memoria + 1);
  const separado = (cestas, memoria) => 2 * memoria + cestas;
  const batidas = (n) => `${numero(n)} ${n === 1 ? "batida" : "batidas"}`;
  // O resultado não se separa do fim da conta quando a linha quebra.
  const inteira = (linha) => linha.replace(/ (\+ \S+) = /, "\u00a0$1\u00a0=\u00a0").replace("\u00a0+ ", " +\u00a0");
  // Com mais de quatro parcelas, a conta mostra o começo e o fim, para caber numa linha.
  const soma = (n) => (n.length > 4 ? `${n[0]} + ${n[1]} + … + ${n.at(-1)}` : n.join(" + "));
  const TAMANHOS = [2, 5, 1, 3, 2, 1, 6, 2, 3, 1, 4, 2];
  return motor({
    cestas: {
      titulo: "Várias cestas seguidas",
      controle: "Cestas seguidas",
      legenda: "Batidas do relógio. Cheia: tudo junto. Tracejada: separado.",
      valores: faixa(1, 20, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "cesta" : "cestas"}`,
      foto(v) {
        const [a, b] = [junto(v, 5), separado(v, 5)];
        return {
          texto: v === 1 ? "Empate: com uma cesta só, os dois vão duas vezes à memória." : `Tudo junto vai ${2 * v} vezes à memória. Separado, só 2: uma para trazer e uma para levar.`,
          conta: [inteira(`junto: ${v} × (5 + 1 + 5) = ${a}`), inteira(`separado: 5 + ${v} × 1 + 5 = ${b}`)],
          barras: [barra("Tudo junto", a, 220, batidas(a)), barra("Separado", b, 220, batidas(b))],
          ys: [a, b],
        };
      },
    },
    memoria: {
      titulo: "Se a memória for lenta",
      controle: "Batidas para ir à memória",
      legenda: "Dez cestas. Cheia: tudo junto. Tracejada: separado.",
      valores: faixa(1, 50, 1),
      inicio: 5,
      mostrar: (v) => `Memória a ${batidas(v)}`,
      foto(v) {
        const [a, b] = [junto(10, v), separado(10, v)];
        return {
          texto: `Separado leva ${numero(b)} batidas, contra ${numero(a)}. A soma custa o mesmo nos dois: a diferença é toda da memória.`,
          conta: [inteira(`junto: 10 × (${v} + 1 + ${v}) = ${numero(a)}`), inteira(`separado: ${v} + 10 × 1 + ${v} = ${numero(b)}`)],
          barras: [barra("Tudo junto", a, 1010, numero(a)), barra("Separado", b, 1010, numero(b))],
          ys: [a, b],
        };
      },
    },
    proxima: {
      titulo: "Onde começa a próxima?",
      controle: "Instrução que se quer achar",
      legenda: "Byte em que ela começa. Cheia: tamanho fixo. Tracejada: tamanho variável.",
      valores: faixa(1, 12, 1),
      inicio: 4,
      mostrar: (v) => `Instrução ${v}`,
      foto(v) {
        const antes = TAMANHOS.slice(0, v - 1);
        const [f, x] = [4 * (v - 1), antes.reduce((s, t) => s + t, 0)];
        return {
          texto: v === 1 ? "A primeira começa no byte 0 nos dois jeitos." : `Com tamanho fixo, uma conta basta. Com variável, é preciso ler ${v === 2 ? "a anterior" : `as ${v - 1} anteriores`}.`,
          conta: [`fixo: ${v - 1} × 4 = byte ${f}`, `varia: ${antes.length ? soma(antes) : "nada antes"} = byte ${x}`],
          barras: [barra("Bytes antes, fixo", f, 44, String(f)), barra("Bytes antes, variável", x, 44, String(x))],
          ys: [f, x],
        };
      },
    },
  });
})();
