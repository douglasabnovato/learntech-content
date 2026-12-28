// Um clique pelas três camadas, o dia do vencimento, a regra que mudou e o teste calado. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const DIA = 86400000;
  const br = (d) => new Date(d).toISOString().slice(0, 10).split("-").reverse().join("/");
  return motor({
    camadas: {
      titulo: "Um clique, três camadas",
      codigo: ["a tela pega o que foi digitado", "as regras conferem e fazem a conta", "os dados gravam", "a tela mostra"],
      rodar(foto) {
        const ver = (linha, texto, onde, leva, estado = "") => foto(linha, texto, [{ nome: "As camadas", itens: ["tela", "regras", "dados"].map((n) => item(n, "", n === onde ? "atual" : "")) }, { nome: "O que passa", itens: [item(leva, "", estado)] }], []);
        ver(0, "A Dona Célia aperta Emprestar. A tela não decide nada: só leva os textos e o dia de hoje.", "tela", "“ Iracema ”, “Beto”, 01/05");
        ver(1, "As regras limpam e conferem se falta algo. Com 14 dias, vence em 15/05.", "regras", "Iracema, Beto, saiu 01/05");
        ver(2, "Só os dados conhecem o SQL. Gravam e respondem.", "dados", "gravado");
        ver(3, "A tela escreve a resposta. Ela não sabe que existe um banco.", "tela", "Volta até 15/05/2026.");
        ver(2, "Outra pessoa pede o mesmo livro. O banco recusa a linha.", "dados", "recusado", "marcado");
        ver(1, "As regras traduzem a recusa numa frase para gente.", "regras", "“Iracema” já está emprestado.");
        ver(3, "A tela mostra a frase e não limpa os campos: a pessoa corrige só o que precisa.", "tela", "“Iracema” já está emprestado.");
      },
    },
    vence: {
      titulo: "No dia do vencimento",
      codigo: ["vence = saiu + 14 dias", "atraso = hoje − vence", "menor que zero vira zero"],
      rodar(foto) {
        const SAIU = Date.UTC(2026, 4, 1);
        const VENCE = SAIU + 14 * DIA;
        const ver = (linha, texto, hoje) => {
          const conta_ = hoje === null ? null : (Date.UTC(2026, 4, hoje) - VENCE) / DIA;
          foto(linha, texto, [{ nome: "As datas", itens: [item("saiu", br(SAIU)), item("vence", br(VENCE), linha === 0 ? "atual" : ""), ...(hoje === null ? [] : [item("hoje", br(Date.UTC(2026, 4, hoje)), "atual")])] }], [conta("Hoje − vence", conta_ === null ? "?" : String(conta_).replace("-", "−")), conta("Dias de atraso", conta_ === null ? "?" : Math.max(0, conta_))]);
        };
        ver(0, "Iracema saiu em 1º de maio, com prazo de 14 dias.", null);
        ver(2, "Dia 10: a conta dá menos cinco. Não existe atraso negativo, então é zero.", 10);
        ver(1, "Dia 15, o do vencimento: zero. Ainda está no prazo.", 15);
        ver(1, "Dia 16: um dia de atraso. A beirada é o lugar em que mais se erra.", 16);
        ver(1, "Dia 18: três. O dia de hoje entra como parâmetro, e o teste não precisa esperar.", 18);
      },
    },
    mudou: {
      titulo: "A regra que mudou",
      codigo: ["PRAZO = 14 dias", "PRAZO = 21 dias", "o teste diz o que mudou"],
      rodar(foto) {
        const ver = (linha, texto, nome, lugares, total, estado) => foto(linha, texto, [{ nome, itens: lugares.map(([n, d]) => item(n, `${d} dias`, d === 21 ? "atual" : estado)) }], [conta("Lugares com o prazo", total)]);
        const SOLTOS = ["botão Emprestar", "lista", "aviso"];
        ver(0, "Um programa sem camadas: o número 14 foi escrito em três lugares da tela.", "Onde está o prazo", SOLTOS.map((n) => [n, 14]), 3, "");
        ver(1, "“Agora são 21 dias.” Mudaram dois, e esqueceram o aviso. A tela diz duas coisas ao mesmo tempo.", "Onde está o prazo", SOLTOS.map((n, i) => [n, i < 2 ? 21 : 14]), 3, "marcado");
        ver(0, "Com as camadas, o prazo mora nas regras, num lugar só. A tela pergunta.", "Onde está o prazo", [["PRAZO, nas regras", 14]], 1, "");
        ver(1, "Muda-se uma linha. Ela vale também para os livros que já saíram: combine isso com as pessoas.", "Onde está o prazo", [["PRAZO, nas regras", 21]], 1, "");
        ver(2, "O teste antigo esperava 15/05 e reclama: agora vence em 22/05. Confira a regra e atualize o teste.", "Onde está o prazo", [["PRAZO, nas regras", 21]], 1, "");
      },
    },
    calado: {
      titulo: "O teste que fica calado",
      codigo: ["tenta emprestar de novo", "print('passou, e não devia')", "se veio o erro, mostra a frase"],
      rodar(foto) {
        const ver = (linha, texto, programa, aviso, saida, estado = "") => foto(linha, texto, [{ nome: "O caso", itens: [item("programa", programa), item("linha do aviso", aviso)] }, { nome: "O teste mostra", itens: [item(saida, "", estado)] }], []);
        ver(0, "O livro já está fora. Emprestar de novo tem de dar erro. O teste confere isso.", "certo", "tem", "?");
        ver(2, "Com o programa certo, vem o erro, e a frase aparece.", "certo", "tem", "já está emprestado", "pronto");
        ver(1, "Alguém estraga a regra. O erro não vem, e a linha do aviso denuncia.", "com defeito", "tem", "passou, e não devia", "pronto");
        ver(0, "Sem essa linha, o mesmo defeito não mostra nada.", "com defeito", "não tem", "nada", "marcado");
        ver(0, "Um teste calado parece um teste que passou. Faça-o falar quando nada acontece.", "com defeito", "não tem", "nada", "marcado");
      },
    },
  });
})();
