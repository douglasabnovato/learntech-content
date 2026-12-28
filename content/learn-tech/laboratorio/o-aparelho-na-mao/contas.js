// O botão em dp e em pontos, os envios juntos e o aviso que o sistema segura. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const mm = (n) => `${numero(n, 1)} mm`;
  const ANOTACOES = 60;
  return motor({
    dp: {
      titulo: "O botão de 48 dp",
      controle: "Pontos por polegada da tela",
      legenda: "Pontos que o botão ocupa. Quanto mais densa a tela, mais pontos ele usa.",
      valores: faixa(160, 640, 80),
      inicio: 160,
      mostrar: (v) => `${v} por polegada`,
      foto(v) {
        const pontos = (48 * v) / 160;
        return {
          texto: v === 160 ? "Nesta tela, 1 dp é 1 ponto. Deixe a tela mais densa." : "O botão usa mais pontos, e eles são menores. No dedo, o tamanho é o mesmo.",
          conta: [`48 × ${v} ÷ 160 = ${pontos} pontos`, `${pontos} ÷ ${v} × 25,4 ≈ ${mm((pontos / v) * 25.4)}`].map(inteira),
          barras: [barra("Pontos", pontos, 192, String(pontos)), barra("No dedo", (pontos / v) * 25.4, 10, mm((pontos / v) * 25.4))],
          ys: [pontos],
        };
      },
    },
    pontos: {
      titulo: "O botão de 48 pontos",
      controle: "Pontos por polegada da tela",
      legenda: "Tamanho do botão, em dp. Tracejada: os 48 dp recomendados pelo Google.",
      valores: faixa(160, 640, 80),
      inicio: 160,
      mostrar: (v) => `${v} por polegada`,
      foto(v) {
        const dp = (48 * 160) / v;
        const lado = (48 / v) * 25.4;
        return {
          texto: v === 160 ? "Desenhado em pontos, parece bom neste aparelho. Agora, o do vizinho." : `Os mesmos 48 pontos encolheram. Faltam ${numero(48 - dp, 1)} dp para o dedo acertar bem.`,
          conta: [`48 × 160 ÷ ${v} ${Number.isInteger(dp * 10) ? "=" : "≈"} ${numero(dp, 1)} dp`].map(inteira),
          barras: [barra("Em dp", dp, 48, numero(dp, 1)), barra("No dedo", lado, 10, mm(lado))],
          ys: [dp, 48],
        };
      },
    },
    envios: {
      titulo: "Juntar ou mandar já?",
      controle: "Anotações em cada envio",
      legenda: "Vezes que o rádio acorda. Tracejada: anotações que ainda só estão no celular, no pior caso.",
      valores: [1, 2, 3, 4, 5, 6, 10, 12, 15, 20, 30, 60],
      inicio: 1,
      mostrar: (v) => (v === 1 ? "1 por envio" : `${v} por envio`),
      foto(v) {
        const envios = ANOTACOES / v;
        return {
          texto: v === 1 ? "São 60 anotações na manhã. Uma a uma, o rádio acorda 60 vezes." : v === 60 ? "Um envio só, no fim. Se o celular se perder antes, vai a manhã inteira." : "O rádio acorda menos. Em troca, mais anotações esperam dentro do celular.",
          conta: [`60 ÷ ${v} = ${envios} ${envios === 1 ? "envio" : "envios"}`].map(inteira),
          barras: [barra("O rádio acorda", envios, 60, String(envios)), barra("Pode se perder", v, 60, String(v))],
          ys: [envios, v],
        };
      },
    },
    soneca: {
      titulo: "O aviso de todo minuto",
      controle: "Tempo parado em Soneca",
      legenda: "Avisos. Linha cheia: os que o app pediu. Tracejada: o limite dos alarmes comuns em Soneca.",
      valores: faixa(9, 90, 9),
      inicio: 9,
      mostrar: (v) => `${v} minutos`,
      foto(v) {
        return {
          texto: v === 9 ? "O app pediu um aviso por minuto. Em Soneca, o Android limita os alarmes de cada app." : "A diferença cresce. Não é defeito do código: é o plano que não combina com o aparelho.",
          conta: [`pedidos: ${v} ÷ 1 = ${v}`, `no máximo: ${v} ÷ 9 = ${v / 9}`].map(inteira),
          barras: [barra("Pedidos", v, 90, String(v)), barra("Tocam, no máximo", v / 9, 90, String(v / 9))],
          ys: [v, v / 9],
        };
      },
    },
  });
})();
