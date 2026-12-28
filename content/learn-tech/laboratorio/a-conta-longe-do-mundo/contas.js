// Funções puras e a preguiça: gerador, lotes, entrega única e o nome que o laço deixou. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const botoes = (titulo, amarra) => ({
    titulo,
    codigo: [amarra ? "crie o botão e guarde o n de agora" : "crie o botão, que vai olhar n", "o laço acaba", "aperte os três botões"],
    rodar(foto) {
      const itens = (n, ate, fim) => [{ nome: "Os botões", itens: Array.from({ length: ate }, (_, i) => item(`botão ${i + 1}`, fim ? `diz ${amarra ? i : 2}` : amarra ? `guardou ${i}` : "olha n", fim ? "atual" : i === ate - 1 && n < 3 ? "atual" : "")) }];
      for (let n = 0; n < 3; n++) foto(0, amarra ? `n vale ${n}. O botão ${n + 1} guarda o ${n}.` : `n vale ${n}. O botão ${n + 1} não guarda o valor: vai olhar n quando for apertado.`, itens(n, n + 1), [conta("n", n)]);
      foto(1, "O laço acabou, e n ficou com o último valor: 2.", itens(3, 3), [conta("n", 2)]);
      foto(2, amarra ? "Cada um diz o que guardou: 0, 1 e 2." : "Os três olham o mesmo n, e os três dizem 2.", itens(3, 3, true), [conta("n", 2)]);
    },
  });
  return motor({
    chuva: {
      titulo: "O caderno não muda",
      codigo: ["tire os dias sem medida", "separe o mês", "some e conte", "confira o caderno"],
      rodar(foto) {
        const D = [["jan", 12], ["jan", null], ["fev", 0], ["jan", 30], ["fev", 8]], res = [];
        const rot = ([m, c], i) => item(`${i + 1}: ${m}`, c === null ? "sem medida" : `${c} mm`);
        const ver = (l, t, passo) => foto(l, t, [{ nome: "O caderno", itens: D.map(rot) }, { nome: "O que a conta montou", itens: passo.map(([n, d, s]) => item(n, d, s)) }], [conta("Dias no caderno", D.length)]);
        const bons = D.filter((d) => d[1] !== null);
        ver(0, "Cinco dias anotados. Um não tem medida.", []);
        ver(0, "A conta monta outra lista, com os quatro dias medidos. O dia de 0 mm fica: foi medido.", [["medidos", `${bons.length} dias`, "atual"]]);
        for (const m of ["jan", "fev"]) { const x = bons.filter((d) => d[0] === m).map((d) => d[1]); ver(1, m === "jan" ? "Separa os dias medidos de janeiro: 12 e 30." : "Separa os de fevereiro: 0 e 8.", [...res.map(([n, d]) => [n, d, "pronto"]), [`dias de ${m}`, x.join(" e "), "atual"]]); res.push([m, `${x.reduce((a, b) => a + b, 0)} mm, ${x.length} dias`]); ver(2, m === "jan" ? "Janeiro soma 42 mm, em 2 dias." : "Fevereiro soma 8 mm, em 2 dias. O zero conta como dia.", res.map(([n, d]) => [n, d, n === m ? "atual" : "pronto"])); }
        ver(3, "O resumo está pronto, e o caderno continua com os cinco dias, iguais.", res.map(([n, d]) => [n, d, "pronto"]));
      },
    },
    preguica: {
      titulo: "Só quando pedem",
      codigo: ["peça mais um", "calcule até achar um", "entregue e espere", "cinco bastam: pare"],
      rodar(foto) {
        const achados = [];
        let n = 0;
        const ver = (l, t, s = "atual") => foto(l, t, [{ nome: "Quadrados que terminam em 6", itens: achados.map(([r, q], i) => item(String(q), `${r} × ${r}`, i === achados.length - 1 ? s : "pronto")) }], [conta("Contas feitas", n), conta("Entregues", achados.length)]);
        ver(0, "A lista de quadrados não tem fim. Ninguém a calcula inteira.");
        while (achados.length < 5) { const de = n + 1; do n++; while ((n * n) % 10 !== 6); ver(1, `Testou do ${de} ao ${n}. O ${n * n} termina em 6.`, "pronto"); achados.push([n, n * n]); ver(2, `Entrega ${n * n} e para, até pedirem outro.`); }
        ver(3, "Vieram os cinco. O quadrado de 25 nem foi calculado.", "pronto");
      },
    },
    lotes: {
      titulo: "Um lote por vez",
      codigo: ["ponha no lote", "encheu: entregue", "acabou: entregue o que sobrou"],
      rodar(foto) {
        let lote = []; const saiu = [];
        const ver = (l, t) => foto(l, t, [{ nome: "O lote de agora", itens: lote.map((x, i) => item(`ficha ${x}`, "", i === lote.length - 1 ? "atual" : "")) }, { nome: "Lotes entregues", itens: saiu.map((x, i) => item(`lote ${i + 1}`, `fichas ${x[0]}${x.length > 1 ? ` a ${x.at(-1)}` : ""}`.replace(/^fichas (\d)$/, "ficha $1"), "pronto")) }], [conta("Na memória", lote.length)]);
        ver(0, "Sete fichas, em lotes de três. Só um lote fica na memória.");
        for (let f = 1; f <= 7; f++) { lote.push(f); ver(0, lote.length === 3 ? `Entra a ficha ${f}. O lote encheu.` : `Entra a ficha ${f}.`); if (lote.length === 3) { saiu.push(lote); lote = []; ver(1, `Sai o lote ${saiu.length}. A memória fica livre.`); } }
        saiu.push(lote); lote = []; ver(2, "Acabaram as fichas. O último lote sai com uma só. Esquecer dele é o erro comum.");
      },
    },
    umavez: {
      titulo: "Entrega uma vez só",
      codigo: ["combine os dobros, sem calcular", "monte a primeira lista", "monte a segunda lista"],
      rodar(foto) {
        const ver = (l, t, usados, a, b) => foto(l, t, [{ nome: "Ainda por entregar", itens: usados ? [] : ["1", "2", "3"].map((x) => item(`dobro de ${x}`, "por fazer")) }, { nome: "As listas", itens: [item("primeira", a, l === 1 ? "atual" : ""), item("segunda", b, l === 2 ? "marcado" : "")] }], [conta("Por entregar", usados ? 0 : 3)]);
        ver(0, "O map ainda não calculou nada. Vai fazer um dobro a cada pedido, e cada um sai uma vez só.", false, "não pediu", "não pediu");
        ver(1, "A primeira lista pede todos e recebe 2, 4 e 6.", true, "2, 4, 6", "não pediu");
        ver(2, "A segunda pede, e não há mais nada. Quem precisa de novo guarda a lista.", true, "2, 4, 6", "vazia");
      },
    },
    olha: botoes("Os três dizem 2", false),
    guarda: botoes("Cada um diz o seu", true),
  });
})();
