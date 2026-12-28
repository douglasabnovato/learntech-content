// O corte que pesa diferente em cada bairro, o total que esconde e as frases que ninguém escreveu. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  // Quantos pedidos tiveram cada nota, de 0 a 10. Números inventados; no corte 5, são os do capítulo.
  const NOTAS = {
    Centro: { urgente: [0, 1, 2, 3, 4, 8, 12, 18, 22, 20, 10], comum: [200, 200, 140, 80, 50, 16, 8, 4, 2, 0, 0] },
    Várzea: { urgente: [2, 4, 6, 8, 10, 8, 5, 4, 2, 1, 0], comum: [20, 25, 28, 26, 21, 14, 8, 5, 2, 1, 0] },
  };
  const soma = (l) => l.reduce((a, b) => a + b, 0);
  function quatro(bairro, corte) {
    const { urgente, comum } = NOTAS[bairro];
    const achou = soma(urgente.slice(corte)), alarme = soma(comum.slice(corte));
    const perdeu = soma(urgente) - achou, resto = soma(comum) - alarme;
    const todos = achou + perdeu + alarme + resto;
    return { achou, perdeu, alarme, resto, todos, acerto: (100 * (achou + resto)) / todos, achados: (100 * achou) / (achou + perdeu) };
  }
  return motor({
    corte: {
      titulo: "Quem paga pelo corte?",
      controle: "Nota a partir da qual o pedido é urgente",
      legenda: "Urgências achadas no Centro, em %. Tracejada: na Várzea.",
      valores: faixa(0, 10, 1),
      inicio: 5,
      mostrar: (v) => `Corte na nota ${v}`,
      foto(v) {
        const c = quatro("Centro", v), z = quatro("Várzea", v);
        return {
          texto: v === 0 ? "Avisa tudo: ninguém fica de fora, e ninguém dá conta de tantos avisos." : z.achou === 0 ? `Ficam sem aviso: Centro, ${c.perdeu} de 100; Várzea, todas as 50.` : `Ficam sem aviso: Centro, ${c.perdeu} de 100; Várzea, ${z.perdeu} de 50.`,
          conta: [`alarmes falsos: Centro ${c.alarme} de 700`, `alarmes falsos: Várzea ${z.alarme} de 150`],
          barras: [barra("Achadas, Centro", c.achados, 100, `${numero(c.achados)}%`), barra("Achadas, Várzea", z.achados, 100, `${numero(z.achados)}%`)],
          ys: [c.achados, z.achados],
        };
      },
    },
    nada: {
      titulo: "Melhor que nunca avisar?",
      controle: "Nota a partir da qual o pedido é urgente, na Várzea",
      legenda: "Acerto do modelo na Várzea, em %. Tracejada: o de quem nunca avisa, 75%.",
      valores: faixa(0, 10, 1),
      inicio: 5,
      mostrar: (v) => `Corte na nota ${v}`,
      foto(v) {
        const z = quatro("Várzea", v);
        return {
          texto: z.achou === 0 ? "Empata com quem nunca avisa, porque também não acha ninguém." : z.acerto < 75 ? `Acerta menos do que quem nunca avisa. Mas acha ${z.achou} urgências; o outro, nenhuma.` : `Empata no acerto com quem nunca avisa, e acha só ${z.achou === 1 ? "1 urgência" : `${z.achou} das 50 urgências`}.`,
          conta: [`(${z.achou} + ${z.resto}) ÷ 200 = ${numero(z.acerto, 1)}%`].map(inteira),
          barras: [barra("Acerto do modelo", z.acerto, 100, `${numero(z.acerto, 1)}%`), barra("Nunca avisar", 75, 100, "75%"), barra("Urgências achadas", z.achados, 100, `${numero(z.achados)}%`)],
          ys: [z.acerto, 75],
        };
      },
    },
    total: {
      titulo: "O total esconde",
      controle: "Parte dos pedidos que vem da Várzea",
      legenda: "Acerto geral, em %. O modelo não muda: acerta 95% no Centro e 70% na Várzea.",
      valores: faixa(0, 100, 10),
      inicio: 20,
      mostrar: (v) => `${v}% da Várzea`,
      foto(v) {
        const t = (95 * (100 - v) + 70 * v) / 100;
        return {
          texto: v === 0 ? "Sem pedidos da Várzea, o número fica bonito, e o problema some da conta." : v <= 20 ? "O total parece bom, porque a Várzea é minoria." : v < 100 ? "Quanto mais a Várzea pede, mais o defeito aparece." : "Só a Várzea: 70%. Para ela, sempre foi assim.",
          conta: [`${numero(1 - v / 100, 1)} × 95 + ${numero(v / 100, 1)} × 70 = ${numero(t, 1)}%`].map(inteira),
          barras: [barra("Acerto geral", t, 100, `${numero(t, 1)}%`), barra("Só na Várzea", 70, 100, "70%")],
          ys: [t],
        };
      },
    },
    avisos: {
      titulo: "Frases que ninguém disse",
      controle: "Avisos lidos, cada um com material e dia diferentes",
      legenda: "Frases que o gerador sabe montar. Tracejada: as verdadeiras. Aqui todo aviso é de coleta; no capítulo há também entrega, e três avisos dão 18.",
      valores: faixa(1, 7, 1),
      inicio: 1,
      mostrar: (v) => (v === 1 ? "1 aviso" : `${v} avisos`),
      foto(v) {
        return {
          texto: v === 1 ? "Com um aviso só, ele apenas repete. Dê mais exemplos." : `“A coleta de… é na…”: ${v} materiais com ${v} dias. ${v * v - v} frases são bem escritas e falsas.`,
          conta: [`${v} × ${v} = ${v * v} ${v === 1 ? "frase" : "frases"}`].map(inteira),
          barras: [barra("Verdadeiras", v, 49, String(v)), barra("Falsas", v * v - v, 49, String(v * v - v))],
          ys: [v * v, v],
        };
      },
    },
  });
})();
