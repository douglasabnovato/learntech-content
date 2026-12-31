// A mesma lista de avisos, lida por quem liga, por quem coordena e por quem compra. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const LISTA = [["casa 1", "Baixo", 4], ["casa 2", "Baixo", 6], ["casa 3", "Baixo", null], ["casa 4", "Porto", 35], ["casa 5", "Porto", 45], ["casa 6", "Porto", null]];
  const det = ([, r, m]) => `${r}, ${m === null ? "não atendeu" : `${m} min`}`;
  const media = (l) => l.reduce((s, x) => s + x[2], 0) / l.length;
  const rua = (nome, extra = []) => [...LISTA, ...extra].filter((x) => x[1] === nome);
  return motor({
    falta: {
      titulo: "Para quem ligar agora?",
      codigo: ["para cada casa da lista", "atendeu? passe adiante", "não atendeu? ligar já"],
      rodar(foto) {
        const ja = [];
        const ver = (l, t, i, olha = []) => foto(l, t, [{ nome: "Os avisos", itens: LISTA.map((x, k) => item(x[0], det(x), ja.includes(x[0]) ? "marcado" : olha.includes(k) ? "atual" : k < i ? "pronto" : "")) }], [conta("Ligar já", ja.map((c) => c.slice(5)).join(" e ") || "…")]);
        ver(0, "O voluntário tem o telefone na mão. Ele precisa de uma lista, e não de um gráfico.", -1);
        ver(1, "As casas 1 e 2 atenderam. Passe adiante.", 0, [0, 1]);
        ja.push("casa 3"); ver(2, "A casa 3 não atendeu. Entra na lista.", 3);
        ver(1, "As casas 4 e 5 demoraram, mas atenderam.", 2, [3, 4]);
        ja.push("casa 6"); ver(2, "A 6 também falta. Decisão pronta: ligar para a 3 e a 6.", 6);
      },
    },
    media: {
      titulo: "Que rua foge do normal?",
      codigo: ["separe por rua", "tire quem não atendeu", "média dos minutos", "o que ficou de fora?"],
      rodar(foto) {
        const B = rua("Baixo"), P = rua("Porto"), ok = (l) => l.filter((x) => x[2] !== null);
        const ver = (l, t, a, b, f = "…", m = false) => foto(l, t, [["Rua de Baixo", B], ["Rua do Porto", P]].map(([n, x]) => ({ nome: n, itens: x.map((y) => item(y[0], y[2] === null ? "não atendeu" : `${y[2]} min`, y[2] === null ? (m ? "marcado" : "") : l === 2 ? "atual" : "")) })), [conta("Baixo e Porto", `${a} e ${b}`), conta("Fora da média", f)]);
        ver(0, "A Nair não quer casa por casa. Ela quer saber que rua demorou. Separe as duas.", "…", "…");
        ver(1, "Quem não atendeu não tem minutos para somar. Fica fora da conta.", "…", "…");
        ver(2, `Na de Baixo, (4 + 6) ÷ 2 = ${media(ok(B))}. E na do Porto?`, `${media(ok(B))} min`, "…");
        ver(2, `(35 + 45) ÷ 2 = ${media(ok(P))}. O Porto demorou oito vezes mais. Vale perguntar por quê.`, `${media(ok(B))} min`, `${media(ok(P))} min`);
        ver(3, "Cuidado: “5 minutos” parece ótimo, e uma casa em cada três nunca atendeu. Escreva isso ao lado.", `${media(ok(B))} min`, `${media(ok(P))} min`, "1 em cada rua", true);
      },
    },
    cem: {
      titulo: "Uma casa muda a média",
      codigo: ["some os minutos", "divida pelas casas que atenderam", "olhe também casa por casa"],
      rodar(foto) {
        const antes = rua("Porto").filter((x) => x[2] !== null), depois = [...antes, ["casa 6", "Porto", 100]];
        const ver = (l, t, x, r, i = -1) => foto(l, t, [{ nome: "Rua do Porto", itens: x.map((y, k) => item(y[0], `${y[2]} min`, k === i ? "atual" : "")) }], [conta("Média", r)]);
        ver(0, "Duas casas atenderam: em 35 e em 45 minutos.", antes, "40 min");
        ver(0, "A casa 6 atende, enfim, em 100 minutos. Para onde vai a média?", depois, "…", 2);
        ver(1, `(35 + 45 + 100) ÷ 3 = ${media(depois)}. Uma casa só levou a média de 40 para ${media(depois)}.`, depois, `${media(depois)} min`, 2);
        ver(2, "E nenhuma casa demorou 60 minutos. A média resume, e não descreve ninguém.", depois, `${media(depois)} min`);
      },
    },
    ese: {
      titulo: "E se comprarmos um rádio?",
      codigo: ["escreva os palpites", "calcule cada opção", "mude um palpite por vez: o que virou?"],
      rodar(foto) {
        const O = [["1 voluntário", 60 * 2], ["4 voluntários", (60 / 4) * 2], ["rádio e porta", 5 + 15]], v = [];
        const ver = (l, t, i, lista = O, lig = 2) => foto(l, t, [{ nome: "Avisar 60 casas", itens: lista.map(([x, m], k) => item(x, k < v.length ? `${m} min` : "?", k === i ? "atual" : k < v.length ? "pronto" : "")) }], [conta("Palpites", `${lig} min por ligação; 5 + 15 no rádio`)]);
        ver(0, "A associação só pode escolher um jeito. Os minutos são palpites, escritos à vista.", -1);
        v.push(1); ver(1, "Uma pessoa ligando: 60 × 2 = 120 minutos.", 0);
        v.push(1); ver(1, "Quatro pessoas dividem as casas: 15 cada uma, 30 minutos.", 1);
        v.push(1); ver(1, "Rádio nas esquinas, 5, e porta em porta, 15: 20 minutos.", 2);
        ver(2, "E se cada ligação levar 1 minuto, e não 2? Quatro pessoas gastam 15 e ganham do rádio. Meça a ligação.", 1, O.map(([x, m], k) => [x, k < 2 ? m / 2 : m]), 1);
      },
    },
  });
})();
