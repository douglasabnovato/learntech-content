// O domingo da câmara, a volta da internet e a pilha do sensor. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const simular = ({ volta = 20, nuvem = false, regra = false }) => {
    let [graus, ventilador, avisada] = [11, true, null];
    const horas = new Map();
    for (let h = 13; h <= 30; h++) {
      if (h === 14) ventilador = false;
      if (regra && h > 14 && graus > 13) ventilador = true;
      if (nuvem && avisada === null && graus > 13 && (h < 14 || h >= volta)) avisada = h;
      if (avisada !== null && h >= avisada + 1) ventilador = true;
      graus += ventilador ? (graus > 11 ? -1 : 0) : 0.5;
      horas.set(h, graus);
    }
    return { horas, avisada, maior: Math.max(...horas.values()) };
  };
  const relogio = (h) => `${h % 24} h`;
  const g = (n) => `${numero(n, 1)} graus`;
  const protegida = simular({ regra: true });
  const sozinho = simular({});
  return motor({
    domingo: {
      titulo: "O domingo da câmara",
      controle: "Hora, de domingo a segunda",
      legenda: "Cheia: só o termômetro na parede. Tracejada: com a regra dentro da câmara.",
      valores: faixa(13, 30, 1),
      inicio: 18,
      mostrar: (h) => `${h < 24 ? "domingo" : "segunda"}, ${relogio(h)}`,
      foto(h) {
        const [a, b] = [sozinho.horas.get(h), protegida.horas.get(h)];
        return {
          texto: h === 13 ? "A energia ainda não caiu. As duas câmaras estão iguais." : a === b ? "Sem ventilador, as duas esquentam juntas. A regra só age acima de 13." : h < 30 ? "A regra religou o ventilador sem falar com ninguém. A outra segue esquentando." : "Uma câmara amanhece fria. Na outra, foram embora quarenta queijos.",
          conta: [`só o termômetro: ${g(a)}`, `regra na câmara: ${g(b)}`],
          barras: [barra("Só o termômetro", a, 20, g(a)), barra("Regra na câmara", b, 20, g(b))],
          ys: [a, b],
        };
      },
    },
    volta: {
      titulo: "Quando a internet volta",
      controle: "Hora em que a internet volta",
      legenda: "A maior temperatura da noite. Cheia: aviso pela nuvem. Tracejada: regra na câmara.",
      valores: faixa(15, 30, 1),
      inicio: 20,
      mostrar: relogio,
      foto(v) {
        const s = simular({ nuvem: true, volta: v });
        const quando = s.avisada === null ? "ninguém soube" : `avisada às ${relogio(s.avisada)}`;
        return {
          texto: s.avisada > 29 ? "O aviso chegou às seis da manhã. Já não ajudou." : v > 19 ? "O aviso ficou preso até a internet voltar, e a câmara esquentou esperando." : "A internet voltou a tempo: o aviso saiu assim que a câmara passou de 13.",
          conta: [`pela nuvem: ${quando}`, "regra na câmara: age sem internet"],
          barras: [barra("Pela nuvem", s.maior, 20, `${numero(s.maior, 1)} °C`), barra("Regra na câmara", protegida.maior, 20, `${numero(protegida.maior, 1)} °C`)],
          ys: [s.maior, protegida.maior],
        };
      },
    },
    pilha: {
      titulo: "Quanto custa falar",
      controle: "Mensagens por hora",
      legenda: "Cheia: dias de pilha. Tracejada: de cada 100 partes da pilha, quantas vão para falar.",
      valores: [1, 2, 4, 6, 12, 20, 30, 60],
      inicio: 4,
      mostrar: (v) => `${v} por hora`,
      foto(v) {
        const falando = (v * 120 * 4) / 3600;
        const dias = 2000 / (24 * (0.02 + falando));
        const parte = (100 * falando) / (0.02 + falando);
        return {
          texto: v >= 20 ? "A pilha acaba em semanas. A câmara leva horas para esquentar: não precisa de tanto." : v >= 6 ? "Cada mensagem a mais encurta a pilha. Pergunte: quão depressa isto muda?" : v === 4 ? "Um aviso a cada quinze minutos sobra, e a pilha dura uns cinco meses." : "Quase tudo é silêncio, e a pilha passa de nove meses.",
          conta: [`por hora: 0,02 + ${v} × 0,1333 ≈ ${numero(0.02 + falando, 2)} mAh`, `dura ${numero(dias)} dias`].map(inteira),
          barras: [barra("A pilha dura", dias, 543.5, `${numero(dias)} dias`), barra("Gasto só para falar", parte, 100, `${numero(parte, 1)}%`)],
          ys: [dias, parte],
        };
      },
    },
  });
})();
