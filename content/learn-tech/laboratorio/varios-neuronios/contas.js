// O treino da rede de três neurônios, os começos, o custo do palpite e a softmax. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const CASOS = [[[0, 0], 0], [[0, 1], 1], [[1, 0], 1], [[1, 1], 0]];
  const sigmoide = (z) => 1 / (1 + Math.exp(-z));
  function nova(semente) {
    let s = semente;
    const sorteio = () => (s = (s * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) sorteio();
    const um = () => [0, 0, 0].map(() => sorteio() * 2 - 1);
    return { meio: [um(), um()], saida: um() };
  }
  function ida(rede, x) {
    const h = rede.meio.map((p) => Math.tanh(p[0] * x[0] + p[1] * x[1] + p[2]));
    return { h, y: sigmoide(rede.saida[0] * h[0] + rede.saida[1] * h[1] + rede.saida[2]) };
  }
  const erro = (rede) => CASOS.reduce((s, [x, certo]) => s - Math.log(certo ? ida(rede, x).y : 1 - ida(rede, x).y), 0) / 4;
  function volta(rede) {
    const g = { meio: [[0, 0, 0], [0, 0, 0]], saida: [0, 0, 0] };
    for (const [x, certo] of CASOS) {
      const { h, y } = ida(rede, x);
      const culpa = (y - certo) / 4;
      [h[0], h[1], 1].forEach((v, i) => (g.saida[i] += culpa * v));
      h.forEach((v, n) => [x[0], x[1], 1].forEach((e, i) => (g.meio[n][i] += culpa * rede.saida[n] * (1 - v * v) * e)));
    }
    return g;
  }
  function treinar(rede, vezes) {
    for (let i = 0; i < vezes; i++) {
      const g = volta(rede);
      rede.saida = rede.saida.map((p, k) => p - 0.5 * g.saida[k]);
      rede.meio = rede.meio.map((n, j) => n.map((p, k) => p - 0.5 * g.meio[j][k]));
    }
    return rede;
  }
  const saidas = (rede) => CASOS.map(([x]) => ida(rede, x).y);
  const certos = (ys) => ys.filter((y, i) => (y > 0.5 ? 1 : 0) === CASOS[i][1]).length;
  const barras = (ys) => ["Nenhum aceso", "Só o segundo", "Só o primeiro", "Os dois acesos"].map((n, i) => barra(n, ys[i], 1, numero(ys[i], 2)));
  return motor({
    treino: {
      titulo: "A rede aprende o “só um”",
      controle: "Passos de treino",
      legenda: "O erro da rede. As barras são o que ela responde em cada caso: o certo é 0, 1, 1, 0.",
      valores: [0, 25, 50, 75, 100, 150, 200, 250, 300, 400, 500, 1000, 2000],
      inicio: 0,
      mostrar: (v) => (v === 0 ? "Antes do treino" : `${numero(v)} passos`),
      foto(v) {
        const rede = treinar(nova(1), v);
        const ys = saidas(rede), n = certos(ys);
        return {
          texto: v === 0 ? "Pesos sorteados: a rede ainda não sabe nada." : n < 4 ? `Acerta ${n} de 4. As respostas começam a se separar.` : ys.every((y, i) => Math.abs(y - CASOS[i][1]) < 0.1) ? "Acerta os quatro, com folga." : "Já acerta os quatro. Falta ganhar folga.",
          conta: [`erro ${numero(erro(rede), 3)}`, `acertos: ${n} de 4`],
          barras: barras(ys),
          ys: [erro(rede)],
        };
      },
    },
    comecos: {
      titulo: "Outro sorteio, outro fim",
      controle: "Sorteio dos pesos do começo",
      legenda: "Erro depois de 2.000 passos, para cada sorteio.",
      valores: faixa(1, 6, 1),
      inicio: 1,
      mostrar: (v) => `Começo ${v}`,
      foto(v) {
        const rede = treinar(nova(v), 2000);
        const ys = saidas(rede), n = certos(ys);
        return {
          texto: n === 4 ? "Mesmo treino, e deu certo." : "Mesmo treino, e ficou presa. O código está certo: o ponto de partida é que foi ruim.",
          conta: [`erro ${numero(erro(rede), 3)}`, `acertos: ${n} de 4`],
          barras: barras(ys),
          ys: [erro(rede)],
        };
      },
    },
    custo: {
      titulo: "Errar com certeza",
      controle: "O que a rede disse, quando o certo era 1",
      legenda: "O custo do palpite. Perto de zero, dispara.",
      valores: [0.01, 0.05, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 0.99],
      inicio: 0.4,
      mostrar: (v) => `Disse ${numero(v, 2)}`,
      foto(v) {
        const c = -Math.log(v);
        return {
          texto: v <= 0.1 ? "Errou com certeza, e paga caro." : v < 0.5 ? "Errou, com menos certeza: o custo é menor." : v === 0.5 ? "Em cima do muro." : "Acertou. Quanto mais certeza, menor o custo.",
          conta: [`−ln ${numero(v, 2)} ≈ ${numero(c, 2)}`].map(inteira),
          barras: [barra("Resposta", v, 1, numero(v, 2)), barra("Custo", c, 4.7, numero(c, 2))],
          ys: [c],
        };
      },
    },
    softmax: {
      titulo: "Três notas viram partes",
      controle: "Nota do vidro (plástico tem 1; alumínio, 0)",
      legenda: "Parte do vidro, em %. As três partes sempre somam 100.",
      valores: faixa(-2, 6, 0.5),
      inicio: 2,
      mostrar: (v) => `Nota ${numero(v, 1)}`,
      foto(v) {
        const e = [Math.exp(v), Math.E, 1];
        const soma = e[0] + e[1] + e[2];
        const p = e.map((x) => (100 * x) / soma);
        return {
          texto: v === 1 ? "Notas iguais, partes iguais: vidro e plástico empatam." : v > 1 ? "Vidro na frente. A cada ponto a mais, ele cresce 2,7 vezes diante do plástico." : "Plástico na frente. Nem nota negativa zera o vidro.",
          conta: [`vidro: ${numero(e[0], 2)} ÷ ${numero(soma, 2)} ≈ ${numero(p[0] / 100, 3)}`].map(inteira),
          barras: [barra("Vidro", p[0], 100, `${numero(p[0], 1)}%`), barra("Plástico", p[1], 100, `${numero(p[1], 1)}%`), barra("Alumínio", p[2], 100, `${numero(p[2], 1)}%`)],
          ys: [p[0]],
        };
      },
    },
  });
})();
