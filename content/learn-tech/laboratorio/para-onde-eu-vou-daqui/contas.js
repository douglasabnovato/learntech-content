// Três portas testadas, com notas de 1 a 5: o resultado muda com o peso e com o que ainda não se sabe. Sem tela.
globalThis.Contas = (() => {
  const { barra, motor } = Regua;
  const N = { dados: [5, 3, 2], desenvolvimento: [4, 3, 3], infraestrutura: [2, 4, 4] };
  const total = (n, p) => n.reduce((s, x, i) => s + x * p[i], 0);
  const cena = (titulo, controle, inicio, pesos, notas = () => N) => ({
    titulo, controle,
    legenda: "Cada conta: peso × nota de gostei, fiz bem e vagas perto, nessa ordem. Linha cheia: dados. Tracejada: infraestrutura. Desenvolvimento só nas barras.",
    valores: [1, 2, 3, 4, 5], inicio,
    mostrar: String,
    foto(v) {
      const p = pesos(v), n = notas(v), t = Object.entries(n).map(([k, x]) => [k, total(x, p)]), max = Math.max(...t.map((x) => x[1])), g = t.filter((x) => x[1] === max).map((x) => x[0]);
      const segundo = Math.max(0, ...t.filter((x) => x[1] < max).map((x) => x[1])), d = max - segundo;
      const texto = g.length > 1 ? `Empate na frente: ${g.join(", ").replace(/, ([^,]*)$/, " e $1")}. Os números não decidem por você.` : `Na frente: ${g[0]}, por ${d} ${d === 1 ? "ponto. Com notas dadas por palpite, é quase empate." : "pontos."}`;
      return { texto, conta: t.map(([k, x]) => `${k}: ${n[k].map((y, i) => `${p[i]} × ${y}`).join(" + ")} = ${x}`), barras: t.map(([k, x]) => barra(k[0].toUpperCase() + k.slice(1), x, 40, String(x))), ys: [t[0][1], t[2][1]] };
    },
  });
  return motor({
    perto: cena("Trabalhar perto importa?", "Peso de ter vagas perto", 2, (v) => [3, 2, v]),
    gosto: cena("Quanto pesa o gosto?", "Peso de ter gostado", 3, (v) => [v, 2, 2]),
    falta: cena("O que falta saber", "Nota de vagas em dados", 2, () => [3, 2, 2], (v) => ({ ...N, dados: [5, 3, v] })),
  });
})();
