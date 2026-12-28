// O portão de um botão, o botão segurado e o sinal com ruído. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ESTADOS = ["fechada", "abrindo", "aberta", "fechando"];
  const REGRA = {
    fechada: { B: "abrindo", F: "fechada" },
    abrindo: { B: "fechando", F: "aberta" },
    aberta: { B: "fechando", F: "aberta" },
    fechando: { B: "abrindo", F: "fechada" },
  };
  // Chegar ao fim ganha do botão, quando os dois vêm juntos no movimento.
  const proximo = (estado, b, f) => (f && estado.endsWith("ndo") ? REGRA[estado].F : b ? REGRA[estado].B : estado);
  const MOTOR = { abrindo: "sobe", fechando: "desce" };
  const portao = (estado, antes) => ({ nome: "Onde o portão está", itens: ESTADOS.map((e) => item(e, e === estado ? "agora" : e === antes ? "antes" : "", e === estado ? "atual" : e === antes ? "marcado" : "")) });
  const SINAL = [1, 2.6, 2.4, 3.1, 2.8, 2.3, 2.6, 1.9, 2.2];
  const v = (x) => x.toFixed(1).replace(".", ",");
  return motor({
    caminho: {
      titulo: "Um botão, quatro respostas",
      codigo: ["veja em que estado está", "B: o botão foi apertado agora", "F: chegou ao fim do caminho", "vá para o estado da tabela"],
      rodar(foto) {
        let estado = "fechada";
        const ver = (linha, texto, sinal, antes) => foto(linha, texto, [{ nome: "O que aconteceu", itens: [item(sinal)] }, portao(estado, antes)], [conta("Motor", MOTOR[estado] ?? "parado")]);
        ver(0, "O portão está fechado, e ninguém mexe.", "nada");
        for (const [b, f, texto] of [
          [1, 0, "Apertou: começa a abrir."],
          [0, 1, "Chegou lá em cima: aberta, e o motor para."],
          [1, 0, "O mesmo botão, e agora ele fecha."],
          [1, 0, "Apertou no meio do caminho: volta a abrir."],
          [1, 1, "Chegou e apertaram, juntos. A regra decide: chegar ganha. Fica aberta."],
        ]) {
          const antes = estado;
          estado = proximo(estado, b, f);
          ver(f ? 2 : 1, texto, b && f ? "B e F" : b ? "B" : "F", antes === estado ? null : antes);
        }
      },
    },
    segurado: {
      titulo: "O dedo que não soltou",
      codigo: ["errado: B é o botão em 1", "certo: em 1 agora e em 0 antes"],
      rodar(foto) {
        const DEDO = [0, 1, 1, 1, 0];
        let [torto, certo, antes] = ["fechada", "fechada", 0];
        const frases = ["Ninguém aperta. Os dois portões estão fechados.", "O dedo aperta. Os dois começam a abrir.", "O dedo continua lá. O portão errado muda de ideia: fecha.", "Ainda apertado: ele abre de novo. O certo segue abrindo.", "Soltou. Um aperto só, e o errado mudou três vezes."];
        const trocas = [0, 0];
        DEDO.forEach((d, i) => {
          const [t, c] = [torto, certo];
          torto = proximo(torto, d, 0);
          certo = proximo(certo, d && !antes, 0);
          antes = d;
          trocas[0] += t !== torto;
          trocas[1] += c !== certo;
          foto(i > 1 && i < 4 ? 0 : 1, frases[i], [{ nome: "O botão", itens: [item(d, d ? "apertado" : "solto", d ? "atual" : "")] }, { nome: "Os dois portões", itens: [item(torto, "o errado", t !== torto ? "marcado" : ""), item(certo, "o certo", c !== certo ? "atual" : "")] }], [conta("Mudanças do errado", trocas[0]), conta("Mudanças do certo", trocas[1])]);
        });
      },
    },
    ruido: {
      titulo: "Uma marca ou duas",
      codigo: ["uma marca: ligado de 2,5 para cima", "duas: liga ao chegar a 3", "duas: desliga ao cair a 2", "no meio: fica como estava"],
      rodar(foto) {
        let [uma, duas] = [0, 0];
        const ligou = [0, 0];
        const lidos = [];
        const frases = { 0: "O sinal está em 1,0. Tudo desligado.", 1: "2,6: passou de 2,5, e a marca única liga. As duas marcas esperam.", 2: "2,4: a marca única desliga. Era só ruído.", 3: "3,1: agora sim, as duas marcas ligam.", 5: "2,3: a marca única desliga outra vez. As duas ficam: ainda não caiu a 2.", 6: "2,6: a marca única liga pela terceira vez.", 7: "1,9: caiu abaixo de 2, e as duas marcas desligam.", 8: "Um aperto de verdade. A marca única contou três, e as duas contaram um." };
        SINAL.forEach((x, i) => {
          const [a, b] = [uma, duas];
          uma = +(x >= 2.5);
          duas = x >= 3 ? 1 : x <= 2 ? 0 : duas;
          ligou[0] += uma && !a;
          ligou[1] += duas && !b;
          lidos.push(x);
          if (!(i in frases)) return;
          foto(duas !== b ? (duas ? 1 : 2) : uma !== a ? 0 : i ? 3 : 0, frases[i], [{ nome: "O sinal, em volts", itens: lidos.map((s, k) => item(v(s), "", k === i ? "atual" : "")) }, { nome: "Quem está ligado", itens: [item(uma, "uma marca", uma !== a ? "marcado" : ""), item(duas, "duas marcas", duas !== b ? "atual" : "")] }], [conta("Apertos, com uma marca", ligou[0]), conta("Apertos, com duas", ligou[1])]);
        });
      },
    },
  });
})();
