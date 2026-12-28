// O caso de uso "registrar encomenda", passo a passo e desvio por desvio. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const reais = (c) => `R$ ${numero(c / 100, 2)}`;
  const PRECO = 4120;
  const MINIMO = Math.ceil(PRECO / 2);

  const passos = [
    ["Quem atende", "procura o cliente pelo telefone", "E se não digitar nada? O caso ainda não diz. Bom assunto para a conversa."],
    ["O sistema", "mostra o cliente", "E se o telefone não existe? Desvio 2a: cadastra e segue no passo 3."],
    ["Quem atende", "informa medidas, frase e cores", "E se a altura for zero? Desvio 3a: aponta o campo, sem apagar o resto."],
    ["O sistema", "mostra o preço e o sinal mínimo", "E se era só para saber o preço? Desvio 4a: fica orçada, e termina."],
    ["Quem atende", "informa o sinal recebido", "E se for menos que a metade? Desvio 5a: diz o mínimo e pede de novo."],
    ["O sistema", "confirma, reserva a vaga e dá a data", "E se a semana está cheia? Falta um desvio: é o exercício 4."],
    ["O sistema", "emite o recibo", "E se a impressora falhar? O caso ainda não diz. A encomenda, essa, já está confirmada."],
  ];

  const caminhos = [
    { nome: "Caminho principal", ordem: ["1", "2", "3", "4", "5", "6", "7"], texto: "Tudo dá certo. É o que se conta primeiro: sete passos até o recibo." },
    { nome: "2a, telefone novo", ordem: ["1", "2a", "3", "4", "5", "6", "7"], texto: "O cadastro entra no lugar do passo 2, e a história segue." },
    { nome: "3a, medida zerada", ordem: ["1", "2", "3a", "3", "4", "5", "6", "7"], texto: "O sistema aponta o campo e volta ao passo 3. O que já foi digitado não se perde." },
    { nome: "4a, só o preço", ordem: ["1", "2", "3", "4a"], texto: "Termina antes, e não é erro: a encomenda fica orçada, sem vaga na fila." },
    { nome: "5a, sinal baixo", ordem: ["1", "2", "3", "4", "5a", "5", "6", "7"], texto: "O sistema diz o mínimo e volta ao passo 5, até o sinal servir." },
  ];

  const sinais = [0, 1000, 2000, MINIMO - 1, MINIMO, 3000, PRECO, PRECO + 1];

  return motor({
    caminho: {
      titulo: "E se não?",
      controle: "Passo",
      legenda: "Linha cheia: quantos desvios já apareceram no texto do caso.",
      valores: faixa(1, 7, 1),
      inicio: 1,
      mostrar: (v) => `Passo ${v}`,
      foto(v) {
        const [quem, faz, texto] = passos[v - 1];
        const desvios = Math.min(Math.max(v - 1, 0), 4);
        return {
          texto,
          conta: [`${v}. ${quem}`, faz],
          barras: [barra("Passos", v, 7, `${v} de 7`), barra("Desvios", desvios, 4, `${desvios} de 4`)],
          ys: [desvios],
        };
      },
    },
    desvios: {
      titulo: "Um caso, cinco caminhos",
      controle: "Caminho",
      legenda: "Linha cheia: quantos passos a pessoa percorre.",
      valores: faixa(0, 4, 1),
      inicio: 0,
      mostrar: (v) => caminhos[v].nome,
      foto(v) {
        const { ordem, texto } = caminhos[v];
        const recibo = ordem.at(-1) === "7";
        return {
          texto,
          conta: [ordem.join(" → ")],
          barras: [barra("Passos", ordem.length, 8, String(ordem.length)), barra("Sai o recibo", recibo ? 1 : 0, 1, recibo ? "sim" : "não")],
          ys: [ordem.length],
        };
      },
    },
    sinal: {
      titulo: "O desvio 5a em centavos",
      controle: "Sinal recebido",
      legenda: "Linha cheia: o sinal. Linha tracejada: o mínimo. Embaixo dela, o caso volta ao passo 5.",
      valores: sinais,
      inicio: 0,
      mostrar: (v) => reais(v),
      foto(v) {
        const texto = v < MINIMO - 1 ? `Desvio 5a: o sistema diz que o mínimo é ${reais(MINIMO)} e volta ao passo 5.` : v < MINIMO ? "Falta um centavo, e é recusado. Este é o teste que mais se esquece." : v === MINIMO ? "A metade exata serve. Segue para o passo 6." : v < PRECO ? "Serve. O resto é pago na entrega." : v === PRECO ? "Pagou tudo de uma vez. Também serve, e o saldo é zero." : "Passou do preço. O texto do caso não fala disso: achou outro desvio.";
        return {
          texto,
          conta: [`preço: ${reais(PRECO)}`, `metade: ${reais(MINIMO)}`],
          barras: [barra("Sinal", v, PRECO + 1, reais(v)), barra("Mínimo", MINIMO, PRECO + 1, reais(MINIMO))],
          ys: [v, MINIMO],
        };
      },
    },
  });
})();
