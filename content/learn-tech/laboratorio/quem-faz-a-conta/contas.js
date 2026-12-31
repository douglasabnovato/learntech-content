// Contar mensagens e classes conhecidas, o desconto que uma tela não aprendeu e as idas ao banco de uma lista. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // [de, para, o que pede]
  const A = [["Tela", "Aluguel", "saída?"], ["Tela", "Aluguel", "volta?"], ["Tela", "Aluguel", "bicicleta?"], ["Tela", "Bicicleta", "preço?"]];
  const B = [["Tela", "Aluguel", "valor?"], ["Aluguel", "Bicicleta", "preço?"]];
  const conhece = (msgs, quem) => new Set(msgs.filter(([de]) => de === quem).map(([, para]) => para)).size;
  const mostra = (foto, msgs) => (linha, texto, ate, faz) => { const v = msgs.slice(0, ate); foto(linha, texto, [{ nome: "Mensagens", itens: msgs.map(([de, para, pede], i) => item(i < ate ? pede : "…", i < ate ? `${de} para ${para}` : "", i === ate - 1 && !faz ? "atual" : "")) }], [conta("Mensagens da tela", v.filter(([de]) => de === "Tela").length), conta("Classes que a tela conhece", conhece(v, "Tela")), conta("Quem calcula", faz ?? "…")]); };
  return motor({
    tela: {
      titulo: "A tela faz a conta",
      codigo: ["peça os ingredientes", "calcule na tela"],
      rodar(foto) {
        const ver = mostra(foto, A);
        ver(0, "A tela quer mostrar o valor. Quantas perguntas ela precisa fazer?", 0);
        ver(0, "A hora de saída, ao Aluguel.", 1);
        ver(0, "A de volta, e qual é a bicicleta.", 3);
        ver(0, "E o preço, à Bicicleta. A tela agora conhece duas classes.", 4);
        ver(1, "Só então calcula. Quatro perguntas, e a regra do valor mora na tela.", 4, "Tela");
      },
    },
    aluguel: {
      titulo: "O aluguel faz a conta",
      codigo: ["peça o resultado", "quem tem os dados calcula"],
      rodar(foto) {
        const ver = mostra(foto, B);
        ver(0, "Agora a tela pede o resultado. A quem?", 0);
        ver(0, "Ao Aluguel, que já tem as duas horas. Uma pergunta só.", 1);
        ver(1, "Falta o preço: ele pede à Bicicleta. A tela nem fica sabendo.", 2);
        ver(1, "O Aluguel calcula. Se guardar o preço combinado, até a segunda pergunta some.", 2, "Aluguel");
      },
    },
    desconto: {
      titulo: "O desconto que faltou",
      codigo: ["6 horas a 8 reais", "novo: 10% de desconto após 5 horas", "mude em cada lugar que calcula"],
      rodar(foto) {
        const velho = 6 * 8;
        const novo = velho * 0.9;
        const reais = (n) => n.toLocaleString("pt-BR", { minimumFractionDigits: 2 });
        const ver = (linha, texto, mudadas, lugares) => foto(linha, texto, [{ nome: "O que cada tela mostra", itens: ["tela", "recibo", "histórico"].map((n, i) => item(n, reais(i < mudadas ? novo : velho), mudadas && i >= mudadas ? "marcado" : mudadas ? "pronto" : "")) }], [conta("Lugares com a conta", lugares), conta("Valores diferentes", mudadas % 3 ? 2 : 1)]);
        ver(0, "Seis horas a 8 reais. A conta está em três lugares, e os três concordam.", 0, 3);
        ver(1, "Chega o desconto. Mudaram a tela e o recibo. O que o cliente vai ver?", 2, 3);
        ver(2, "O histórico cobra 48, e o recibo diz 43,20. Alguém vai ligar para a loja.", 2, 3);
        ver(2, "Com a conta no Aluguel, muda-se um lugar, e os três mostram o mesmo.", 3, 1);
      },
    },
    lista: {
      titulo: "A volta escondida",
      codigo: ["1 ida pela lista", "1 ida por linha, para o modelo", "tempo = idas × 5 milésimos"],
      rodar(foto) {
        const idas = (linhas, junta) => (junta ? 1 : 1 + linhas);
        const ver = (linha, texto, linhas, junta = false, sabe = true) => foto(linha, texto, [{ nome: "Idas ao banco", itens: junta ? [item(1, "tudo junto", "atual")] : [item(1, "a lista"), item(sabe ? linhas : "…", "uma por linha", sabe ? "marcado" : "")] }], [conta("Linhas na tela", linhas), conta("Idas", sabe ? idas(linhas, junta) : "…"), conta("Tempo", sabe ? `${(idas(linhas, junta) * 5).toLocaleString("pt-BR")} ms` : "…")]);
        ver(0, "Um histórico com 50 aluguéis. Quantas vezes o programa vai ao banco?", 50, false, false);
        ver(1, "São 51: uma pela lista, e uma por linha para saber o modelo.", 50);
        ver(2, "Com 200 linhas são 201 idas, e um segundo de espera.", 200);
        ver(2, "Pedindo tudo numa consulta só, é uma ida. O desenho mostrava isso antes do código.", 200, true);
      },
    },
  });
})();
