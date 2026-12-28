// Três conferências, o pedido forjado, o dono na consulta e a ficha da sessão. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    tres: {
      titulo: "Três conferências",
      codigo: ["quem pede? a sessão vale?", "saiu daqui? o código confere?", "é dele? o dono confere?", "então apaga"],
      rodar(foto) {
        const ver = (linha, texto, pedido, notas, resposta) => foto(linha, texto, [{ nome: "O pedido: apagar um recado", itens: pedido.map(([n, d]) => item(n, d)) }, { nome: "As conferências", itens: ["quem", "daqui", "dono"].map((n, i) => item(n, notas[i] ?? "", notas[i] === "não" ? "marcado" : notas[i] === "sim" ? "pronto" : "")) }], [conta("Resposta", resposta)]);
        ver(0, "A Lia é dona do recado 7, e a Rosa, do 8. Cada pedido passa por três perguntas, nesta ordem.", [], [], "?");
        ver(0, "Um código de sessão chutado. Para na primeira pergunta.", [["sessão", "chute"], ["recado", "7"]], ["não"], "401 entre de novo");
        ver(1, "A sessão é da Lia, mas o pedido saiu de outra página, sem o código do formulário.", [["sessão", "da Lia"], ["código", "não veio"], ["recado", "7"]], ["sim", "não"], "403 não saiu daqui");
        ver(2, "A Lia pede o 8, que é da Rosa. A resposta é “não achei”, para não contar nem que ele existe.", [["sessão", "da Lia"], ["código", "certo"], ["recado", "8"]], ["sim", "sim", "não"], "404 não achei");
        ver(3, "A Lia pede o 7, que é dela. As três dizem sim.", [["sessão", "da Lia"], ["código", "certo"], ["recado", "7"]], ["sim", "sim", "sim"], "200 apagado");
      },
    },
    forjado: {
      titulo: "O pedido forjado",
      codigo: ["a conta está aberta", "outra página manda o navegador pedir", "o navegador põe o cookie sozinho", "o código do formulário veio?"],
      rodar(foto) {
        const ver = (linha, texto, vai, fim, estado = "") => foto(linha, texto, [{ nome: "O que vai no pedido", itens: vai.map(([n, d, e = ""]) => item(n, d, e)) }, { nome: "A lista de pedidos da rádio", itens: [item(fim, "", estado)] }], []);
        ver(0, "A Dalva está com o painel aberto. Em outra aba, abre um link engraçado.", [], "inteira");
        ver(1, "A página do link manda o navegador dela pedir: apague a lista. A Dalva não vê nada.", [["pedido", "apagar a lista"]], "inteira");
        ver(2, "O navegador mandou o cookie sozinho: para o site, foi a Dalva. Alguns já barram parte disso; não conte só com eles.", [["pedido", "apagar a lista"], ["cookie", "da Dalva", "marcado"]], "apagada", "marcado");
        ver(3, "Agora o site exige também o código do formulário. A outra página não consegue lê-lo: recusado.", [["pedido", "apagar a lista"], ["cookie", "da Dalva"], ["código", "não veio", "marcado"]], "inteira", "pronto");
        ver(3, "Quando a Dalva aperta o botão de verdade, o código vai junto, e o pedido passa.", [["pedido", "apagar a lista"], ["cookie", "da Dalva"], ["código", "certo", "pronto"]], "apagada por ela", "pronto");
      },
    },
    dono: {
      titulo: "O dono vai na consulta",
      codigo: ["busca pelo número", "um if confere o dono", "ou busca pelo número e pelo dono"],
      rodar(foto) {
        const ver = (linha, texto, vista, devolve, estado = "") => foto(linha, texto, [{ nome: "Os recados", itens: [["7", "da Lia"], ["8", "da Rosa"]].map(([n, d]) => item(n, d, vista.includes(n) ? "atual" : "")) }, { nome: "O que a Lia recebe", itens: [item(devolve, "", estado)] }], []);
        ver(0, "A Lia pede o recado 8, que é da Rosa. A consulta busca só pelo número, e acha.", ["8"], "?");
        ver(1, "Um if confere o dono depois, e barra. Funciona, enquanto ninguém esquecer o if.", ["8"], "não achei", "pronto");
        ver(0, "Numa tela nova, alguém esqueceu. A Lia lê o recado da Rosa.", ["8"], "o recado da Rosa", "marcado");
        ver(2, "Com o dono dentro da consulta, a linha da Rosa nem é buscada. Ponha-a numa função só, usada por todas as telas.", [], "não achei", "pronto");
        ver(2, "O nome do dono vem da sessão. Se viesse do pedido, a Lia diria que é a Rosa.", ["7"], "só os dela", "pronto");
      },
    },
    sessao: {
      titulo: "A ficha do guarda-volumes",
      codigo: ["sorteia um código", "troca o código quando a pessoa entra", "vence depois de um tempo", "sair apaga no servidor"],
      rodar(foto) {
        const ver = (linha, texto, navegador, servidor, intruso, marca = "") => foto(linha, texto, [{ nome: "Quem tem que código", itens: [item("Lia", navegador), item("intruso", intruso, marca)] }, { nome: "Os códigos, no servidor", itens: servidor.map(([c, d]) => item(c, d)) }], []);
        ver(0, "O site dá um código sorteado, e quem o apresenta é a pessoa. Um intruso plantou o K1 no navegador da Lia.", "K1", [["K1", "visitante"]], "K1");
        ver(1, "Se o código não mudar quando ela entra, o K1 passa a ser a conta da Lia. E o intruso o conhece.", "K1", [["K1", "conta da Lia"]], "K1: entra", "marcado");
        ver(1, "O certo é sortear outro na hora de entrar. O K1 deixa de valer.", "R8", [["R8", "conta da Lia"]], "K1: não vale", "pronto");
        ver(2, "Se ela esquecer aberto, o código vence. Um computador largado não fica valendo para sempre.", "R8", [["R8", "vencido"]], "K1: não vale", "pronto");
        ver(3, "Ela entrou de novo e apertou Sair. O código é apagado no servidor; apagar só na tela o deixaria valendo.", "nenhum", [["T5", "apagado"]], "K1: não vale", "pronto");
      },
    },
  });
})();
