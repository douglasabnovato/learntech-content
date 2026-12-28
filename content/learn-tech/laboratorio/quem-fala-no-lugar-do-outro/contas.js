// O proxy que guarda, a página que vazou, o endereço falso e o excesso de alarme. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    guarda: {
      titulo: "A recepcionista decora",
      codigo: ["chega um pedido", "tem guardado e no prazo?", "não: vai ao servidor", "guarda, se for igual para todos"],
      rodar(foto) {
        const guardado = {};
        let [idas, pedidos] = [0, 0];
        const ver = (linha, texto, quem, atual = "") => foto(linha, texto, [
          { nome: "O pedido", itens: quem ? [item(quem[0], quem[1])] : [] },
          { nome: "Guardado no intermediário", itens: Object.entries(guardado).map(([c, g]) => item(c, `até ${g} s`, c === atual ? "atual" : "")) },
        ], [conta("Pedidos", pedidos), conta("Idas ao servidor", idas)]);
        ver(0, "O intermediário guarda cada página por 60 segundos. Vêm cinco pedidos. Quantos chegam ao servidor?", null);
        const pedir = (caminho, t, entrou, linha, texto) => {
          pedidos++;
          const vale = !entrou && t < (guardado[caminho] ?? -1);
          if (!vale) { idas++; if (!entrou) guardado[caminho] = t + 60; }
          ver(linha, texto, [caminho, `aos ${t} s${entrou ? ", com conta" : ""}`], entrou ? "" : caminho);
        };
        pedir("/chales", 0, false, 3, "Ninguém pediu antes. Vai ao servidor, e a resposta fica guardada até os 60 segundos.");
        pedir("/chales", 30, false, 1, "Está guardada e no prazo. O servidor nem fica sabendo.");
        pedir("/chales", 61, false, 2, "O prazo venceu. Vai de novo ao servidor e guarda por mais 60 segundos.");
        pedir("/reservas", 70, true, 2, "A Ana entrou com a conta dela. Vai ao servidor, e a resposta não fica guardada.");
        pedir("/reservas", 71, false, 3, "Outra pessoa, sem conta, pede a mesma página. Recebe a versão comum, e não a da Ana.");
        ver(3, "Cinco pedidos, quatro idas. Num site cheio, com todos pedindo a mesma página, a economia é bem maior.", null);
      },
    },
    vazou: {
      titulo: "A página da Ana",
      codigo: ["o servidor responde", "o intermediário guarda tudo", "a pessoa seguinte pede", "a resposta diz: no-store"],
      rodar(foto) {
        const ver = (linha, texto, ordem, guardada, bruno, marca = "") => foto(linha, texto, [
          { nome: "A resposta do servidor", itens: [item("/reservas", ordem, linha === 3 ? "atual" : "")] },
          { nome: "O intermediário", itens: [item("guardado", guardada, marca === "guarda" ? "marcado" : "")] },
          { nome: "O que o Bruno vê", itens: [item("tela", bruno, marca === "tela" ? "marcado" : bruno === "a dele" ? "pronto" : "")] },
        ], [conta("Vaza neste passo?", bruno === "a da Ana" ? "sim" : "não")]);
        ver(0, "A Ana entra e pede as reservas dela. O servidor responde e não diz se pode guardar.", "sem instrução", "nada", "ainda não pediu");
        ver(1, "O intermediário foi configurado para guardar tudo. Guarda também a página da Ana.", "sem instrução", "a da Ana", "ainda não pediu", "guarda");
        ver(2, "O Bruno entra com a conta dele e pede a mesma página. Recebe as reservas da Ana.", "sem instrução", "a da Ana", "a da Ana", "tela");
        ver(3, "O que vazou não volta. Daqui em diante: apagar o guardado, e o servidor dizer “no-store”.", "no-store", "nada", "ainda não pediu de novo");
        ver(3, "Agora cada pedido vai ao servidor. O Bruno vê as reservas dele. Teste sempre com duas contas.", "no-store", "nada", "a dele");
      },
    },
    endereco: {
      titulo: "O endereço que mente",
      codigo: ["chega um pedido", "apaga o cabeçalho de fora", "escreve o endereço que viu", "só o intermediário entra"],
      rodar(foto) {
        const ver = (linha, texto, diz, chega, crê, marca = "") => foto(linha, texto, [
          { nome: "O visitante", itens: [item("vem de", "203.0.113.9"), item("cabeçalho", diz, marca === "diz" ? "marcado" : "")] },
          { nome: "O que chega ao servidor", itens: [item("cabeçalho", chega, marca === "chega" ? "atual" : marca === "falso" ? "marcado" : marca === "certo" ? "pronto" : "")] },
        ], [conta("O servidor acredita em", crê)]);
        ver(0, "Atrás do intermediário, todos chegam do mesmo endereço. O verdadeiro vem num cabeçalho.", "não mandou", "203.0.113.9", "203.0.113.9");
        ver(0, "Mas qualquer um pode escrever esse cabeçalho. Este visitante diz que vem de dentro.", "10.0.0.1", "?", "?", "diz");
        ver(0, "Se o intermediário só repassa, o servidor acredita: parece alguém da casa.", "10.0.0.1", "10.0.0.1", "10.0.0.1", "falso");
        ver(1, "O certo é apagar o que veio de fora com esse nome.", "10.0.0.1", "vazio", "?", "chega");
        ver(2, "Depois, escrever o endereço que o próprio intermediário viu.", "10.0.0.1", "203.0.113.9", "203.0.113.9", "chega");
        ver(3, "E o servidor só aceita ligação do intermediário. Senão, basta ir direto a ele com o cabeçalho falso.", "10.0.0.1", "203.0.113.9", "203.0.113.9", "certo");
      },
    },
    alarme: {
      titulo: "Muito alarme",
      codigo: ["quantas ligações são ataque?", "o detector acerta 99%", "e acusa parte das boas", "um aviso é ataque?"],
      rodar(foto) {
        const um = (n) => n.toFixed(1).replace(".", ",");
        const ver = (linha, texto, certos, falsos, atual = -1) => foto(linha, texto, [{ nome: "Num dia, na pousada", itens: [item("99.990", "ligações boas", atual === 0 ? "atual" : ""), item("10", "ataques", atual === 1 ? "atual" : "")] }, { nome: "Avisos do detector", itens: [item(certos === null ? "?" : um(certos), "certos", atual === 1 ? "atual" : ""), item(falsos === null ? "?" : um(falsos), "falsos", atual === 0 ? "atual" : "")] }], [conta("Chance de ser ataque", certos === null || falsos === null ? "?" : `${um((100 * certos) / (certos + falsos))}%`)]);
        ver(0, "Cem mil ligações num dia, e só dez são ataque. O detector acerta 99%. Se ele avisa, é ataque?", null, null);
        ver(1, "Dos dez ataques, ele pega 9,9 em média. Quase todos.", 9.9, null, 1);
        ver(2, "Mas também acusa 1% das ligações boas. E 1% de quase cem mil é muita gente.", 9.9, 999.9, 0);
        ver(3, "De cada cem avisos, um é ataque. No terceiro dia, ninguém lê mais nenhum.", 9.9, 999.9);
        ver(2, "Com regras mais bem ajustadas, o erro cai para 0,1%. Os falsos caem para cem.", 9.9, 99.99, 0);
        ver(3, "Agora são nove em cada cem. Melhorou muito, e ainda é preciso olhar antes de barrar.", 9.9, 99.99);
      },
    },
  });
})();
