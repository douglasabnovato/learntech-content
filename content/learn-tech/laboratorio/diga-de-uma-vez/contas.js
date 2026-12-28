// A carta que perde peso, os dois gerúndios, a frase de dois sentidos e o assunto do e-mail. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const palavras = (f) => f.split(/\s+/).filter((p) => /[\p{L}\d]/u.test(p)).length;
  return motor({
    carta: {
      titulo: "A carta perde peso",
      codigo: ["a frase inteira", "corte o enfeite", "troque o gerúndio à toa", "diga quem pede", "ponha o que faltava"],
      rodar(foto) {
        const FRASES = [["Vimos por meio desta", "solicitar que seja cedido o salão", "a fim de que", "possamos estar realizando as sessões"], ["Solicitamos que seja cedido o salão", "a fim de que", "possamos estar realizando as sessões"], ["Solicitamos que seja cedido o salão", "para realizarmos as sessões"], ["Pedimos o salão", "para as sessões"], ["Pedimos o salão", "para as sessões", "às quintas, das 18h às 22h"]];
        const MARCAS = [["marcado", "", "", ""], ["", "", "marcado"], ["marcado", ""], ["atual", ""], ["", "", "pronto"]];
        const TEXTOS = ["Leia em voz alta. O pedido só aparece depois de quatro palavras que não dizem nada.", "Sem o enfeite, ninguém sente falta. O próximo peso é “possamos estar realizando”.", "Uma ação simples pede um verbo simples. Falta mexer em “que seja cedido”.", "Saiu “que seja cedido”, e o pedido ficou direto. Ainda falta uma informação.", "O dia e a hora entraram. Palavra que ajuda a decidir não é peso."];
        TEXTOS.forEach((texto, n) => foto(n, texto, [{ nome: "A frase, em pedaços", itens: FRASES[n].map((p, i) => item(p, "", MARCAS[n][i])) }], [conta("Palavras", palavras(FRASES[n].join(" ")))]));
      },
    },
    gerundio: {
      titulo: "É gerundismo?",
      codigo: ["ação simples e futura?", "então use o verbo direto", "está acontecendo mesmo?", "então o gerúndio fica"],
      rodar(foto) {
        const ver = (linha, texto, f, d, e, troca) => foto(linha, texto, [{ nome: "A frase", itens: [item(f, d, e)] }], [conta("Trocar?", troca)]);
        ver(0, "Transferir uma ligação leva um segundo. A frase promete um processo sem fim.", "vou estar transferindo", "uma ação simples", "marcado", "sim");
        ver(1, "O verbo direto diz o mesmo com menos, e “agora” diz quando.", "transfiro agora", "o verbo direto", "pronto", "trocado");
        ver(2, "Às 15h, a pessoa estará no meio da viagem. Aqui o “estar” faz trabalho.", "às 15h, vou estar viajando", "uma ação em andamento", "atual", "não");
        ver(3, "Começou, e continua. Sem o gerúndio, a frase perderia isso.", "está chovendo há duas horas", "uma ação em andamento", "atual", "não");
      },
    },
    sentidos: {
      titulo: "Uma frase, dois filmes",
      codigo: ["leia como quem não estava lá", "conte os sentidos", "mude a ordem, ou repita o nome"],
      rodar(foto) {
        const ver = (linha, texto, frase, filmes, estado) => foto(linha, texto, [{ nome: "A frase", itens: [item(frase, "", estado === "pronto" ? "" : "atual")] }, { nome: "O que se pode entender", itens: filmes.map((f) => item(f, "", estado)) }], [conta("Sentidos", filmes.length)]);
        ver(0, "Quem escreveu viu a cena, e só enxerga um sentido.", "Vi o homem com o binóculo", ["eu usei o binóculo"], "");
        ver(1, "Quem lê pode ver outra cena: o binóculo na mão do homem.", "Vi o homem com o binóculo", ["eu usei o binóculo", "o homem tinha o binóculo"], "marcado");
        ver(2, "Mudando a ordem, sobra um.", "Com o binóculo, vi o homem", ["eu usei o binóculo"], "pronto");
        ver(1, "Outro caso comum: “dele”. A sala é do Renato ou do diretor?", "O Renato falou com o diretor na sala dele", ["na sala do Renato", "na sala do diretor"], "marcado");
        ver(2, "Repetir o nome não é defeito, quando evita a dúvida.", "O Renato falou com o diretor na sala do diretor", ["na sala do diretor"], "pronto");
      },
    },
    assunto: {
      titulo: "O assunto diz tudo",
      codigo: ["só o tema", "+ a ação", "+ o prazo", "+ o evento, com data"],
      rodar(foto) {
        const PARTES = [["reunião de orçamento", "o tema"], ["confirmar", "a ação"], ["até sexta, dia 6", "o prazo"], ["na quinta, dia 12, às 15h", "o evento"]];
        const SABE = [["é sobre o quê?"], ["é sobre o quê?", "o que faço?"], ["é sobre o quê?", "o que faço?", "até quando?"], ["é sobre o quê?", "o que faço?", "até quando?", "quando é?"]];
        const TEXTOS = ["“Reunião de orçamento.” Já é melhor que “Reunião”. Mas o que a pessoa faz com isso?", "Agora ela sabe que precisa responder. Pode deixar para o mês que vem?", "Com o prazo, dá para decidir a ordem do dia sem abrir a mensagem.", "“Confirmar até sexta, dia 6: reunião de orçamento na quinta, dia 12, às 15h.” Pronto."];
        const ORDEM = [[0], [1, 0], [1, 2, 0], [1, 2, 0, 3]];
        TEXTOS.forEach((texto, n) => foto(n, texto, [{ nome: "O assunto do e-mail", itens: ORDEM[n].map((k) => item(PARTES[k][0], PARTES[k][1], k === n ? "atual" : "")) }, { nome: "Já responde a", itens: SABE[n].map((s) => item(s, "", "pronto")) }], [conta("Perguntas respondidas", `${n + 1} de 4`)]));
      },
    },
  });
})();
