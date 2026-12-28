// A mensagem que apaga tudo, o clique sem resposta, a pergunta repetida e uma tela ou cinco. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    erro: {
      titulo: "Erro 12",
      codigo: ["a pessoa preenche", "a data está incompleta", "diz o que houve e o que fazer", "guarda o que estava certo"],
      rodar(foto) {
        const CAMPOS = [["cartão", "898 0012"], ["com quem", "clínico"], ["data", "5/3"], ["telefone", "3333-0101"]];
        const ver = (linha, texto, aviso, cheios, estado) => foto(linha, texto, [{ nome: "Os campos", itens: CAMPOS.map(([n, v], i) => item(n, cheios ? v : "vazio", estado(i))) }, { nome: "A mensagem", itens: aviso ? [item(aviso)] : [] }], [conta("Campos para digitar de novo", linha === 0 ? 0 : cheios ? 1 : 4)]);
        ver(0, "Quatro campos preenchidos. A pessoa escreve a data como fala: 5 do 3.", "", true, () => "");
        ver(1, "A tela antiga diz “Erro 12” e apaga tudo. São quatro campos de novo, sem saber por quê.", "Erro 12", false, () => "marcado");
        ver(2, "Critério 14, mensagem: ela diz o que falta. Mas ainda é preciso digitar os quatro de novo.", "Falta o ano: 5 3 2027", false, () => "marcado");
        ver(3, "Critério 15, correção: agora os outros três continuam lá. Só a data se refaz.", "Falta o ano: 5 3 2027", true, (i) => (i === 2 ? "marcado" : "pronto"));
      },
    },
    clique: {
      titulo: "O clique sem resposta",
      codigo: ["a pessoa aperta Marcar", "o servidor leva 6 segundos", "nada muda: ela aperta de novo", "a tela responde na hora"],
      rodar(foto) {
        const ver = (linha, texto, botao, estado, marcadas) => foto(linha, texto, [{ nome: "O botão", itens: [item(botao, "", estado)] }, { nome: "Consultas marcadas", itens: Array.from({ length: marcadas }, (_, i) => item(`terça, ${9 + i}h`, "", marcadas > 1 ? "marcado" : "pronto")) }], [conta("Vagas ocupadas", marcadas)]);
        ver(0, "A pessoa aperta o botão uma vez.", "Marcar", "atual", 0);
        ver(1, "Passam seis segundos, e a tela continua igual. Funcionou ou não?", "Marcar", "", 0);
        ver(2, "Ela aperta outra vez. Chegam dois pedidos, e duas vagas somem para uma pessoa só.", "Marcar", "marcado", 2);
        ver(3, "Critério 4, retorno imediato: o botão muda na hora e não aceita o segundo toque.", "Marcando…", "atual", 0);
        ver(3, "Uma vaga, e a pessoa sabe. O servidor também deve recusar pedido repetido.", "Marcada", "pronto", 1);
      },
    },
    certeza: {
      titulo: "Tem certeza?",
      codigo: ["a pergunta aparece sempre", "a mão aprende a responder", "a pergunta importante passa batida", "só o que não tem volta pergunta"],
      rodar(foto) {
        const ACOES = ["ver horários", "mudar período", "voltar", "desmarcar"];
        const ver = (linha, texto, pergunta, estado) => foto(linha, texto, [{ nome: "O que a pessoa faz", itens: ACOES.map((a, i) => item(a, pergunta(i) ? "tem certeza?" : "faz direto", estado(i))) }], [conta("Perguntas", ACOES.filter((_, i) => pergunta(i)).length)]);
        ver(0, "Para evitar erro, puseram a pergunta em todos os botões.", () => true, () => "");
        ver(1, "Nas três primeiras não havia perigo nenhum. A pessoa responde sim sem ler.", () => true, (i) => (i < 3 ? "atual" : ""));
        ver(2, "Na quarta, ela perde a vaga. A pergunta estava lá, e já não era lida.", () => true, (i) => (i === 3 ? "marcado" : ""));
        ver(3, "Critério 13 onde precisa, e critério 7 no resto: uma pergunta, e ela volta a valer.", (i) => i === 3, (i) => (i === 3 ? "atual" : "pronto"));
      },
    },
    telas: {
      titulo: "Uma tela ou cinco?",
      codigo: ["uma pergunta por tela", "todas numa tela só"],
      rodar(foto) {
        const ver = (linha, texto, quem, vezes, telas) => foto(linha, texto, [{ nome: "Quem usa", itens: [item(quem, vezes === 1 ? "1 vez por ano" : `${vezes} vezes por dia`)] }, { nome: "As telas", itens: Array.from({ length: telas }, (_, i) => item(telas === 1 ? "tudo junto" : `${i + 1}`, telas === 1 ? "5 perguntas" : "1 pergunta", telas === 1 && vezes === 1 ? "marcado" : telas === 5 && vezes > 1 ? "marcado" : "pronto")) }], [conta("Toques em Continuar", `${vezes * telas} ${vezes === 1 ? "por ano" : "por dia"}`)]);
        ver(0, "O morador marca uma vez por ano. Cinco telas simples o levam pela mão.", "morador", 1, 5);
        ver(1, "Tudo junto, ele se perde: a densidade pesa mais que quatro toques.", "morador", 1, 1);
        ver(0, "A atendente faz isso oitenta vezes por dia. Cinco telas viram 400 toques.", "atendente", 80, 5);
        ver(1, "Tudo junto e com teclado: 80 toques. Critério 12: cada experiência, uma tela.", "atendente", 80, 1);
      },
    },
  });
})();
