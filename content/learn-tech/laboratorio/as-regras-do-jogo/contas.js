// O retângulo que cresce, as engrenagens, os pares e a derivada conferida. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 2) => (n || 0).toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
  return motor({
    tiras: {
      titulo: "O produto tem duas tiras",
      codigo: ["u e v crescem um pouco", "tira de cima: u' · v", "tira do lado: u · v'", "o cantinho some"],
      rodar(foto) {
        const ver = (linha, texto, h, n) => foto(linha, texto, [{ nome: `Lado 3, que cresce ${br(h, 3)}`, itens: [item("tira 1", n > 0 ? br(3 * h, 6) : "?", n === 1 ? "atual" : ""), item("tira 2", n > 1 ? br(3 * h, 6) : "?", n === 2 ? "atual" : ""), item("canto", n > 2 ? br(h * h, 6) : "?", n === 3 ? "atual" : "")] }], [conta("Crescimento ÷ aumento", n > 2 ? br((6 * h + h * h) / h, 4) : "…")]);
        ver(0, "Um quadrado de lado 3 cresce 0,1 nos dois lados. Quanto cresce a área?", 0.1, 0);
        ver(1, "Uma tira em cima: 0,1 vezes 3.", 0.1, 1);
        ver(2, "Outra do lado: 3 vezes 0,1.", 0.1, 2);
        ver(3, "E o canto, bem menor: 0,1 vezes 0,1.", 0.1, 3);
        ver(3, "Com um aumento de 0,001, o canto quase some. Sobram as duas tiras: 3 + 3 = 6.", 0.001, 3);
      },
    },
    engrenagens: {
      titulo: "Taxas em série",
      codigo: ["pedal → engrenagem: × 3", "engrenagem → roda: × 2", "pedal → roda: multiplique"],
      rodar(foto) {
        const ver = (linha, texto, p, n) => foto(linha, texto, [{ nome: "Voltas", itens: [item("pedal", p, n === 0 ? "atual" : ""), item("engrenagem", n > 0 ? 3 * p : "?", n === 1 ? "atual" : ""), item("roda", n > 1 ? 6 * p : "?", n === 2 ? "atual" : "")] }], [conta("Voltas da roda por pedalada", n > 1 ? 6 : "…")]);
        ver(undefined, "O pedal dá uma volta. Quantas voltas dá a roda?", 1, 0);
        ver(0, "A engrenagem gira 3 vezes para cada volta do pedal.", 1, 1);
        ver(1, "A roda gira 2 vezes para cada volta da engrenagem. São 6.", 1, 2);
        ver(2, "Com 5 pedaladas, 30 voltas. A taxa é a mesma: 3 × 2. É a regra da cadeia.", 5, 2);
      },
    },
    pares: {
      titulo: "O número e a sua inclinação",
      codigo: ["x = (1, 1)", "3x²: regra do produto", "+ 1: a inclinação não muda", "elevado a 4: cadeia"],
      rodar(foto) {
        const P = [["x", 1, 1], ["3x²", 3, 6], ["3x² + 1", 4, 6], ["(3x² + 1)⁴", 256, 1536]];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Valor e inclinação, com x em 1", itens: P.map(([nome, v, d], i) => item(nome, i < n ? `${v} e ${br(d)}` : "?", i === n - 1 ? "atual" : "")) }], [conta("Derivada em 1", n > 3 ? "1.536" : "…")]);
        ver(undefined, "Dá para achar uma derivada sem escrever a fórmula dela?", 0);
        ver(0, "Cada número anda com a sua inclinação. A de x é 1.", 1);
        ver(1, "Com x em 1, 3x² vale 3 e cresce 6.", 2);
        ver(2, "Somar 1 muda o valor, e não a inclinação.", 3);
        ver(3, "Por fora, 4 vezes 4³, que é 256. Vezes os 6 de dentro: 1.536.", 4);
      },
    },
    conferir: {
      titulo: "Conferir por número",
      codigo: ["conta: sen(x⁴), em 1", "(f(1,001) − f(1)) ÷ 0,001", "compare com a fórmula"],
      rodar(foto) {
        const f = (x) => Math.sin(x ** 4), medida = (f(1.001) - f(1)) / 0.001;
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "As duas respostas, em 1", itens: [item("cos(x⁴)", n > 1 ? br(Math.cos(1)) : "?", n > 2 ? "marcado" : ""), item("4x³ · cos(x⁴)", n > 1 ? br(4 * Math.cos(1)) : "?", n > 2 ? "pronto" : "")] }], [conta("Pela aproximação", n > 0 ? br(medida) : "…")]);
        ver(0, "Duas pessoas derivaram sen(x⁴) e discordam. Quem acertou?", 0);
        ver(1, "Sem fórmula: ande um milésimo e divida. Dá 2,16.", 1);
        ver(2, "Agora ponha 1 nas duas respostas.", 2);
        ver(2, "Só uma combina. Na outra, faltou a derivada de dentro.", 3);
      },
    },
  });
})();
