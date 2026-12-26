// As cenas da aula: elementos da página.
globalThis.Laboratorio = Cenas((() => {
  const R = Regras;
  const sim = (v) => (v ? "vale" : "não vale");

  return {
    media: {
      titulo: "A regra depende da janela",
      codigo: ["body { background: blue; }", "@media (max-width: 600px) { body { background: red; } }", "@media (min-width: 800px) { body { background: green; } }"],
      rodar(m, foto) {
        const consultas = this.codigo.slice(1).map((l) => /@media (.+?) \{/.exec(l)[1]);
        const mostrar = (largura) => {
          const [estreita, larga] = consultas.map((c) => R.media(c, { largura, altura: 700 }));
          m.paineis = { Janela: { largura: `${largura}px` }, Regras: { "até 600": sim(estreita), "de 800 em diante": sim(larga) }, Fundo: { cor: larga ? "verde" : estreita ? "vermelho" : "azul" } };
        };
        mostrar(500);
        foto(1, "Janela de 500. A primeira consulta vale, e o vermelho cobre o azul.");
        mostrar(700);
        foto(0, "Em 700 nenhuma vale. Fica a regra de fora.");
        mostrar(800);
        foto(2, "Em 800 a segunda já vale: min-width inclui o próprio número.");
      },
    },
    sumir: {
      titulo: "Três jeitos de esconder",
      codigo: ["<p>Um</p> <p>Dois</p> <p>Três</p>", ".dois { display: none; }", ".dois { visibility: hidden; }", ".dois { opacity: 0; }"],
      rodar(m, foto) {
        const mostrar = (...v) => (m.paineis["O segundo parágrafo"] = Object.fromEntries(["aparece", "ocupa lugar", "recebe clique", "o leitor de tela lê"].map((k, i) => [k, v[i] ? "sim" : "não"])));
        mostrar(1, 1, 1, 1);
        foto(0, "Tudo normal.");
        mostrar(0, 0, 0, 0);
        foto(1, "display: none tira da página. O terceiro sobe para o lugar dele.");
        mostrar(0, 1, 0, 0);
        foto(2, "visibility: hidden deixa o buraco.");
        mostrar(0, 1, 1, 1);
        foto(3, "opacity: 0 só deixa transparente. Ele ainda recebe clique e é lido: não serve para esconder conteúdo.");
      },
    },
    posicao: {
      titulo: "O lugar de cada position",
      codigo: [".selo { position: static; top: 10px; }", ".selo { position: relative; top: 10px; }", ".selo { position: absolute; top: 10px; }", ".cartao { position: relative; }", ".selo { position: fixed; top: 10px; }"],
      rodar(m, foto) {
        const mostrar = (conta, guarda, rola) => (m.paineis["O selo"] = { "conta a partir de": conta, "guarda o lugar": guarda, "rola com a página": rola });
        mostrar("ignora o top", "sim", "sim");
        foto(0, "O padrão. top, right, bottom e left não fazem nada.");
        mostrar("onde ele estaria", "sim", "sim");
        foto(1, "relative desce 10 a partir do lugar dele. O buraco fica.");
        mostrar("o começo da página", "não", "sim");
        foto(2, "absolute sai da fila. Sem nenhum ancestral posicionado, conta a partir da página.");
        mostrar("o cartão", "não", "sim");
        foto(3, "Com relative no cartão, o selo passa a contar a partir dele. É o par mais usado.");
        mostrar("a janela", "não", "não");
        foto(4, "fixed fica preso na janela. Um transform num ancestral muda isso, e ele passa a contar a partir desse ancestral.");
      },
    },
    grudar: {
      titulo: "O título que gruda",
      codigo: ["section { height: 500px; }  /* começa em 200 */", "h2 { position: sticky; top: 0; height: 50px; }"],
      rodar(m, foto) {
        const h2 = { natural: 200, altura: 50, fimDoPai: 700, topo: 0 };
        const mostrar = (rolagem) => (m.paineis = { "Página": { rolou: `${rolagem}px` }, "Título": { "aparece em": `${R.grudar(h2, rolagem)}px` } });
        mostrar(0);
        foto(0, "Sem rolar, ele está no lugar dele.");
        mostrar(150);
        foto(1, "Rolou 150, ele subiu 150. Por enquanto, é um elemento comum.");
        mostrar(400);
        foto(1, "Ele chegou ao topo e grudou.");
        mostrar(680);
        foto(0, "A seção está acabando. Ele não sai de dentro dela, e sobe junto.");
      },
    },
    pilha: {
      titulo: "Erro: o z-index 999 que perde",
      codigo: [".menu { position: relative; z-index: 1; }", ".menu .aviso { position: absolute; z-index: 999; }", ".foto { position: relative; z-index: 2; }", ".menu { z-index: 3; }"],
      rodar(m, foto) {
        const menu = { nome: "menu", posicionada: true, z: 1, filhos: [] };
        const tela = { nome: "página", filhos: [menu] };
        const mostrar = () => (m.paineis["De trás para a frente"] = Object.fromEntries(R.pilha(tela).map((n, i) => [i + 1, n])));
        mostrar();
        foto(0, "O menu abre uma camada só dele, a de número 1.");
        menu.filhos.push({ nome: "aviso", posicionada: true, z: 999 });
        mostrar();
        foto(1, "O 999 vale dentro da camada do menu.");
        tela.filhos.push({ nome: "foto", posicionada: true, z: 2 });
        mostrar();
        foto(2, "Lá fora, a disputa é entre o menu, 1, e a foto, 2.", { falha: "a foto cobre o aviso, mesmo com 999" });
        menu.z = 3;
        mostrar();
        foto(3, "O conserto é no pai. O menu passa para 3 e leva o aviso junto.");
      },
    },
    float: {
      titulo: "O texto em volta da figura",
      codigo: ["figure { float: left; width: 100px; height: 120px; }", "p { }", "footer { }", "footer { clear: both; }", "article { display: flow-root; }"],
      rodar(m, foto) {
        m.paineis = { "Página": { figura: "encosta à esquerda" } };
        foto(0, "float tira a figura da fila e a encosta num lado.");
        m.paineis["Página"].texto = "em volta da figura";
        foto(1, "As linhas do texto encurtam para dar lugar. É para isto que o float serve.");
        m.paineis["Página"]["rodapé"] = "ao lado da figura";
        foto(2, "O texto era curto, e o rodapé subiu para o lado da figura.");
        m.paineis["Página"]["rodapé"] = "abaixo da figura";
        foto(3, "clear manda descer até passar das figuras flutuantes.");
        m.paineis["Página"].artigo = "cresce até conter a figura";
        foto(4, "Um pai só com flutuantes teria altura zero. flow-root resolve. Para colunas, use flex ou grid.");
      },
    },
    grade: {
      titulo: "A conta é das linhas, não das colunas",
      codigo: [".pagina { display: grid; grid-template-columns: repeat(4, 1fr); }", ".a { grid-column: 1 / 3; }", ".b { grid-column: 3 / span 2; }", ".c { grid-column: 1 / -1; }"],
      rodar(m, foto) {
        m.paineis = { "Colunas ocupadas": {} };
        const linhas = "Quatro colunas têm cinco linhas, de 1 a 5, contando as bordas.";
        m.paineis["Colunas ocupadas"].todas = "1, 2, 3, 4";
        foto(0, linhas);
        const textos = ["Da linha 1 até a linha 3: são duas colunas, a 1 e a 2.", "Começa na linha 3 e ocupa 2.", "-1 é a última linha. Ocupa tudo, sem precisar saber quantas são."];
        this.codigo.slice(1).forEach((l, i) => {
          m.paineis["Colunas ocupadas"][".abc".slice(i + 1, i + 2)] = R.ocupar(/: (.+);/.exec(l)[1], 4).join(", ");
          foto(i + 1, textos[i]);
        });
      },
    },
    linha: {
      titulo: "A altura da linha que os filhos herdam",
      codigo: ["article { font-size: 16px; line-height: 1.5em; }", "h2 { font-size: 40px; }", "article { line-height: 1.5; }"],
      rodar(m, foto) {
        m.paineis = { Artigo: { letra: "16px", "altura da linha": `${16 * 1.5}px` } };
        foto(0, "1.5em vira 24px na hora.");
        m.paineis["Título"] = { letra: "40px", "altura da linha": `${16 * 1.5}px` };
        foto(1, "O título herda os 24px prontos. A letra é maior que a linha, e as linhas se atropelam.", { olha: ["Artigo.altura da linha"] });
        m.paineis["Título"]["altura da linha"] = `${40 * 1.5}px`;
        foto(2, "Sem unidade, o que se herda é o número. Cada um multiplica pela própria letra.", { olha: ["Título.letra"] });
      },
    },
    reticencias: {
      titulo: "O texto que não cabe",
      codigo: [".nome { width: 9ch; font-family: monospace; }", ".nome { white-space: nowrap; }", ".nome { overflow: hidden; }", ".nome { text-overflow: ellipsis; }"],
      rodar(m, foto) {
        m.paineis = { "Na tela": { linhas: 2, texto: "Bicicleta / vermelha" } };
        foto(0, "A caixa tem 9 letras de largura. O texto quebra no espaço.");
        m.paineis["Na tela"] = { linhas: 1, texto: "Bicicleta vermelha" };
        foto(1, "nowrap proíbe a quebra. O texto vaza para fora da caixa.");
        m.paineis["Na tela"].texto = "Bicicleta";
        foto(2, "hidden corta o que passa. Ninguém fica sabendo que havia mais.");
        m.paineis["Na tela"].texto = "Biciclet…";
        foto(3, "Agora as reticências avisam. São precisas as três regras juntas.");
      },
    },
    cantos: {
      titulo: "Do canto redondo à pílula",
      codigo: ["button { width: 200px; height: 40px; }", "button { border-radius: 8px; }", "button { border-radius: 999px; }", "img { width: 80px; height: 80px; border-radius: 50%; }"],
      rodar(m, foto) {
        m.paineis = { Caixa: { largura: "200px", altura: "40px" }, "Raio de cada canto": { usado: "0px" } };
        foto(0, "Cantos retos.");
        m.paineis["Raio de cada canto"].usado = `${R.cantos(200, 40, [8, 8, 8, 8])[0]}px`;
        foto(1, "Um valor vale para os quatro cantos.");
        m.paineis["Raio de cada canto"].usado = `${R.cantos(200, 40, [999, 999, 999, 999])[0]}px`;
        foto(2, "Dois cantos de 999 não cabem em 40 de altura. O navegador reduz todos até caberem: meia altura, uma pílula.", { olha: ["Caixa.altura"] });
        m.paineis.Caixa = { largura: "80px", altura: "80px" };
        m.paineis["Raio de cada canto"].usado = `${R.cantos(80, 80, [40, 40, 40, 40])[0]}px`;
        foto(3, "50% do lado, num quadrado: um círculo.");
      },
    },
    envio: {
      titulo: "O que o formulário envia",
      codigo: ['<input name="nome" value="Ana Lima">', '<input value="sem name">', '<input type="checkbox" name="aviso" value="sim">', '<input type="checkbox" name="aviso" value="sim" checked>', '<input type="radio" name="turno" value="noite" checked>', '<input name="codigo" value="7" disabled>', "<button>Enviar</button>"],
      rodar(m, foto) {
        const campos = [{ nome: "nome", valor: "Ana Lima" }];
        const mostrar = () => (m.paineis.Envio = { dados: R.enviar(campos) });
        mostrar();
        foto(0, "Vai o name e o value. O espaço vira um sinal de mais.");
        campos.push({ valor: "sem name" });
        mostrar();
        foto(1, "Sem name, o campo não vai. É o esquecimento mais comum.");
        campos.push({ nome: "aviso", valor: "sim", tipo: "checkbox" });
        mostrar();
        foto(2, "Uma caixa desmarcada não envia nada, nem um não.");
        campos.at(-1).marcado = true;
        mostrar();
        foto(3, "Marcada, vai o value dela.");
        campos.push({ nome: "turno", valor: "noite", tipo: "radio", marcado: true });
        mostrar();
        foto(4, "Dos radios com o mesmo name, vai só o marcado.");
        campos.push({ nome: "codigo", valor: "7", desligado: true });
        mostrar();
        foto(5, "Desligado não vai. Para mostrar sem deixar mudar, e enviar, use readonly.");
        m.saida.push("O navegador abre a página do action com estes dados.");
        foto(6, "Um botão dentro do formulário envia, se você não disser outro type.");
      },
    },
    validar: {
      titulo: "Erro: 23 não é um número aceito?",
      codigo: ['<input type="number" min="10" max="100" step="5" required>', "digitar: (nada)", "digitar: 8", "digitar: 23", "digitar: 25"],
      rodar(m, foto) {
        const regra = { min: 10, max: 100, passo: 5 };
        m.paineis = { Aceita: { valores: "10, 15, 20 … 95, 100" } };
        foto(0, "O passo conta a partir do mínimo.");
        m.paineis.Campo = { valor: "vazio", problema: "obrigatório" };
        foto(1, "required recusa o vazio. Sem ele, vazio passaria.");
        for (const [i, valor, texto] of [[2, 8, "min barra o que é pequeno."], [3, 23, "Está entre 10 e 100, mas não cai num passo de 5."]]) {
          m.paineis.Campo = { valor, problema: R.numero(valor, regra) };
          foto(i, texto, valor === 23 ? { falha: "o navegador não envia, e sugere 20 ou 25", olha: ["Aceita.valores"] } : {});
        }
        m.paineis.Campo = { valor: 25, problema: R.numero(25, regra) || "nenhum" };
        foto(4, "Passou. O servidor confere tudo de novo: qualquer um consegue enviar dados sem usar a sua página.");
      },
    },
  };
})());
