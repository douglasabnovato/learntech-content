// As cenas desta demonstração: os furos da tabela, a mudança para a frente, a auditoria e a mudança feita de memória.
globalThis.Oficina = Memoria(
  (() => {
    // Pedido, arquivos de código e teste.
    const TABELA = [
      ["R1", ["emprestimo.js", "aviso.js"], "emprestimo.test"],
      ["R2", ["multa.js"], "multa.test"],
      ["R3", ["aviso.js"], null],
      ["R4", [], null],
      ["R5", ["relatorio.js"], "relatorio.test"],
    ];
    const LINHAS = [
      "R1 → emprestimo.js, aviso.js → emprestimo.test",
      "R2 → multa.js → multa.test",
      "R3 → aviso.js → nenhum teste",
      "R4 → nenhum código → nenhum teste",
      "R5 → relatorio.js → relatorio.test",
    ];
    const juntar = (antes, novo) => (antes === "ninguém" || antes === "nada" ? novo : `${antes}, ${novo}`);

    return {
      furos: {
        titulo: "Achar os furos",
        codigo: [...LINHAS, "exportar.js está no projeto"],
        rodar(m, foto) {
          const f = m.criar("Furos", { "sem código": "ninguém", "sem teste": "ninguém", "sem motivo": "ninguém" }).campos;
          TABELA.forEach(([pedido, codigo, teste], i) => {
            m.variaveis.pedido = pedido;
            const muda = ["pedido"];
            if (!codigo.length) {
              f["sem código"] = juntar(f["sem código"], pedido);
              muda.push("1.sem código");
            }
            if (!teste) {
              f["sem teste"] = juntar(f["sem teste"], pedido);
              muda.push("1.sem teste");
            }
            const texto = !codigo.length ? "Nem código nem teste: foi esquecido ou adiado?" : teste ? "Tem código e tem teste ligado a ele." : "Tem código, e nenhum teste foi ligado a ele.";
            foto(i, texto, { muda });
          });
          f["sem motivo"] = "exportar.js";
          foto(5, "Nenhum pedido leva a este arquivo. É lixo, ou um pedido que ninguém escreveu? Pergunte.", { muda: ["1.sem motivo"] });
        },
      },
      frente: {
        titulo: "Mudar o prazo do R1",
        codigo: ["siga do pedido para a frente", LINHAS[0], "siga do arquivo para trás", LINHAS[0], LINHAS[2]],
        rodar(m, foto) {
          const v = m.variaveis;
          Object.assign(v, { mudança: "R1: de 7 para 10 dias", rever: "nada" });
          foto(0, "A pergunta é: se eu mudar o pedido, o que preciso rever?", { olha: ["mudança"] });
          const [, codigo, teste] = TABELA[0];
          for (const arquivo of codigo) {
            v.rever = juntar(v.rever, arquivo);
            foto(1, arquivo === "aviso.js" ? "O aviso também usa o prazo. Era ele que tinham esquecido." : "O arquivo de que todos se lembram.", { muda: ["rever"] });
          }
          v.rever = juntar(v.rever, teste);
          foto(1, "E o teste que confere o prazo.", { muda: ["rever"] });
          v["quem usa aviso.js"] = "ninguém";
          for (const [pedido, arquivos] of TABELA)
            if (arquivos.includes("aviso.js")) {
              v["quem usa aviso.js"] = juntar(v["quem usa aviso.js"], pedido);
              foto(pedido === "R1" ? 3 : 4, pedido === "R1" ? "Agora ao contrário: quem depende do aviso?" : "O R3 também depende dele. Mexer no aviso pode quebrar os dois.", { muda: ["quem usa aviso.js"] });
            }
        },
      },
      auditoria: {
        titulo: "O que está no ar?",
        codigo: ["para cada arquivo combinado", "compare o resumo com o do ar", "para cada arquivo no ar", "ele estava no combinado?"],
        rodar(m, foto) {
          const combinado = m.criar("Combinado", { "emprestimo.js": "a41c", "multa.js": "77e0", "aviso.js": "c318" }).campos;
          const noAr = m.criar("No ar", { "emprestimo.js": "a41c", "multa.js": "90b2", "teste-rapido.js": "5d06" }).campos;
          const r = m.criar("Resultado", { mudou: "nada", falta: "nada", sobra: "nada" }).campos;
          foto(0, "O resumo é um código curto, calculado a partir do conteúdo.", { olha: ["1", "2"] });
          for (const arquivo of Object.keys(combinado)) {
            if (!(arquivo in noAr)) {
              r.falta = arquivo;
              foto(1, "Foi combinado, e não chegou ao servidor.", { olha: [`1.${arquivo}`], muda: ["3.falta"] });
            } else if (noAr[arquivo] === combinado[arquivo]) foto(1, "Resumos iguais, conteúdos iguais.", { olha: [`1.${arquivo}`, `2.${arquivo}`] });
            else {
              r.mudou = arquivo;
              foto(1, "Alguém consertou direto no servidor. Na próxima entrega, o conserto some.", { olha: [`1.${arquivo}`, `2.${arquivo}`], muda: ["3.mudou"] });
            }
          }
          for (const arquivo of Object.keys(noAr).filter((a) => !(a in combinado))) {
            r.sobra = arquivo;
            foto(3, "Está no ar, e ninguém combinou.", { olha: [`2.${arquivo}`], muda: ["3.sobra"] });
          }
        },
      },
      memoria: {
        titulo: "Erro: mudar de memória",
        codigo: ["emprestimo.js: prazo = 10", "rode emprestimo.test", "aviso.js avisa no dia 6", "# o certo", "siga o R1 para a frente"],
        rodar(m, foto) {
          const e = m.criar("emprestimo.js", { prazo: 7 }).campos;
          const a = m.criar("aviso.js", { prazo: 7 }).campos;
          e.prazo = 10;
          foto(0, "É só trocar o limite de dias. Trocaram.", { muda: ["1.prazo"] });
          m.variaveis.teste = "passou";
          foto(1, "O teste do empréstimo confere só o empréstimo.", { muda: ["teste"], olha: ["1.prazo"] });
          m.tela.push(`Devolva amanhã, dia ${a.prazo}`);
          foto(2, "O aviso sai um dia antes do prazo que ele conhece.", { errado: ["2.prazo"], olha: ["1.prazo"], falha: "avisou no dia 6, e o prazo é no dia 10" });
          a.prazo = 10;
          foto(4, "A tabela liga o R1 aos dois arquivos. Agora eles concordam.", { muda: ["2.prazo"], olha: ["1.prazo"] });
        },
      },
    };
  })(),
);
