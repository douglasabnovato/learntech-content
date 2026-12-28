// A fórmula que acerta 39 vezes, a soma que sempre fecha, os ímpares e o meio que estoura. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const menorDivisor = (x) => { for (let d = 2; d * d <= x; d++) if (x % d === 0) return d; return x; };
  const falhas = (n) => faixa(1, n, 1).filter((k) => menorDivisor(k * k + k + 41) < k * k + k + 41).length;
  const LIMITE = 2147483647, bi = (n) => numero(n / 1e9, 1);
  return motor({
    primos: {
      titulo: "Trinta e nove acertos",
      controle: "Valor de n",
      legenda: "Quantas vezes a fórmula já falhou, de 1 até n.",
      valores: [1, 2, 3, 5, 10, 20, 30, 38, 39, 40, 41, 42, 43, 44],
      inicio: 1,
      mostrar: (v) => `n = ${v}`,
      foto(v) {
        const x = v * v + v + 41, d = menorDivisor(x), f = falhas(v);
        return {
          texto: d < x ? `Não é primo: ${numero(x)} = ${d} × ${x / d}. ${v === 40 ? "Um caso basta para derrubar o “sempre”." : "Outro contraexemplo."}` : v < 39 ? "É primo. Mais um exemplo a favor, e ainda não é prova." : v === 39 ? "É primo. São 39 acertos seguidos. Você apostaria no próximo?" : "É primo. Acertar de novo não conserta a frase: ela já caiu.",
          conta: [`${v}² + ${v} + 41 = ${numero(x)}`].map(inteira),
          barras: [barra("Acertos até aqui", v - f, 44, String(v - f)), barra("Falhas até aqui", f, 44, String(f))],
          ys: [f],
        };
      },
    },
    soma: {
      titulo: "Um puxa o outro",
      controle: "Até que número somar",
      legenda: "A soma de 1 até n. O laço e a fórmula caem no mesmo ponto.",
      valores: faixa(1, 12, 1),
      inicio: 1,
      mostrar: (v) => `n = ${v}`,
      foto(v) {
        let total = 0;
        for (let i = 1; i <= v; i++) total += i;
        const formula = (v * (v + 1)) / 2;
        return {
          texto: v === 1 ? "O primeiro dominó: 1 × 2 ÷ 2 = 1." : `Se valia para ${v - 1}, some ${v}, e a fórmula de ${v} aparece.`,
          conta: [v === 1 ? "1 = 1" : `${numero(total - v)} + ${v} = ${total}`, `${v} × ${v + 1} ÷ 2 = ${formula}`].map(inteira),
          barras: [barra("Somando um a um", total, 78, String(total)), barra("Pela fórmula", formula, 78, String(formula))],
          ys: [total],
        };
      },
    },
    impares: {
      titulo: "Os ímpares e o quadrado",
      controle: "Quantos ímpares somar, desde o 1",
      legenda: "A soma dos primeiros ímpares: 1, 4, 9, 16…",
      valores: faixa(1, 10, 1),
      inicio: 3,
      mostrar: (v) => (v === 1 ? "1 ímpar" : `${v} ímpares`),
      foto(v) {
        const lista = Array.from({ length: v }, (_, i) => 2 * i + 1), s = lista.reduce((a, b) => a + b, 0);
        return {
          texto: v === 1 ? "Um quadrado de lado 1." : `O ímpar ${lista[v - 1]} é a beirada que faz o quadrado de lado ${v - 1} virar um de lado ${v}.`,
          conta: [v === 1 ? "1 = 1²" : `${(v - 1) ** 2} + ${lista[v - 1]} = ${s}`, `${v} × ${v} = ${v * v}`].map(inteira),
          barras: [barra("Soma dos ímpares", s, 100, String(s)), barra("Lado vezes lado", v * v, 100, String(v * v))],
          ys: [s],
        };
      },
    },
    meio: {
      titulo: "A prova esqueceu o limite",
      controle: "Ponta de cima da busca, em bilhões",
      legenda: "Meio calculado, em bilhões. Tracejada: o meio certo. A outra ponta fica 0,2 bilhão abaixo.",
      valores: faixa(0.6, 2, 0.1),
      inicio: 0.8,
      mostrar: (v) => `${numero(v, 1)} bilhão`.replace(/^2,0 bilhão/, "2,0 bilhões"),
      foto(v) {
        const alto = Math.round(v * 1e9), baixo = alto - 200000000, soma = alto + baixo;
        const meio = ((soma | 0) / 2) | 0, certo = baixo + (alto - baixo) / 2;
        return {
          texto: soma <= LIMITE ? "A soma cabe no inteiro de 32 bits, e o meio sai certo." : "A soma passou do limite, deu a volta e ficou negativa. O meio não existe na lista.",
          conta: [`${bi(baixo)} + ${bi(alto)} = ${bi(soma)}`, `limite: 2,147 bilhões`].map(inteira),
          barras: [barra("Meio calculado", meio, 2e9, numero(meio / 1e9, 2)), barra("Meio certo", certo, 2e9, numero(certo / 1e9, 2))],
          ys: [meio / 1e9, certo / 1e9],
        };
      },
    },
  });
})();
