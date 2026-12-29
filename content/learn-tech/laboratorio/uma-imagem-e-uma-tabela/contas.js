// Pixels de verdade: posição, cor e a fila de números que só faz sentido com o aviso. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const NOMES = { "0,0,0": "preto", "255,255,255": "branco", "255,0,0": "vermelho", "255,128,0": "laranja", "255,255,0": "amarelo", "128,128,128": "cinza" };
  const classe = (c) => `cor-${c.join("-")}`;
  const P = [0, 0, 0], B = [255, 255, 255], V = [255, 0, 0];
  const ROSTO = [".....", ".#.#.", ".....", "#...#", ".###."].map((l) => [...l].map((s) => (s === "#" ? P : B)));
  // Cada pixel é uma caixa pintada com a própria cor. A borda grossa marca o que se olha agora.
  const quadro = (linhas, olha = () => false, letra = () => "") => {
    const larg = linhas[0].length, x0 = 160 - 19 * (larg - 1);
    return { alto: 32 * linhas.length + 8, ligacoes: [], descricao: `Imagem de ${larg} colunas por ${linhas.length} linhas. ${linhas.map((l, y) => `Linha ${y}: ${l.map((c) => NOMES[c]).join(", ")}`).join(". ")}.`, nos: linhas.flatMap((l, y) => l.map((c, x) => ({ nome: letra(x, y), detalhe: "", x: x0 + 38 * x, y: 20 + 32 * y, estado: `${classe(c)}${olha(x, y) ? " marcado" : ""}` }))) };
  };
  const achar = (titulo, lin, col, abertura, fim) => ({
    titulo,
    codigo: ["conte as linhas, de cima para baixo", "conte as colunas, da esquerda", "leia a cor do pixel"],
    rodar(foto) {
      const ver = (l, t, olha, a, b, r) => foto(l, t, [], [conta("Linha", a), conta("Coluna", b), conta("Cor", r)], quadro(ROSTO, olha, (x, y) => (x === 0 ? String(y) : y === 0 ? String(x) : "")));
      ver(0, abertura, () => false, "…", "…", "…");
      ver(0, `Linha ${lin}. A contagem começa em 0: é a ${lin + 1}ª linha.`, (x, y) => y === lin, lin, "…", "…");
      ver(1, `Coluna ${col}, dentro dela. Que cor tem este pixel?`, (x, y) => y === lin && x === col, lin, col, "…");
      ver(2, fim, (x, y) => y === lin && x === col, lin, col, NOMES[ROSTO[lin][col]]);
    },
  });
  const amostra = (c, estado = "") => item(NOMES[c], c.join(", "), `${classe(c)} ${estado}`.trim());
  return motor({
    olho: achar("Achar um olho", 1, 3, "Um rosto de 5 × 5. Que pixel é imagem[1][3]? No código, a linha vem primeiro.", "Preto. É um dos olhos."),
    trocado: achar("Trocar linha e coluna", 3, 1, "Os mesmos números, trocados: imagem[3][1]. Ainda é o olho?", "Branco. É outro lugar: a linha 3 fica perto da boca. Trocar os dois é o engano mais comum."),
    luz: {
      titulo: "Somar luz",
      codigo: ["comece com tudo em zero", "aumente o vermelho", "aumente o verde", "aumente o azul", "ou deixe as três iguais"],
      rodar(foto) {
        const L = [];
        const ver = (l, t, c) => { if (c) L.push(c); foto(l, t, [{ nome: "Cores feitas até aqui", itens: L.map((x, i) => amostra(x, i === L.length - 1 ? "marcado" : "")) }], [conta("Vermelho", L.at(-1)[0]), conta("Verde", L.at(-1)[1]), conta("Azul", L.at(-1)[2])]); };
        ver(0, "Nenhuma luz: vermelho, verde e azul em zero. Dá preto.", P);
        ver(1, "Vermelho no máximo, 255. Os outros dois continuam em zero.", V);
        ver(2, "Agora meio verde, 128, por cima do vermelho. Dá laranja.", [255, 128, 0]);
        ver(2, "Verde no máximo também. Vermelho com verde dá amarelo: a tela soma luz.", [255, 255, 0]);
        ver(3, "Azul no máximo. As três luzes juntas, no máximo, dão branco.", B);
        ver(4, "E com as três em 128? Iguais entre si: é um cinza.", [128, 128, 128]);
      },
    },
    nariz: {
      titulo: "Mudar um pixel",
      codigo: ["copie a imagem", "troque três números na cópia", "a original mudou?"],
      rodar(foto) {
        const copia = ROSTO.map((l) => l.map((c) => [...c]));
        const cel = (x, y) => y === 2 && x === 2;
        const ver = (l, t, img, qual, olha) => foto(l, t, [], [conta("Na tela", qual), conta("Pixel do meio", img[2][2].join(", "))], quadro(img, olha));
        ver(0, "O rosto tem 5 × 5 pixels, com 3 números cada: 75 números. Copiamos todos.", copia, "a cópia", () => false);
        ver(1, "O pixel do meio é branco: 255, 255, 255. Que números dariam um nariz vermelho?", copia, "a cópia", cel);
        copia[2][2] = V; ver(1, "255, 0, 0. O vermelho já era 255: só dois números mudaram, e o nariz apareceu.", copia, "a cópia", cel);
        ver(2, "Esta é a original. Continua sem nariz: mexemos só na cópia.", ROSTO, "a original", cel);
      },
    },
    fila: {
      titulo: "A fila sem aviso",
      codigo: ["receba 12 números em fila", "quebre a fila na largura", "ponha uma linha sob a outra"],
      rodar(foto) {
        const f = [..."#..#.##.#..#"].map((s) => (s === "#" ? P : B));
        const cortar = (n) => Array.from({ length: f.length / n }, (_, i) => f.slice(i * n, i * n + n));
        const ver = (l, t, n) => foto(l, t, [{ nome: "A fila que chegou (0 é preto, 1 é branco)", itens: [item(f.map((c) => (c === P ? 0 : 1)).join(" "))] }], [conta("Largura", n ?? "ninguém disse")], quadro(n ? cortar(n) : cortar(6).map((x) => x.map(() => B)), () => false, (x, y) => (n ? "" : "?")));
        ver(0, "Chegaram 12 pixels em fila, sem dizer a largura. Que desenho é?");
        ver(1, "Com largura 6, são 2 linhas. Parece alguma coisa?", 6);
        ver(1, "Com largura 3, são 4 linhas. Os números são os mesmos.", 3);
        ver(2, "Com largura 4, aparece um X achatado. Faltava o aviso: 4 por 3.", 4);
      },
    },
  });
})();
