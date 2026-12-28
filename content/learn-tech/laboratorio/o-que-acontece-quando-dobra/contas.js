// O que acontece com os passos quando as caixas dobram. Sem tela.
globalThis.Contas = (() => {
  const { numero, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const dobrando = (de, vezes) => Array.from({ length: vezes }, (_, i) => de * 2 ** i);
  const caixas = (v) => `${numero(v)} ${v === 1 ? "caixa" : "caixas"}`;
  const passos = (n) => `${numero(n)} ${n === 1 ? "passo" : "passos"}`;

  const umLaco = (n) => { let p = 0; for (let i = 0; i < n; i++) p++; return p; };
  const doisLacos = (n) => { let p = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) p++; return p; };
  const metades = (n) => { let p = 0; for (let resta = n; resta > 1; resta /= 2) p++; return p; };
  // Cada caixa entra ou não entra: os jeitos de escolher dobram a cada caixa.
  const escolhas = (n) => { let p = 1; for (let i = 0; i < n; i++) p *= 2; return p; };

  function programa(titulo, legenda, valores, inicio, contar, conta, texto) {
    const maximo = contar(valores.at(-1));
    return {
      titulo, legenda, valores, inicio,
      controle: "Caixas, dobrando a cada passo",
      mostrar: caixas,
      foto(v) {
        const agora = contar(v);
        const antes = contar(v / 2);
        const primeira = v === valores[0];
        return {
          texto: primeira ? `${agora === 1 ? "É" : "São"} ${passos(agora)}. Mova a régua para dobrar as caixas.` : texto(antes, agora),
          conta: [`com ${caixas(v / 2)}: ${conta(v / 2)} = ${numero(antes)}`, `com ${caixas(v)}: ${conta(v)} = ${numero(agora)}`].map(inteira),
          barras: [barra("Antes de dobrar", antes, maximo, passos(antes)), barra("Agora", agora, maximo, passos(agora))],
          ys: [agora],
        };
      },
    };
  }
  const gasto = (n) => 3 * n ** 2 + 50 * n + 200;
  const maior = (f, limite) => { let n = 1; while (f(n + 1) <= limite) n++; return n; };
  const POTENCIAS = ["mil", "10 mil", "100 mil", "1 milhão", "10 milhões", "100 milhões"];

  return motor({
    um: programa("Um laço", "Linha cheia: passos.", dobrando(2, 10), 4, umLaco, () => "um passo por caixa", (a, b) => `Os passos foram de ${numero(a)} para ${numero(b)}: 2 vezes, como as caixas.`),
    dois: programa("Um laço dentro do outro", "Linha cheia: passos, que disparam no fim.", dobrando(2, 10), 4, doisLacos, (n) => `${numero(n)} × ${numero(n)}`, (a, b) => `Os passos foram de ${numero(a)} para ${numero(b)}: 4 vezes, e não 2.`),
    metades: programa("Cortar ao meio", "Linha cheia: passos, que sobem sempre o mesmo tanto a cada dobra.", dobrando(2, 10), 4, metades, () => "cortes até sobrar 1", (a, b) => `Dobraram as caixas, e veio só 1 passo a mais: de ${a} para ${b}.`),
    escolhas: programa("Testar todas as escolhas", "Linha cheia: passos. No fim, eles são tantos que o começo parece zero.", dobrando(2, 5), 4, escolhas, (n) => `1 dobrado ${n} ${n === 1 ? "vez" : "vezes"}`, (a, b) => `Os passos não dobraram: ${numero(a)} virou ${numero(a)} × ${numero(a)} = ${numero(b)}.`),
    teto: {
      titulo: "O teto que passa a valer",
      controle: "Caixas",
      legenda: "Linha cheia: o programa. Linha tracejada: o teto, que passa por cima.",
      valores: Array.from({ length: 80 }, (_, i) => i + 21),
      inicio: 30,
      mostrar: caixas,
      foto(v) {
        const real = gasto(v);
        const teto = 4 * v ** 2;
        return {
          texto: real <= teto ? `O programa cabe no teto, com folga de ${numero(teto - real)}. E a folga só cresce.` : `O programa passa do teto por ${numero(real - teto)}. Com poucas caixas, a promessa ainda não vale.`,
          conta: [`3n² + 50n + 200 = ${numero(real)}`, `4n² = ${numero(teto)}`].map(inteira),
          barras: [barra("O programa", real, 40000, passos(real)), barra("O teto", teto, 40000, passos(teto))],
          ys: [real, teto],
        };
      },
    },
    maquina: {
      titulo: "Uma máquina mais rápida",
      controle: "Passos que cabem no tempo, 10 vezes mais a cada passo",
      legenda: "Linha cheia: caixas com n². Linha tracejada: caixas com 2ⁿ, quase no chão.",
      valores: [1e3, 1e4, 1e5, 1e6, 1e7, 1e8],
      inicio: 1e6,
      mostrar: (v) => `${POTENCIAS[Math.round(Math.log10(v)) - 3]} de passos`.replace("mil de", "mil"),
      foto(v) {
        const a = maior((n) => n ** 2, v);
        const b = maior((n) => 2 ** n, v);
        const antes = maior((n) => 2 ** n, v / 10);
        return {
          texto: `Quem gasta n² resolve ${numero(a)} caixas. Quem gasta 2ⁿ, só ${b}. Com a máquina 10 vezes mais lenta, eram ${antes}.`,
          conta: [`${numero(a)} × ${numero(a)} = ${numero(a * a)}`, `1 dobrado ${b} vezes = ${numero(2 ** b)}`].map(inteira),
          barras: [barra("Com n²", a, 10000, caixas(a)), barra("Com 2ⁿ", b, 10000, caixas(b))],
          ys: [a, b],
        };
      },
    },
  });
})();
