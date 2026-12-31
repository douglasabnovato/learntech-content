// O contraste pela conta do W3C, a cor que fala sozinha e o caminho do Tab. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const luz = (cor) => { const [r, g, b] = [1, 3, 5].map((i) => { const c = parseInt(cor.slice(i, i + 2), 16) / 255; return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
  const contraste = (a, b) => { const [x, y] = [luz(a), luz(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  // Arredonda só para mostrar; quem decide se passa é a conta inteira.
  const duas = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const COMUM = 4.5;
  const pares = (foto, nome, lista) => (linha, texto, ate) => foto(linha, texto, [{ nome, itens: lista.map(([rotulo, a, b], i) => item(rotulo, i < ate ? duas(contraste(a, b)) : "?", i < ate ? (contraste(a, b) >= COMUM ? "pronto" : "marcado") : "")) }], [conta("Passam em 4,5", `${lista.slice(0, ate).filter(([, a, b]) => contraste(a, b) >= COMUM).length} de ${ate}`)]);
  return motor({
    cinzas: {
      titulo: "Um cinza que passa",
      codigo: ["contraste = (clara + 0,05) ÷ (escura + 0,05)", "texto comum: pelo menos 4,5"],
      rodar(foto) {
        const B = "#ffffff";
        const ver = pares(foto, "Letra cinza em fundo branco", [["#999999", "#999999", B], ["#777777", "#777777", B], ["#767676", "#767676", B], ["#595959", "#595959", B]]);
        ver(0, "Quatro cinzas sobre branco, do mais claro ao mais escuro. Quais passam para texto comum?", 0);
        ver(1, "O primeiro dá 2,85. É o cinza de muito rodapé, e não passa.", 1);
        ver(1, "O segundo dá 4,48. Quase, e quase não é passar.", 2);
        ver(1, "Um tom mais escuro, que o olho nem percebe: 4,54. Passa.", 3);
        ver(1, "Com #595959, 7,00, com folga. Lê-se até no sol.", 4);
      },
    },
    letra: {
      titulo: "A letra do botão",
      codigo: ["mede a letra branca", "mede a letra preta"],
      rodar(foto) {
        const [L, A] = ["#f57c00", "#ffff00"];
        const ver = pares(foto, "Letra e fundo", [["branca no laranja", "#ffffff", L], ["preta no laranja", "#000000", L], ["branca no amarelo", "#ffffff", A], ["preta no amarelo", "#000000", A]]);
        ver(0, "Botão laranja com letra branca, tão comum. Passa?", 0);
        ver(0, "Não: 2,70.", 1);
        ver(1, "A mesma cor de botão, com letra preta: 7,77. A marca não mudou.", 2);
        ver(0, "No amarelo, letra branca quase some: 1,07.", 3);
        ver(1, "Preta no amarelo: 19,56, perto do máximo, 21.", 4);
      },
    },
    cor: {
      titulo: "Sem as cores",
      codigo: ["verde: aprovado; vermelho: recusado", "imprime em preto e branco", "escreve a palavra"],
      rodar(foto) {
        const PEDIDOS = [["pedido 1", "#2e7d32", "aprovado"], ["pedido 2", "#c62828", "recusado"], ["pedido 3", "#2e7d32", "aprovado"]];
        const cinza = (cor) => `${Math.round(100 * luz(cor))}% de luz`;
        const ver = (linha, texto, mostra, sabe, estado = "") => foto(linha, texto, [{ nome: "A lista", itens: PEDIDOS.map((p) => item(p[0], mostra(p), estado)) }], [conta("Dá para saber quem foi recusado?", sabe)]);
        ver(0, "Uma lista só com bolinhas verdes e vermelhas. Quem não distingue as duas sabe quem foi recusado?", (p) => (p[2] === "aprovado" ? "bolinha verde" : "bolinha vermelha"), "…");
        const c = contraste("#2e7d32", "#c62828");
        ver(1, `Em preto e branco, as duas têm quase a mesma luz: contraste de ${duas(c)}.`, (p) => cinza(p[1]), c >= 3 ? "sim" : "não", "marcado");
        ver(2, "Com a palavra escrita, não depende da cor. Ela pode ficar, como ajuda.", (p) => p[2], "sim", "pronto");
      },
    },
    teclado: {
      titulo: "Só com o Tab",
      codigo: ["Tab vai ao próximo que recebe foco", "um <div> com clique não recebe", "um <button> recebe"],
      rodar(foto) {
        const tela = (peca) => [["destino", "input"], ["data", "input"], ["enviar", peca], ["ajuda", "a"]];
        const RECEBE = ["input", "button", "a"];
        const ver = (linha, texto, peca, passos) => { const t = tela(peca); const rota = t.filter((e) => RECEBE.includes(e[1])); const feitos = rota.slice(0, passos).map((e) => e[0]); foto(linha, texto, [{ nome: "O formulário", itens: t.map(([nome, p]) => item(nome, `<${p}>`, nome === feitos.at(-1) ? "atual" : feitos.includes(nome) ? "pronto" : passos >= rota.length ? "marcado" : "")) }], [conta("Alcançados", `${feitos.length} de ${t.length}`)]); };
        ver(0, "Um formulário, e nada de mouse. Dá para enviar só com o Tab?", "div", 0);
        ver(0, "Primeiro Tab: destino.", "div", 1);
        ver(0, "Segundo Tab: data.", "div", 2);
        ver(1, "Terceiro: pulou para ajuda. O enviar é um <div>, e não se chega a ele.", "div", 3);
        ver(2, "Trocado por um <button>, o terceiro Tab para em enviar.", "button", 3);
        ver(2, "Mais um Tab, e chega à ajuda. Agora se alcança tudo.", "button", 4);
      },
    },
  });
})();
