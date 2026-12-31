// Quatro gulosos: troco, rua, carga e cabo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const sinal = (n) => String(n).replace("-", "−");
  const anda = (o) => o.reduce(([s, de], x) => [s + Math.abs(x - de), x], [0, 0])[0];
  return motor({
    troco: {
      titulo: "Dar 6 com moedas de 1, 3 e 4",
      codigo: ["pegue a maior que cabe", "repita com o que falta", "compare com o melhor"],
      rodar(foto) {
        const dadas = [];
        let falta = 6;
        const ver = (linha, texto, melhor = false) => foto(linha, texto, [{ nome: "O guloso deu", itens: dadas.length ? dadas.map((m, i) => item(m, "", !melhor && i === dadas.length - 1 ? "atual" : "")) : [item("nada", "", "nada")] }, { nome: "O melhor", itens: melhor ? [3, 3].map((m) => item(m, "", "pronto")) : [item("?")] }], [conta("Falta", falta), conta("Moedas do guloso", dadas.length)]);
        ver(undefined, "Quantas moedas o guloso vai usar?");
        for (const [linha, m, texto] of [[0, 4, "A maior que cabe em 6 é a de 4."], [1, 1, "Faltam 2. A de 3 não cabe mais."], [1, 1, "Falta 1. Acabou, com três moedas."]]) { dadas.push(m); falta -= m; ver(linha, texto); }
        ver(2, "Duas de 3 bastavam. A de 4 impediu.", true);
      },
    },
    rua: {
      titulo: "A casa mais perto",
      codigo: ["qual é a casa mais perto?", "vá até ela e some", "compare com outra ordem"],
      rodar(foto) {
        const G = [1, -2, 5, -10], M = [1, 5, -2, -10];
        const linhaDe = (o, n, estado) => o.map((c, i) => item(sinal(c), i < n ? `andou ${Math.abs(c - (i ? o[i - 1] : 0))}` : "?", i === n - 1 ? estado : ""));
        const ver = (linha, texto, n, m) => foto(linha, texto, [{ nome: "Sempre a mais perto", itens: n ? linhaDe(G, n, m ? "" : "atual") : [item("parado no 0")] }, { nome: "Outra ordem", itens: m ? linhaDe(M, 4, "pronto") : [item("?")] }], [conta("O guloso andou", anda(G.slice(0, n))), conta("A outra ordem", m ? anda(M) : "…")]);
        ver(undefined, "O carteiro está no 0. As casas: 1, −2, 5 e −10. Aonde ele vai?", 0);
        ver(0, "A do 1 está a um passo.", 1);
        ver(0, "Do 1, a do −2 está a 3, e a do 5, a 4.", 2);
        ver(0, "Agora atravessa tudo para o 5.", 3);
        ver(1, "E volta tudo de novo. O estrago ficou no fim.", 4);
        ver(2, "Um passo a mais no começo economiza seis no fim.", 4, true);
      },
    },
    carga: {
      titulo: "Dez horas de caminhão",
      codigo: ["quem rende mais por hora?", "cabe? leve", "compare com outra escolha"],
      rodar(foto) {
        const C = { A: [6, 30], B: [5, 24], C: [5, 24] };
        const ver = (linha, texto, leva, estado, fora = []) => foto(linha, texto, [{ nome: "Clientes", itens: Object.entries(C).map(([n, [h, v]]) => item(n, `${h} h, vale ${v}`, leva.includes(n) ? estado : fora.includes(n) ? "marcado" : "")) }], [conta("Horas livres", 10 - leva.reduce((s, n) => s + C[n][0], 0)), conta("Valor", leva.reduce((s, n) => s + C[n][1], 0))]);
        ver(undefined, "Quem vai no caminhão?", [], "");
        ver(0, "O A rende 5 por hora. Os outros, 4,8. O guloso leva o A.", ["A"], "atual");
        ver(1, "Sobram 4 horas, e ninguém mais cabe.", ["A"], "atual", ["B", "C"]);
        ver(2, "B e C enchem o caminhão.", ["B", "C"], "pronto");
      },
    },
    cabo: {
      titulo: "Ligar três bairros",
      codigo: ["comece em A", "puxe o bairro mais perto", "e se passar pela praça?"],
      rodar(foto) {
        const L = { A: [160, 25], X: [160, 110], B: [45, 180], C: [275, 180] };
        const T = [["A", "B", 4], ["B", "C", 4], ["A", "C", 4], ["A", "X", 2], ["B", "X", 2.5], ["C", "X", 2.5]];
        const nome = (n) => String(n).replace(".", ",");
        const ver = (linha, texto, usa) => { const dentro = (a, b) => usa.includes(a + b); const custo = T.filter(([a, b]) => dentro(a, b)).reduce((s, t) => s + t[2], 0); const ligados = Object.keys(L).filter((x) => usa.some((u) => u.includes(x))); foto(linha, texto, [], [conta("Custo", nome(custo)), conta("Bairros ligados", ligados.filter((x) => x !== "X").length)], mapa(L, T.map(([a, b, c]) => [a, b, nome(c)]), 210, Object.fromEntries(ligados.map((x) => [x, linha === 2 ? "pronto" : "atual"])), (a, b) => (dentro(a, b) ? "usada" : ""))); };
        ver(0, "A, B e C precisam de cabo. A praça X não precisa.", []);
        ver(1, "De A até B: direto custa 4. Pela praça, 4,5. Vai direto.", ["AB"]);
        ver(1, "De C até quem já está ligado: 4 também.", ["AB", "AC"]);
        ver(2, "Pela praça, os três saem por 7. Para dois, ela não compensava.", ["AX", "BX", "CX"]);
      },
    },
  });
})();
