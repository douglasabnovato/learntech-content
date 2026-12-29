// Quem tem os dados, quem cobra e quantos cada classe precisa conhecer. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    dono: {
      titulo: "Quem calcula o atraso?",
      codigo: ["liste os dados que a conta pede", "pergunte a cada classe: o que você tem?", "a tarefa fica com quem tem mais"],
      rodar(foto) {
        const PRECISA = ["quando vence", "tolerância", "hoje"];
        const TEM = { tela: ["hoje"], livro: [], empréstimo: ["quando vence", "tolerância"] };
        const vistas = [];
        const ver = (linha, texto, quem) => foto(linha, texto, [
          { nome: "A conta pede", itens: PRECISA.map((d) => item(d, "", quem && TEM[quem].includes(d) ? "atual" : "")) },
          { nome: "Quem já tem", itens: Object.keys(TEM).map((c) => item(c, vistas.includes(c) ? `${TEM[c].length} de 3` : "?", linha === 2 && c === "empréstimo" ? "pronto" : c === quem ? "atual" : "")) },
        ], [conta("Candidato", linha === 2 ? "empréstimo" : vistas.includes("empréstimo") ? "empréstimo?" : "–")]);
        ver(0, "Calcular o atraso pede três dados. Quem já tem a maior parte?", "");
        for (const [c, texto] of [["tela", "A tela só sabe que dia é hoje. Foi onde o Davi pôs a conta, por estar na frente."], ["livro", "O livro tem a lista dos empréstimos, e não os dados de cada um."], ["empréstimo", "O empréstimo sabe quando vence e a tolerância. Falta só o dia de hoje."]]) { vistas.push(c); ver(1, texto, c); }
        ver(2, "A conta fica no empréstimo, uma vez só. A tela e o recado perguntam a ele.", "");
      },
    },
    cobrar: {
      titulo: "Dia de cobrar",
      codigo: ["recepção: recebe “cobrar”", "livro: quais estão atrasados?", "empréstimo: hoje − vencimento − tolerância", "recepção: mande um recado para cada"],
      rodar(foto) {
        const TOLERANCIA = 1, LISTA = [["urso", "Bia", 8], ["pipa", "Rui", 12]];
        const atraso = (vence, hoje) => Math.max(0, hoje - vence - TOLERANCIA);
        const ver = (linha, texto, hoje, estado) => {
          const n = LISTA.filter(([, , v]) => atraso(v, hoje) > 0).length;
          foto(linha, texto, [{ nome: "Os empréstimos", itens: LISTA.map(([b, , v]) => item(b, linha >= 2 ? `atraso: ${atraso(v, hoje)}` : `vence no dia ${v}`, linha >= 2 && atraso(v, hoje) > 0 ? "marcado" : estado)) }], [conta("Hoje", `dia ${hoje}`), conta("Recados", linha === 3 ? n : "…")]);
        };
        ver(0, "A recepção recebe o pedido e não calcula nada. Ela coordena.", 9, "");
        ver(1, "O livro passa pelos dois e pergunta a cada um.", 9, "atual");
        ver(2, "Urso: 9 − 8 − 1 = 0. Venceu ontem, e a tolerância cobre.", 9, "");
        ver(3, "Dia 9: nenhum recado.", 9, "");
        ver(2, "Dia 10. Urso: 10 − 8 − 1 = 1 dia além da tolerância.", 10, "");
        ver(3, "Um recado, para a Bia. O Rui ainda está no prazo.", 10, "");
        ver(3, "Dia 14. Urso com 5 dias, pipa com 1. São dois recados.", 14, "");
      },
    },
    conhece: {
      titulo: "Quem precisa conhecer?",
      codigo: ["o empréstimo faz a conta dele", "e se ele mandasse o recado?", "e se ele se gravasse no banco?", "invente uma classe para cada tarefa"],
      rodar(foto) {
        const ver = (linha, texto, conhece, outras, faz) => foto(linha, texto, [
          { nome: "O empréstimo conhece", itens: conhece.length ? conhece.map((c) => item(c, "", "marcado")) : [item("ninguém novo", "", "pronto")] },
          { nome: "Outras classes", itens: outras.length ? outras.map(([n, d]) => item(n, d, "atual")) : [item("nenhuma ainda")] },
        ], [conta("Peças novas que ele conhece", conhece.length), conta("O que ele faz", faz)]);
        ver(0, "A conta usa dados que ele já tem. Não precisa de ninguém novo.", [], [], "calcula o atraso");
        ver(1, "Teria de conhecer telefone e mensagem. Trocar a operadora mexeria nele.", ["telefone", "mensagem"], [], "calcula e avisa");
        ver(2, "Ele tem todos os dados para se gravar. Mas passaria a conhecer o banco também.", ["telefone", "mensagem", "banco"], [], "calcula, avisa e grava");
        ver(3, "Duas classes só para isso. O empréstimo volta a ter um assunto.", [], [["Recados", "avisa"], ["GuardaEmprestimos", "grava"]], "calcula o atraso");
      },
    },
  });
})();
