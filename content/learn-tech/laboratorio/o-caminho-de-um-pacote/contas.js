// Pacotes, etiquetas e vizinhos na rede. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");
  const [cabe, etiqueta] = [1460, 58];
  const pacotes = (bytes) => Math.ceil(bytes / cabe);

  const paraNumero = (ip) => ip.split(".").reduce((n, p) => n * 256 + Number(p), 0);
  const paraTexto = (n) => [24, 16, 8, 0].map((d) => Math.floor(n / 2 ** d) % 256).join(".");
  const redeDe = (ip, prefixo) => Math.floor(paraNumero(ip) / 2 ** (32 - prefixo)) * 2 ** (32 - prefixo);
  const [a, b] = ["192.168.0.10", "192.168.1.10"];
  const prefixos = [16, 20, 22, 23, 24, 25, 26];
  const vizinhos = (p) => redeDe(a, p) === redeDe(b, p);
  const gradeVizinhos = {
    regras: [{ rotulo: "Mesma rede", casas: prefixos.map((p) => Number(vizinhos(p))) }],
    separa: prefixos.map(() => false),
  };

  const tamanhos = [24, 25, 26, 27, 28];
  const cabem = (p) => 2 ** (32 - p) - 2;
  const precisa = 50;

  return motor({
    foto: {
      titulo: "Embrulhe a foto",
      controle: "Tamanho do arquivo",
      legenda: "Bytes de etiquetas que vão junto com o arquivo, 58 em cada pacote.",
      valores: faixa(10, 200, 10),
      inicio: 100,
      mostrar: (mil) => `${mil}.000 bytes`,
      foto(mil) {
        const n = pacotes(mil * 1000);
        return {
          texto: `São ${n} pacotes. O último leva ${numero(mil * 1000 - (n - 1) * cabe)} bytes.`,
          conta: [`${mil}.000 ÷ 1.460: ${n} pacotes`, `${n} × 58 = ${numero(n * etiqueta)}`],
          barras: [barra("Pacotes", n, pacotes(200000), String(n))],
          ys: [n * etiqueta],
        };
      },
    },
    pequeno: {
      titulo: "Pacote quase vazio",
      controle: "Dados em cada pacote",
      legenda: "De cada 100 bytes que passam, quantos são etiqueta.",
      valores: faixa(20, 1460, 60),
      inicio: 20,
      mostrar: (n) => `${numero(n)} bytes`,
      foto(n) {
        const parte = (100 * etiqueta) / (n + etiqueta);
        return {
          texto: parte > 50 ? "Passa mais etiqueta do que dado." : parte > 10 ? "A etiqueta ainda pesa. Juntar pedaços ajuda." : "O pacote vai cheio, e a etiqueta quase não pesa.",
          conta: [`${numero(n)} + 58 = ${numero(n + etiqueta)}`, `etiqueta: ${numero(parte)} em cada 100`],
          barras: [barra("Dados", 100 - parte, 100, `${numero(100 - parte)}%`), barra("Etiquetas", parte, 100, `${numero(parte)}%`)],
          ys: [parte],
        };
      },
    },
    vizinho: {
      titulo: "Quem é vizinho?",
      controle: "Bits do nome da rede",
      legenda: "1 é sim. De 192.168.0.10 para 192.168.1.10, o pacote vai direto ou passa pelo roteador?",
      valores: faixa(0, prefixos.length - 1, 1),
      inicio: 4,
      mostrar: (i) => `/${prefixos[i]}`,
      foto(i) {
        const p = prefixos[i];
        const v = vizinhos(p);
        return {
          texto: v ? "O nome da rede é igual nos dois. A entrega é direta." : "O nome da rede é diferente. O pacote vai para o roteador.",
          conta: [`um: ${paraTexto(redeDe(a, p))}`, `outro: ${paraTexto(redeDe(b, p))}`],
          barras: [sim("Mesma rede", v)],
          grade: gradeVizinhos,
        };
      },
    },
    cabem: {
      titulo: "Quantos cabem?",
      controle: "Tamanho da rede",
      legenda: "Aparelhos que cabem. A linha tracejada marca os 50 que a loja tem.",
      valores: faixa(0, tamanhos.length - 1, 1),
      inicio: 2,
      mostrar: (i) => `/${tamanhos[i]}`,
      foto(i) {
        const p = tamanhos[i];
        const n = cabem(p);
        return {
          texto: n < precisa ? "Não cabem os 50 aparelhos da loja." : n < 2 * precisa ? "Cabem os 50, com pouca folga." : "Cabem os 50, com folga para crescer.",
          conta: [`sobram ${32 - p} bits`, `${2 ** (32 - p)} − 2 = ${n}`],
          barras: [barra("Cabem", n, 254, String(n)), barra("A loja tem", precisa, 254, String(precisa))],
          lista: { itens: tamanhos.map((t) => ({ rotulo: `/${t}`, n: cabem(t) })), maximo: 300, corte: precisa },
        };
      },
    },
  });
})();
