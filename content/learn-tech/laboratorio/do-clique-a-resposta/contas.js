// A viagem de um pedido, de quem é o erro, quantos pedidos um clique faz e onde a regra mora. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    viagem: {
      titulo: "A viagem de um pedido",
      codigo: ["o navegador pede", "o servidor confere", "o servidor consulta o banco", "o servidor monta a resposta", "o navegador desenha"],
      rodar(foto) {
        const ver = (linha, texto, onde, viaja) => foto(linha, texto, [{ nome: "Quem trabalha agora", itens: ["navegador", "servidor", "banco"].map((n) => item(n, "", n === onde ? "atual" : "")) }, { nome: "O que viaja", itens: viaja ? [item(viaja)] : [] }], [conta("Viagens pela rede até aqui", linha < 3 ? 1 : 2)]);
        ver(0, "A pessoa procura guarda-chuva. O navegador manda um texto, e a primeira palavra é a intenção: ler.", "navegador", "GET /procurar.php?q=guarda-chuva");
        ver(1, "O servidor não confia no que chegou: lê só o que espera e confere.", "servidor", "q = guarda-chuva");
        ver(2, "Só o servidor fala com o banco. O navegador nem sabe que ele existe.", "banco", "1 aviso: Guarda-chuva azul");
        ver(3, "A resposta tem um número, informações, uma linha em branco e o conteúdo.", "servidor", "200 OK, text/html");
        ver(4, "O navegador desenha. Se a página pedir CSS e fotos, ele faz um pedido para cada um.", "navegador", "");
      },
    },
    erro: {
      titulo: "De quem é o erro?",
      codigo: ["o servidor respondeu?", "o endereço existe?", "os dados servem?", "o servidor conseguiu?", "200: deu certo"],
      rodar(foto) {
        const ver = (linha, caso, texto, numero, quem, estado = "marcado") => foto(linha, texto, [{ nome: "O caso", itens: [item(caso)] }, { nome: "A resposta", itens: [item(numero, "", estado)] }], [conta("Onde procurar", quem)]);
        ver(0, "a internet caiu", "Ninguém respondeu. Não há número, porque não houve resposta.", "nenhuma", "rede");
        ver(1, "aviso 999", "O servidor está de pé, mas esse aviso não existe.", "404", "endereço");
        ver(2, "aviso sem nome", "O pedido chegou, e os dados não servem. Diga à pessoa o que falta.", "422", "dados");
        ver(3, "o banco caiu", "O pedido era bom. Quem falhou foi o servidor.", "500", "servidor");
        ver(4, "tela em branco", "Deu 200, e nada aparece? Veja se o conteúdo veio. Se veio, olhe o JavaScript da página.", "200", "página", "pronto");
      },
    },
    pedidos: {
      titulo: "Um clique, dez pedidos",
      codigo: ["pede o HTML", "lê o HTML e acha os outros", "pede o CSS", "pede o JavaScript", "pede as fotos"],
      rodar(foto) {
        const TUDO = [["HTML", 1], ["CSS", 2], ["JavaScript", 1], ["fotos", 6]];
        let feitos = 0;
        const ver = (linha, texto, n, agora = -1) => {
          feitos = TUDO.slice(0, n).reduce((s, [, q]) => s + q, 0);
          foto(linha, texto, [{ nome: "O que já foi pedido", itens: TUDO.slice(0, n).map(([nome, q], i) => item(nome, String(q), i === agora ? "atual" : "")) }], [conta("Pedidos", feitos)]);
        };
        ver(0, "Você clica uma vez. O navegador pede a página.", 1, 0);
        ver(1, "Ele lê o HTML e descobre: são 2 arquivos de CSS, 1 de JavaScript e 6 fotos.", 1);
        ver(2, "Um pedido para cada arquivo de CSS.", 2, 1);
        ver(3, "Mais um, do JavaScript.", 3, 2);
        ver(4, "E um por foto: dez pedidos. Na segunda visita podem ser menos, se o navegador guardou parte.", 4, 3);
      },
    },
    camadas: {
      titulo: "Onde mora a regra?",
      codigo: ["duas camadas: regra em cada máquina", "três camadas: regra no servidor", "quatro: a tela também vem de lá"],
      rodar(foto) {
        const ver = (linha, texto, itens, lugares) => foto(linha, texto, [{ nome: "O que foi mexido", itens: itens.map(([n, d, e = ""]) => item(n, d, e)) }], [conta("Lugares mexidos", lugares)]);
        const M = ["balcão", "sala", "depósito"];
        ver(0, "A regra “aviso vale 30 dias” vai mudar para 60. O programa está instalado em três máquinas.", M.map((n) => [n, "30 dias"]), 0);
        ver(0, "Com a regra dentro de cada programa, é preciso atualizar os três.", M.map((n) => [n, "60 dias", "atual"]), 3);
        ver(0, "Faltou um? Duas máquinas dizem uma coisa, e a terceira diz outra.", [["balcão", "60 dias"], ["sala", "60 dias"], ["depósito", "30 dias", "marcado"]], 2);
        ver(1, "Com um servidor no meio, a regra muda num lugar, e as três máquinas perguntam a ele.", [["servidor", "60 dias", "atual"], ...M.map((n) => [n, "pergunta"])], 1);
        ver(2, "Quando a tela também vem de um servidor, basta um navegador: nada para instalar.", [["servidor", "60 dias"], ...M.map((n) => [n, "navegador"])], 1);
      },
    },
  });
})();
