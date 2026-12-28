// Desejado e relatado, estado e ordem, e a regra que não grita. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const graus = (n) => `${String(n).replace(".", ",")} graus`;
  return motor({
    sombra: {
      titulo: "O pedido e o estado",
      codigo: ["a tela escreve o desejado", "a placa pergunta: o que falta?", "aplica, dentro dos limites", "a placa escreve o relatado"],
      rodar(foto) {
        let [desejado, relatado, placa, recusado] = [null, 12, 12, false];
        const ver = (linha, texto, rede, mudou = "") => foto(linha, texto, [
          { nome: "Na plataforma", itens: [item("desejado", desejado === null ? "nenhum" : graus(desejado), mudou === "desejado" ? "atual" : ""), item("relatado", graus(relatado), mudou === "relatado" ? "atual" : "")] },
          { nome: "Na câmara", itens: [item("alvo da placa", graus(placa), mudou === "placa" ? "atual" : ""), item("rede", rede ? "ligada" : "caiu", rede ? "" : "marcado")] },
        ], [conta("A tela mostra", graus(relatado)), conta("Ao lado", desejado === null || desejado === relatado ? "nada pendente" : recusado ? `recusado: ${graus(desejado)}` : `aguardando ${graus(desejado)}`)]);
        ver(3, "A placa relatou: alvo de 12 graus. Os limites dela vão de 10 a 14.", true);
        ver(0, "A rede da câmara caiu. Ninguém percebeu.", false);
        desejado = 10; ver(0, "A Dona Celeste pede 10. A tela mostra 12 e, ao lado, o pedido que aguarda.", false, "desejado");
        desejado = 9; ver(0, "Mudou de ideia: 9.", false, "desejado");
        desejado = 10.5; ver(0, "E mudou de novo: 10,5. O pedido novo substitui o antigo.", false, "desejado");
        ver(1, "A rede voltou. A placa pergunta o que falta, e a resposta é uma só: 10,5.", true);
        placa = 10.5; ver(2, "Está dentro dos limites. A placa muda o alvo.", true, "placa");
        relatado = 10.5; ver(3, "E relata o que fez. Desejado e relatado agora são iguais.", true, "relatado");
        desejado = 2; ver(0, "Alguém pede 2 graus por engano.", true, "desejado");
        placa = 10; ver(2, "A placa tem limites próprios: vai só até 10.", true, "placa");
        relatado = 10; recusado = true; ver(3, "Relata 10, com o motivo: fora de 10 a 14. A tela diz recusado, e não aguardando.", true, "relatado");
      },
    },
    ordem: {
      titulo: "Ordem não é estado",
      codigo: ["estado: o último vale", "ordem: cada uma conta", "confere o número e a validade", "cumpre e anota"],
      rodar(foto) {
        const [fila, feitas] = [[], []];
        let alvo = "nenhum";
        const ver = (linha, texto) => {
          foto(linha, texto, [
            { nome: "Alvo pedido", itens: [item(alvo, "só o último", linha === 0 && alvo !== "nenhum" ? "atual" : "")] },
            { nome: "Fila de ordens", itens: fila.map(([n, d, e]) => item(n, d, e ?? "")) },
            { nome: "O que a placa fez", itens: feitas.map(([n, d, e]) => item(n, d, e ?? "")) },
          ], [conta("Porções liberadas", feitas.filter((f) => f[1] === "liberada").length)]);
          for (const l of [...fila, ...feitas]) l[2] = "";
        };
        ver(0, "A mesma placa cuida da câmara e do comedouro das vacas. Está sem rede, e o que chega fica esperando.");
        alvo = "10 graus"; ver(0, "Um pedido de alvo: 10 graus.");
        alvo = "11 graus"; ver(0, "Outro: 11 graus. O primeiro já não vale nada, e tudo bem. Isto é estado.");
        fila.push(["nº 1", "ontem", "atual"]); ver(1, "“Libere uma porção”, pedido de ontem, que valia por uma hora. Isto é ordem, e vai para a fila.");
        fila.push(["nº 2", "agora", "atual"], ["nº 3", "agora", "atual"]); ver(1, "Mais duas porções, de agora. São duas ordens, e não uma.");
        fila.push(["nº 3", "repetida", "marcado"]); ver(1, "A rede repetiu a de número 3.");
        fila.shift(); feitas.push(["nº 1", "vencida", "marcado"]); ver(2, "A rede voltou. A nº 1 venceu: ração de ontem não se libera hoje.");
        fila.shift(); feitas.push(["nº 2", "liberada", "atual"]); ver(3, "A nº 2 está no prazo e é nova. Libera.");
        fila.shift(); feitas.push(["nº 3", "liberada", "atual"]); ver(3, "A nº 3 também.");
        fila.shift(); feitas.push(["nº 3", "já feita", "marcado"]); ver(2, "Outra nº 3? O número já está anotado. Ignora.");
        ver(3, "Duas porções: as duas que ainda valiam. Estado se substitui. Ordem se enfileira, com número e validade.");
      },
    },
    regra: {
      titulo: "A regra que não grita",
      codigo: ["passou de 13?", "já estava quente: fica quieta", "mudou para quente: avisa", "abaixo de 12,5: avisa que passou"],
      rodar(foto) {
        const LEITURAS = [11, 12, 13.2, 13.5, 13.1, 12.9, 13.3, 12.4, 11.8];
        const curto = (n) => String(n).replace(".", ",");
        let [quente, ingenua] = [false, 0];
        const avisos = [];
        const ver = (linha, texto, i, novo = false) => foto(linha, texto, [
          { nome: "Leituras, em graus", itens: LEITURAS.map((g, k) => item(curto(g), g > 13 ? "acima" : "abaixo", k === i ? "atual" : k < i ? "pronto" : "")) },
          { nome: "Avisos na mudança", itens: avisos.map(([n, d], k) => item(n, d, novo && k === avisos.length - 1 ? "atual" : "")) },
        ], [conta("Regra ingênua", `${ingenua} ${ingenua === 1 ? "mensagem" : "mensagens"}`), conta("Aviso na mudança", `${avisos.length} ${avisos.length === 1 ? "mensagem" : "mensagens"}`)]);
        ver(0, "Nove leituras numa noite. A regra ingênua avisa em cada leitura acima de 13.", -1);
        LEITURAS.forEach((g, i) => {
          const acima = g > 13;
          if (acima) ingenua++;
          if (!quente && acima) { quente = true; avisos.push(["esquentou", graus(g)]); return ver(2, `${curto(g)}: acabou de esquentar. As duas regras avisam.`, i, true); }
          if (quente && g < 12.5) { quente = false; avisos.push(["normalizou", graus(g)]); return ver(3, `${curto(g)}: ficou abaixo de 12,5. Avisa que passou, e pronto.`, i, true); }
          if (quente && acima) return ver(1, `${curto(g)}: ainda quente. A ingênua manda outra mensagem. A outra fica quieta.`, i);
          if (quente) return ver(1, `${curto(g)}: abaixo de 13, mas ainda não de 12,5. É a folga: espera para dizer que passou.`, i);
          return ver(0, `${curto(g)}: tudo normal. Ninguém avisa.`, i);
        });
        ver(3, "Quatro mensagens contra duas. Numa noite inteira, é o que decide se alguém ainda lê.", LEITURAS.length);
      },
    },
  });
})();
