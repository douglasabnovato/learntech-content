// As nove leituras da antena que caiu, com três esperas diferentes. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CHEGADAS = [[1, 1, 5], [2, 4, 5], [1, 12, 5], [1, 12, 5], [2, 8, 7], [1, 23, 5], [2, 14, 5], [1, 36, 5], [2, 6, 9]].map(([casa, minuto, litros]) => ({ casa, minuto, litros }));
  const TAMANHO = 10;
  const FIM = {
    0: "Sem espera, o painel fala logo e perde os atrasados. Conte sempre quantos ficaram de fora.",
    5: "Com cinco minutos, entraram dois dos três atrasados. É um meio-termo.",
    30: "Com trinta minutos, nada se perdeu, e nenhuma janela fechou: o painel ainda não tem o que mostrar.",
  };
  const cena = (titulo, espera) => ({
    titulo,
    codigo: ["já vi esta casa neste minuto?", "a janela dela já fechou?", "soma na janela do evento", "fecha o que já esperou o bastante"],
    rodar(foto) {
      const [abertas, vistas, fechadas, fora] = [new Map(), new Set(), [], []];
      let [maior, tarde] = [0, 0];
      const janela = (j) => `${j} a ${j + TAMANHO}`;
      const ver = (linha, texto, alvo = -1, novas = 0, saiu = false) => foto(linha, texto, [
        { nome: "Janelas abertas, em minutos", itens: [...abertas].sort((a, b) => a[0] - b[0]).map(([j, l]) => item(janela(j), `${l} L`, j === alvo ? "atual" : "")) },
        { nome: "Janelas fechadas, já no painel", itens: fechadas.map(([j, l], k) => item(janela(j), `${l} L`, k >= fechadas.length - novas ? "atual" : "pronto")) },
        { nome: "Ficaram de fora", itens: fora.map((f, k) => item(`minuto ${f.minuto}`, f.motivo, saiu && k === fora.length - 1 ? "atual" : "pronto")) },
      ], [conta("Maior minuto já visto", maior), conta("Chegaram tarde demais", tarde)]);
      ver(0, espera ? `Janelas de 10 minutos. Cada uma espera mais ${espera} minutos pelos atrasados antes de fechar.` : "Janelas de 10 minutos, sem esperar por ninguém. As leituras vêm na ordem em que chegaram.");
      for (const { casa, minuto, litros } of CHEGADAS) {
        const quem = `Casa ${casa}, minuto ${minuto}, ${litros} litros`;
        const chave = `${casa}@${minuto}`;
        const j = Math.floor(minuto / TAMANHO) * TAMANHO;
        if (vistas.has(chave)) { fora.push({ minuto, motivo: "repetida" }); ver(0, `${quem}: já veio igual. O aparelho mandou de novo.`, -1, 0, true); continue; }
        vistas.add(chave);
        if (j + TAMANHO <= maior - espera) { tarde++; fora.push({ minuto, motivo: "tarde" }); ver(1, `${quem}: a janela ${janela(j)} já fechou. Chegou tarde demais.`, -1, 0, true); continue; }
        const atrasada = minuto < maior;
        abertas.set(j, (abertas.get(j) ?? 0) + litros);
        maior = Math.max(maior, minuto);
        const prontas = [...abertas].filter(([x]) => x + TAMANHO <= maior - espera).sort((a, b) => a[0] - b[0]);
        for (const [x, l] of prontas) { abertas.delete(x); fechadas.push([x, l]); }
        ver(prontas.length ? 3 : 2, `${quem}${atrasada ? ": atrasada, mas ainda a tempo" : ""}. ${prontas.length ? `E ${prontas.length === 1 ? `fecha a janela ${janela(prontas[0][0])}` : `fecham ${prontas.length} janelas`}.` : `Soma na janela ${janela(j)}.`}`, j, prontas.length);
      }
      ver(3, FIM[espera]);
    },
  });
  return motor({ zero: cena("Sem esperar", 0), cinco: cena("Esperar 5 minutos", 5), trinta: cena("Esperar 30 minutos", 30) });
})();
