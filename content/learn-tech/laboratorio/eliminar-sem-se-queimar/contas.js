// O pivô pequeno, a troca de linhas, L e U para outro lado direito e a matriz de Cholesky. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  const linhas = (nome, m, estado = () => "") => ({ nome, itens: m.map((l, i) => item(`linha ${i + 1}`, l, estado(i))) });
  return motor({
    queima: {
      titulo: "O pivô pequeno",
      codigo: ["0,0001x + y = 1", "x + y = 2", "2ª − 10.000 × a 1ª", "com 3 algarismos", "volte à 1ª linha"],
      rodar(foto) {
        const ver = (linha, texto, segunda, y = "…", x = "…") => foto(linha, texto, [linhas("O sistema", ["0,0001x + y = 1", segunda], (i) => (i === 1 && linha > 1 && linha < 4 ? "atual" : ""))], [conta("y", y), conta("x", x)]);
        ver(undefined, "A solução é quase (1, 1). A máquina só guarda 3 algarismos.", "x + y = 2");
        ver(2, "Para sumir com o x de baixo, multiplique a primeira por 10.000 e tire.", "−9.999y = −9.998");
        ver(3, "Os dois números têm 4 algarismos. Arredondados, ficam iguais.", "−10.000y = −10.000");
        ver(3, "Então y dá 1. Está bom: o certo é quase isso.", "−10.000y = −10.000", "1");
        ver(4, "Mas 0,0001x = 1 − 1. O x dá 0, e o certo era 1.", "−10.000y = −10.000", "1", "0");
      },
    },
    troca: {
      titulo: "Troque as linhas",
      codigo: ["o maior número vai em cima", "2ª − 0,0001 × a 1ª", "com 3 algarismos", "volte à 1ª linha"],
      rodar(foto) {
        const ver = (linha, texto, primeira, segunda, y = "…", x = "…") => foto(linha, texto, [linhas("O sistema", [primeira, segunda], (i) => (linha === 0 || (i === 1 && linha < 3) ? "atual" : ""))], [conta("y", y), conta("x", x)]);
        ver(undefined, "O mesmo sistema, a mesma máquina. Só muda a ordem.", "0,0001x + y = 1", "x + y = 2");
        ver(0, "Na coluna do x, o maior é o 1. Ele vira o pivô.", "x + y = 2", "0,0001x + y = 1");
        ver(1, "Agora o multiplicador é pequeno, e não aumenta nada.", "x + y = 2", "0,9999y = 0,9998");
        ver(2, "Arredondando, a segunda linha vira y = 1.", "x + y = 2", "1y = 1", "1");
        ver(3, "E x é 2 − 1, ou 1. Certo, com os mesmos 3 algarismos.", "x + y = 2", "1y = 1", "1", "1");
      },
    },
    guardar: {
      titulo: "Guarde o trabalho",
      codigo: ["A = L × U, uma vez só", "desça: L y = b", "suba: U x = y", "chegou outro b? só repita"],
      rodar(foto) {
        const L = [[1, 0, 0], [2, 1, 0], [3, 2, 1]], U = [[2, 1, 1], [0, 3, 1], [0, 0, 3]];
        const desce = (b) => b.reduce((y, v, i) => [...y, v - y.reduce((s, q, j) => s + L[i][j] * q, 0)], []);
        const sobe = (y) => {
          const x = [0, 0, 0];
          for (let i = 2; i >= 0; i--) x[i] = (y[i] - U[i].reduce((s, q, j) => (j > i ? s + q * x[j] : s), 0)) / U[i][i];
          return x;
        };
        const texto = (m) => m.map((l) => l.map((v) => br(v)).join(" "));
        const ver = (linha, fala, b, n) => {
          const y = desce(b), x = sobe(y);
          const fila = (nome, v, k) => ({ nome, itens: v.map((q, i) => item(`${i + 1}ª`, n >= k ? br(q) : "?", n === k ? "atual" : "")) });
          foto(linha, fala, [{ nome: "Guardadas", itens: [item("L", texto(L).join("; ")), item("U", texto(U).join("; "))] }, fila("O lado direito, b", b, 0), fila("y, descendo", y, 1), fila("x, subindo", x, 2)]);
        };
        ver(0, "A eliminação já foi feita. L guarda os multiplicadores, e U, o resultado.", [4, 12, 23], 0);
        ver(1, "Desça por L: 4; depois 12 − 8; depois 23 − 12 − 8.", [4, 12, 23], 1);
        ver(2, "Suba por U, da última letra para a primeira. Deu 1, 1 e 1.", [4, 12, 23], 2);
        ver(3, "Chegou outro lado direito. L e U continuam as mesmas.", [7, 23, 48], 0);
        ver(1, "Desça de novo, sem eliminar nada.", [7, 23, 48], 1);
        ver(2, "Suba de novo: 1, 2 e 3. A parte cara foi feita uma vez só.", [7, 23, 48], 2);
      },
    },
    cholesky: {
      titulo: "Parta a simétrica ao meio",
      codigo: ["[9 3; 3 5] = G × G deitada", "raiz do 1º da diagonal", "divida o de baixo por ela", "tire o quadrado, e raiz"],
      rodar(foto) {
        const ver = (linha, texto, n, m = 0) => foto(linha, texto, [{ nome: "[9 3; 3 5]", itens: [item("raiz de 9", n > 0 ? "3" : "?", n === 1 ? "atual" : ""), item("3 ÷ 3", n > 1 ? "1" : "?", n === 2 ? "atual" : ""), item("raiz de 5 − 1", n > 2 ? "2" : "?", n === 3 ? "atual" : "")] }, { nome: "[1 2; 2 1]", itens: [item("raiz de 1", m > 0 ? "1" : "?"), item("2 ÷ 1", m > 0 ? "2" : "?"), item("raiz de 1 − 4", m > 0 ? "não há" : "?", m > 0 ? "marcado" : "")] }], [conta("G", n > 2 ? "[3 0; 1 2]" : "…")]);
        ver(0, "A matriz é igual ao seu espelho. Dá para guardar só metade.", 0);
        ver(1, "O primeiro número da diagonal é um quadrado: raiz de 9.", 1);
        ver(2, "O de baixo é 3 dividido por essa raiz.", 2);
        ver(3, "Do 5, tire 1 ao quadrado, e tome a raiz. Acabou: G está pronta.", 3);
        ver(3, "Na outra matriz, sobra −3 dentro da raiz. Ela não é positiva definida.", 3, 1);
      },
    },
  });
})();
