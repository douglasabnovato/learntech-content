// O minuto da venda: o mínimo, a demora e a hora marcada. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const CHEGAM = [100, 100, 1800, 1800, 1500, 1200, 900, 600, 300, 100, 100, 100];
  const MAXIMO = 8;
  // minimo pode mudar com o minuto: é a hora marcada.
  const simular = (gentePorMinuto, minimo, demora) => {
    let [ligadas, chegando, fora, minutos] = [minimo(0), [], 0, 0];
    gentePorMinuto.forEach((gente, minuto) => {
      ligadas += chegando.filter((m) => m === minuto).length;
      chegando = chegando.filter((m) => m > minuto);
      fora += Math.max(0, gente - ligadas * 300);
      minutos += ligadas + chegando.length;
      const precisa = Math.min(MAXIMO, Math.max(minimo(minuto), Math.ceil(gente / 300)));
      for (let i = ligadas + chegando.length; i < precisa; i++) chegando.push(minuto + demora);
      if (precisa < ligadas) ligadas = precisa;
    });
    return { fora, minutos };
  };
  const TODOS = CHEGAM.reduce((s, x) => s + x, 0);
  const cena = (dados, rodar, frase, maximo) => ({
    ...dados,
    foto(v) {
      const { fora, minutos } = rodar(v);
      return {
        texto: frase(fora, v),
        conta: [`ficaram de fora: ${numero(fora)}`, `pago: ${minutos} minutos de cópia`],
        barras: [barra("Ficaram de fora", fora, TODOS, numero(fora)), barra("Pago", minutos, maximo, `${minutos} min`)],
        ys: [fora, minutos],
      };
    },
  });
  const antes = Array(10).fill(100);
  return motor({
    minimo: cena({
      titulo: "Quantas já ligadas?",
      controle: "Mínimo de cópias ligadas",
      legenda: "Cheia: pessoas que ficaram de fora. Tracejada: minutos de cópia pagos.",
      valores: faixa(1, 8, 1),
      inicio: 1,
      mostrar: (v) => `mínimo de ${v}`,
    }, (v) => simular(CHEGAM, () => v, 3), (fora, v) => (fora ? "O escalador só vê o movimento depois que ele chega, e a cópia demora 3 minutos." : v === 6 ? "Seis já ligadas, e ninguém fica de fora. O preço é pagar por elas também na terça." : v === 7 ? "Na conta, seis bastam. A sétima é a folga." : "Sobra cópia parada: a folga já estava na sétima."), 96),
    demora: cena({
      titulo: "A cópia que demora",
      controle: "Minutos para ligar uma cópia",
      legenda: "Com mínimo de 1. Cheia: pessoas de fora. Tracejada: minutos de cópia pagos.",
      valores: faixa(1, 6, 1),
      inicio: 3,
      mostrar: (v) => `${v} ${v === 1 ? "minuto" : "minutos"}`,
    }, (v) => simular(CHEGAM, () => 1, v), (fora, v) => (v === 1 ? "Mesmo ligando em um minuto, o primeiro minuto da venda se perde. Só reagir não basta." : "Cada minuto de demora deixa mais gente na porta, bem na hora do pico."), 96),
    marcada: cena({
      titulo: "A hora marcada",
      controle: "Minutos antes da venda",
      legenda: "Com 12 minutos calmos antes da venda. Cheia: pessoas de fora. Tracejada: minutos pagos.",
      valores: faixa(0, 10, 1),
      inicio: 1,
      mostrar: (v) => `${v} ${v === 1 ? "minuto" : "minutos"} antes`,
    }, (v) => simular([...antes, ...CHEGAM], (m) => (m >= 12 - v ? 6 : 1), 3), (fora, v) => (v === 0 ? "Marcar para a hora exata não adianta: as cópias ainda vão levar 3 minutos." : fora ? "Adiantou pouco. As cópias ainda não estão prontas quando a venda abre." : v === 3 ? "Três minutos bastam, porque é o tempo de ligar. Na vida real, deixe folga." : "Ninguém fica de fora, e cada minuto de folga custa cinco minutos de cópia."), 150),
  });
})();
