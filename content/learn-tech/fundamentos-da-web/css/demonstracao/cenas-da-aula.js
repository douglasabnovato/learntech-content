// As cenas da aula: CSS.
globalThis.Laboratorio = Cenas((() => {
  const C = Contas;
  const px = (n) => `${Math.round(n * 10) / 10}px`.replace(".", ",");
  const peso = (s) => C.especificidade(s).join("-");
  const LADOS = ["topo", "direita", "base", "esquerda"];

  return {
    regra: {
      titulo: "O seletor escolhe, a regra pinta",
      codigo: ['<p>Sopa</p>', '<p class="novo">Torta</p>', '<a class="novo">Suco</a>', "p { color: green; }", ".novo { font-weight: bold; }", "p.novo { color: red; }"],
      rodar(m, foto) {
        m.paineis = { Sopa: { cor: "preta", letra: "normal" }, Torta: { cor: "preta", letra: "normal" }, Suco: { cor: "preta", letra: "normal" } };
        foto(0, "Três elementos, sem nenhuma regra nossa.");
        m.paineis.Sopa.cor = m.paineis.Torta.cor = "verde";
        foto(3, "O seletor p escolhe todos os <p>. O <a> fica de fora.");
        m.paineis.Torta.letra = m.paineis.Suco.letra = "negrito";
        foto(4, "O ponto quer dizer classe. Ela vale em qualquer elemento.");
        m.paineis.Torta.cor = "vermelha";
        foto(5, "Sem espaço: um <p> que tem a classe novo. Só a torta. O espaço mudaria tudo: seria algo com a classe dentro de um <p>.");
      },
    },
    cascata: {
      titulo: "Quem ganha a disputa",
      codigo: ["p { color: green; }", "p { color: blue; }", ".aviso { color: orange; }", "#preco { color: red; }", '<p id="preco" class="aviso" style="color: purple">', "p { color: black !important; }"],
      rodar(m, foto) {
        const cores = { green: "verde", blue: "azul", orange: "laranja", red: "vermelha", purple: "roxa", black: "preta" };
        const regras = [];
        const entrar = (i, regra, texto) => {
          regras.push(regra);
          m.paineis = { Disputa: Object.fromEntries(regras.map((r, k) => [`${k + 1}. ${r.naTag ? "style na tag" : r.seletor}`, r.naTag ? "acima dos seletores" : `${peso(r.seletor)}${r.importante ? " !important" : ""}`])), "O parágrafo": { cor: cores[C.vencedora(regras).valor] } };
          foto(i, texto);
        };
        entrar(0, { seletor: "p", valor: "green" }, "O peso tem três colunas: ids, classes e elementos. O p tem 0-0-1.");
        entrar(1, { seletor: "p", valor: "blue" }, "Mesmo peso. No empate, vale a que veio por último.");
        entrar(2, { seletor: ".aviso", valor: "orange" }, "Uma classe, 0-1-0, ganha de qualquer número de elementos.");
        entrar(3, { seletor: "#preco", valor: "red" }, "Um id, 1-0-0, ganha de qualquer número de classes.");
        entrar(4, { naTag: true, valor: "purple" }, "O style escrito na tag ganha dos seletores.");
        entrar(5, { seletor: "p", valor: "black", importante: true }, "O !important passa na frente de todos. Para mudar depois, só com outro !important. Por isso, evite.");
      },
    },
    colunas: {
      titulo: "Erro: somar os pesos como se fossem um número",
      codigo: [".a.b.c.d.e.f.g.h.i.j.k { color: green; }", "#menu { color: red; }"],
      rodar(m, foto) {
        const [classes, id] = this.codigo.map((l) => l.split(" {")[0]);
        m.paineis = { Peso: { "onze classes": peso(classes) } };
        foto(0, "Onze classes: 0-11-0. Na conta de 10 por classe, daria 110.");
        m.paineis.Peso["um id"] = peso(id);
        foto(1, "Um id: 1-0-0. Na mesma conta, daria 100, e perderia.");
        m.paineis["Cor final"] = { menu: C.vencedora([{ seletor: id, valor: "vermelha" }, { seletor: classes, valor: "verde" }]).valor };
        foto(1, "Ganha o id. Compara-se coluna por coluna, da esquerda para a direita, como em medalhas: um ouro vale mais que onze pratas.", { falha: "a conta de 1000, 100, 10 e 1 só funciona com números pequenos", olha: ["Peso.onze classes", "Peso.um id"] });
      },
    },
    heranca: {
      titulo: "O que passa de pai para filho",
      codigo: ["<div>Pai <p>Filho</p></div>", "div { color: blue; }", "div { border: 1px solid; }", "div { background: yellow; }", "p { border: inherit; }"],
      rodar(m, foto) {
        m.paineis = { Pai: { cor: "preta", borda: "sem", fundo: "transparente" }, Filho: { cor: "preta", borda: "sem", fundo: "transparente" } };
        foto(0, "O <p> está dentro do <div>.");
        m.paineis.Pai.cor = m.paineis.Filho.cor = "azul";
        foto(1, "A cor do texto passa para o filho. O que é do texto costuma passar: cor, fonte, alinhamento.");
        m.paineis.Pai.borda = "1px";
        foto(2, "A borda não passa. O que é da caixa costuma ficar: borda, margem, padding, largura.", { olha: ["Filho.borda"] });
        m.paineis.Pai.fundo = "amarelo";
        foto(3, "O fundo também não passa. O filho parece amarelo porque é transparente, e se vê o pai atrás dele.", { olha: ["Filho.fundo"] });
        m.paineis.Filho.borda = "1px";
        foto(4, "inherit manda herdar o que não passaria.", { olha: ["Pai.borda"] });
      },
    },
    combinar: {
      titulo: "Dentro de, filho de, ao lado de",
      codigo: ["<nav> <a>1</a> <p> <a>2</a> </p> </nav> <a>3</a> <a>4</a>", "a", "nav a", "nav > a", "nav + a", "nav ~ a"],
      rodar(m, foto) {
        const mostrar = (...escolhidos) => (m.paineis["Links escolhidos"] = Object.fromEntries([1, 2, 3, 4].map((n) => [`link ${n}`, escolhidos.includes(n) ? "sim" : "não"])));
        mostrar();
        foto(0, "O link 1 é filho do <nav>. O 2 é neto. O 3 e o 4 vêm depois dele.");
        mostrar(1, 2, 3, 4);
        foto(1, "Só o elemento: todos.");
        mostrar(1, 2);
        foto(2, "Espaço: dentro, em qualquer nível.");
        mostrar(1);
        foto(3, "Maior que: só os filhos diretos.");
        mostrar(3);
        foto(4, "Mais: o irmão que vem logo depois.");
        mostrar(3, 4);
        foto(5, "Til: todos os irmãos que vêm depois.");
      },
    },
    caixa: {
      titulo: "Quanto mede a caixa",
      codigo: [".cartao { width: 300px; }", ".cartao { padding: 20px; }", ".cartao { border: 5px solid; }", ".cartao { margin: 10px; }", ".cartao { box-sizing: border-box; }"],
      rodar(m, foto) {
        const c = { largura: 300 };
        const mostrar = (mais) => {
          Object.assign(c, mais);
          const { conteudo, visivel, espaco } = C.caixa(c);
          m.paineis["De um lado ao outro"] = { "conteúdo": px(conteudo), "até a borda": px(visivel), "com a margem": px(espaco) };
        };
        mostrar({});
        foto(0, "Por padrão, width é a largura do conteúdo.");
        mostrar({ padding: 20 });
        foto(1, "O padding entra por fora do conteúdo: 20 de cada lado. A caixa cresceu.");
        mostrar({ borda: 5 });
        foto(2, "A borda também soma. Pedimos 300 e temos 350 na tela.");
        mostrar({ margem: 10 });
        foto(3, "A margem é espaço em volta. Ela afasta os vizinhos, mas não faz parte da caixa.");
        mostrar({ modo: "border-box" });
        foto(4, "Com border-box, width vale até a borda. Quem cede é o conteúdo. É o que quase todo projeto usa.");
      },
    },
    margens: {
      titulo: "Duas margens que viram uma",
      codigo: ["h2 { margin-bottom: 30px; }", "p { margin-top: 20px; }", "p { margin-top: -10px; }", "div { display: flex; flex-direction: column; }"],
      rodar(m, foto) {
        m.paineis = { "Entre o título e o texto": { "distância": px(C.juntar(30)) } };
        foto(0, "O título pede 30 abaixo dele.");
        m.paineis["Entre o título e o texto"]["pedido do texto"] = "20px";
        foto(1, "O texto pede 20 acima. O resultado é 30, e não 50: na vertical, margens que se encostam se juntam, e vale a maior.", { olha: ["Entre o título e o texto.distância"] });
        m.paineis["Entre o título e o texto"] = { "distância": px(C.juntar(30, -10)), "pedido do texto": "-10px" };
        foto(2, "Uma negativa desconta: 30 - 10.");
        m.paineis["Entre o título e o texto"] = { "distância": px(30 + 20), "pedido do texto": "20px" };
        foto(3, "Dentro de um flex ou grid, as margens não se juntam: 30 + 20.");
      },
    },
    atalho: {
      titulo: "Um, dois, três ou quatro valores",
      codigo: ["margin: 10px;", "margin: 10px 20px;", "margin: 10px 20px 30px;", "margin: 10px 20px 30px 40px;", "margin: 0 auto;"],
      rodar(m, foto) {
        const textos = ["Um valor vale para os quatro lados.", "Dois: primeiro topo e base, depois os lados.", "Três: topo, lados e base.", "Quatro: em sentido horário, a partir do topo. O que faltar copia o lado oposto.", "auto divide a sobra dos lados. É assim que se centraliza um bloco que tem largura definida."];
        this.codigo.forEach((linha, i) => {
          const valores = /: (.*);/.exec(linha)[1].split(" ");
          m.paineis.Margem = Object.fromEntries(C.lados(valores).map((v, k) => [LADOS[k], v]));
          foto(i, textos[i]);
        });
      },
    },
    unidades: {
      titulo: "em multiplica, rem não",
      codigo: ["html { font-size: 16px; }", "ul { font-size: 1.5em; }", "ul ul { }  /* a mesma regra, outra vez */", "ul { font-size: 1.5rem; }", "html { font-size: 20px; }  /* quem lê aumentou a letra */"],
      rodar(m, foto) {
        m.paineis = { Letra: { "página": "16px" } };
        foto(0, "16px é o padrão dos navegadores.");
        m.paineis.Letra.lista = px(16 * 1.5);
        foto(1, "No font-size, 1.5em é uma vez e meia a letra do pai.", { olha: ["Letra.página"] });
        m.paineis.Letra["lista dentro da lista"] = px(16 * 1.5 * 1.5);
        foto(2, "A lista de dentro também é <ul>. Multiplica outra vez, e a letra dispara.", { olha: ["Letra.lista"] });
        m.paineis.Letra["lista dentro da lista"] = px(16 * 1.5);
        foto(3, "rem olha sempre para a página. As duas ficam iguais.", { olha: ["Letra.página", "Letra.lista"] });
        m.paineis.Letra = { "página": "20px", lista: px(30), "lista dentro da lista": px(30) };
        foto(4, "Quem aumenta a letra no navegador leva tudo junto. Com px, nada mudaria.");
      },
    },
    cores: {
      titulo: "A mesma cor em três escritas",
      codigo: ["color: rgb(204 102 0);", "color: #cc6600;", "color: #c60;", "color: hsl(30 100% 40%);", "color: hsl(30 100% 80%);"],
      rodar(m, foto) {
        const rgb = [204, 102, 0];
        m.paineis = { Laranja: { vermelho: rgb[0], verde: rgb[1], azul: rgb[2] } };
        foto(0, "Quanto de luz vermelha, verde e azul, de 0 a 255.");
        m.paineis["Em hexadecimal"] = { valor: C.paraHex(rgb), conta: "204 = 12 × 16 + 12 = cc" };
        foto(1, "Os mesmos números, na base 16, dois dígitos para cada um.");
        m.paineis["Em hexadecimal"].curto = "#c60";
        foto(2, "Quando os pares repetem, dá para encurtar: cc, 66 e 00 viram c, 6 e 0.");
        const [h, s, l] = C.paraHsl(rgb).map(Math.round);
        m.paineis["Em HSL"] = { matiz: `${h} graus`, "saturação": `${s}%`, luminosidade: `${l}%` };
        foto(3, "HSL descreve como falamos: qual cor, quão viva, quão clara.");
        const claro = C.deHsl([h, s, 80]);
        m.paineis.Laranja = { vermelho: claro[0], verde: claro[1], azul: claro[2] };
        m.paineis["Em HSL"].luminosidade = "80%";
        delete m.paineis["Em hexadecimal"];
        foto(4, "Para clarear, muda-se um número só. Em rgb, mudariam os três.");
      },
    },
    contraste: {
      titulo: "Erro: o texto que não se lê",
      codigo: ["color: #aaaaaa;", "background: #ffffff;", "color: #595959;"],
      rodar(m, foto) {
        const conta = (cor) => C.contraste(C.deHex(cor), [255, 255, 255]).toFixed(1).replace(".", ",");
        m.paineis = { Contraste: { "mínimo para texto comum": "4,5", "mínimo para texto grande": "3" } };
        foto(0, "Cinza claro no branco. Parece elegante.");
        m.paineis.Contraste["o nosso"] = conta("#aaaaaa");
        foto(1, "O contraste vai de 1, igual, a 21, preto no branco.", { falha: "não chega nem ao mínimo do texto grande", olha: ["Contraste.mínimo para texto grande"] });
        m.paineis.Contraste["o nosso"] = conta("#595959");
        foto(2, "Um cinza mais escuro ainda é cinza, e todos leem.", { olha: ["Contraste.mínimo para texto comum"] });
      },
    },
    fundo: {
      titulo: "A imagem de fundo na caixa",
      codigo: [".topo { background-image: url(praia.jpg); }", ".topo { background-repeat: no-repeat; }", ".topo { background-size: contain; }", ".topo { background-size: cover; }", ".topo { background-position: center; }"],
      rodar(m, foto) {
        const mostrar = (l, a, sobra) => (m.paineis = { Caixa: { largura: "1000px", altura: "300px" }, Imagem: { largura: px(l), altura: px(a), resultado: sobra } });
        mostrar(400, 300, "repete e corta na borda");
        foto(0, "A imagem tem 400 por 300. Ela se repete até encher a caixa.");
        mostrar(400, 300, "sobra espaço ao lado");
        foto(1, "Uma vez só, no canto de cima, à esquerda.");
        mostrar(...C.fundo(1000, 300, 400, 300, "contain"), "aparece inteira, e sobra espaço");
        foto(2, "contain mostra a imagem toda, do maior tamanho que couber. Aqui ela já cabia justa.");
        mostrar(...C.fundo(1000, 300, 400, 300, "cover"), "cobre tudo, e some um pedaço embaixo");
        foto(3, "cover cobre a caixa toda. A altura passou de 300, e o que passa é cortado.", { olha: ["Caixa.largura", "Caixa.altura"] });
        m.paineis.Imagem.resultado = "cobre tudo, e corta igual em cima e embaixo";
        foto(4, "A posição escolhe qual parte fica à vista.");
      },
    },
  };
})());
