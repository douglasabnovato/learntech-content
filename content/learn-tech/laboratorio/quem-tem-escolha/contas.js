// Até que preço ficar ainda empata com sair, conforme o custo da saída e o prazo. Sem tela.
globalThis.Contas = (() => {
  const { numero, barra, motor } = Regua;
  const reais = (n) => `R$ ${numero(Math.round(n * 100) / 100)}`;
  const empate = (sair, meses) => 100 + sair / meses;
  const prazo = (titulo, sair, inicio, texto) => ({
    titulo,
    controle: "Prazo que você olha, em meses",
    legenda: "Linha cheia: o preço que empata. Ela desce quando o prazo cresce. Valores inventados.",
    valores: [3, 4, 6, 8, 12, 15, 24, 30], inicio,
    mostrar: (m) => `${m} meses`,
    foto(m) {
      const e = empate(sair, m);
      return { texto: texto(e, m), conta: [`outro serviço: 100 por mês`, `100 + ${numero(sair)} ÷ ${m} = ${numero(e)}`], barras: [barra("O outro serviço", 100, 420, reais(100)), barra("Preço que empata", e, 420, reais(e))], ys: [e] };
    },
  });
  return motor({
    papel: prazo("A lista só sai em papel", 960, 12, (e, m) => `Sair custa R$ 960. Olhando ${m} meses à frente, o preço pode ir até ${reais(e)}, e ficar ainda empata.`),
    arquivo: prazo("A lista sai num arquivo", 120, 12, (e, m) => `Sair custa só R$ 120. Olhando ${m} meses à frente, passar de ${reais(e)} já faz você ir embora.`),
    saida: {
      titulo: "Quanto custa sair?",
      controle: "Custo de sair, em reais",
      legenda: "Linha cheia: o preço que empata em 12 meses. Ela sobe junto com o custo de sair. Valores inventados.",
      valores: [0, 120, 240, 360, 480, 600, 720, 840, 960, 1080, 1200], inicio: 600,
      mostrar: reais,
      foto(s) {
        const e = empate(s, 12);
        return { texto: s ? `Quem segura a sua lista ganha ${reais(e - 100)} por mês de folga para aumentar.` : "Sair não custa nada. Qualquer aumento acima do outro serviço faz você trocar.", conta: [`${numero(s)} ÷ 12 = ${numero(s / 12)}`, `100 + ${numero(s / 12)} = ${numero(e)}`], barras: [barra("O outro serviço", 100, 200, reais(100)), barra("Preço que empata", e, 200, reais(e))], ys: [e] };
      },
    },
    decide: {
      titulo: "Ficar ou sair?",
      controle: "Preço que o serviço atual quer cobrar",
      legenda: "Linha cheia: um ano ficando. Linha tracejada: um ano saindo. Valores inventados.",
      valores: [100, 110, 120, 130, 140, 150, 160, 170, 180, 190, 200], inicio: 130,
      mostrar: (p) => `${reais(p)} por mês`,
      foto(p) {
        const fica = 12 * p, sai = 12 * 100 + 600;
        return { texto: fica === sai ? "Empate em um ano. Daqui para cima, vale sair." : fica < sai ? `Ficar ainda sai mais barato em um ano, por ${reais(sai - fica)}.` : `Vale sair: poupa ${reais(fica - sai)} em um ano, ${reais((fica - sai) / 12)} por mês.`, conta: [`ficar: 12 × ${p} = ${numero(fica)}`, `sair: 12 × 100 + 600 = ${numero(sai)}`], barras: [barra("Ficar", fica, 2400, reais(fica)), barra("Sair", sai, 2400, reais(sai))], ys: [fica, sai] };
      },
    },
  });
})();
