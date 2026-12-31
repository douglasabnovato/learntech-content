// Cada porta demora um passo: a piscada, o conserto e a soma em fila. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const proximo = (regras, f) => ({ ...f, ...Object.fromEntries(Object.entries(regras).map(([fio, regra]) => [fio, regra(f)])) });
  function assentar(regras, f) {
    for (let i = 0; i < 50; i++) f = proximo(regras, f);
    return f;
  }
  const PISCA = { "A'": (f) => 1 - f.A, AB: (f) => f.A & f.B, "A'C": (f) => f["A'"] & f.C, saída: (f) => f.AB | f["A'C"] };
  const SEGURA = { ...PISCA, BC: (f) => f.B & f.C, saída: (f) => f.AB | f["A'C"] | f.BC };

  const cair = (titulo, regras, frases) => ({
    titulo,
    codigo: ["A cai de 1 para 0; B e C ficam em 1", "cada porta responde um passo depois", "olhe a saída em todos os passos"],
    rodar(foto) {
      const zero = Object.fromEntries(Object.keys(regras).map((k) => [k, 0]));
      let f = assentar(regras, { ...zero, A: 1, B: 1, C: 1 });
      const saida = [f.saída];
      const ver = (linha, texto, antes) =>
        foto(
          linha,
          texto,
          [
            { nome: "Os fios agora", itens: ["A", ...Object.keys(regras).filter((k) => k !== "saída"), "saída"].map((k) => item(k, f[k], k === "saída" && !f[k] ? "marcado" : antes && antes[k] !== f[k] ? "atual" : "")) },
            { nome: "A saída, passo a passo", itens: saida.map((v, i) => item(v, i ? `passo ${i - 1}` : "antes", v ? "" : "marcado")) },
          ],
          [conta("Saída agora", f.saída), conta("Piscou?", saida.includes(0) ? "sim" : linha === 2 ? "não" : "ainda não")],
        );
      ver(0, frases[0]);
      let antes = f;
      f = { ...f, A: 0 };
      saida.push(f.saída);
      ver(0, frases[1], antes);
      for (let i = 2; i < frases.length; i++) {
        antes = f;
        f = proximo(regras, f);
        saida.push(f.saída);
        ver(i === frases.length - 1 ? 2 : 1, frases[i], antes);
      }
    },
  });

  // Somador em fila, de quatro casas: cinco portas por casa.
  const SOMA = {};
  for (let i = 0; i < 4; i++) {
    SOMA[`x${i}`] = (f) => f[`a${i}`] ^ f[`b${i}`];
    SOMA[`s${i}`] = (f) => f[`x${i}`] ^ f[`c${i}`];
    SOMA[`g${i}`] = (f) => f[`a${i}`] & f[`b${i}`];
    SOMA[`p${i}`] = (f) => f[`x${i}`] & f[`c${i}`];
    SOMA[`c${i + 1}`] = (f) => f[`g${i}`] | f[`p${i}`];
  }
  const total = (f) => 16 * f.c4 + 8 * f.s3 + 4 * f.s2 + 2 * f.s1 + f.s0;

  // Limites de entrada, em volts, com alimentação de 5.
  const TTL = { nome: "TTL", zero: 0.8, um: 2 };
  const CMOS = { nome: "CMOS", zero: 1.5, um: 3.5 };
  const ler = (v, { zero, um }) => (v <= zero ? "lê 0" : v >= um ? "lê 1" : "não garante");
  return motor({
    pisca: cair("A piscada", PISCA, ["A, B e C valem 1. A saída é AB + A'C, e vale 1.", "Passo 0: A cai. As portas ainda não souberam.", "Passo 1: AB já desligou. A' acabou de ligar.", "Passo 2: a saída viu AB e A'C em 0 ao mesmo tempo. Piscou!", "Passo 3: A'C chegou, e a saída volta a 1. A tabela diz 1 antes e 1 depois."]),
    conserto: cair("O grupo que sobra segura", SEGURA, ["O mesmo circuito, com mais um grupo: BC. A tabela continua igual.", "Passo 0: A cai.", "Passo 1: AB desligou. BC nem olha para A.", "Passo 2: AB e A'C estavam em 0, mas BC segurou a saída em 1.", "Passo 3: tudo assentou, e a saída nunca caiu. O grupo que sobrava serviu."]),
    soma: {
      titulo: "Quinze mais um",
      codigo: ["15 + 0 está pronto; peça 15 + 1", "cada casa espera a de baixo", "só leia depois do último passo"],
      rodar(foto) {
        const entra = (b) => Object.fromEntries([0, 1, 2, 3].flatMap((i) => [[`a${i}`, 1], [`b${i}`, (b >> i) & 1]]));
        const zero = { c0: 0, ...Object.fromEntries(Object.keys(SOMA).map((k) => [k, 0])) };
        let f = { ...assentar(SOMA, { ...zero, ...entra(0) }), ...entra(1) };
        const vistos = [];
        for (let passo = 0; passo <= 8; passo++) {
          if (passo) f = proximo(SOMA, f);
          vistos.push(total(f));
          const texto = passo === 0 ? "Você pediu 15 + 1. A saída ainda mostra a conta velha: 15." : passo === 8 ? "Passo 8: chegou o 16. Quem leu antes levou um número que ninguém pediu." : `Passo ${passo}: a saída mostra ${total(f)}. ${total(f) === vistos[passo - 1] ? "O \"vai um\" ainda está no caminho." : "Mais uma casa mudou."}`;
          foto(passo === 0 ? 0 : passo === 8 ? 2 : 1, texto, [{ nome: "O que a saída mostrou", itens: vistos.map((v, i) => item(v, `passo ${i}`, i === passo ? (v === 16 ? "pronto" : "atual") : "")) }], [conta("Saída agora", total(f)), conta("Já é a resposta?", total(f) === 16 ? "sim" : "não")]);
        }
      },
    },
    volts: {
      titulo: "O que é 1, em volts",
      codigo: ["meça a tensão do fio", "compare com os limites de quem recebe", "no meio, ninguém promete"],
      rodar(foto) {
        const ver = (linha, texto, v) => foto(linha, texto, [{ nome: "Quem recebe", itens: [TTL, CMOS].map((p) => item(p.nome, ler(v, p), ler(v, p) === "não garante" ? "marcado" : "atual")) }], [conta("Tensão", `${v.toFixed(1).replace(".", ",")} V`)]);
        ver(0, "0,3 volt está abaixo dos dois limites. As duas famílias leem 0.", 0.3);
        ver(1, "2,6 volts: a TTL aceita como 1, porque passou de 2. A CMOS só garante de 3,5 para cima.", 2.6);
        ver(2, "1,2 volt: a CMOS lê 0. Para a TTL, está no meio: pode dar qualquer coisa.", 1.2);
        ver(1, "4,8 volts: as duas leem 1. Misturar famílias pede conferir os quatro limites.", 4.8);
      },
    },
  });
})();
