// As cenas da aula: HTML e elementos.
globalThis.Laboratorio = Cenas((() => {
  const arvore = (raiz) => Object.fromEntries(Analise.linhas(raiz).map(({ nivel, texto }, i) => [`${i + 1}. ${"  ".repeat(nivel)}${texto}`, ""]));
  const celulas = (comTitulo) => {
    const t = comTitulo ? "th" : "td";
    return `<table><tr><${t}>Prato</${t}><${t}>Preço</${t}></tr><tr><${t}>Sopa</${t}><td>12</td></tr><tr><${t}>Torta</${t}><td>9</td></tr></table>`;
  };

  return {
    ler: {
      titulo: "O navegador monta a árvore",
      codigo: ["<main>", "  <h1>Cantina</h1>", "  <p>Sopa <strong>quente</strong></p>", "</main>"],
      rodar(m, foto) {
        const linhasDe = [0, 1, 1, 1, 2, 2, 2, 2, 2, 2, 3];
        let passo = 0;
        Analise.analisar(this.codigo.join("\n"), ({ pedaco, raiz, abertos }) => {
          m.paineis = { "Abertos agora": { pilha: abertos.join(" > ") || "nada" }, "Árvore": arvore(raiz) };
          const pai = abertos.at(pedaco.tipo === "abre" ? -2 : -1);
          const textos = {
            abre: `<${pedaco.nome}> abre um elemento. ${pai ? `Ele entra como filho de <${pai}>.` : "É o primeiro da árvore."}`,
            texto: `O texto "${pedaco.texto}" entra em <${pai}>.`,
            fecha: `</${pedaco.nome}> fecha. ${pai ? `O que vier agora volta a ser filho de <${pai}>.` : "A árvore está pronta."}`,
          };
          foto(linhasDe[passo++], textos[pedaco.tipo]);
        });
      },
    },
    cruzadas: {
      titulo: "Erro: fechar na ordem trocada",
      codigo: ["<p>Fale com <strong>Ana</p></strong>", "<p>Fale com <strong>Ana</strong></p>"],
      rodar(m, foto) {
        const { problemas } = Analise.analisar(this.codigo[0]);
        m.paineis = { "Abertos agora": { pilha: "p > strong" } };
        foto(0, "O <strong> abriu por último, dentro do <p>.");
        foto(0, "Chegou o </p>, com o <strong> ainda aberto.", { falha: problemas[0].replace(/\.$/, ""), olha: ["Abertos agora.pilha"] });
        m.paineis["Abertos agora"].pilha = "nada";
        foto(1, "O certo é como caixas: fecha primeiro a de dentro. O navegador não avisa do erro. Ele conserta como pode, e a página pode sair diferente.");
      },
    },
    linhas: {
      titulo: "Bloco e em linha",
      codigo: ["<p>Bom dia!</p>", "<p>Hoje tem</p>", "<strong>sopa</strong>", "<a href=\"#\">e torta</a>"],
      rodar(m, foto) {
        const linha = {};
        m.paineis = { "Na página": linha };
        linha["linha 1"] = "Bom dia!";
        foto(0, "O <p> é de bloco: começa numa linha nova e ocupa toda a largura.");
        linha["linha 2"] = "Hoje tem";
        foto(1, "Outro bloco, outra linha. Sobra espaço à direita, mas ninguém entra ali.");
        linha["linha 3"] = "sopa";
        foto(2, "O <strong> é em linha. Ele só foi para baixo porque o bloco de cima ocupa a linha inteira.");
        linha["linha 3"] = "sopa e torta";
        foto(3, "Outro em linha: continua ao lado, como uma palavra depois da outra.");
      },
    },
    charset: {
      titulo: "Erro: a página sem charset",
      codigo: ["<title>Pão</title>", '<meta charset="utf-8">'],
      rodar(m, foto) {
        const bytes = new TextEncoder().encode("Pão");
        const ler = (tabela) => new TextDecoder(tabela).decode(bytes);
        m.paineis = { "No arquivo": Object.fromEntries([...bytes].map((b, i) => [`byte ${i + 1}`, b])) };
        foto(0, "O arquivo guarda números. Em UTF-8, o ã ocupa dois.");
        m.saida = [ler("windows-1252")];
        foto(0, "Sem o charset, o navegador pode usar outra tabela, em que cada byte é uma letra.", { falha: "os dois bytes do ã viraram duas letras", olha: ["No arquivo.byte 2", "No arquivo.byte 3"] });
        m.saida = [ler("utf-8")];
        foto(1, "Com o charset certo, os dois bytes voltam a ser uma letra. Esta linha vai no começo do <head>.");
      },
    },
    caminhos: {
      titulo: "Para onde vai cada caminho",
      codigo: ['<a href="torta.html">', '<img src="fotos/bolo.jpg">', '<a href="../index.html">', '<a href="/contato.html">', '<a href="#preparo">', '<a href="https://horta.example/">'],
      rodar(m, foto) {
        const aqui = "https://cantina.example/receitas/doces/bolo.html";
        m.paineis = { "Página aberta": { "endereço": aqui }, "Vai para": {} };
        const textos = [
          "Só o nome: procura na mesma pasta da página.",
          "Pasta e nome: desce para a pasta fotos.",
          "Dois pontos: sobe uma pasta, de doces para receitas.",
          "Barra no começo: parte da raiz do site, não importa onde a página esteja. Num arquivo aberto sem servidor, a raiz é a do disco, e o link quebra.",
          "Cerquilha: a mesma página, no elemento com id preparo.",
          "Endereço completo: outro site. É o único que não depende da página aberta.",
        ];
        this.codigo.forEach((linha, i) => {
          const alvo = /"(.*)"/.exec(linha)[1];
          m.paineis["Vai para"] = { "endereço": new URL(alvo, aqui).href };
          foto(i, textos[i], { olha: ["Página aberta.endereço"] });
        });
      },
    },
    imagem: {
      titulo: "Para que serve o alt",
      codigo: ['<img src="bolo.jpg" alt="Bolo de cenoura com calda">', '<img src="blo.jpg" alt="Bolo de cenoura com calda">', '<img src="blo.jpg">', '<img src="enfeite.svg" alt="">'],
      rodar(m, foto) {
        const mostrar = (visto, ouvido) => (m.paineis = { "Quem vê": { recebe: visto }, "Quem ouve": { recebe: ouvido } });
        mostrar("a foto", "Bolo de cenoura com calda, imagem");
        foto(0, "O leitor de tela lê o alt no lugar da foto.");
        mostrar("Bolo de cenoura com calda", "Bolo de cenoura com calda, imagem");
        foto(1, "O nome do arquivo está errado, e a foto não veio. O alt aparece no lugar.");
        mostrar("um ícone quebrado", "blo.jpg, imagem");
        foto(2, "Sem alt, ninguém sabe o que era. Alguns leitores leem o nome do arquivo.");
        mostrar("o enfeite", "nada");
        foto(3, "Se a imagem é só enfeite, deixe o alt vazio. Vazio é diferente de ausente: diz que pode pular.");
      },
    },
    tabela: {
      titulo: "Uma célula com e sem título",
      codigo: ["<tr> <td>Prato</td> <td>Preço</td> </tr>", "<tr> <th scope=\"col\">Prato</th> <th scope=\"col\">Preço</th> </tr>", "<tr> <th scope=\"row\">Torta</th> <td>9</td> </tr>"],
      rodar(m, foto) {
        const ouvir = (comTitulo) => Analise.lerCelula(Analise.analisar(celulas(comTitulo)).raiz, 2, 1);
        m.paineis = { "Célula do preço da torta": { "quem vê": "9, na linha Torta e na coluna Preço", "quem ouve": ouvir(false) } };
        foto(0, "Tudo é <td>. Quem vê entende pela posição. Quem ouve recebe um número solto.");
        m.paineis["Célula do preço da torta"]["quem ouve"] = ouvir(true);
        foto(1, "Com <th>, o navegador sabe qual célula é título, e o leitor de tela pode dizer a linha e a coluna.");
        foto(2, "O scope diz se o título vale para a coluna ou para a linha.", { olha: ["Célula do preço da torta.quem ouve"] });
      },
    },
    semantica: {
      titulo: "Tudo é div",
      codigo: ['<div class="topo">', '<div class="menu">', '<div class="conteudo">', '<div class="rodape">', "<header> <nav> <main> <footer>"],
      rodar(m, foto) {
        const REGIOES = { header: "banner", nav: "navegação", main: "principal", footer: "informações" };
        const regioes = (tags) => Object.fromEntries(tags.filter((t) => REGIOES[t]).map((t) => [`<${t}>`, REGIOES[t]]));
        m.paineis = { "Regiões para pular": regioes(["div"]) };
        foto(0, "Para quem escreveu, a classe diz tudo. Para o navegador, classe é só um nome.");
        foto(2, "São quatro caixas iguais. O leitor de tela não tem para onde pular.");
        m.paineis["Regiões para pular"] = regioes(["header", "nav", "main", "footer"]);
        foto(4, "Com os elementos certos, a página fica igual na tela e ganha regiões. Uma tecla leva direto ao conteúdo.");
      },
    },
    cabeca: {
      titulo: "Onde aparece o que está no head",
      codigo: ["<title>Bolo de cenoura · Cantina</title>", '<meta name="description" content="Pronto em 50 minutos.">', '<link rel="icon" href="icone.svg">', '<meta property="og:title" content="Bolo de cenoura">', '<meta property="og:image" content="https://cantina.example/bolo.jpg">'],
      rodar(m, foto) {
        m.paineis = { "Aba do navegador": {}, "Resultado da busca": {}, "Cartão ao compartilhar": {} };
        m.paineis["Aba do navegador"].texto = m.paineis["Resultado da busca"]["título"] = "Bolo de cenoura · Cantina";
        foto(0, "O título vai para a aba, para os favoritos e, quase sempre, para a busca.");
        m.paineis["Resultado da busca"]["descrição"] = "Pronto em 50 minutos.";
        foto(1, "A descrição pode aparecer embaixo do título na busca. O buscador pode escolher outro trecho.");
        m.paineis["Aba do navegador"]["ícone"] = "icone.svg";
        foto(2, "O <link> liga a página a outro arquivo: aqui, o ícone. O mais usado liga o CSS.");
        m.paineis["Cartão ao compartilhar"]["título"] = "Bolo de cenoura";
        foto(3, "As etiquetas og: montam o cartão nas redes e nos aplicativos de mensagem.");
        m.paineis["Cartão ao compartilhar"].imagem = "bolo.jpg";
        foto(4, "A imagem precisa do endereço completo, porque quem lê é outro site.");
      },
    },
    ids: {
      titulo: "Erro: dois elementos com o mesmo id",
      codigo: ['<a href="#preco">Ver o preço</a>', '<h2 id="preco">Preço da sopa</h2>', '<h2 id="preco">Preço da torta</h2>'],
      rodar(m, foto) {
        const { problemas } = Analise.analisar(`<h1>x</h1>${this.codigo.join("")}`);
        m.paineis = { "O link leva a": { destino: "?" } };
        foto(0, "O link procura o elemento com o id preco.");
        m.paineis["O link leva a"].destino = "Preço da sopa";
        foto(1, "Achou o primeiro e parou aí.");
        foto(2, "Este nunca será alcançado. Um id é único na página. Para repetir, use class.", { falha: problemas[0].replace(/\.$/, "") });
      },
    },
  };
})());
