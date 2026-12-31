// Duas medidas dos mesmos métodos, três moedas, um limite dividido e a média puxada por um caso. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 1) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  function acaso(a, b) {
    const n = a + b;
    let jeitos = 1, soma = 0;
    for (let k = 0; k <= Math.min(a, b); k++) { soma += jeitos; jeitos = (jeitos * (n - k)) / (k + 1); }
    return 100 * Math.min(1, (2 * soma) / 2 ** n);
  }
  return motor({
    medidas: {
      titulo: "Duas medidas",
      codigo: ["30 consertos para cada um", "quanto cada um gastou?", "300 mil rotas para cada um"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Com 30 consertos cada", itens: [["GRASP", 19], ["ILS", 3], ["empates", 8]].map(([m, v], i) => item(m, n > 0 ? v : "?", n > 0 && i === 0 ? "pronto" : "")) }, { nome: "Com 300 mil rotas cada", itens: [["GRASP", 5], ["ILS", 15], ["empates", 10]].map(([m, v], i) => item(m, n > 2 ? v : "?", n > 2 && i === 1 ? "pronto" : "")) }], [conta("Consertos do GRASP em 300 mil rotas", n > 1 ? "uns 19" : "…"), conta("Consertos do ILS em 300 mil rotas", n > 1 ? "uns 89" : "…")]);
        ver(undefined, "Dois métodos, 30 sementes, o mesmo mapa. Quem ganha?", 0);
        ver(0, "Com 30 consertos cada, o GRASP vence por 19 a 3.", 1);
        ver(1, "Mas o conserto do GRASP parte de uma rota nova e custa mais caro.", 2);
        ver(2, "Com o mesmo gasto, o ILS vence por 15 a 5. A medida decidiu.", 3);
      },
    },
    moedas: {
      titulo: "Três a zero",
      codigo: ["cada vitória é uma moeda", "liste todos os placares", "conte os desiguais assim"],
      rodar(foto) {
        const T = ["AAA", "AAB", "ABA", "ABB", "BAA", "BAB", "BBA", "BBB"];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Quem vence cada uma das três", itens: n ? T.map((t) => item(t, "", n > 1 && new Set(t).size === 1 ? "marcado" : "")) : [item("?")] }], [conta("Chance de 3 a 0 por acaso", n > 1 ? `${br(acaso(3, 0))}%` : "…")]);
        ver(0, "Dois métodos iguais. Qual é a chance de um ganhar as três?", 0);
        ver(1, "São oito resultados, todos com a mesma chance.", 1);
        ver(2, "Em dois deles, alguém ganha todas. É uma vez em quatro.", 2);
      },
    },
    limite: {
      titulo: "Três mapas, três chances",
      codigo: ["calcule a chance por acaso", "abaixo de 5%?", "três mapas: 5% ÷ 3"],
      rodar(foto) {
        const P = [["mapa 1", 24, 5], ["mapa 2", 5, 15], ["mapa 3", 12, 9]];
        const mostra = (c) => `${br(c, c < 1 ? 2 : 1)}%`;
        const ver = (linha, texto, limite, ver2 = true) => foto(linha, texto, [{ nome: "GRASP e ILS, com o mesmo gasto", itens: P.map(([n, a, b]) => item(`${n}: ${a} a ${b}`, ver2 ? mostra(acaso(a, b)) : "?", limite && acaso(a, b) < limite ? "pronto" : "")) }], [conta("Limite", limite ? `${br(limite)}%` : "…")]);
        ver(undefined, "Em quais mapas o placar não parece sorte?", 0, false);
        ver(0, "Esta é a chance de cada placar com métodos iguais.", 0);
        ver(1, "Com o limite de 5%, passam dois.", 5);
        ver(2, "Mas foram três chances de achar algo. Com o limite dividido, só um passa.", 5 / 3);
      },
    },
    media: {
      titulo: "Um caso ruim",
      codigo: ["ponha em ordem", "mediana: o do meio", "média: a soma ÷ quantos"],
      rodar(foto) {
        const V = [10, 12, 11, 40, 12], O = [...V].sort((a, b) => a - b);
        const ver = (linha, texto, v, atual, mediana = "…", media = "…") => foto(linha, texto, [{ nome: "Resultados", itens: v.map((x, i) => item(x, "", atual(x, i) ? (x === 40 ? "marcado" : "atual") : "")) }], [conta("Mediana", mediana), conta("Média", media)]);
        ver(undefined, "Cinco execuções. Que número resume melhor?", V, () => false);
        ver(0, "Em ordem, do melhor ao pior.", O, () => false);
        ver(1, "O do meio é 12. O pior caso não mexe nele.", O, (_, i) => i === 2, O[2]);
        ver(2, "A média dá 17, e nenhuma execução chegou perto disso.", O, (x) => x === 40, O[2], V.reduce((a, b) => a + b, 0) / 5);
        ver(undefined, "Mostre os dois, e o 40. Talvez ele seja a notícia.", O, (x) => x === 40, O[2], 17);
      },
    },
  });
})();
