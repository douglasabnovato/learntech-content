// O robô segue uma receita ao pé da letra: o que ele faz, onde para e o que cumpre sem estranhar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const receita = (titulo, abertura, passos, fim) => ({
    titulo,
    codigo: ["leia o próximo passo", "dá para medir ou contar?", "se dá, faça", "se não dá, pare e pergunte"],
    rodar(foto) {
      const ver = (l, t, feitos, agora, parou) => foto(l, t, [{ nome: "A receita", itens: passos.map(([x], i) => item(x, i < feitos ? "feito" : parou && i === agora ? "parou" : "", i < feitos ? "pronto" : i === agora ? (parou ? "marcado" : "atual") : "")) }], [conta("Passos feitos", `${feitos} de ${passos.length}`)]);
      ver(0, abertura, 0, -1);
      for (const [i, [x, mede, porque]] of passos.entries()) {
        ver(1, `“${x}”. ${mede ? "Dá para medir?" : "E agora, dá para medir?"}`, i, i);
        if (!mede) { ver(3, porque, i, i, true); return; }
        ver(2, porque, i + 1, -1);
      }
      ver(0, fim, passos.length, -1);
    },
  });
  const repetir = (titulo, codigo, rodar) => ({ titulo, codigo, rodar });
  return motor({
    lia: receita("A receita da dona Lia", "Dona Lia escreveu para a neta. Agora é um robô que lê.", [["500 g de farinha", true, "500 gramas: a balança resolve. Feito."], ["10 g de fermento", true, "10 gramas: a balança de novo. Feito."], ["água até dar ponto", false, "“Dar ponto” não é medida. O robô para e pergunta: como eu meço?"], ["deixe crescer", false, ""], ["asse até ficar bom", false, ""]], ""),
    reescrita: receita("A receita reescrita", "A mesma receita, sem palavra que peça juízo.", [["500 g de farinha", true, "A balança resolve. Feito."], ["10 g de fermento", true, "A balança de novo. Feito."], ["300 ml de água", true, "O copo medidor resolve. Feito."], ["60 min para crescer", true, "O relógio resolve. Feito."], ["35 min a 200 °C", true, "Relógio e termostato. Feito."]], "O robô chegou ao fim sem perguntar nada. Se o pão é bom, só a pessoa diz."),
    litros: repetir("300 litros por engano", ["leia quanto de água", "despeje 1 litro", "chegou ao número? se não, repita"], (foto) => {
      const pedido = 300, tigela = 5;
      const ver = (l, t, n) => foto(l, t, [{ nome: "Para onde foi a água", itens: [item("tigela", `${Math.min(n, tigela)} de ${tigela} l`, n >= tigela ? "pronto" : n ? "atual" : ""), item("chão", `${Math.max(0, n - tigela)} l`, n > tigela ? "marcado" : "")] }], [conta("Despejado", `${n} de ${pedido} l`)]);
      ver(0, "Alguém escreveu 300 litros no lugar de 300 ml. A tigela leva 5 litros.", 0);
      ver(1, "O robô despeja o primeiro litro. Já são mais que os 300 ml certos.", 1);
      ver(2, "A tigela encheu. Uma pessoa pararia aqui. O robô vai parar?", 5);
      ver(1, "Não. Ninguém escreveu “pare se transbordar”. O sexto litro vai para o chão.", 6);
      ver(2, "Fim: 295 litros no chão. O robô cumpriu a ordem com perfeição.", 300);
    }),
    cabelo: repetir("Lave, enxágue, repita", ["lave", "enxágue", "repita: volte ao começo"], (foto) => {
      const ver = (l, t, n, fim = "não escrito", acabou = false) => foto(l, t, [{ nome: "Lavagens", itens: n.map((x) => item(x, !acabou && x === n.at(-1) ? "agora" : "feita", !acabou && x === n.at(-1) ? "atual" : "pronto")) }], [conta("Quando parar", fim)]);
      ver(0, "O rótulo diz: lave, enxágue, repita. Quantas lavagens o robô vai fazer?", ["1ª"]);
      ver(2, "Acabou de enxaguar. O passo manda voltar, e ele volta.", ["1ª", "2ª"]);
      ver(2, "De novo. O passo não mudou, e a resposta também não.", ["1ª", "2ª", "3ª"]);
      ver(2, "Mil lavagens depois, ainda manda voltar. Isto não é um algoritmo: não termina.", ["1ª", "2ª", "3ª", "1.000ª"]);
      ver(2, "Com “repita uma vez”, ele para na segunda. Faltavam duas palavras.", ["1ª", "2ª"], "após repetir 1 vez", true);
    }),
    par: repetir("Até dar par", ["escolha um número", "é par? então pare", "se não, some e volte"], (foto) => {
      const ver = (l, t, lista, soma, r = "…") => foto(l, t, [{ nome: `Somando ${soma}`, itens: lista.map((x, i) => item(x, x % 2 ? "ímpar" : "par", i < lista.length - 1 ? "" : x % 2 ? "atual" : "pronto")) }], [conta("Termina?", r)]);
      const L = [3];
      ver(0, "A regra manda somar 2 até dar par. Começamos em 3.", L, 2);
      for (const t of ["3 é ímpar. Mais 2 dá 5, que é ímpar também.", "5 mais 2 dá 7. Ímpar de novo.", "7 mais 2 dá 9. Ímpar mais 2 é sempre ímpar: nunca acaba."]) { L.push(L.at(-1) + 2); ver(2, t, L, 2, L.length > 3 ? "nunca" : "…"); }
      ver(0, "Trocamos “some 2” por “some 1”. O começo é o mesmo 3.", [3], 1);
      ver(1, "3 mais 1 dá 4. É par: parou. Um número trocado, e a receita termina.", [3, 4], 1, "sim");
    }),
  });
})();
