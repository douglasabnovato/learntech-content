// O portão dentro de uma tabela de 16 lugares, a troca simultânea e a trava sem querer. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // 00 fechada, 01 abrindo, 11 aberta, 10 fechando.
  const proximo = (e, b, f) => [b ? 1 : 0, f ? 3 : b ? 2 : 1, f ? 0 : b ? 1 : 2, b ? 2 : 3][e];
  const NOMES = ["fechada", "abrindo", "fechando", "aberta"];
  const tabela = (bit) => Array.from({ length: 16 }, (_, n) => (proximo(n >> 2, (n >> 1) & 1, n & 1) >> bit) & 1);
  const [Q, P] = [tabela(0), tabela(1)];
  const hexa = (t) => t.reduce((s, b, i) => s + b * 2 ** i, 0).toString(16).toUpperCase().padStart(4, "0");
  const lugares = (t, qual) => t.map((b, i) => item(b, `lugar ${i}`, i === qual ? "atual" : ""));
  return motor({
    portao: {
      titulo: "O portão numa tabela",
      codigo: ["junte P, Q, B e F num endereço", "leia o bit desse lugar", "a resposta é o próximo P"],
      rodar(foto) {
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Endereço", itens: ["P", "Q", "B", "F"].map((l, i) => item(l, n === null ? "?" : (n >> (3 - i)) & 1, n === null ? "" : "atual")) }, { nome: "A memória do próximo P", itens: lugares(P, n) }], [conta("Lugar", n ?? "…"), conta("Próximo P", n === null ? "…" : P[n]), conta("Próximo estado", n === null ? "…" : NOMES[2 * P[n] + Q[n]])]);
        ver(0, "Dezesseis lugares, com um bit em cada. Não há porta nenhuma: só respostas guardadas.", null);
        ver(1, "Fechada (00), e apertaram: endereço 0010, lugar 2. P continua 0: abrindo é 01.", 2);
        ver(1, "Abrindo (01), e chegou ao fim: 0101, lugar 5. P vira 1: aberta.", 5);
        ver(1, "Abrindo, e apertaram: 0110, lugar 6. P vira 1: fechando.", 6);
        ver(2, "Fechando (10), e chegou: 1001, lugar 9. P volta a 0: fechada.", 9);
      },
    },
    numero: {
      titulo: "Dezesseis bits, quatro letras",
      codigo: ["ponha o lugar 15 à esquerda", "leia de quatro em quatro", "escreva cada grupo em hexadecimal"],
      rodar(foto) {
        const doMaior = P.map((b, i) => [b, i]).reverse();
        const ver = (linha, texto, grupo) => foto(linha, texto, [{ nome: "Do lugar 15 ao 0", itens: doMaior.map(([b, i]) => item(b, i, grupo !== null && i >> 2 === grupo ? "atual" : "")) }], [conta("Escrito até aqui", grupo === null ? "…" : hexa(P).slice(0, 4 - grupo)), conta("Vale, em 4 bits", grupo === null ? "…" : parseInt(hexa(P)[3 - grupo], 16))]);
        ver(0, "A mesma tabela, agora do lugar 15 para o 0.", null);
        ver(1, "Lugares 15 a 12: 1111. Vale 15, que se escreve F.", 3);
        ver(1, "Lugares 11 a 8: 0001. Vale 1.", 2);
        ver(1, "Lugares 7 a 4: 1110. Vale 14, que se escreve E.", 1);
        ver(2, "Os últimos valem 0. O circuito inteiro do próximo P cabe em F1E0.", 0);
      },
    },
    troca: {
      titulo: "Trocar a e b",
      codigo: ["a <= b; b <= a;  (juntos)", "a = b; b = a;  (em ordem)"],
      rodar(foto) {
        const ver = (linha, texto, a, b, quem) => foto(linha, texto, [{ nome: "Registradores", itens: [item("a", a, quem.includes("a") ? "atual" : ""), item("b", b, quem.includes("b") ? "atual" : "")] }], [conta("Trocou?", a === 0 && b === 1 ? "sim" : a === b ? "não: ficaram iguais" : "ainda não")]);
        let [a, b] = [1, 0];
        ver(0, "a vale 1, e b vale 0. O relógio vai subir.", a, b, []);
        [a, b] = [b, a];
        ver(0, "Com <=, os dois olham o valor de antes da subida. Trocaram.", a, b, ["a", "b"]);
        [a, b] = [1, 0];
        a = b;
        ver(1, "De novo, agora com =, em ordem. Primeiro a recebe b: vira 0, e o 1 se perdeu.", a, b, ["a"]);
        b = a;
        ver(1, "Depois, b recebe o a novo: 0. Os dois ficaram iguais.", a, b, ["b"]);
      },
    },
    trava: {
      titulo: "O caso que faltou",
      codigo: ["se x é 1, y vale 1", "se x é 0, … ninguém disse"],
      rodar(foto) {
        let y = 0;
        [["x está em 0, e y começou em 0.", 0], ["x vai a 1: y vale 1, como está escrito.", 1], ["x volta a 0. Ninguém disse quanto vale y: ele fica em 1. Nasceu uma trava.", 0]].forEach(([texto, x], i) => {
          const antes = y;
          if (x) y = 1;
          foto(x ? 0 : 1, texto, [{ nome: "Fios", itens: [item("x", x, x ? "atual" : ""), item("y", y, y !== antes ? "atual" : i > 1 ? "marcado" : "")] }], [conta("y deveria ser", x), conta("y é", y)]);
        });
      },
    },
  });
})();
