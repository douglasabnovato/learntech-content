// A janela da lista: rolar, mudar a altura da linha, a folga e o total. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const TELA = 640;
  const janela = ({ total = 9000, altura = 64, rolagem = 0, folga = 3 }) => {
    const primeira = Math.floor(rolagem / altura);
    const ultima = Math.min(total - 1, Math.ceil((rolagem + TELA) / altura) - 1);
    const de = Math.max(0, primeira - folga);
    const ate = Math.min(total - 1, ultima + folga);
    return { primeira, ultima, de, ate, vistas: ultima - primeira + 1, desenhadas: ate - de + 1 };
  };
  return motor({
    rolar: {
      titulo: "Role a lista",
      controle: "Quanto a lista já rolou",
      legenda: "Linhas desenhadas, de um total de 9.000. Cada linha tem 64 de altura, e a tela, 640.",
      valores: faixa(0, 384, 32),
      inicio: 0,
      mostrar: (v) => `rolou ${v}`,
      foto(v) {
        const j = janela({ rolagem: v });
        const cortada = v % 64 !== 0;
        return {
          texto: v === 0 ? "No topo não há nada acima: a folga fica só embaixo." : cortada ? "Uma linha cortada em cada ponta: aparecem 11, e não 10." : j.de === 0 ? "A folga de cima começa a encher." : "A janela andou junto. As linhas de cima já foram soltas.",
          conta: [`na tela: linhas ${j.primeira + 1} a ${j.ultima + 1}`, `desenhadas: ${j.de + 1} a ${j.ate + 1}`],
          barras: [barra("Na tela", j.vistas, 17, String(j.vistas)), barra("Desenhadas", j.desenhadas, 17, String(j.desenhadas))],
          ys: [j.desenhadas],
        };
      },
    },
    altura: {
      titulo: "Linha baixa, linha alta",
      controle: "Altura de cada linha",
      legenda: "Linhas desenhadas no meio da lista. Tracejada: as que aparecem na tela.",
      valores: faixa(40, 160, 8),
      inicio: 64,
      mostrar: (v) => `${v} de altura`,
      foto(v) {
        const j = janela({ altura: v, rolagem: v * 100 });
        return {
          texto: v < 48 ? "Cabem muitas, mas o dedo erra: 48 é o mínimo confortável para tocar." : v <= 80 ? "Boa para tocar, e ainda cabem várias na tela." : "Sobram poucas por tela. A pessoa rola mais para achar o que quer.",
          conta: [`640 ÷ ${v} ${Number.isInteger(TELA / v) ? "=" : "≈"} ${numero(TELA / v, 1)}`, `${j.vistas} + 3 + 3 = ${j.desenhadas}`].map(inteira),
          barras: [barra("Na tela", j.vistas, 22, String(j.vistas)), barra("Desenhadas", j.desenhadas, 22, String(j.desenhadas))],
          ys: [j.desenhadas, j.vistas],
        };
      },
    },
    folga: {
      titulo: "Quanta folga?",
      controle: "Linhas de folga para cada lado",
      legenda: "Linhas desenhadas no meio da lista. Tracejada: as 10 que aparecem na tela.",
      valores: faixa(0, 30, 3),
      inicio: 3,
      mostrar: (v) => `${v} de folga`,
      foto(v) {
        const j = janela({ folga: v, rolagem: 6400 });
        return {
          texto: v === 0 ? "Sem folga, qualquer rolagem pode mostrar um vazio até a linha ser desenhada." : v < 10 ? "A folga dá um tempo para desenhar. Rolando depressa, ela ainda acaba." : "Rolagem mais lisa, e mais memória ocupada. É uma troca, e não um acerto.",
          conta: [`10 + 2 × ${v} = ${j.desenhadas} linhas`, `${v} × 64 = ${numero(v * 64)} de reserva`].map(inteira),
          barras: [barra("Desenhadas", j.desenhadas, 70, String(j.desenhadas)), barra("Prontas fora", 2 * v, 70, String(2 * v))],
          ys: [j.desenhadas, j.vistas],
        };
      },
    },
    total: {
      titulo: "Trinta ou nove mil?",
      controle: "Anotações na lista",
      legenda: "Linhas desenhadas. Linha cheia: todas de uma vez. Tracejada: com janela, no meio da lista.",
      valores: [30, 100, 300, 1000, 3000, 9000],
      inicio: 30,
      mostrar: (v) => `${numero(v)} anotações`,
      foto(v) {
        const j = janela({ total: v, rolagem: 640 });
        return {
          texto: v === 30 ? "Com 30 itens de teste, quase não há diferença. O defeito fica escondido." : v < 9000 ? "Sem janela, o trabalho cresce com a lista. Com janela, não muda." : "Os trinta anos de cadernos: 9.000 linhas de uma vez, ou 16.",
          conta: [`sem janela: ${numero(v)}`, `com janela: 3 + 10 + 3 = ${j.desenhadas}`].map(inteira),
          barras: [barra("Sem janela", v, 9000, numero(v)), barra("Com janela", j.desenhadas, 9000, String(j.desenhadas))],
          ys: [v, j.desenhadas],
        };
      },
    },
  });
})();
