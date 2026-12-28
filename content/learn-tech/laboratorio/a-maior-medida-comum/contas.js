// Euclides para o ladrilho, a volta de Bézout e o par de Fibonacci. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  function divisoes(a, b) {
    const l = [];
    while (b) {
      l.push({ a, b, q: Math.floor(a / b), r: a % b });
      [a, b] = [b, a % b];
    }
    return l;
  }
  const mostra = (l, atual) => l.map((d, i) => item(`${d.a} ÷ ${d.b}`, `${d.q} vez${d.q > 1 ? "es" : ""}, resto ${d.r}`, i === atual ? "atual" : ""));
  const [A, B] = [252, 198];
  const menos = (n) => String(n).replace("-", "−");
  return motor({
    ladrilho: {
      titulo: "O ladrilho do salão",
      codigo: ["divida o maior pelo menor", "o divisor e o resto são o novo par", "resto 0? o divisor é o mdc"],
      rodar(foto) {
        const l = divisoes(A, B);
        foto(0, "Um salão de 252 por 198 centímetros. Que ladrilho quadrado cabe sem cortar?", [{ nome: "Divisões", itens: [] }], [conta("Par de agora", `${A} e ${B}`), conta("mdc", "…")]);
        l.forEach((d, i) => {
          const fim = d.r === 0;
          foto(fim ? 2 : i ? 1 : 0, fim ? `${d.a} por ${d.b} não deixa resto. O ladrilho tem ${d.b} centímetros: são 14 × 11 peças.` : `${d.a} por ${d.b} deixa ${d.r}. Quem divide os dois divide também o ${d.r}.`, [{ nome: "Divisões", itens: mostra(l.slice(0, i + 1), i) }], [conta("Par de agora", `${d.b} e ${d.r}`), conta("mdc", fim ? d.b : "…")]);
        });
      },
    },
    volta: {
      titulo: "Subir de volta",
      codigo: ["isole cada resto", "troque, de baixo para cima", "junte os iguais"],
      rodar(foto) {
        const passos = [
          ["18 é o resto da terceira divisão: 54 − 36.", 0, 54, 1, 36, -1],
          ["36 é 198 − 3 × 54. Troque: 18 = 4 × 54 − 1 × 198.", 1, 54, 4, 198, -1],
          ["54 é 252 − 198. Troque de novo e junte: 18 = 4 × 252 − 5 × 198.", 2, 252, 4, 198, -5],
        ];
        const feitos = [];
        for (const [texto, linha, a, x, b, y] of passos) {
          feitos.push({ a, x, b, y });
          foto(linha, texto, [{ nome: "O 18, escrito com", itens: feitos.map((f, i) => item(`${f.a} e ${f.b}`, `${menos(f.x)} e ${menos(f.y)} vezes`, i === feitos.length - 1 ? "atual" : "")) }], [conta("A conta dá", a * x + b * y), conta("Já usa 252 e 198?", a === A && b === B ? "sim" : "não")]);
        }
      },
    },
    teimoso: {
      titulo: "O par que mais demora",
      codigo: ["89 e 55 são vizinhos de Fibonacci", "todo quociente é 1", "compare com um par comum"],
      rodar(foto) {
        const l = divisoes(89, 55);
        const ver = (linha, texto, ate, outro = "…") => foto(linha, texto, [{ nome: "Os números que aparecem", itens: [89, ...l.slice(0, ate).map((d) => d.b)].map((n, i, t) => item(n, "", i === t.length - 1 ? "atual" : "")) }], [conta("Divisões, 89 e 55", ate), conta("Divisões, 90 e 55", outro)]);
        ver(0, "89 por 55 cabe uma vez, e sobram 34.", 1);
        ver(1, "55 por 34, e 34 por 21: também uma vez só. O resto quase não diminui.", 3);
        ver(1, "Seis divisões, e ainda estamos no 5.", 6);
        ver(1, "Nove divisões até o resto 0. O mdc é 1.", l.length);
        ver(2, `Com 90 no lugar de 89, bastam ${divisoes(90, 55).length}. Fibonacci é o pior caso.`, l.length, divisoes(90, 55).length);
      },
    },
  });
})();
