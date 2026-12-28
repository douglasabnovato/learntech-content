// Quantas linhas o banco lê, quando ler tudo ganha, e o preço de cada índice. Modelo nosso, para comparar. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const LINHAS = 10000;
  // O índice é percorrido cortando ao meio: cada dobro da tabela custa um passo a mais.
  const descer = (n) => Math.ceil(Math.log2(n));
  const USADAS = 3;
  const GRAVACOES = 5000;
  return motor({
    tamanho: {
      titulo: "Com e sem índice",
      controle: "Linhas na tabela",
      legenda: "Linhas lidas para achar 10. Cheia: sem índice. Tracejada: com índice.",
      valores: Array.from({ length: 11 }, (_, i) => 1000 * 2 ** i),
      inicio: 1000,
      mostrar: (v) => `${numero(v)} linhas`,
      foto(v) {
        const [a, b] = [v, descer(v) + 10];
        return {
          texto: v === 1000 ? "Queremos 10 linhas. Sem índice, o banco lê as mil. Com índice, vai direto." : "Cada vez que a tabela dobra, ler tudo também dobra. O índice ganha só um passo.",
          conta: [`sem: lê tudo = ${numero(a)}`, `com: ${descer(v)} passos + 10 = ${b}`].map(inteira),
          barras: [barra("Sem índice", a, 1024000, numero(a)), barra("Com índice", b, 1024000, numero(b))],
          ys: [a, b],
        };
      },
    },
    parte: {
      titulo: "Quando ler tudo ganha",
      controle: "Parte da tabela que se quer",
      legenda: "Custo em 10.000 linhas. Cheia: ler tudo. Tracejada: ir pelo índice.",
      valores: faixa(1, 60, 1),
      inicio: 1,
      mostrar: (v) => `${v}% da tabela`,
      foto(v) {
        const [a, b] = [LINHAS, (LINHAS * v * 4) / 100];
        return {
          texto: `${b < a ? "O índice ganha" : a < b ? "Ler tudo ganha" : "Empate"}: são ${numero((LINHAS * v) / 100)} linhas salteadas, e aqui cada salto custa 4 vezes a leitura seguida.`,
          conta: [`ler tudo: ${numero(LINHAS)} × 1 = ${numero(a)}`, `índice: ${numero((LINHAS * v) / 100)} × 4 = ${numero(b)}`].map(inteira),
          barras: [barra("Ler tudo", a, 24000, numero(a)), barra("Pelo índice", b, 24000, numero(b))],
          ys: [a, b],
        };
      },
    },
    muitos: {
      titulo: "Um índice por coluna?",
      controle: "Índices na tabela",
      legenda: "Trabalho no dia. Cheia: buscar. Tracejada: gravar.",
      valores: faixa(0, 10, 1),
      inicio: 0,
      mostrar: (v) => `${v} ${v === 1 ? "índice" : "índices"}`,
      foto(v) {
        const sem = Math.max(USADAS - v, 0);
        const busca = sem * LINHAS + (USADAS - sem) * (descer(LINHAS) + 10);
        const grava = GRAVACOES * (1 + v);
        return {
          texto: v < USADAS ? `Das 3 buscas do dia, ${sem} ainda ${sem === 1 ? "lê" : "leem"} a tabela inteira. Mais um índice ajuda.` : v === USADAS ? "As 3 buscas do dia têm índice. É o menor total: pare aqui." : `Nenhuma busca usa ${v === 4 ? "o índice a mais" : `os ${v - USADAS} índices a mais`}, e toda gravação paga por ${v === 4 ? "ele" : "eles"}.`,
          conta: [`gravar: 5.000 × (1 + ${v}) = ${numero(grava)}`, `buscar e gravar = ${numero(busca + grava)}`].map(inteira),
          barras: [barra("Buscar", busca, 55072, numero(busca)), barra("Gravar", grava, 55072, numero(grava)), barra("Total", busca + grava, 55072, numero(busca + grava))],
          ys: [busca, grava],
        };
      },
    },
  });
})();
