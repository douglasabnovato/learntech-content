// O caixa que não pergunta o tipo, a fila do super e o quadrado. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR");
  const forma = (titulo, l0, a0, quadrado) => ({
    titulo,
    codigo: ["meça a área", "dobre a largura", "meça de novo: dobrou?"],
    rodar(foto) {
      let l = l0, a = a0; const antes = l * a;
      const ver = (k, t, m, r) => foto(k, t, [{ nome: quadrado ? "O quadrado" : "O retângulo", itens: [item("largura", String(l), m > 0 ? "atual" : ""), item("altura", m > 1 ? `${a}, mudou junto` : String(a), m > 1 ? "marcado" : "")] }], [conta("Área", l * a), conta("Aumentou", r)]);
      ver(0, `${l} por ${a}. Quem usa espera: dobrar a largura dobra a área.`, 0, "…");
      l *= 2; if (quadrado) a = l;
      ver(1, quadrado ? "A largura vai a 6. Para continuar quadrado, ele muda também a altura." : "A largura vai a 6, e a altura fica em 4.", quadrado ? 2 : 1, "…");
      ver(2, quadrado ? "De 9 para 36: quatro vezes. Quem confiou no combinado errou a conta." : "De 12 para 24: duas vezes, como se esperava.", quadrado ? 2 : 1, `${(l * a) / antes} vezes`);
    },
  });
  return motor({
    caixa: {
      titulo: "O caixa não pergunta",
      codigo: ["pegue o próximo ingresso", "peça o preço a ele", "some, sem perguntar o tipo"],
      rodar(foto) {
        const I = [["inteira", 2000, "A inteira responde 2.000."], ["meia", 1000, "A meia recebe o mesmo pedido, e responde 1.000."], ["grupo de 10", 18000, "O grupo faz a conta dele: 20.000 com 10% de desconto."], ["cortesia", 0, "A cortesia foi criada hoje. Responde 0, e o caixa não precisou mudar."]];
        let soma = 0, k = -1;
        const ver = (l, t) => foto(l, t, [{ nome: "Os ingressos", itens: I.map(([n, p], i) => item(n, i <= k ? br(p) : "", i === k ? "atual" : i < k ? "pronto" : "")) }], [conta("Total", br(soma))]);
        ver(0, "Quatro ingressos diferentes. O caixa só sabe pedir uma coisa: o preço.");
        for (k = 0; k < I.length; k++) { soma += I[k][1]; ver(k === 3 ? 2 : 1, I[k][2]); }
      },
    },
    fila: {
      titulo: "A fila do super",
      codigo: ["procure o método na fila", "diga a letra e chame o próximo", "último: responda", "junte a letra com a resposta"],
      rodar(foto) {
        const FILA = ["D", "B", "C", "A"], nota = {};
        const ver = (l, t, q, r = "…") => foto(l, t, [{ nome: "A fila de D", itens: FILA.map((x) => item(x, nota[x] || "", x === q ? "atual" : /^responde/.test(nota[x] || "") ? "pronto" : "")) }], [conta("Resposta", r)]);
        ver(0, "D tem duas mães, B e C. As duas são filhas de A. O Python monta uma fila: D, B, C, A.", "");
        nota.D = "não tem"; ver(0, "D não tem o método. Olha o próximo da fila.", "D");
        nota.B = "espera"; ver(1, "B tem. Guarda a letra B e chama o próximo da fila.", "B");
        nota.C = "espera"; ver(1, "O próximo é C, que nem é mãe de B. C guarda a letra e chama o próximo.", "C");
        nota.A = "responde A"; ver(2, "A é a última com o método, e responde.", "A");
        nota.C = "responde CA"; ver(3, "C junta a sua letra à resposta.", "C");
        nota.B = "responde BCA"; ver(3, "B também. O super quer dizer: o próximo da fila.", "B", "BCA");
      },
    },
    retangulo: forma("O retângulo", 3, 4, false),
    quadrado: forma("O quadrado", 3, 3, true),
  });
})();
