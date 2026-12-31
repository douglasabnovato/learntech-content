// A pergunta que se espalha pelas bibliotecas, a regra que liga cópias e a escolha entre levar o dado ou o programa. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const REDE = {
    A: "BC",
    B: "ADE",
    C: "AEF",
    D: "BG",
    E: "BCG",
    F: "CH",
    G: "DEH",
    H: "FG",
  };

  // Cada um repassa a pergunta a todos os vizinhos, menos a quem a mandou.
  function inundar(folego) {
    const ouviram = new Set("A");
    let mensagens = 0;
    let onda = [["A", ""]];
    for (let f = folego; f > 0; f--) {
      const proxima = [];
      for (const [no, de] of onda)
        for (const vizinho of REDE[no]) {
          if (vizinho === de) continue;
          mensagens++;
          if (ouviram.has(vizinho)) continue;
          ouviram.add(vizinho);
          proxima.push([vizinho, no]);
        }
      onda = proxima;
    }
    return { mensagens, ouviram: [...ouviram].sort() };
  }

  // A cada medida, uma cópia entra acima de 70% ou sai abaixo do limite.
  function regular(minutos, limite) {
    let copias = 3;
    for (let i = 0; i < minutos; i++) {
      const uso = 216 / copias;
      copias += uso > 70 ? 1 : uso < limite ? -1 : 0;
    }
    return copias;
  }
  function regra(titulo, limite) {
    return {
      titulo,
      controle: "Medidas feitas",
      legenda: "Cópias ligadas depois de cada medida.",
      valores: faixa(0, 8, 1),
      inicio: 0,
      mostrar: (n) => (n === 0 ? "Antes de medir" : n === 1 ? "1 medida" : `${n} medidas`),
      foto(n) {
        const copias = regular(n, limite);
        const uso = 216 / copias;
        return {
          texto:
            uso > 70
              ? "Acima de 70%: entra mais uma cópia."
              : uso < limite
                ? `Abaixo de ${limite}%: sai uma cópia.`
                : `Entre ${limite}% e 70%: ninguém mexe.`,
          conta: [`3 × 72 ÷ ${copias} = ${numero(uso)}%`],
          barras: [barra("Cópias", copias, 5, String(copias)), barra("Uso de cada uma", uso, 100, `${numero(uso)}%`)],
          ys: [copias],
        };
      },
    };
  }

  return motor({
    folego: {
      titulo: "Perguntar aos vizinhos",
      controle: "Fôlego da pergunta",
      legenda: "Linha cheia: mensagens. Linha tracejada: bibliotecas que ouviram. A pergunta sai de A.",
      valores: faixa(0, 5, 1),
      inicio: 1,
      mostrar: (n) => `Fôlego ${n}`,
      foto(n) {
        const { mensagens, ouviram } = inundar(n);
        return {
          texto:
            n === 0
              ? "Só A sabe da pergunta."
              : ouviram.length < 8
                ? "Ainda há quem não ouviu. O livro pode estar lá."
                : n === 3
                  ? "Todas ouviram."
                  : "Todas já tinham ouvido. As mensagens a mais são à toa.",
          conta: [`ouviram: ${ouviram.join(" ")}`],
          barras: [barra("Mensagens", mensagens, 13, String(mensagens)), barra("Bibliotecas", ouviram.length, 8, `${ouviram.length} de 8`)],
          ys: [mensagens, ouviram.length],
        };
      },
    },
    folga: regra("Desligar só abaixo de 30%", 30),
    gangorra: regra("Desligar já abaixo de 60%", 60),
    levar: {
      titulo: "O dado ou o programa?",
      controle: "Tamanho do dado",
      legenda: "Segundos para trazer o dado, por uma linha de 100 milhões de bits por segundo.",
      valores: faixa(0, 50, 5),
      inicio: 0,
      mostrar: (n) => `${n} GB`,
      foto(gb) {
        const dado = (gb * 8 * 1000) / 100;
        return {
          texto: gb === 0 ? "Sem dado, nada a trazer." : "O programa, de 5 MB, vai em 0,4 segundo, seja qual for o dado.",
          conta: [`${gb} × 8 × 1.000 ÷ 100 = ${numero(dado)} s`],
          barras: [
            barra("Trazer o dado", dado, 4000, dado < 60 ? `${numero(dado)} s` : `${numero(dado / 60)} min`),
            barra("Mandar o programa", 0.4, 4000, "0,4 s"),
          ],
          ys: [dado],
        };
      },
    },
  });
})();
