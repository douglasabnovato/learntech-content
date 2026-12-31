// Deslize ou engano, quantos envios um formulário pede, as duas saídas de um erro de data e que campo atacar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const dia = (t) => { const [d, m, a] = t.split("/").map(Number); return a * 10000 + m * 100 + d; };
  return motor({
    frases: {
      titulo: "Deslize ou engano?",
      codigo: ["a pessoa sabia o certo?", "sim: deslize, a mão foi noutro", "não: engano, entendeu errado"],
      rodar(foto) {
        const CASOS = [["Apagar", "ao lado de Salvar", true, "Queria Salvar e clicou em Apagar, que fica ao lado. Sabia o certo: deslize."], ["Arquivar", "achou que apagava", false, "Achou que Arquivar apagava. A mão foi aonde ela queria: engano."], ["10/03", "queria 10/04", true, "Digitou 10/03 pensando em 10/04. Sabia a data: deslize."], ["Limpar", "achou que ordenava", false, "Achou que Limpar arrumava a lista. O nome enganou: engano."]];
        const ver = (linha, texto, ate) => { const feitos = CASOS.slice(0, ate); const quantos = (sabia) => feitos.filter((c) => c[2] === sabia).length; foto(linha, texto, [{ nome: "O que houve", itens: CASOS.map(([nome, porque, sabia], i) => item(nome, i < ate ? (sabia ? "deslize" : "engano") : porque, i === ate - 1 ? "atual" : "")) }], [conta("Deslizes", quantos(true)), conta("Enganos", quantos(false))]); };
        ver(0, "Quatro erros. Para cada um, pergunte só isto: a pessoa sabia o certo?", 0);
        CASOS.forEach((c, i) => ver(c[2] ? 1 : 2, c[3], i + 1));
      },
    },
    envios: {
      titulo: "Um erro por vez, ou todos juntos",
      codigo: ["confere o pedido", "mostra só o primeiro erro", "mostra todos os erros"],
      rodar(foto) {
        const CAMPOS = ["destino", "ida", "volta"];
        const jeito = (todos) => {
          let errados = [...CAMPOS];
          let envios = 0;
          const ver = (linha, texto, vistos = []) => foto(linha, texto, [{ nome: "Campos do pedido", itens: CAMPOS.map((c) => item(c, errados.includes(c) ? (vistos.includes(c) ? "erro à vista" : "erro escondido") : "certo", errados.includes(c) ? (vistos.includes(c) ? "marcado" : "") : "pronto")) }], [conta("Envios", envios), conta("Erros que faltam", errados.length)]);
          return { ver, envia: () => { envios++; return todos ? [...errados] : errados.slice(0, 1); }, arruma: (quais) => { errados = errados.filter((c) => !quais.includes(c)); } };
        };
        const um = jeito(false);
        um.ver(0, "Três campos com erro. A tela mostra um erro por vez. Quantos envios até dar certo?");
        for (const n of ["Primeiro", "Segundo", "Terceiro"]) {
          const vistos = um.envia();
          um.ver(1, `${n} envio: aparece só o erro em ${vistos[0]}. Ela arruma e tenta de novo.`, vistos);
          um.arruma(vistos);
        }
        um.envia();
        um.ver(0, "Quarto envio: passou. Foram três recusas para um pedido só.");
        const juntos = jeito(true);
        const vistos = juntos.envia();
        juntos.ver(2, "Agora a tela mostra todos de uma vez. Um envio, e os três erros à vista.", vistos);
        juntos.arruma(vistos);
        juntos.envia();
        juntos.ver(0, "Ela arruma os três e envia: passou no segundo.");
      },
    },
    datas: {
      titulo: "A volta antes da ida",
      codigo: ["compara a volta com a ida", "a volta está errada?", "a ida está errada?"],
      rodar(foto) {
        const ver = (linha, texto, ida, volta, mudou = "") => { const bom = dia(volta) >= dia(ida); foto(linha, texto, [{ nome: "O pedido", itens: [item("ida", ida, mudou === "ida" ? "atual" : ""), item("volta", volta, mudou === "volta" ? "atual" : "")] }], [conta("A volta é depois da ida?", bom ? "sim" : "não")]); };
        ver(0, "Ida no dia 10, volta no dia 8. A tela diz: “volta inválida”. Está certa em acusar a volta?", "10/03/2027", "08/03/2027");
        ver(1, "Pode ser: ela queria voltar no dia 18. Muda a volta, e as datas combinam.", "10/03/2027", "18/03/2027", "volta");
        ver(2, "Ou queria ir no dia 1º. Muda a ida, e também combinam.", "01/03/2027", "08/03/2027", "ida");
        ver(0, "A tela não sabe qual. Então mostra as duas e pergunta: “qual das duas está errada?”", "10/03/2027", "08/03/2027");
      },
    },
    atacar: {
      titulo: "Que campo consertar?",
      codigo: ["erros = pedidos × taxa", "conserto = o que deixa de errar"],
      rodar(foto) {
        const PEDIDOS = 1000;
        const ver = (linha, texto, a, b, mostra, mudou = "") => foto(linha, texto, [{ nome: "Erros em 1.000 pedidos", itens: [item("campo A, 1 em 200", mostra ? `${a}` : "?", mudou === "a" ? "atual" : ""), item("campo B, 1 em 5", mostra ? `${b}` : "?", mudou === "b" ? "atual" : "")] }], [conta("Erros ao todo", mostra ? a + b : "…")]);
        const [a, b] = [PEDIDOS / 200, PEDIDOS / 5];
        ver(0, "Mil pedidos. No campo A erra um em 200; no B, um em 5. Qual atacar?", a, b, false);
        ver(0, "São 5 erros no A e 200 no B.", a, b, true);
        ver(1, "Conserto perfeito no A: somem 5 erros, e ficam 200.", 0, b, true, "a");
        ver(1, "Conserto pela metade no B: somem 100. Vale vinte vezes mais.", a, b / 2, true, "b");
      },
    },
  });
})();
