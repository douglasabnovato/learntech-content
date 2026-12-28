// Serra Clara: quantas linhas por dia, quanto tempo para ler e quantas máquinas para cada prazo. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const [CASAS, TAMANHO, LEITURA, FOLHA] = [80000, 60, 100e6, 1048576];
  const segundosPorDia = (CASAS * 96 * TAMANHO) / LEITURA;
  return motor({
    folha: {
      titulo: "A folha enche",
      controle: "Tempo entre duas leituras",
      legenda: "Milhões de linhas por dia. Cheia: Serra Clara. Tracejada: o teto da folha.",
      valores: [120, 60, 30, 20, 15, 10, 5],
      inicio: 60,
      mostrar: (v) => `De ${v} em ${v} minutos`,
      foto(v) {
        const porCasa = 1440 / v;
        const linhas = CASAS * porCasa;
        const horas = FOLHA / (linhas / 24);
        return {
          texto: horas > 24 ? "O dia inteiro cabe numa folha da planilha, e ainda sobra lugar." : `A folha da planilha enche em ${numero(horas, 1)} ${horas < 2 ? "hora" : "horas"}, e o resto do dia não cabe.`,
          conta: [`${numero(CASAS)} casas × ${porCasa} = ${numero(linhas)}`, "teto da folha = 1.048.576"].map(inteira),
          barras: [barra("Linhas por dia", linhas, 23040000, numero(linhas)), barra("Teto da folha", FOLHA, 23040000, numero(FOLHA))],
          ys: [linhas / 1e6, FOLHA / 1e6],
        };
      },
    },
    guardar: {
      titulo: "Ler tudo de uma vez",
      controle: "Anos guardados",
      legenda: "Minutos de leitura. Cheia: uma máquina. Tracejada: o prazo de 1 hora.",
      valores: faixa(1, 10, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "ano" : "anos"}`,
      foto(v) {
        const minutos = (segundosPorDia * 365 * v) / 60;
        const gb = (CASAS * 96 * TAMANHO * 365 * v) / 1e9;
        return {
          texto: minutos <= 60 ? "Uma máquina comum lê tudo antes de o prazo acabar. Não precisa de mais nada." : "Uma máquina sozinha não termina em 1 hora. Leia menos, espere mais ou divida.",
          conta: [`${numero(gb)} GB guardados`, `lidos em ${numero(minutos)} minutos`],
          barras: [barra("Leitura", minutos, 281, `${numero(minutos)} min`), barra("Prazo", 60, 281, "60 min")],
          ys: [minutos, 60],
        };
      },
    },
    prazo: {
      titulo: "O prazo muda tudo",
      controle: "Prazo para ler dez anos",
      legenda: "Máquinas necessárias, no caso mais otimista: só a leitura, sem tropeço.",
      valores: [1, 2, 5, 10, 20, 30, 60, 120, 300],
      inicio: 10,
      mostrar: (v) => `${v} ${v === 1 ? "minuto" : "minutos"}`,
      foto(v) {
        const segundos = segundosPorDia * 3650;
        const maquinas = Math.ceil(segundos / (v * 60));
        return {
          texto: maquinas === 1 ? "Com cinco horas de prazo, uma máquina dá conta dos mesmos dez anos." : `Pedem ${maquinas} máquinas. O dado é o mesmo; o que muda é a pressa.`,
          conta: [`uma máquina: ${numero(segundos / 60, 1)} minutos`, `${numero(segundos / 60, 1)} ÷ ${v}, para cima = ${maquinas}`].map(inteira),
          barras: [barra("Máquinas", maquinas, 281, numero(maquinas))],
          ys: [maquinas],
        };
      },
    },
  });
})();
