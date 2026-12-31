// Subir morros, desfazer um cruzamento, o ganho com quatro ligações e os depósitos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const br = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
  const ALTURAS = [1, 3, 5, 4, 2, 6, 9, 7];
  const L = { "0": [40, 35], A: [240, 165], B: [290, 100], C: [240, 35], D: [40, 165] };
  const dist = (a, b) => Math.hypot(L[a][0] - L[b][0], L[a][1] - L[b][1]) / 10;
  const volta = (r) => r.map((x, i) => [x, r[(i + 1) % r.length]]);
  const tamanho = (r) => volta(r).reduce((s, [a, b]) => s + dist(a, b), 0);
  const FIXO = 15;
  const LEVAR = { N: [13, 11, 6, 2, 16, 5], S: [3, 1, 13, 14, 9, 17], L: [17, 13, 1, 2, 14, 6], O: [19, 1, 1, 2, 20, 20] };
  const custo = (a) => a.length * FIXO + LEVAR.N.reduce((s, _, b) => s + Math.min(...a.map((x) => LEVAR[x][b])), 0);
  return motor({
    morro: {
      titulo: "Sempre para cima",
      codigo: ["olhe os dois lados", "algum é mais alto? vá", "nenhum? pare"],
      rodar(foto) {
        const ver = (linha, texto, i, fim) => foto(linha, texto, [{ nome: "Alturas", itens: ALTURAS.map((h, k) => item(h, k === i ? (fim ? "parou" : "aqui") : "", k === i ? (fim ? (h === 9 ? "pronto" : "marcado") : "atual") : "")) }], [conta("Altura", ALTURAS[i])]);
        ver(undefined, "Há neblina: só dá para ver os vizinhos. Aonde se chega saindo da ponta?", 0);
        ver(1, "O vizinho tem 3. Suba.", 1);
        ver(1, "O próximo tem 5.", 2);
        ver(2, "Dos lados, 3 e 4. Parou, longe do pico.", 2, true);
        ver(undefined, "Agora, saindo do vale.", 4);
        ver(1, "Os vizinhos têm 4 e 6. Vá ao 6.", 5);
        ver(2, "Chegou ao 9. O método foi o mesmo; o começo, outro.", 6, true);
      },
    },
    cruzamento: {
      titulo: "Inverter um trecho",
      codigo: ["ache um trecho", "leia-o ao contrário", "ficou menor? aceite"],
      rodar(foto) {
        const antes = ["0", "A", "B", "C", "D"], depois = ["0", "C", "B", "A", "D"];
        const ver = (linha, texto, r, trecho) => foto(linha, texto, [{ nome: "A rota", itens: r.map((x, i) => item(x, "", trecho && i > 0 && i < 4 ? "atual" : "")) }], [conta("Tamanho", br(tamanho(r)))], mapa(L, volta(r), 200, {}, () => "usada"));
        ver(undefined, "Esta rota cruza o próprio caminho. Que trecho virar?", antes);
        ver(0, "O trecho A, B, C está entre as duas ligações que se cruzam.", antes, true);
        ver(1, "Virado, ele fica C, B, A. O miolo é o mesmo.", depois, true);
        ver(2, "O cruzamento sumiu, e a rota encurtou.", depois);
      },
    },
    ganho: {
      titulo: "Só quatro ligações",
      codigo: ["some as duas que saem", "some as duas que entram", "ganho = saem − entram"],
      rodar(foto) {
        const saem = [["0", "A"], ["C", "D"]], entram = [["0", "C"], ["A", "D"]];
        const soma = (l) => l.reduce((s, [a, b]) => s + dist(a, b), 0);
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Saem", itens: saem.map(([a, b]) => item(`${a}–${b}`, n > 0 ? br(dist(a, b)) : "?", n === 1 ? "atual" : "")) }, { nome: "Entram", itens: entram.map(([a, b]) => item(`${a}–${b}`, n > 1 ? br(dist(a, b)) : "?", n === 2 ? "atual" : "")) }], [conta("Ganho", n > 2 ? br(soma(saem) - soma(entram)) : "…")]);
        ver(undefined, "Para saber se virar A, B, C ajuda, é preciso somar a rota toda?", 0);
        ver(0, "Duas ligações somem: a que entra no trecho e a que sai dele.", 1);
        ver(1, "Duas aparecem no lugar delas.", 2);
        ver(2, "O resto não mudou. Com mil pontos, ainda são quatro contas.", 3);
      },
    },
    depositos: {
      titulo: "Onde abrir",
      codigo: ["abrir um ajuda?", "fechar um ajuda?", "trocar um por outro ajuda?"],
      rodar(foto) {
        const ver = (linha, texto, abertos, novo, valor = custo(abertos), preso = false) => foto(linha, texto, [{ nome: "Lugares", itens: Object.keys(LEVAR).map((x) => item(x, abertos.includes(x) ? "aberto" : "fechado", preso && abertos.includes(x) ? "marcado" : x === novo ? "atual" : abertos.includes(x) ? "" : "nada")) }], [conta("Custo por mês", valor)]);
        ver(undefined, "Cada depósito custa 15, mais o transporte até seis bairros. Quais abrir?", [], "", "…");
        ver(0, "N e L empatam em 68. Fica o N, só por vir antes.", ["N"], "N");
        ver(0, "Com o S também, cai para 56.", ["N", "S"], "S");
        ver(1, "Abrir ou fechar qualquer outro piora. A busca parou.", ["N", "S"], "", undefined, true);
        ver(2, "Trocar o N pelo L faz os dois de uma vez.", ["S", "L"], "L");
      },
    },
  });
})();
