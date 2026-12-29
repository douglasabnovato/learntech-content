// Paridade, Hamming (7,4) e Gray. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const GRUPOS = [1, 2, 4];
  const posicoes = [1, 2, 3, 4, 5, 6, 7];
  const impar = (bits, c) => posicoes.filter((p) => p & c).reduce((s, p) => s ^ bits[p - 1], 0);
  function codificar([a, b, c, d]) {
    const bits = [0, 0, a, 0, b, c, d];
    for (const g of GRUPOS) bits[g - 1] = impar(bits, g);
    return bits;
  }
  const virar = (bits, ...quais) => bits.map((b, i) => (quais.includes(i + 1) ? 1 - b : b));
  const onde = (bits) => GRUPOS.filter((g) => impar(bits, g)).reduce((s, g) => s + g, 0);
  const papel = (p) => (GRUPOS.includes(p) ? `${p}: c${p}` : `${p}: dado`);
  const fila = (nome, bits, estado = () => "") => ({ nome, itens: bits.map((b, i) => item(b, papel(i + 1), estado(i + 1))) });
  const erros = (a, b) => a.filter((x, i) => x !== b[i]).length;

  const MANDADO = codificar([1, 0, 1, 1]);
  const uns = (t) => [...t].filter((x) => x === "1").length;
  const conferir = (titulo, viram, frases) => ({
    titulo,
    codigo: ["mande quatro dados e três conferências", "cada grupo tem de dar par", "some os grupos que falharam", "vire o bit dessa posição"],
    rodar(foto) {
      const chegou = virar(MANDADO, ...viram);
      const lugar = onde(chegou);
      const depois = virar(chegou, lugar);
      const saida = (falhas, resto) => [conta("Grupos que falharam", falhas), conta("Bits errados", resto)];
      foto(0, frases[0], [fila("Saiu", MANDADO, (p) => (GRUPOS.includes(p) ? "pronto" : ""))], saida("…", 0));
      foto(0, frases[1], [fila("Chegou", chegou, (p) => (viram.includes(p) ? "marcado" : ""))], saida("…", viram.length));
      const falhas = [];
      for (const [i, g] of GRUPOS.entries()) {
        const falhou = impar(chegou, g) === 1;
        if (falhou) falhas.push(`c${g}`);
        const contados = posicoes.filter((p) => p & g).reduce((s, p) => s + chegou[p - 1], 0);
        foto(1, `${i ? "O" : "Quem recebe não sabe do erro. O"} grupo c${g} olha ${posicoes.filter((p) => p & g).join(", ")}: ${contados} uns. ${falhou ? "Ímpar: falhou." : "Par."}`, [fila("Chegou", chegou, (p) => (p & g ? "atual" : ""))], saida(falhas.join(" e ") || "nenhum", viram.length));
      }
      foto(2, frases[2], [fila("Chegou", chegou, (p) => (p === lugar ? "atual" : ""))], saida(falhas.join(" e "), viram.length));
      foto(3, frases[3], [fila("Depois do conserto", depois, (p) => (depois[p - 1] !== MANDADO[p - 1] ? "marcado" : p === lugar ? "atual" : ""))], saida(falhas.join(" e "), erros(depois, MANDADO)));
    },
  });
  return motor({
    um: conferir("Um bit virou", [5], ["Os dados são 1, 0, 1 e 1. As posições 1, 2 e 4 conferem.", "No caminho, o quinto bit vira. O dado chega errado.", "Falharam c1 e c4: 1 + 4 = 5. O erro está na posição 5.", "Virou o quinto bit de volta. O dado está certo, e ninguém precisou mandar de novo."]),
    dois: conferir("Dois bits viraram", [5, 6], ["A mesma mensagem. As posições 1, 2 e 4 conferem.", "Desta vez, viram dois: o quinto e o sexto.", "Falharam c1 e c2: 1 + 2 = 3. Mas o terceiro bit estava certo!", "O conserto estragou mais um: agora são três errados. Com dois erros, este código se engana."]),
    paridade: {
      titulo: "Um bit só para notar",
      codigo: ["acrescente um bit: o total de uns fica par", "chegou ímpar? houve erro", "chegou par? talvez"],
      rodar(foto) {
        const ver = (linha, texto, bits, marcados) => foto(linha, texto, [{ nome: "Os bits", itens: [...bits].map((b, i) => item(b, i === 4 ? "confere" : "dado", marcados.includes(i) ? "marcado" : i === 4 ? "pronto" : "")) }], [conta("Quantos uns", uns(bits)), conta("Quem recebe diz", uns(bits) % 2 ? "houve erro" : "aceito")]);
        ver(0, "O dado 1011 tem três uns. O bit que confere vale 1, e o total fica em quatro.", "10111", []);
        ver(1, "O segundo bit virou. São cinco uns: houve erro, mas não se sabe onde.", "11111", [1]);
        ver(2, "Viraram dois. São quatro uns de novo, e o erro passa sem ninguém ver.", "11011", [1, 2]);
      },
    },
    gray: {
      titulo: "De 3 para 4",
      codigo: ["binário comum: conte os bits que mudam", "código de Gray: conte de novo"],
      rodar(foto) {
        const tres = (n) => n.toString(2).padStart(3, "0");
        const g = (n) => n ^ (n >> 1);
        const ver = (linha, texto, a, b) => foto(linha, texto, [{ nome: "O 3", itens: [...tres(a)].map((x) => item(x)) }, { nome: "O 4", itens: [...tres(b)].map((x, i) => item(x, x !== tres(a)[i] ? "mudou" : "igual", x !== tres(a)[i] ? "atual" : "")) }], [conta("Bits que mudam", uns(tres(a ^ b)))]);
        ver(0, "De 011 para 100 mudam os três bits. Quem lê no meio da troca pode ver qualquer número.", 3, 4);
        ver(1, "Em Gray, o 3 é 010 e o 4 é 110. Muda um só: no meio da troca, ou se lê 3, ou se lê 4.", g(3), g(4));
      },
    },
  });
})();
