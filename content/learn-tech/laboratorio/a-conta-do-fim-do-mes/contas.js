// O compromisso, o cartaz pesado e o teste esquecido ligado. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const reais = (n) => `R$ ${numero(n)}`;
  const curto = (n) => String(n).replace(".", ",");
  return motor({
    compromisso: {
      titulo: "Vale assinar?",
      controle: "Parte do mês em que ela fica ligada",
      legenda: "Reais por mês. Cheia: sob demanda. Tracejada: com compromisso.",
      valores: faixa(10, 100, 10),
      inicio: 30,
      mostrar: (v) => `${v}% do tempo`,
      foto(v) {
        const [demanda, preso] = [7.3 * v, 438];
        return {
          texto: v < 60 ? "O compromisso cobra também as horas paradas. Sob demanda custa menos." : v === 60 ? "Empate: quem paga 60% do preço o tempo todo empata com quem usa 60% do tempo." : v < 100 ? "Acima de 60%, o desconto já compensa, mesmo com algumas horas paradas." : "Nunca desliga: é o caso mais seguro para assinar.",
          conta: [`sob demanda: ${numero(7.3 * v)} horas × 1 = ${numero(demanda)}`, "compromisso: 730 horas × 0,60 = 438"].map(inteira),
          barras: [barra("Sob demanda", demanda, 730, reais(demanda)), barra("Com compromisso", preso, 730, reais(preso))],
          ys: [demanda, preso],
        };
      },
    },
    cartaz: {
      titulo: "O cartaz de 4 megas",
      controle: "Tamanho do cartaz",
      legenda: "Reais por 200 mil visitas. Cheia: com este tamanho. Tracejada: com o cartaz de 4 MB.",
      valores: [0.1, 0.2, 0.5, 1, 2, 3, 4],
      inicio: 4,
      mostrar: (v) => `${curto(v)} MB`,
      foto(v) {
        const gb = 200 * v;
        return {
          texto: v === 4 ? "A foto saiu da câmera direto para o site. Cada visita leva os 4 megas embora." : v >= 1 ? "Já caiu, e ainda pesa no celular de quem está no ônibus." : "A mesma foto, bem comprimida. A conta cai, e a página abre mais depressa.",
          conta: [`200.000 × ${curto(v)} MB = ${numero(gb)} GB`, `${numero(gb)} GB × 0,50 = ${numero(gb / 2)}`].map(inteira),
          barras: [barra("Este cartaz", gb / 2, 400, reais(gb / 2)), barra("O de 4 MB", 400, 400, "R$ 400")],
          ys: [gb / 2, 400],
        };
      },
    },
    teste: {
      titulo: "O teste esquecido ligado",
      controle: "Horas por dia, de segunda a sexta",
      legenda: "Horas por semana. Cheia: ligado só nesse horário. Tracejada: ligado sempre.",
      valores: faixa(4, 24, 2),
      inicio: 24,
      mostrar: (v) => `${v} horas por dia`,
      foto(v) {
        const horas = 5 * v;
        const corte = 100 * (1 - horas / 168);
        return {
          texto: v === 24 ? "Só de desligar no fim de semana, quase um terço das horas já some." : v === 10 ? "Das 8h às 18h: 50 horas em vez de 168. Os discos continuam cobrando." : "Teste não precisa de máquina quando ninguém testa. Os discos continuam cobrando.",
          conta: [`5 dias × ${v} horas = ${horas}`, `${horas} de 168: ${numero(corte)}% a menos`].map(inteira),
          barras: [barra("Com horário", horas, 168, `${horas} horas`), barra("Sempre ligado", 168, 168, "168 horas")],
          ys: [horas, 168],
        };
      },
    },
  });
})();
