// Margem, gastos fixos e lucro do plano corrigido. Dinheiro em centavos inteiros. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  // O último número fica na mesma linha do = e do resultado, também no celular.
  const inteira = (linha) => linha.replace(/ (\S+) ([=≈]) (?=[^=≈]*$)/, " $1\u00a0$2\u00a0");
  const receita = 4342200;
  const fixos = 1444500;
  const inteiro = (c) => numero(c / 100, 2);
  const curto = (c) => `R$ ${numero(c / 100)}`;
  const saldo = (c) => (c < 0 ? "Prejuízo" : "Lucro");

  const margemDe = (parte) => Math.round((receita * parte * 54) / 10000);
  const margemCom = (comissao) => Math.round((receita * (94 - comissao)) / 100);
  const margemHoje = margemCom(40);
  const comODobro = (saem) => Math.round((2 * margemHoje * (100 - saem)) / 100);

  // Venda de R$ 1.000,00 em 3 vezes, com R$ 600,00 pagos no dia.
  const parcelas = [33333, 33333, 33334];
  const caixa = (mes) => parcelas.slice(0, mes).reduce((s, p) => s + p, -60000);

  return motor({
    vendas: {
      titulo: "Vender quanto para empatar?",
      controle: "Parte da meta que foi vendida",
      legenda: "Linha cheia: a margem. Linha tracejada: os gastos fixos. O lucro começa onde elas se cruzam.",
      valores: faixa(0, 100, 5),
      inicio: 60,
      mostrar: (p) => `${p}% da meta`,
      foto(p) {
        const m = margemDe(p);
        return {
          texto: !p ? "Sem vender nada, os gastos fixos vêm do mesmo jeito." : m < fixos ? "A margem ainda não paga os fixos. Cada venda diminui o prejuízo." : "Os fixos estão pagos. Daqui em diante, a margem vira lucro.",
          conta: [`54% da receita = ${inteiro(m)}`, `${inteiro(m)} − ${inteiro(fixos)} = ${inteiro(m - fixos)}`].map(inteira),
          barras: [barra("Margem", m, margemHoje, curto(m)), barra("Fixos", fixos, margemHoje, curto(fixos))],
          ys: [m, fixos],
        };
      },
    },
    comissao: {
      titulo: "A linha mais pesada do plano",
      controle: "Comissão sobre a venda",
      legenda: "O lucro do mês, com a meta inteira vendida e 6% de impostos já fora. A linha reta é o zero.",
      valores: faixa(0, 70, 5),
      inicio: 40,
      mostrar: (c) => `Comissão de ${c}%`,
      foto(c) {
        const l = margemCom(c) - fixos;
        return {
          texto: c === 40 ? "É a do plano: 40 centavos de cada real vendido." : l < 0 ? "Mesmo vendendo a meta inteira, o mês dá prejuízo." : c === 60 ? "Sobra quase nada. Um mês fraco já vira prejuízo." : `São ${inteiro(Math.abs(l - margemHoje + fixos))} a ${c < 40 ? "mais" : "menos"} por mês que no plano.`,
          conta: [`margem: 94% − ${c}% = ${94 - c}%`, `${inteiro(margemCom(c))} − ${inteiro(fixos)} = ${inteiro(l)}`].map(inteira),
          barras: [barra("Margem", margemCom(c), margemCom(0), curto(margemCom(c))), barra("Fixos", fixos, margemCom(0), curto(fixos)), barra(saldo(l), Math.abs(l), margemCom(0), curto(Math.abs(l)))],
          ys: [l],
        };
      },
    },
    preco: {
      titulo: "O dobro do preço",
      controle: "Clientes que desistem com o dobro do preço",
      legenda: "Linha cheia: o lucro com o dobro do preço. Linha tracejada: o lucro com o preço de hoje.",
      valores: faixa(0, 100, 5),
      inicio: 0,
      mostrar: (s) => (s ? `${s}% desistem` : "Ninguém desiste"),
      foto(s) {
        const l = comODobro(s) - fixos;
        const hoje = margemHoje - fixos;
        return {
          texto: !s ? "O lucro mais que triplica, porque os fixos não mudam." : l > hoje ? "Ainda vale a pena, com menos clientes para atender." : l === hoje ? "Empatou: metade dos clientes, pelo dobro do preço." : l < 0 ? "Virou prejuízo. Saiu gente demais." : "Agora o dobro do preço rende menos que o de hoje.",
          conta: [`margem: ${inteiro(comODobro(s))}`, `${inteiro(comODobro(s))} − ${inteiro(fixos)} = ${inteiro(l)}`].map(inteira),
          barras: [barra("Preço dobrado", l, 2 * margemHoje, l < 0 ? `−${curto(-l)}` : curto(l)), barra("Preço de hoje", hoje, 2 * margemHoje, curto(hoje))],
          ys: [l, hoje],
        };
      },
    },
    parcelas: {
      titulo: "Lucro no papel, falta no caixa",
      controle: "Meses desde a venda",
      legenda: "Linha cheia: o dinheiro no caixa. Linha tracejada: o lucro da venda, de 400 reais.",
      valores: faixa(0, 3, 1),
      inicio: 0,
      mostrar: (m) => (m ? `Mês ${m}` : "No dia da venda"),
      foto(m) {
        const c = caixa(m);
        const textos = ["Você pagou 600 e não recebeu nada. O lucro existe, e o dinheiro não.", "Entrou a primeira parcela. O caixa ainda está no vermelho.", "Com a segunda, o caixa passa do zero.", "Entrou tudo. Só agora o caixa mostra o lucro."];
        return {
          texto: textos[m],
          conta: [`recebido: ${inteiro(c + 60000)}`, `${inteiro(c + 60000)} − 600,00 = ${inteiro(c)}`].map(inteira),
          barras: [barra("Recebido", c + 60000, 100000, curto(c + 60000)), barra("Pago", 60000, 100000, curto(60000))],
          ys: [c, 40000],
          degraus: true,
        };
      },
    },
  });
})();
