// Um laço e um se, pixel por pixel, e o erro por um. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const classe = (c) => `cor-${c.join("-")}`;
  const px = (c, estado = "") => item(c.join(", "), "", `${classe(c)} ${estado}`.trim());
  const FILA = [[255, 0, 0], [255, 128, 0], [100, 100, 100], [255, 255, 255]];
  const duas = (i, saida, resto = [], agora = true) => [{ nome: "Fila de entrada", itens: FILA.map((c, k) => px(c, agora && k === i ? "marcado" : "")) }, { nome: "Fila de saída", itens: saida.map((c, k) => px(c, k === i && agora ? "marcado" : "")) }, ...resto];
  const somar = (titulo, sinal, fim, abertura, ultima) => ({
    titulo,
    codigo: ["let soma = 0;", `for (let n = 1; n ${sinal} 4; n++) {`, "  soma = soma + n;", "}"],
    rodar(foto) {
      let soma = 0;
      const ver = (l, t, n) => foto(l, t, [{ nome: "Números que entraram", itens: [1, 2, 3, 4].map((x) => item(x, x < n || (x === n && l === 2) ? "somado" : x === n && l !== 3 ? "entra?" : l === 3 ? "ficou fora" : "", x === n && l !== 3 ? "atual" : x < n ? "pronto" : l === 3 ? "marcado" : "")) }], [conta("n", n || "…"), conta("soma", soma)]);
      ver(0, abertura, 0);
      for (let n = 1; ; n++) {
        const passa = sinal === "<=" ? n <= 4 : n < 4;
        if (!passa) { ver(1, `${n} ${sinal} 4? Falso. A repetição acaba aqui.`, n); ver(3, ultima, n); return; }
        if (n === 1) ver(1, `n começa em 1. 1 ${sinal} 4? Verdadeiro: entra.`, 1);
        const antes = soma; soma += n; ver(2, `${n === 1 ? "" : `${n} ${sinal} 4? Verdadeiro. `}Guarde ${antes} + ${n} em soma: ${soma}.`, n);
      }
    },
  });
  return motor({
    inverter: {
      titulo: "Inverter as cores",
      codigo: ["para cada pixel [r, g, b]", "  faça 255 menos cada número", "  ponha na fila de saída"],
      rodar(foto) {
        const s = [], G = ["O vermelho vira ciano: 0, 255, 255.", "O laranja vira azul: 0, 127, 255.", "O cinza escuro vira cinza claro: 155 nos três.", "O branco vira preto. Quatro pixels, uma regra só."];
        foto(0, "Quatro pixels no lugar de milhões. A regra: 255 menos cada número.", duas(-1, s), [conta("Voltas", 0)]);
        FILA.forEach((c, i) => { s.push(c.map((n) => 255 - n)); foto(i ? 2 : 1, G[i], duas(i, s), [conta("Voltas", i + 1)]); });
      },
    },
    destaque: {
      titulo: "Só o avermelhado fica",
      codigo: ["para cada pixel [r, g, b]", "  se r > 2 × g e r > 2 × b", "    deixe como está", "  se não", "    troque pela média: cinza"],
      rodar(foto) {
        const s = [];
        foto(0, "Fica colorido só o que é “avermelhado”. Quem define a palavra é a pessoa.", duas(-1, s), [conta("r > 2 × g", "…"), conta("r > 2 × b", "…")]);
        FILA.forEach((c, i) => {
          const [r, g, b] = c, a = r > 2 * g, d = r > 2 * b, sn = (x) => (x ? "verdadeiro" : "falso"), R = [conta("r > 2 × g", `${r} > ${2 * g}: ${sn(a)}`), conta("r > 2 × b", `${r} > ${2 * b}: ${sn(d)}`)];
          if (i === 1) foto(1, "O laranja: 255 passa do dobro de 128?", duas(i, s), [conta("r > 2 × g", "…"), conta("r > 2 × b", R[1].valor)]);
          const m = Math.round((r + g + b) / 3); s.push(a && d ? c : [m, m, m]);
          foto(a && d ? 2 : 4, ["As duas comparações são verdadeiras: o vermelho fica.", "Não: o dobro é 256. Por um número, o laranja virou cinza.", "O cinza já era cinza: a média dá 100 de novo.", "O branco não é avermelhado. A média é 255: continua branco."][i], duas(i, s), R);
        });
      },
    },
    soma: somar("Somar de 1 a 4", "<=", 4, "Quanto dá 1 + 2 + 3 + 4? Diga antes, e siga o laço linha por linha.", "Entraram os quatro: a soma é 10."),
    porum: somar("O erro por um", "<", 4, "O mesmo laço, com < no lugar de <=. A soma vai mudar?", "O 4 ficou de fora: deu 6, e não 10. Um sinal a menos."),
    tabuleiro: {
      titulo: "Pintar o tabuleiro",
      codigo: ["para cada linha y", "  para cada coluna x", "    x + y é par? pinte"],
      rodar(foto) {
        const N = 3, feito = {};
        const des = (x, y) => ({ alto: 32 * N + 8, ligacoes: [], descricao: `Tabuleiro de ${N} por ${N}. ${Array.from({ length: N }, (_, j) => `Linha ${j}: ${Array.from({ length: N }, (_, i) => feito[`${i},${j}`] ?? "ainda não visitado").join(", ")}`).join(". ")}.`, nos: Array.from({ length: N * N }, (_, k) => { const i = k % N, j = Math.floor(k / N), f = feito[`${i},${j}`]; return { nome: f ? String(i + j) : "", detalhe: "", x: 122 + 38 * i, y: 20 + 32 * j, estado: `${f === "pintado" ? "cor-0-0-0" : "cor-255-255-255"}${i === x && j === y ? " marcado" : ""}` }; }) });
        const ver = (l, t, x, y, r) => foto(l, t, [], [conta("x, y", x < 0 ? "…" : `${x}, ${y}`), conta("x + y", x < 0 ? "…" : x + y), conta("Pinta?", r)], des(x, y));
        ver(0, "Uma repetição dentro da outra. Que quadrados vão ficar pretos?", -1, -1, "…");
        for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
          const par = (x + y) % 2 === 0; feito[`${x},${y}`] = par ? "pintado" : "branco";
          const cab = x === 0 ? `Começa a linha ${y}. ` : "";
          ver(2, x === N - 1 && y === N - 1 ? "2 + 2 é 4, par: pinta. Nove voltas, e a grade inteira foi visitada." : `${cab}${x} + ${y} é ${x + y}: ${par ? "par, pinta" : "ímpar, fica branco"}.`, x, y, par ? "sim" : "não");
        }
      },
    },
  });
})();
