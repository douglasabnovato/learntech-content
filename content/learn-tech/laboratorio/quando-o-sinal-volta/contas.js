// A garça tripla, o mesmo código, o item que tranca e as duas mudanças. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const juntar = (antes, minha, dela) => {
    const junto = { ...antes };
    const conflitos = [];
    for (const campo of Object.keys(antes)) {
      const euMudei = minha[campo] !== antes[campo];
      const elaMudou = dela[campo] !== antes[campo];
      if (euMudei && elaMudou && minha[campo] !== dela[campo]) conflitos.push(campo);
      else if (euMudei) junto[campo] = minha[campo];
      else if (elaMudou) junto[campo] = dela[campo];
    }
    return { junto, conflitos };
  };
  // Três envios da mesma anotação; as duas primeiras respostas se perdem.
  const enviar = (foto, reconhece) => {
    const servidor = [];
    let envios = 0;
    const ver = (linha, texto, fila, estado = "") => foto(linha, texto, [{ nome: "Na fila do celular", itens: fila ? [item("garça", "g1", linha === 0 ? "atual" : "")] : [] }, { nome: "No servidor", itens: servidor.map((s) => item(s, "g1", estado)) }], [conta("Envios", envios), conta("Gravadas", servidor.length)]);
    const chega = () => {
      envios += 1;
      if (!reconhece || !servidor.length) servidor.push("garça");
    };
    return { ver, chega };
  };
  return motor({
    tripla: {
      titulo: "A garça tripla",
      codigo: ["envia a garça", "o servidor grava", "a resposta se perde", "a resposta chega: sai da fila"],
      rodar(foto) {
        const { ver, chega } = enviar(foto, false);
        ver(0, "A Iara viu uma garça. A anotação sai do celular.", true);
        chega();
        ver(1, "O servidor grava. Falta o celular saber disso.", true);
        ver(2, "A resposta se perde no caminho. Para o app, pode ter chegado ou não.", true);
        chega();
        ver(1, "Ele tenta de novo, e o servidor grava outra. A resposta se perde outra vez.", true, "marcado");
        chega();
        ver(3, "Na terceira, a resposta chega. A fila esvazia, e há três garças onde havia uma.", false, "marcado");
      },
    },
    codigo: {
      titulo: "O código que já veio",
      codigo: ["envia a garça, com o código g1", "o servidor já tem g1?", "não: grava", "sim: só responde “recebido”"],
      rodar(foto) {
        const { ver, chega } = enviar(foto, true);
        ver(0, "A mesma cena, com uma pergunta a mais. O código g1 nasceu com a anotação.", true);
        chega();
        ver(2, "O servidor não tem g1: grava. A resposta se perde.", true);
        chega();
        ver(3, "Segundo envio: g1 já está lá. Ele não grava, e a resposta se perde de novo.", true);
        chega();
        ver(3, "Terceiro envio, a mesma resposta: “recebido”. Desta vez ela chega, e a fila esvazia.", false, "pronto");
      },
    },
    tranca: {
      titulo: "O item que tranca",
      codigo: ["envia o primeiro da fila", "200: sai da fila", "recusado: sai e avisa a pessoa", "sem resposta: espera e repete"],
      rodar(foto) {
        const ver = (linha, texto, fila, avisar, servidor, estado = "") => foto(linha, texto, [{ nome: "Na fila", itens: fila.map((n, i) => item(n, "", i === 0 ? estado || "atual" : "")) }, { nome: "Precisa de você", itens: avisar.map((n) => item(n, "", "marcado")) }], [conta("No servidor", servidor)]);
        const [G, S, T] = ["garça, 1", "sabiá, 0", "tucano, 2"];
        ver(0, "Três anotações na fila. A do sabiá saiu com quantidade zero, por engano.", [G, S, T], [], 0);
        ver(1, "A garça é aceita e sai da fila.", [S, T], [], 1);
        ver(3, "O zero é recusado, mas este app trata como falta de resposta e repete. O tucano fica preso.", [S, T], [], 1, "marcado");
        ver(2, "O conserto: o recusado sai da frente e vai para a lista da pessoa.", [T], [S], 1);
        ver(1, "O tucano passa. E a Iara sabe o que precisa corrigir.", [], [S], 2);
      },
    },
    juntar: {
      titulo: "Duas mudaram",
      codigo: ["a versão que as duas viram", "um lado só, ou o mesmo valor: entra", "o mesmo campo, valores diferentes"],
      rodar(foto) {
        const ANTES = { ave: "garça", quantos: 1 };
        const diz = (a) => `${a.ave}, ${a.quantos}`;
        const ver = (linha, texto, minha, dela, resultado, estado, conflito) => foto(linha, texto, [{ nome: "As versões", itens: [item(diz(ANTES), "antes"), item(diz(minha), "Iara", linha ? "atual" : ""), item(diz(dela), "Lina", linha ? "atual" : "")] }, { nome: "Fica", itens: resultado ? [item(resultado, "", estado)] : [] }], [conta("Conflitos", conflito)]);
        ver(0, "As duas têm a mesma anotação e ficam sem rede.", ANTES, ANTES, "", "", 0);
        const [a, b] = [{ ave: "socó", quantos: 1 }, { ave: "garça", quantos: 2 }];
        const um = juntar(ANTES, a, b);
        ver(1, "A Iara muda a ave, e a Lina, a quantidade. Campos diferentes: entram as duas.", a, b, diz(um.junto), "pronto", um.conflitos.length);
        const c = { ave: "biguá", quantos: 1 };
        const dois = juntar(ANTES, a, c);
        ver(2, "Agora as duas mudam a ave, cada uma para um nome. O programa não sabe quem viu melhor.", a, c, "pergunte", "marcado", dois.conflitos.length);
        const tres = juntar(ANTES, a, a);
        ver(1, "E se as duas escrevem “socó”? O valor é igual: não há o que perguntar.", a, a, diz(tres.junto), "pronto", tres.conflitos.length);
      },
    },
  });
})();
