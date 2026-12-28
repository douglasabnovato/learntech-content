// O último ingresso e a página aberta: ler, decidir e gravar na ordem ruim, e dois consertos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;

  return motor({
    ruim: {
      titulo: "O último ingresso",
      codigo: ["lê quantos há", "o programa decide: há 1", "grava o que leu menos 1", "grava a compra"],
      rodar(foto) {
        let livres = 1;
        const visto = {};
        const compras = [];
        const ver = (linha, texto, quem = "", banco = false) => foto(linha, texto, [
          { nome: "No banco", itens: [item(livres, "livres", banco ? "atual" : "")] },
          { nome: "Na cabeça de cada programa", itens: ["Ana", "Beto"].map((p) => item(visto[p] ?? "?", p, p === quem ? "marcado" : "")) },
          { nome: "Compras", itens: compras.map((p, i) => item(p, "", linha === 3 && i === compras.length - 1 ? "atual" : "pronto")) },
        ], [conta("Lugares de verdade", 1), conta("Ingressos vendidos", compras.length)]);
        const ler = (p, texto) => { visto[p] = livres; ver(0, texto, p); };
        const gravar = (p, texto) => { livres = visto[p] - 1; ver(2, texto, p, true); };
        const comprar = (p, texto) => { compras.push(p); ver(3, texto, p); };
        ver(0, "Resta um ingresso, e duas pessoas clicam em comprar no mesmo segundo.");
        ler("Ana", "O programa da Ana lê: há 1.");
        ler("Beto", "O do Beto lê antes de a Ana gravar. Também vê 1.");
        ver(1, "Cada programa decide sozinho: “há 1, pode vender”. Os dois estão certos sobre o que leram.");
        gravar("Ana", "O da Ana grava 1 − 1 = 0.");
        comprar("Ana", "A compra da Ana é gravada.");
        gravar("Beto", "O do Beto também grava 1 − 1 = 0. Ele não sabe que o número já tinha mudado.");
        comprar("Beto", "Dois ingressos vendidos para um lugar, e nenhum erro na tela.");
      },
    },
    condicao: {
      titulo: "Decidir e gravar junto",
      codigo: ["UPDATE livres = livres − 1", "  WHERE livres >= 1", "mudou 1 linha? grava a compra", "mudou 0? avisa: acabou"],
      rodar(foto) {
        let livres = 1;
        let mudou = "-";
        const compras = [];
        const ver = (linha, texto, estado = "", comprou = false) => foto(linha, texto, [
          { nome: "No banco", itens: [item(livres, "livres", estado)] },
          { nome: "Compras", itens: compras.map((p, i) => item(p, "", comprou && i === compras.length - 1 ? "atual" : "pronto")) },
        ], [conta("Linhas alteradas", mudou), conta("Ingressos vendidos", compras.length)]);
        const pedir = (p) => {
          const antes = livres;
          mudou = livres >= 1 ? 1 : 0;
          livres -= mudou;
          ver(mudou ? 0 : 1, mudou ? `${p}: ${antes} é pelo menos 1. O banco testa e grava num comando só: fica ${livres}.` : `${p}: ${antes} não é pelo menos 1. Nenhuma linha muda.`, mudou ? "atual" : "marcado");
          if (mudou) { compras.push(p); ver(2, `Mudou 1 linha: a compra de ${p} é gravada.`, "", true); }
          else ver(3, `Mudou 0: o programa avisa ${p} de que acabou, e não grava a compra.`);
        };
        ver(0, "Resta um ingresso. Agora a decisão vai dentro do próprio comando.");
        pedir("Ana");
        pedir("Beto");
        ver(1, `Um lugar, ${compras.length} ingresso. Se os dois chegam juntos, o PostgreSQL faz o segundo esperar e testa de novo.`);
      },
    },
    versao: {
      titulo: "A versão da página",
      codigo: ["abre: guarda texto e versão", "UPDATE ... versão + 1", "  WHERE versão = a que abri", "mudou 0? alguém passou antes"],
      rodar(foto) {
        let pagina = { texto: "original", versao: 1 };
        const abertas = {};
        let mudou = "-";
        const ver = (linha, texto, quem = "", estado = "") => foto(linha, texto, [
          { nome: "No banco", itens: [item(pagina.texto, `versão ${pagina.versao}`, estado)] },
          { nome: "Telas abertas", itens: Object.entries(abertas).map(([p, a]) => item(p, `abriu a versão ${a}`, p === quem ? "marcado" : "")) },
        ], [conta("Linhas alteradas", mudou)]);
        const abrir = (p, texto) => { abertas[p] = pagina.versao; ver(0, texto, p); };
        const salvar = (p, novo, sim, nao) => {
          mudou = pagina.versao === abertas[p] ? 1 : 0;
          if (mudou) pagina = { texto: novo, versao: pagina.versao + 1 };
          ver(mudou ? 1 : 2, mudou ? sim : nao, p, mudou ? "atual" : "marcado");
        };
        ver(0, "Uma página de texto que duas pessoas vão editar. Ninguém pode segurar a trava por meia hora.");
        abrir("Ana", "Ana abre a página. A tela dela guarda: versão 1.");
        abrir("Beto", "Beto abre a mesma página, também na versão 1.");
        salvar("Ana", "da Ana", "Ana salva. A versão ainda é 1: grava, e a versão vai a 2.", "");
        salvar("Beto", "do Beto", "", "Beto salva. Ele abriu a 1, e o banco está na 2: nenhuma linha muda.");
        ver(3, "O programa vê o 0 e avisa: “alguém alterou esta página”. O texto da Ana não se perde.", "Beto");
        abrir("Beto", "Beto abre de novo, agora na versão 2, e junta o texto dele ao da Ana.");
        salvar("Beto", "da Ana e do Beto", "Beto salva. As versões batem, e a página vai à versão 3.", "");
      },
    },
  });
})();
