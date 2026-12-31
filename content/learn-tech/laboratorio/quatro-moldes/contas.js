// Avião com vendas a mais, pedidos por hora e cópias testadas. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const parte = (p, casas = 1) => `${numero(100 * p, casas)}%`;

  const combina = (n, k) => (k > n ? 0 : faixa(1, k, 1).reduce((r, i) => (r * (n - k + i)) / i, 1));
  const vem = (vendidos, k) => combina(vendidos, k) * 0.9 ** k * 0.1 ** (vendidos - k);
  const somar = (de, ate, f) => (de > ate ? 0 : faixa(de, ate, 1).reduce((s, k) => s + f(k), 0));
  const pedidos = (k) => faixa(1, k, 1).reduce((p, i) => (p * 4) / i, Math.exp(-4));
  const nenhumaRuim = (testadas) => combina(36, testadas) / combina(40, testadas);

  return motor({
    aviao: {
      titulo: "Vender além dos lugares",
      controle: "Lugares vendidos",
      legenda: "Chance de aparecer gente demais para os 100 lugares.",
      valores: faixa(100, 115, 1),
      inicio: 100,
      mostrar: (n) => `${n} vendidos`,
      foto(n) {
        const sobra = somar(101, n, (k) => vem(n, k));
        const vazios = somar(0, 99, (k) => (100 - k) * vem(n, k));
        return {
          texto: n === 100 ? "Ninguém sobra, e 10 lugares voam vazios, em média." : sobra < 0.02 ? "Cada pessoa vem com chance de 90%. O risco ainda é pequeno." : sobra < 0.5 ? "Cada venda a mais agora pesa muito." : "Na maioria dos voos, alguém fica no chão.",
          conta: [`esperados: ${numero(0.9 * n, 1)} pessoas`, `sobra gente: ${parte(sobra, 2)}`, `lugares vazios: ${numero(vazios, 1)}`],
          barras: [barra("Sobra gente", sobra, 1, parte(sobra, 2)), barra("Lugares vazios", vazios, 100, numero(vazios, 1))],
          ys: [100 * sobra],
        };
      },
    },
    pedidos: {
      titulo: "Quatro por hora, em média",
      controle: "Pedidos numa hora",
      legenda: "Chance de cada número de pedidos numa hora, no molde de Poisson.",
      valores: faixa(0, 12, 1),
      inicio: 0,
      mostrar: (k) => (k === 1 ? "1 pedido" : `${k} pedidos`),
      foto(k) {
        const p = pedidos(k);
        const mais = 1 - somar(0, k - 1, pedidos);
        return {
          texto: k === 0 ? "Uma hora sem nenhum pedido é rara, e acontece." : k === 8 ? "O dobro da média, ou mais: perto de uma hora em cada vinte." : k === 3 || k === 4 ? "3 e 4 empatam como os mais comuns. Mesmo assim, é uma hora em cinco." : "A média é 4, e as horas se espalham em volta dela.",
          conta: [`exatamente ${k}: ${parte(p)}`, `${k} ou mais: ${parte(mais)}`],
          barras: [barra(`Exatamente ${k}`, p, 1, parte(p)), barra(`${k} ou mais`, mais, 1, parte(mais))],
          ys: [100 * p],
        };
      },
    },
    copias: {
      titulo: "Testar as cópias",
      controle: "Cópias testadas",
      legenda: "Chance de não ver nenhuma das 4 cópias ruins, entre 40.",
      valores: faixa(0, 40, 1),
      inicio: 0,
      mostrar: (n) => (n === 1 ? "1 testada" : `${n} testadas`),
      foto(n) {
        const p = nenhumaRuim(n);
        return {
          texto: n > 36 ? "Só há 36 boas. Uma ruim aparece com certeza." : p >= 0.5 ? "Tudo parece bem, e 4 das 40 não abrem." : "Agora o mais provável é achar uma ruim.",
          conta: [`nenhuma ruim: ${parte(p)}`, `acha alguma: ${parte(1 - p)}`],
          barras: [barra("Não vê nenhuma", p, 1, parte(p)), barra("Acha alguma", 1 - p, 1, parte(1 - p))],
          ys: [100 * p],
        };
      },
    },
  });
})();
