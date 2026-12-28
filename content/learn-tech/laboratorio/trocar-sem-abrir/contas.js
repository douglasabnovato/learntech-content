// Encaixes que faltam, peças que cumprem o combinado e onze arquivos com o nome do serviço. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PECAS = { Página: { oferece: [], exige: ["Empréstimo", "Catálogo"] }, Empréstimos: { oferece: ["Empréstimo"], exige: ["Sócios", "Catálogo", "Aviso"] }, Acervo: { oferece: ["Catálogo"], exige: ["Guarda"] }, Cadastro: { oferece: ["Sócios"], exige: ["Guarda"] }, Arquivo: { oferece: ["Guarda"], exige: [] } };
  const SOCIOS = [{ nome: "Rute", telefone: "3232-0000" }, { nome: "Ivo", telefone: "" }, { nome: "Bia" }];
  const teste = (titulo, avisar, textos) => ({
    titulo,
    codigo: ["faça o mesmo pedido a cada sócio", "a resposta está no combinado?", "algum pedido falhou?"],
    rodar(foto) {
      const respostas = [];
      const boa = (r) => ["entregue", "na fila"].includes(r);
      const ver = (linha, texto, agora) => foto(linha, texto, [{ nome: "Sócios", itens: SOCIOS.map((s, i) => item(s.nome, respostas[i] ?? ["com telefone", "telefone vazio", "sem o campo"][i], i in respostas && !boa(respostas[i]) ? "marcado" : i === agora ? "atual" : i in respostas ? "pronto" : "")) }], [conta("Cumpridos", `${respostas.filter(boa).length} de 3`)]);
      ver(0, textos[0]);
      SOCIOS.forEach((s, i) => {
        try { respostas.push(avisar(s)); } catch { respostas.push("quebrou"); }
        ver(1, textos[i + 1], i);
      });
      ver(2, textos[4]);
    },
  });
  return motor({
    falta: {
      titulo: "A peça que falta",
      codigo: ["para cada “exige” da peça", "procure um “oferece” igual", "não achou: anote", "chegou uma peça nova: procure outra vez"],
      rodar(foto) {
        const pecas = { ...PECAS };
        const faltam = () => Object.values(pecas).flatMap((p) => p.exige).filter((e) => !Object.values(pecas).some((p) => p.oferece.includes(e)));
        let achados = [];
        const ver = (linha, texto, nome, nova = "") => foto(linha, texto, [
          { nome: "O que se oferece", itens: Object.entries(pecas).flatMap(([p, x]) => x.oferece.map((o) => item(o, p, p === nova ? "atual" : pecas[nome]?.exige.includes(o) ? "pronto" : ""))) },
          { nome: nome ? `O que ${nome} exige` : "O que se exige", itens: (pecas[nome]?.exige ?? []).map((e) => item(e, "", achados.includes(e) ? "marcado" : "pronto")) },
        ], [conta("Encaixes sem par", achados.length)]);
        ver(0, "Cinco peças. Quatro oferecem alguma coisa, e quatro exigem.");
        const FALAS = { Página: "Página exige duas coisas, e as duas têm quem ofereça.", Empréstimos: "Empréstimos exige três. Ninguém oferece Aviso. O sistema não liga assim.", Acervo: "Acervo exige Guarda, que o Arquivo oferece.", Cadastro: "Cadastro exige a mesma Guarda. Uma peça serve a duas." };
        for (const nome of Object.keys(FALAS)) {
          achados = [...new Set([...achados, ...pecas[nome].exige.filter((e) => faltam().includes(e))])];
          ver(nome === "Empréstimos" ? 2 : 1, FALAS[nome], nome);
        }
        pecas.Papel = { oferece: ["Aviso"], exige: [] };
        achados = faltam();
        ver(3, "Chegou Papel, que oferece Aviso. Agora cada “exige” tem o seu par.", "Empréstimos", "Papel");
      },
    },
    mensagem: teste("A mensagem cumpre?", (s) => (s.telefone ? "entregue" : "na fila"), ["O combinado: responder “entregue” ou “na fila”, e nunca quebrar.", "Rute tem telefone: entregue.", "O telefone de Ivo está vazio. A peça põe na fila.", "Bia nem tem o campo telefone. Também vai para a fila.", "Três de três. Falta só um teste, com o serviço fora do ar, antes de entrar no encaixe."]),
    apressada: teste("A apressada cumpre?", (s) => (s.telefone.length > 7 ? "entregue" : "falhou"), ["A função tem o nome certo. Os três pedidos são os mesmos.", "Com telefone, funciona. Foi só isto que o autor dela testou.", "Telefone vazio: respondeu “falhou”, que não está no combinado.", "Sem o campo: quebrou, e o empréstimo quebraria junto.", "Um de três. O nome certo não basta: ela não entra."]),
    onze: {
      titulo: "De onze arquivos a um",
      codigo: ["conte quem conhece o serviço", "crie o encaixe, com o serviço dentro", "passe um arquivo por vez", "troque de fornecedor"],
      rodar(foto) {
        let passados = 0, peca = "";
        const ver = (linha, texto, estado = "marcado") => foto(linha, texto, [
          { nome: "Os arquivos", itens: Array.from({ length: 11 }, (_, i) => item(String(i + 1), "", i < passados ? "pronto" : "marcado")) },
          { nome: "O encaixe", itens: peca ? [item("Aviso", peca, estado)] : [] },
        ], [conta("Lugares que conhecem quem entrega", 11 - passados + (peca ? 1 : 0))]);
        ver(0, "O nome do serviço está em onze arquivos. Trocar agora abriria todos.");
        peca = "serviço antigo";
        ver(1, "O encaixe nasce chamando o serviço de hoje. Nada mudou para quem usa.");
        passados = 1;
        ver(2, "O primeiro arquivo passou a pedir ao encaixe. Teste e pare quando quiser.");
        passados = 6;
        ver(2, "Seis já passaram. O sistema funcionou o tempo todo.");
        passados = 11;
        ver(2, "Nenhum dos onze conhece mais o serviço. Só a peça de dentro.");
        peca = "papel";
        ver(3, "A troca, enfim: um lugar só. Os onze arquivos não ficaram sabendo.", "atual");
      },
    },
  });
})();
