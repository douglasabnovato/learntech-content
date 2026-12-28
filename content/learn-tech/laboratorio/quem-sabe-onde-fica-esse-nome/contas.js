// Quem pergunta, quem guarda a resposta e por quanto tempo. Sem tela.
globalThis.Contas = (() => {
  const { numero, faixa, barra, motor } = Regua;
  const sim = (rotulo, v) => barra(rotulo, v ? 1 : 0, 1, v ? "sim" : "não");

  // A caminhada: cada servidor indica o próximo, e o último responde.
  const mundo = { raiz: ".com", ".com": "padaria", padaria: null };
  function caminhar() {
    let perguntas = 0;
    for (let servidor = "raiz"; servidor; servidor = mundo[servidor]) perguntas++;
    return perguntas;
  }
  const uma = caminhar();
  function comMemoria(pessoas) {
    let [total, guardado] = [0, false];
    for (let i = 0; i < pessoas; i++) {
      if (!guardado) total += caminhar();
      guardado = true;
    }
    return total;
  }

  const antiga = 24;
  const veAntigo = (horas, validade) => Math.max(0, 100 * (1 - horas / validade));
  const espera = (antes) => Math.max(antiga - antes, 5 / 60);

  const pistas = [
    ["A janela anônima mostra o novo", [1, 0, 0], "Era o navegador que guardava. Recarregue sem a cópia."],
    ["O celular, fora do Wi-Fi, mostra o novo", [0, 1, 0], "É o DNS da sua rede que guarda o número antigo."],
    ["O nome ainda dá o número antigo", [0, 1, 0], "Confira a validade e espere."],
    ["Número novo, página velha", [0, 0, 1], "O caminho está certo. A versão antiga está no servidor."],
  ];
  const lugares = ["Navegador", "DNS", "Servidor"];
  const gradePistas = {
    regras: lugares.map((rotulo, r) => ({ rotulo, casas: pistas.map(([, casas]) => casas[r]) })),
    separa: pistas.map(() => false),
  };

  return motor({
    perguntas: {
      titulo: "Três perguntas, e mais nada",
      controle: "Pessoas que pedem o nome",
      legenda: "Perguntas que saem para o mundo, dentro da validade. Linha cheia: sem guardar. Tracejada: guardando.",
      valores: faixa(1, 20, 1),
      inicio: 1,
      mostrar: (n) => (n === 1 ? "1 pessoa" : `${n} pessoas`),
      foto(n) {
        const g = comMemoria(n);
        return {
          texto: n === 1 ? "Raiz, servidor do .com e servidor da padaria: três perguntas." : "A primeira pessoa paga a caminhada. As outras recebem o que está guardado.",
          conta: [`sem guardar: ${n} × 3 = ${n * uma}`, `guardando: ${g}`],
          barras: [barra("Sem guardar", n * uma, 60, String(n * uma)), barra("Guardando", g, 60, String(g))],
          ys: [n * uma, g],
          degraus: true,
        };
      },
    },
    cidade: {
      titulo: "Quem ainda vê o antigo?",
      controle: "Horas depois da troca",
      legenda: "De cada 100 servidores próximos. Linha cheia: validade de 24 horas. Tracejada: de 1 hora.",
      valores: faixa(0, 24, 1),
      inicio: 12,
      mostrar: (h) => (h === 1 ? "1 hora" : `${h} horas`),
      foto(h) {
        const [dia, hora] = [veAntigo(h, 24), veAntigo(h, 1)];
        return {
          texto: h === 0 ? "Logo depois da troca, todos têm o antigo guardado." : h === 24 ? "A última resposta antiga venceu." : h === 12 ? "É a metade da cidade: metade das respostas ainda não venceu." : "As respostas vencem aos poucos, cada uma na sua hora.",
          conta: [`validade de 24 h: ${numero(dia)}`, `validade de 1 h: ${numero(hora)}`],
          barras: [barra("24 horas", dia, 100, numero(dia)), barra("1 hora", hora, 100, numero(hora))],
          ys: [dia, hora],
        };
      },
    },
    antes: {
      titulo: "Baixar a validade antes",
      controle: "Horas entre baixar e trocar",
      legenda: "Horas em que alguém ainda pode ver o antigo, depois da troca. A validade era de 24 horas.",
      valores: faixa(0, 30, 3),
      inicio: 0,
      mostrar: (h) => (h === 0 ? "Trocou logo em seguida" : `${h} horas`),
      foto(h) {
        const e = espera(h);
        const pronto = h >= antiga;
        return {
          texto: h === 0 ? "Não adiantou: quem já guardou usa a validade antiga." : pronto ? "A validade antiga já venceu para todos. Agora são só 5 minutos." : "Ainda há respostas guardadas com o prazo antigo.",
          conta: [pronto ? "nova validade: 5 minutos" : `24 − ${h} = ${antiga - h} horas`],
          barras: [barra("Horas", e, antiga, pronto ? "0,1" : String(antiga - h))],
          ys: [e],
        };
      },
    },
    lugar: {
      titulo: "Quem guarda o antigo?",
      controle: "O que você descobriu",
      legenda: "1 marca onde está a cópia antiga. Faça os testes na ordem da régua.",
      valores: faixa(0, pistas.length - 1, 1),
      inicio: 0,
      mostrar: (i) => pistas[i][0],
      foto(i) {
        const [, casas, texto] = pistas[i];
        return {
          texto,
          conta: [`procure: ${lugares[casas.indexOf(1)]}`],
          barras: lugares.map((l, r) => sim(l, casas[r])),
          grade: gradePistas,
        };
      },
    },
  });
})();
