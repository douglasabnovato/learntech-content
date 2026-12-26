// As cenas da aula: HTML semântico e flexbox.
globalThis.Laboratorio = Cenas((() => {
  const { repartir, quebrar, justificar, faixas } = Medidas;
  const px = (n) => `${Math.round(n * 10) / 10}px`.replace(".", ",");
  const nomear = (lista) => Object.fromEntries(lista.map((v, i) => [`item ${i + 1}`, v]));
  const item = (base, cresce = 0, encolhe = 1, minimo = 0) => ({ base, cresce, encolhe, minimo });

  return {
    escolher: {
      titulo: "Qual elemento usar?",
      codigo: ["São links para navegar pelo site?", "Faz sentido sozinho, em outra página?", "É um assunto da página, com título?", "É só uma caixa para o CSS?"],
      rodar(m, foto) {
        m.paineis = { Trechos: { "menu do topo": "?", "notícia da capa": "?", "previsão do tempo": "?", "faixa colorida": "?" } };
        const t = m.paineis.Trechos;
        t["menu do topo"] = "nav";
        foto(0, "Pergunte nesta ordem e pare no primeiro sim. O menu é navegação: <nav>.");
        t["notícia da capa"] = "article";
        foto(1, "A notícia pode ir inteira para outro site ou para um leitor de notícias: <article>.");
        t["previsão do tempo"] = "section";
        foto(2, "É uma parte desta página, com título próprio: <section>.");
        t["faixa colorida"] = "div";
        foto(3, "Não significa nada: só segura a cor. O <div> é para isso.");
      },
    },
    regioes: {
      titulo: "O mesmo header, dois papéis",
      codigo: ["<body>", "  <header>Jornal da Vila</header>", "  <main>", "    <article>", "      <header>Chuva no sábado</header>", "      <footer>Por Ana</footer>", "    </article>", "  </main>", "  <footer>Contato</footer>"],
      rodar(m, foto) {
        const r = {};
        m.paineis = { "Regiões da página": r };
        r["Jornal da Vila"] = "topo da página";
        foto(1, "Direto na página, o <header> é o topo do site, e vira uma região.");
        r["Chuva no sábado..."] = "principal";
        foto(2, "O <main> é o conteúdo central. Só um visível por página.");
        foto(4, "Dentro do <article>, o <header> é só a abertura da notícia. Não vira região.");
        foto(5, "O <footer> da notícia fala da notícia: quem escreveu, quando.");
        r.Contato = "rodapé da página";
        foto(8, "Este <footer> está direto na página, e volta a ser uma região.");
      },
    },
    crescer: {
      titulo: "flex-grow reparte a sobra",
      codigo: [".linha { display: flex; width: 600px; }", ".linha > * { flex-basis: 100px; }", ".b { flex-grow: 1; }", ".c { flex-grow: 2; }"],
      rodar(m, foto) {
        const mostrar = (...cresce) => (m.paineis.Largura = nomear(repartir(600, cresce.map((c) => item(100, c))).map(px)));
        mostrar(0, 0, 0);
        m.paineis.Conta = { sobra: "600 - 300 = 300px" };
        foto(1, "Três itens de 100. Sobram 300, e ninguém pede.");
        mostrar(0, 1, 0);
        foto(2, "Só o item 2 cresce. Ele fica com a sobra inteira: 100 + 300.", { olha: ["Conta.sobra"] });
        mostrar(0, 1, 2);
        m.paineis.Conta["cada parte"] = "300 / 3 = 100px";
        foto(3, "Agora são três partes: uma do item 2 e duas do item 3. O que se reparte é a sobra. Por isso o item 3 não tem o dobro do item 2.", { olha: ["Conta.sobra"] });
      },
    },
    encolher: {
      titulo: "flex-shrink reparte o que falta",
      codigo: [".linha { display: flex; width: 400px; }", ".a, .b { flex-basis: 200px; }", ".c { flex-basis: 100px; }", ".c { flex-shrink: 0; }"],
      rodar(m, foto) {
        m.paineis = { Largura: nomear([200, 200, 100].map(px)), Conta: { falta: "500 - 400 = 100px" } };
        foto(2, "Os itens pedem 500, e há 400. Alguém precisa ceder.");
        m.paineis.Largura = nomear(repartir(400, [item(200), item(200), item(100)]).map(px));
        foto(0, "Todos encolhem por padrão, e quem é maior cede mais: 40, 40 e 20.", { olha: ["Conta.falta"] });
        m.paineis.Largura = nomear(repartir(400, [item(200), item(200), item(100, 0, 0)]).map(px));
        foto(3, "Com 0, o item 3 não cede. Os outros dois dividem a falta.", { olha: ["Conta.falta"] });
      },
    },
    umOuAuto: {
      titulo: "flex: 1 e flex: auto",
      codigo: [".linha { display: flex; width: 600px; }", ".item { flex: auto; }", ".item { flex: 1; }"],
      rodar(m, foto) {
        m.paineis = { "Texto ocupa": nomear([60, 120, 240].map(px)), Largura: nomear([60, 120, 240].map(px)) };
        foto(0, "Os textos têm tamanhos diferentes. Sobram 180.");
        m.paineis.Largura = nomear(repartir(600, [60, 120, 240].map((b) => item(b, 1))).map(px));
        foto(1, "auto parte do tamanho do texto e soma 60 a cada um. Continuam diferentes.", { olha: ["Texto ocupa.item 1", "Texto ocupa.item 2", "Texto ocupa.item 3"] });
        m.paineis.Largura = nomear(repartir(600, [60, 120, 240].map((min) => item(0, 1, 1, min))).map(px));
        foto(2, "1 parte do zero, e tentaria dar 200 a cada um. Mas o item 3 precisa de 240, e os outros dividem o resto.", { olha: ["Texto ocupa.item 3"] });
      },
    },
    quebrar: {
      titulo: "flex-wrap: passar para a linha de baixo",
      codigo: [".linha { display: flex; gap: 20px; }", ".item { flex: 0 0 150px; }", ".linha { flex-wrap: wrap; }", ".item { flex: 1 0 150px; }"],
      rodar(m, foto) {
        const linhas = quebrar(500, [150, 150, 150, 150], 20);
        const texto = (l) => l.map((k) => k + 1).join(", ");
        m.paineis = { "Caixa de 500px": { "linha 1": "1, 2, 3, 4" }, Largura: nomear([150, 150, 150, 150].map(px)) };
        foto(1, "Quatro itens de 150 e três vãos de 20 pedem 660. Sem quebra e sem encolher, eles passam da caixa.");
        m.paineis["Caixa de 500px"] = Object.fromEntries(linhas.map((l, i) => [`linha ${i + 1}`, texto(l)]));
        foto(2, "Com wrap, cabem três (490), e o quarto desce.");
        m.paineis.Largura = Object.fromEntries(linhas.flatMap((l) => repartir(500, l.map(() => item(150, 1, 0)), 20).map((t, i) => [`item ${l[i] + 1}`, px(t)])));
        foto(3, "Se eles também crescem, cada linha reparte a sua própria sobra. O quarto fica com a linha toda.", { olha: ["Caixa de 500px.linha 1", "Caixa de 500px.linha 2"] });
      },
    },
    justificar: {
      titulo: "Onde vai a sobra: justify-content",
      codigo: ["flex-start", "center", "flex-end", "space-between", "space-around", "space-evenly"].map((v) => `justify-content: ${v};`),
      rodar(m, foto) {
        const textos = ["A caixa tem 600, e os três itens, 100 cada. Sobram 300, que ficam no fim.", "A sobra se divide entre os dois lados.", "A sobra toda fica no começo.", "Nada nas pontas. A sobra vai para os dois vãos: 150 em cada.", "Cada item leva 50 de cada lado. Entre dois itens dá 100, o dobro da ponta.", "Os quatro espaços são iguais: 75."];
        this.codigo.forEach((linha, i) => {
          m.paineis["Começa em"] = nomear(justificar(600, [100, 100, 100], /: (.*);/.exec(linha)[1]).map(px));
          foto(i, textos[i]);
        });
      },
    },
    eixos: {
      titulo: "Virar o eixo",
      codigo: ["flex-direction: row;", "justify-content: center;", "align-items: center;", "flex-direction: column;"],
      rodar(m, foto) {
        m.paineis = { "Na horizontal": { propriedade: "justify-content", valor: "flex-start" }, "Na vertical": { propriedade: "align-items", valor: "stretch" } };
        foto(0, "Em row, o eixo principal é o da leitura. O justify-content cuida dele, e o align-items, do outro.");
        m.paineis["Na horizontal"].valor = "center";
        foto(1, "Centraliza na horizontal.");
        m.paineis["Na vertical"].valor = "center";
        foto(2, "Centraliza na vertical, se a caixa for mais alta que os itens.");
        m.paineis = { "Na horizontal": { propriedade: "align-items", valor: "center" }, "Na vertical": { propriedade: "justify-content", valor: "center" } };
        foto(3, "Em column, os papéis trocam. Decore assim: justify segue a direção dos itens, e align cruza.");
      },
    },
    altura: {
      titulo: "Erro: centralizar sem altura",
      codigo: [".tela { display: flex; }", ".tela { align-items: center; }", ".tela { min-height: 100vh; }"],
      rodar(m, foto) {
        const c = { "altura da caixa": "80px", "altura do item": "80px", "espaço em cima": "0px" };
        m.paineis = { Medidas: c };
        foto(0, "A caixa tem a altura do que está dentro dela.");
        foto(1, "Nada acontece.", { falha: "não há sobra na vertical para repartir", olha: ["Medidas.altura da caixa", "Medidas.altura do item"] });
        c["altura da caixa"] = "800px";
        c["espaço em cima"] = px(justificar(800, [80], "center")[0]);
        foto(2, "Numa tela de 800, sobram 720, e metade vai para cima. O item está no meio.", { olha: ["Medidas.altura do item"] });
      },
    },
    ordem: {
      titulo: "Erro: a tela diz uma ordem, e o teclado, outra",
      codigo: ["<button>Nome</button>", "<button>Senha</button>", "<button>Entrar</button>", ".entrar { order: -1; }"],
      rodar(m, foto) {
        m.paineis = { "Na tela": { ordem: "Nome, Senha, Entrar" }, "Com Tab e em voz": { ordem: "Nome, Senha, Entrar" } };
        foto(0, "Sem mexer, as duas ordens são a do HTML.");
        m.paineis["Na tela"].ordem = "Entrar, Nome, Senha";
        foto(3, "O order muda só o desenho.", { falha: "o foco pula pela tela, e quem ouve recebe outra sequência" });
        m.paineis["Com Tab e em voz"].ordem = "Entrar, Nome, Senha";
        foto(2, "Se a ordem importa, mude o HTML. O mesmo cuidado vale para row-reverse e para as áreas do grid.");
      },
    },
    minimo: {
      titulo: "Erro: o item que não encolhe",
      codigo: [".linha { display: flex; width: 300px; }", ".nome { flex: 1; }", ".nome { min-width: 0; overflow-wrap: anywhere; }"],
      rodar(m, foto) {
        const nome = (minimo) => repartir(300, [item(0, 1, 1, minimo), item(80, 0, 0)]);
        const mostrar = (l) => (m.paineis.Largura = { nome: px(l[0]), "preço": px(l[1]), "sai da caixa": px(Math.max(0, l[0] + l[1] - 300)) });
        m.paineis.Texto = { "maior palavra": "350px" };
        mostrar(nome(350));
        foto(1, "O nome tem uma palavra enorme, sem espaço.", { falha: "o item não fica menor que a maior palavra", olha: ["Texto.maior palavra"] });
        mostrar(nome(0));
        foto(2, "min-width: 0 permite encolher, e overflow-wrap quebra a palavra. O nome fica com o que sobra do preço.");
        foto(0, "É a causa mais comum de barra de rolagem de lado numa linha flex.", { olha: ["Largura.sai da caixa"] });
      },
    },
    grid: {
      titulo: "Grid: a unidade fr",
      codigo: [".grade { display: grid; width: 800px; }", ".grade { grid-template-columns: 3fr 1fr; }", ".grade { gap: 40px; }", ".grade { grid-template-columns: 200px 3fr 1fr; }"],
      rodar(m, foto) {
        const mostrar = (texto, vao) => (m.paineis.Colunas = Object.fromEntries(faixas(800, texto, vao).map((t, i) => [`coluna ${i + 1}`, px(t)])));
        mostrar("1fr", 0);
        foto(0, "Sem dizer as colunas, há uma só, e os itens se empilham.");
        mostrar("3fr 1fr", 0);
        foto(1, "Quatro partes de 200: três para a primeira e uma para a segunda.");
        mostrar("3fr 1fr", 40);
        foto(2, "O vão sai antes da divisão: 760 em quatro partes de 190.");
        mostrar("200px 3fr 1fr", 40);
        foto(3, "O que é fixo também sai antes. Com dois vãos, sobram 520, em quatro partes de 130.");
      },
    },
  };
})());
