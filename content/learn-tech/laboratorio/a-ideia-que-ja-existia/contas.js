// Das muitas ideias à menor versão que ensina, com poucos clientes na conta. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    abrir: {
      titulo: "Abrir, depois fechar",
      codigo: ["junte ideias, sem criticar", "corte: poupa a hora do sábado?", "corte: dá para testar nesta semana?", "teste a que sobrou"],
      rodar(foto) {
        const I = [["caneta", 0, 1], ["carimbo", 0, 1], ["aplicativo", 1, 0], ["folha com 5 sabores", 1, 1], ["máquina nova", 1, 0], ["contratar alguém", 1, 0]]; let n = 3, f = 0;
        const fora = (x) => (f > 0 && !x[1]) || (f > 1 && !x[2]);
        const ver = (l, t, r) => foto(l, t, [{ nome: "Ideias", itens: I.slice(0, n).map((x) => item(x[0], fora(x) ? "saiu" : f === 2 ? "fica" : "", fora(x) ? "marcado" : f === 2 ? "pronto" : "")) }], [conta("Na mesa", r)]);
        ver(0, "Tudo inventado. A doceira escreve o sabor à mão, pote por pote. Três ideias em dois minutos.", 3);
        n = 6; ver(0, "Mais três. Ninguém criticou nenhuma: a quarta só apareceu porque continuaram.", 6);
        f = 1; ver(1, "Caneta e carimbo ainda gastam a hora do sábado. Saem.", 4);
        f = 2; ver(2, "Aplicativo, máquina e contratação pedem mais que uma semana. Saem.", 1);
        ver(3, "Sobrou a folha com cinco sabores. Agora, o teste: uma folha só, nesta semana.", 1);
      },
    },
    folha: {
      titulo: "Quantas ela vai usar?",
      codigo: ["quantas ela usa?", "quantas a loja obriga a comprar?", "quanto sobra na gaveta?"],
      rodar(foto) {
        const S = ["morango", "limão", "coco", "uva", "cacau"];
        const ver = (l, t, d, a, b, e) => foto(l, t, [{ nome: "Etiquetas por sabor", itens: S.map((s) => item(s, d, e)) }], [conta("Total", a), conta("Sobram", b)]);
        ver(0, "A doceira faz cinco sabores e usa 10 etiquetas de cada um por mês. Quantas ao todo?", "10", "…", "…", "");
        ver(0, "5 × 10 = 50 por mês.", "10", 50, "…", "atual");
        ver(1, "As outras lojas só fazem mil de cada. 5 × 1.000. Quanto sobra no primeiro mês?", "1.000", "5.000", "…", "atual");
        ver(2, "5.000 − 50 = 4.950, para mais de oito anos. A folha com cinco sabores imprime só as 50.", "sobram 990", "5.000", "4.950", "marcado");
      },
    },
    tres: {
      titulo: "Dois em cada três?",
      codigo: ["quantas voltaram?", "chega mais uma pessoa", "quanto a conta pulou?"],
      rodar(foto) {
        const ver = (l, t, v, r) => foto(l, t, [{ nome: "Doceiras que testaram", itens: v.map((x, i) => item(`doceira ${i + 1}`, x ? "voltou" : "não voltou", i === 3 ? "atual" : x ? "pronto" : "marcado")) }], [conta("Voltaram", r)]);
        const V = [1, 1, 0];
        ver(0, "Três testaram, e duas voltaram. Dá para dizer que 67% vão comprar?", V, "2 de 3");
        ver(1, "Chega a quarta, e ela volta. 3 ÷ 4 = 75%.", [...V, 1], "75%");
        ver(1, "E se a quarta não voltasse? 2 ÷ 4.", [...V, 0], "50%");
        ver(2, "Uma pessoa só leva a conta a 50% ou a 75%. Três é pouco: diga “vale um teste maior”.", [...V, 0], "50% ou 75%");
      },
    },
    uso: {
      titulo: "Invenção ou inovação?",
      codigo: ["é algo novo ali?", "alguém usa?", "novo e em uso: inovação"],
      rodar(foto) {
        const C = [["patente na gaveta", "invenção"], ["aviso que o bairro usa", "inovação"], ["fila única funcionando", "inovação"], ["máquina que ninguém usa", "invenção"]]; let n = 0;
        const ver = (l, t, r) => foto(l, t, [{ nome: "Quatro casos inventados", itens: C.map(([c, k], i) => item(c, i < n ? k : "", i >= n ? "" : i === n - 1 ? "atual" : k === "inovação" ? "pronto" : "marcado")) }], [conta("Inovação", r)]);
        ver(0, "Uma coisa nova só vira inovação quando está em uso, com valor para alguém. Quais são?", "…");
        n = 1; ver(1, "A patente é nova, mas está guardada. É invenção.", 0);
        n = 2; ver(2, "A padaria avisa por mensagem que o pão saiu, e o bairro usa. É simples, e é inovação.", 1);
        n = 3; ver(2, "Na prefeitura, três filas viraram uma. Não precisou de máquina nem de empresa.", 2);
        n = 4; ver(1, "A máquina é incrível, e ninguém usa. Por enquanto, invenção.", 2);
      },
    },
  });
})();
