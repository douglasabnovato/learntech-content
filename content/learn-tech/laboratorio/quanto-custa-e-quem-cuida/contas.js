// A fatura do capítulo, com preços inventados: horas ligadas, parte lida e tempo guardado. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const [GB_MES, HORA, MAQUINAS, ANO_GB] = [0.12, 2.5, 10, 168];
  const GUARDAR = ANO_GB * GB_MES;
  const reais = (n) => `${numero(n)} reais`;
  const MES_GB = 14;
  const RESUMO_GB = MES_GB / 96; // uma linha por dia, no lugar de 96
  return motor({
    ligado: {
      titulo: "Esqueceu ligado",
      controle: "Horas com as dez máquinas ligadas",
      legenda: "Reais no mês. Cheia: máquinas. Tracejada: guardar os dados.",
      valores: [1, 2, 4, 8, 16, 24, 48, 64],
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "hora" : "horas"}`,
      foto(v) {
        const calcular = MAQUINAS * v * HORA;
        return {
          texto: v === 64 ? "De sexta a segunda: foi isto que a Iolanda recebeu. Um desligamento automático evita." : `Guardar custa sempre ${reais(GUARDAR)}. O que cresce é a máquina ligada, usada ou não.`,
          conta: [`10 máquinas × ${v} h × 2,50 = ${numero(calcular)}`, `168 GB × 0,12 ≈ ${numero(GUARDAR)}`].map(inteira),
          barras: [barra("Máquinas", calcular, 1600, reais(calcular)), barra("Guardar", GUARDAR, 1600, reais(GUARDAR))],
          ys: [calcular, GUARDAR],
        };
      },
    },
    parte: {
      titulo: "Ler menos",
      controle: "Parte do dia que se lê",
      legenda: "Reais por mês. Cheia: máquinas. Tracejada: guardar os dados.",
      valores: faixa(4, 24, 4),
      inicio: 24,
      mostrar: (v) => (v === 24 ? "O dia inteiro" : `${v} horas do dia`),
      foto(v) {
        const horas = (10 * v) / 24;
        const calcular = MAQUINAS * horas * HORA;
        return {
          texto: v === 4 ? "Só a madrugada, um sexto do dia: para achar vazamento, basta. É a economia mais barata." : v === 24 ? "Todo dia, 20 minutos de máquina, para ler o dia inteiro. Precisa de tudo?" : "Cada hora que não se lê sai da conta das máquinas.",
          conta: [`máquinas: ${reais(calcular)}`, `com o que se guarda: ${reais(calcular + GUARDAR)}`],
          barras: [barra("Máquinas", calcular, 250, reais(calcular)), barra("Guardar", GUARDAR, 250, reais(GUARDAR))],
          ys: [calcular, GUARDAR],
        };
      },
    },
    tempo: {
      titulo: "Guardar até quando",
      controle: "Meses desde o começo",
      legenda: "Reais por mês. Cheia: guardar tudo. Tracejada: detalhe por 3 meses.",
      valores: faixa(1, 60, 1),
      inicio: 3,
      mostrar: (v) => `${v} ${v === 1 ? "mês" : "meses"}`,
      foto(v) {
        const [tudo, tresGb] = [MES_GB * v * GB_MES, MES_GB * Math.min(v, 3) + RESUMO_GB * Math.max(v - 3, 0)];
        const tres = tresGb * GB_MES;
        return {
          texto: v <= 3 ? "Até três meses, os dois jeitos guardam o mesmo detalhe." : "Depois de três meses, só o total do dia. Gasta menos e expõe menos a vida de quem mora ali.",
          conta: [`tudo: ${numero(MES_GB * v)} GB`, `3 meses e o resumo: ${numero(tresGb)} GB`],
          barras: [barra("Guardar tudo", tudo, 101, `${numero(tudo, 2)} reais`), barra("Três meses", tres, 101, `${numero(tres, 2)} reais`)],
          ys: [tudo, tres],
        };
      },
    },
  });
})();
