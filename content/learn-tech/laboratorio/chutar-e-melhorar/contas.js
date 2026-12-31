// Jacobi, Seidel, a troca de duas linhas e os dois critérios. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  const A = [[10, 2, 1], [1, 8, 2], [2, 1, 9]];
  const B = [17, 23, 31];
  const passo = (m, b, x, novo) => {
    const v = [...x];
    for (let i = 0; i < m.length; i++) v[i] = (b[i] - m[i].reduce((s, a, j) => (j === i ? s : s + a * (novo ? v : x)[j]), 0)) / m[i][i];
    return v;
  };
  const anda = (m, b, n, novo) => Array.from({ length: n }).reduce((l) => [...l, passo(m, b, l.at(-1), novo)], [m.map(() => 0)]);
  const letras = ["x", "y", "z"];
  const filas = (l, n, k = 3) => l.slice(1).map((v, i) => ({ nome: `${i + 1}º passo`, itens: v.map((q, j) => item(letras[j], i < n - 1 || (i === n - 1 && j < k) ? br(q, 4) : "?", i === n - 1 && (k === 3 || j === k - 1) ? "atual" : "")) }));
  return motor({
    jacobi: {
      titulo: "Todas de uma vez",
      codigo: ["x = (17 − 2y − z) ÷ 10", "y = (23 − x − 2z) ÷ 8", "z = (31 − 2x − y) ÷ 9", "use o passo anterior"],
      rodar(foto) {
        const l = anda(A, B, 3, false);
        const ver = (linha, texto, n) => foto(linha, texto, filas(l, n), [conta("A solução", "1, 2 e 3")]);
        ver(undefined, "Cada linha cuida de uma letra. Chute zero em todas.", 0);
        ver(3, "Com os zeros, saem três valores. Nenhum está certo ainda.", 1);
        ver(3, "Ponha os três de volta. Agora passou para o outro lado.", 2);
        ver(3, "De novo. Está fechando em volta de 1, 2 e 3.", 3);
      },
    },
    seidel: {
      titulo: "Use o novo assim que sai",
      codigo: ["x = (17 − 2y − z) ÷ 10", "y = (23 − x − 2z) ÷ 8", "z = (31 − 2x − y) ÷ 9"],
      rodar(foto) {
        const l = anda(A, B, 3, true);
        const ver = (linha, texto, n, k = 3) => foto(linha, texto, filas(l, n, k), [conta("A solução", "1, 2 e 3")]);
        ver(undefined, "O mesmo sistema e o mesmo chute. Muda uma regra só.", 0);
        ver(0, "O x sai igual ao do outro jeito.", 1, 1);
        ver(1, "Mas o y já usa o x que acabou de sair.", 1, 2);
        ver(2, "E o z usa os dois.", 1, 3);
        ver(undefined, "Segunda volta: já está perto.", 2);
        ver(undefined, "Terceira: o erro ficou menor que 2 centésimos.", 3);
      },
    },
    ordem: {
      titulo: "Troque duas linhas",
      codigo: ["1ª: x + 3y = 4", "2ª: 4x + y = 5", "troque a ordem", "grandes na diagonal"],
      rodar(foto) {
        const mau = anda([[1, 3], [4, 1]], [4, 5], 3, true).slice(1), bom = anda([[4, 1], [1, 3]], [5, 4], 3, true).slice(1);
        const par = (v) => `(${br(v[0], 4)}; ${br(v[1], 4)})`;
        const ver = (linha, texto, n, m) => foto(linha, texto, [["Nesta ordem", mau, n, "marcado"], ["Com as linhas trocadas", bom, m, "pronto"]].map(([nome, l, k, fim]) => ({ nome, itens: l.map((v, i) => item(`${i + 1}º`, i < k ? par(v) : "?", i === k - 1 ? (k === 3 ? fim : "atual") : "")) })), [conta("A solução", "1 e 1")]);
        ver(0, "A solução é (1, 1). Parta de zeros, usando cada valor novo.", 0, 0);
        ver(0, "O primeiro passo já foi longe.", 1, 0);
        ver(1, "O segundo, mais longe ainda.", 2, 0);
        ver(1, "Explodiu.", 3, 0);
        ver(2, "As mesmas duas contas, em outra ordem.", 3, 1);
        ver(3, "Agora o 4 e o 3 estão na diagonal, e cada passo aproxima.", 3, 2);
        ver(3, "Chegou. A ordem das linhas decidiu tudo.", 3, 3);
      },
    },
    criterios: {
      titulo: "Vai chegar? Pergunte antes",
      codigo: ["some os de fora, ÷ diagonal", "o maior é menor que 1?", "Sassenfeld: use o anterior", "o maior é menor que 1?"],
      rodar(foto) {
        const fora = (m) => m.map((l, i) => l.reduce((s, a, j) => (j === i ? s : s + Math.abs(a)), 0) / l[i]);
        const sas = (m) => m.reduce((b, l, i) => [...b, l.reduce((s, a, j) => (j === i ? s : s + Math.abs(a) * (b[j] ?? 1)), 0) / l[i]], []);
        const M = [[4, 1], [3, 2]];
        const fila = (nome, v, ver, ruim) => ({ nome, itens: v.map((q, i) => item(`linha ${i + 1}`, ver ? br(q, 4) : "?", ver && q >= 1 ? "marcado" : ver && ruim ? "pronto" : "")) });
        const ver = (linha, texto, m, n, fala = "…") => foto(linha, texto, [fila("Critério das linhas", fora(m), n > 0), fila("Sassenfeld", sas(m), n > 1, true)], [conta("Garantia", fala)]);
        ver(0, "No sistema de três letras, compare cada diagonal com o resto da linha.", A, 0);
        ver(1, "O maior é 0,375, menor que 1. Jacobi e Seidel chegam.", A, 1, "os dois chegam");
        ver(2, "Aqui, cada resultado entra na linha seguinte. Tudo menor que 1.", A, 2, "os dois chegam");
        ver(0, "Outra matriz: [4 1; 3 2]. A segunda linha dá 1,5. O critério falhou.", M, 1, "nenhuma ainda");
        ver(3, "Sassenfeld passa: o maior é 0,375. Seidel chega. De Jacobi, ele não diz nada.", M, 2, "Seidel chega");
      },
    },
  });
})();
