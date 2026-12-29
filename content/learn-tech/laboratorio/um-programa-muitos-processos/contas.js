// A vida de um processo, a cópia do pai, a resposta final e o zumbi. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PODE = { novo: ["pronto"], pronto: ["executando"], executando: ["pronto", "bloqueado", "terminado"], bloqueado: ["pronto"], terminado: [] };
  return motor({
    vida: {
      titulo: "A vida de um cadastro",
      codigo: ["espera só a vez: pronto", "tem o processador: executando", "espera algo de fora: bloqueado", "acabou: terminado"],
      rodar(foto) {
        let agora = "novo", antes = "";
        const ver = (linha, texto, tentou = "") => foto(linha, texto, [{ nome: "Situações", itens: Object.keys(PODE).map((s) => item(s, s === tentou ? "não pode" : "", s === tentou ? "marcado" : s === agora ? "atual" : s === antes ? "pronto" : "")) }], [conta("Pode ir para", PODE[agora].join(", ") || "nenhuma")]);
        const vai = (s, linha, texto) => { if (!PODE[agora].includes(s)) throw new Error(`${agora} para ${s}`); antes = agora; agora = s; ver(linha, texto); };
        ver(0, "Alguém abriu o cadastro. O processo acabou de nascer.");
        vai("pronto", 0, "Tem tudo de que precisa, menos a vez no processador.");
        vai("executando", 1, "Chegou a vez.");
        vai("bloqueado", 2, "Pediu um nome e espera a pessoa digitar. Mais tempo de processador não ajudaria.");
        ver(2, "O nome chegou. Direto para executando? Não pode: o sistema só escolhe entre os que estão prontos.", "executando");
        vai("pronto", 0, "Ele volta para a fila dos prontos.");
        vai("executando", 1, "Chegou a vez outra vez.");
        vai("terminado", 3, "Acabou. Daqui não se sai.");
      },
    },
    copia: {
      titulo: "O filho é uma cópia",
      codigo: ["o pai tem fila = 10", "fork: nasce o filho", "o filho escreve 99", "cada um lê a sua"],
      rodar(foto) {
        const pai = { fila: 10 };
        let filho = null, paginas = 1;
        const ver = (linha, texto, quem = "") => foto(linha, texto, [{ nome: "Quanto vale fila", itens: [item("pai", String(pai.fila), quem === "pai" ? "atual" : ""), ...(filho ? [item("filho", String(filho.fila), quem === "filho" ? "atual" : "")] : [])] }], [conta("Páginas de memória com fila", paginas)]);
        ver(0, "Um processo só, com a sua memória.", "pai");
        filho = { ...pai };
        ver(1, "Nasceu o filho. Os dois ainda olham para a mesma página: nada foi copiado.", "filho");
        filho.fila = 99; paginas = 2;
        ver(2, "O filho vai escrever. Só agora a página é copiada: cópia na escrita.", "filho");
        ver(3, "O pai continua com 10. O que o filho muda, o pai não vê.", "pai");
      },
    },
    zumbi: {
      titulo: "A resposta que espera",
      codigo: ["o pai cria dois filhos", "um filho termina", "o pai pergunta: wait", "a linha some da lista"],
      rodar(foto) {
        const filhos = { "filho 1": { vivo: true, codigo: 0 }, "filho 2": { vivo: true, codigo: 3 } };
        const ver = (linha, texto, lido = "…") => foto(linha, texto, [{ nome: "Lista de processos", itens: [item("pai", "rodando"), ...Object.entries(filhos).map(([n, f]) => item(n, f.vivo ? "rodando" : "zumbi", f.vivo ? "" : "marcado"))] }], [conta("O pai leu", lido)]);
        ver(0, "O primeiro filho é lento. O segundo é rápido.");
        filhos["filho 2"].vivo = false;
        ver(1, "O segundo terminou com 3. O pai ainda não perguntou: sobra uma linha, o zumbi.");
        filhos["filho 1"].vivo = false;
        ver(1, "O primeiro também acabou, com 0.");
        const a = filhos["filho 1"].codigo; delete filhos["filho 1"];
        ver(2, "O pai pergunta pelo primeiro e lê 0: deu certo. A linha dele some.", String(a));
        const b = filhos["filho 2"].codigo; delete filhos["filho 2"];
        ver(3, "Pergunta pelo segundo e lê 3: deu errado. A resposta estava guardada.", String(b));
      },
    },
  });
})();
