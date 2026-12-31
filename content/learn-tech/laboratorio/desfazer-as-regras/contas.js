// A derivada de dentro, as pontas, a escolha por partes e as duas respostas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  return motor({
    dentro: {
      titulo: "Procure a derivada de dentro",
      codigo: ["(2x + 5) · cos(x² + 5x)", "o que está dentro?", "a derivada está fora?", "integre só o de fora", "derive para conferir"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "As peças", itens: [item("dentro", n > 0 ? "x² + 5x" : "?", n === 1 ? "atual" : ""), item("a derivada dele", n > 1 ? "2x + 5" : "?", n === 2 ? "atual" : ""), item("por fora", n > 2 ? "cos" : "?", n === 3 ? "atual" : "")] }, { nome: "Sem o 2x + 5 do lado", itens: [item("cos(x² + 5x)", n > 4 ? "sem fórmula" : "?", n > 4 ? "marcado" : "")] }], [conta("Primitiva", n > 3 ? "sen(x² + 5x)" : "…")]);
        ver(0, "Há uma função dentro de outra. Que regra passou por aqui?", 0);
        ver(1, "Dentro do cosseno está x² + 5x.", 1);
        ver(2, "A derivada disso é 2x + 5. E ela está lá, multiplicando.", 2);
        ver(3, "Então sobra só o cosseno, que é a derivada do seno.", 3);
        ver(4, "Derive sen(x² + 5x): dá cos(x² + 5x) vezes 2x + 5. Voltou.", 4);
        ver(2, "Sem o 2x + 5, a troca não funciona. O cosseno sozinho não tem fórmula comum.", 5);
      },
    },
    pontas: {
      titulo: "Troque também as pontas",
      codigo: ["x · raiz(x² + 9), de 0 a 4", "u = x² + 9", "0 vira 9, e 4 vira 25", "metade da raiz de u"],
      rodar(foto) {
        const F = (a, b) => (b ** 1.5 - a ** 1.5) / 3;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "As pontas em u", itens: [item("x = 0", n > 0 ? "9" : "?", n === 1 ? "atual" : ""), item("x = 4", n > 0 ? "25" : "?", n === 1 ? "atual" : "")] }, { nome: "Os dois resultados", itens: [item("de 9 a 25", n > 1 ? br(F(9, 25)) : "?", n > 1 ? "pronto" : ""), item("de 0 a 4", n > 2 ? br(F(0, 4)) : "?", n > 2 ? "marcado" : "")] }], [conta("Integral", n > 1 ? "98/3" : "…")]);
        ver(1, "Chame de u o que está dentro da raiz. A derivada, 2x, está lá pela metade.", 0);
        ver(2, "Se a letra muda, as pontas mudam: em x = 0, u é 9. Em x = 4, u é 25.", 1);
        ver(3, "A integral da raiz de u, de 9 a 25, pela metade: 98/3, ou 32,67.", 2);
        ver(2, "Quem esquece e usa 0 e 4 acha 2,67. A conta é outra.", 3);
      },
    },
    partes: {
      titulo: "Qual das duas é u?",
      codigo: ["x · exp(x)", "u · v menos a que sobra", "sobrou mais fácil?"],
      rodar(foto) {
        const ver = (linha, texto, a, b) => foto(linha, texto, [{ nome: "Escolha A: u = x", itens: [item("u · v", a > 0 ? "x · exp(x)" : "?"), item("sobra integrar", a > 0 ? "exp(x)" : "?", a > 1 ? "pronto" : "")] }, { nome: "Escolha B: u = exp(x)", itens: [item("u · v", b > 0 ? "exp(x) · x²/2" : "?"), item("sobra integrar", b > 0 ? "exp(x) · x²/2" : "?", b > 0 ? "marcado" : "")] }], [conta("Primitiva", a > 1 ? "(x − 1) · exp(x)" : "…")]);
        ver(0, "É um produto de famílias diferentes. Um vai ser derivado, e o outro, integrado.", 0, 0);
        ver(1, "Com u = x, a derivada dele é 1. Sobra integrar só exp(x).", 1, 0);
        ver(1, "Com u = exp(x), o x vira x²/2. O que sobra é pior que o começo.", 1, 1);
        ver(2, "Fique com a A: x · exp(x) menos exp(x).", 2, 1);
      },
    },
    duas: {
      titulo: "Duas respostas, uma conta",
      codigo: ["1/(4x), com x > 0", "uma resposta: ln(x)/4", "outra resposta: ln(4x)/4", "olhe a diferença"],
      rodar(foto) {
        const xs = [1, 2, 3], A = (x) => Math.log(x) / 4, B = (x) => Math.log(4 * x) / 4;
        const fila = (nome, f, on, estado = "") => ({ nome, itens: xs.map((x) => item(`x = ${x}`, on ? br(f(x), 4) : "?", estado)) });
        const ver = (linha, texto, n) => foto(linha, texto, [fila("ln(x)/4", A, n > 0), fila("ln(4x)/4", B, n > 1), fila("Diferença", (x) => B(x) - A(x), n > 2, n > 2 ? "pronto" : "")], []);
        ver(0, "Duas pessoas integraram a mesma função e acharam respostas diferentes.", 0);
        ver(1, "A primeira pôs o 1/4 para fora e integrou 1/x.", 1);
        ver(2, "A segunda chamou de u o 4x. Os números não batem.", 2);
        ver(3, "Mas a diferença é sempre 0,3466, ou ln(4)/4. É o + C. As duas estão certas.", 3);
      },
    },
  });
})();
