// As cenas da aula: JavaScript.
globalThis.Laboratorio = Cenas((() => {
  const mostrar = (v) => Valores.mostrar(v, true);
  const sim = (v) => (v ? "sim" : "não");

  return {
    mais: {
      titulo: "O sinal de mais tem dois empregos",
      codigo: ["5 + 3", '"5" + 3', '"5" - 3', 'Number("5") + 3'],
      rodar(m, foto) {
        const valores = [5 + 3, "5" + 3, "5" - 3, Number("5") + 3];
        const textos = ["Dois números: soma.", "Basta um texto para o + juntar. O 3 vira texto.", "O - só sabe subtrair. Aqui é o texto que vira número.", "Converta antes, e ninguém precisa adivinhar. Tudo que vem de um campo da página é texto."];
        valores.forEach((v, i) => {
          m.paineis.Resultado = { valor: mostrar(v), tipo: typeof v };
          foto(i, textos[i]);
        });
      },
    },
    declarar: {
      titulo: "Erro: mudar uma constante",
      codigo: ["const preco = 10;", "let total = 0;", "total = preco * 3;", "preco = 12;"],
      rodar(m, foto) {
        m.paineis = { const: { preco: 10 } };
        foto(0, "const cria um nome que não troca de valor.");
        m.paineis.let = { total: 0 };
        foto(1, "let cria um nome que pode trocar.");
        m.paineis.let.total = 30;
        foto(2, "Trocou, sem escrever let de novo.", { olha: ["const.preco"] });
        m.saida.push("TypeError: Assignment to constant variable.");
        foto(3, "O programa para aqui. Comece sempre com const, e mude para let só se precisar.", { falha: "preco é const, e não aceita outro valor", olha: ["const.preco"] });
      },
    },
    objeto: {
      titulo: "A constante que muda por dentro",
      codigo: ['const ana = { nome: "Ana" };', "ana.idade = 30;", "const outra = ana;", "outra.idade = 31;", "const copia = { ...ana, idade: 40 };"],
      rodar(m, foto) {
        const ana = { nome: "Ana" };
        const mostrarTudo = (mais = {}) => (m.paineis["Cada nome mostra"] = Object.fromEntries(Object.entries({ ana, ...mais }).map(([k, v]) => [k, mostrar(v)])));
        mostrarTudo();
        foto(0, "O nome ana aponta para um objeto.");
        ana.idade = 30;
        mostrarTudo();
        foto(1, "Pode: const prende o nome, e não o conteúdo.");
        const outra = ana;
        mostrarTudo({ outra });
        foto(2, "Isto não copia. São dois nomes para o mesmo objeto.");
        outra.idade = 31;
        mostrarTudo({ outra });
        foto(3, "Mudou por um nome, mudou para os dois.");
        const copia = { ...ana, idade: 40 };
        mostrarTudo({ outra, copia });
        foto(4, "Os três pontos copiam os campos para um objeto novo. O original fica como estava.");
      },
    },
    escopo: {
      titulo: "Erro: o nome que não existe aqui",
      codigo: ['const loja = "Centro";', "if (true) {", "  const caixa = 3;", "  console.log(loja, caixa);", "}", "console.log(caixa);"],
      rodar(m, foto) {
        m.paineis = { "Fora das chaves": { loja: '"Centro"' } };
        foto(0, "loja está fora de tudo: vale em todo o arquivo.");
        m.paineis["Dentro das chaves"] = { caixa: 3 };
        foto(2, "caixa nasceu dentro das chaves, e só vale ali.");
        m.saida.push("Centro 3");
        foto(3, "De dentro se vê o que está fora.", { olha: ["Fora das chaves.loja", "Dentro das chaves.caixa"] });
        delete m.paineis["Dentro das chaves"];
        foto(4, "Fechou a chave, caixa acabou.");
        m.saida.push("ReferenceError: caixa is not defined");
        foto(5, "De fora não se vê o que está dentro.", { falha: "não há nenhum caixa neste lugar" });
      },
    },
    funcao: {
      titulo: "A função recebe, trabalha e devolve",
      codigo: ["function desconto(preco, taxa = 10) {", "  const menos = preco * taxa / 100;", "  return preco - menos;", "}", "desconto(200, 25);", "desconto(200);"],
      rodar(m, foto) {
        const desconto = (preco, taxa = 10) => preco - (preco * taxa) / 100;
        m.paineis = { "Função": { nome: "desconto" } };
        foto(0, "Declarar não executa. preco e taxa são os parâmetros: nomes à espera de valor.");
        const chamar = (linha, args, texto) => {
          const [preco, taxa = 10] = args;
          m.paineis = { "Parâmetros": { preco, taxa } };
          foto(linha, texto);
          m.paineis["Dentro da função"] = { menos: (preco * taxa) / 100 };
          foto(1, `Calcula o desconto: ${(preco * taxa) / 100}.`);
          m.paineis = { Devolveu: { valor: desconto(...args) } };
          foto(2, args[1] ? "return entrega o resultado a quem chamou. O que estava dentro da função some." : "O mesmo código, com outra taxa.");
        };
        chamar(4, [200, 25], "200 e 25 são os argumentos: os valores de verdade, na ordem.");
        chamar(5, [200], "Faltou o segundo argumento, e entra o valor padrão.");
      },
    },
    igual: {
      titulo: "Dois iguais ou três?",
      codigo: ['"5" == 5', '"5" === 5', '"" == 0', '"" === 0', "NaN === NaN"],
      rodar(m, foto) {
        const pares = [['"5"', "5", "frouxa"], ['"5"', "5", "estrita"], ['""', "0", "frouxa"], ['""', "0", "estrita"], ["NaN", "NaN", "estrita"]];
        const textos = ["Dois sinais convertem antes de comparar.", "Três sinais comparam também o tipo. Texto não é número.", "A conversão surpreende: texto vazio vira 0.", "Com três, sem surpresa. É o que se usa.", "NaN é o resultado de uma conta impossível, e não é igual nem a si mesmo. Use Number.isNaN."];
        pares.forEach(([a, b, qual], i) => {
          m.paineis = { "Comparação": { a, b, "sinais": qual === "frouxa" ? "==" : "===" }, Resposta: { valor: Valores.comparar(a, b)[qual] } };
          foto(i, textos[i]);
        });
      },
    },
    listas: {
      titulo: "Escolher, transformar, juntar",
      codigo: ["const precos = [30, 8, 12];", "const caros = precos.filter((p) => p > 10);", "const dobro = caros.map((p) => p * 2);", "const total = dobro.reduce((soma, p) => soma + p, 0);", "precos.push(50);"],
      rodar(m, foto) {
        const precos = [30, 8, 12];
        const caros = precos.filter((p) => p > 10);
        const dobro = caros.map((p) => p * 2);
        const total = dobro.reduce((soma, p) => soma + p, 0);
        m.paineis.Valores = { precos: mostrar(precos) };
        foto(0, "Uma lista guarda valores em ordem. O primeiro é precos[0].");
        m.paineis.Valores.caros = mostrar(caros);
        foto(1, "filter fica com os que passam na pergunta. A lista original não muda.", { olha: ["Valores.precos"] });
        m.paineis.Valores.dobro = mostrar(dobro);
        foto(2, "map transforma cada um. Entram dois, saem dois.", { olha: ["Valores.caros"] });
        m.paineis.Valores.total = total;
        foto(3, "reduce junta tudo num valor só, começando do 0.", { olha: ["Valores.dobro"] });
        precos.push(50);
        m.paineis.Valores.precos = mostrar(precos);
        foto(4, "push é diferente: ele muda a própria lista. Os outros resultados não se refazem sozinhos.");
      },
    },
    dom: {
      titulo: "Mudar a página pelo código",
      codigo: ['<h1 id="titulo">Loja</h1>', '<p class="aviso">Aberta</p>', 'const p = document.querySelector(".aviso");', 'p.textContent = "Fechada";', 'p.classList.add("alerta");', 'document.querySelector("#rodape").remove();'],
      rodar(m, foto) {
        m.paineis = { "Página": { h1: "Loja", p: "Aberta" } };
        foto(0, "O navegador lê o HTML e monta uma árvore de objetos: o DOM.");
        m.paineis["Código"] = { p: "o parágrafo da página" };
        foto(2, "querySelector usa os seletores do CSS e devolve o primeiro que achar.", { olha: ["Página.p"] });
        m.paineis["Página"].p = "Fechada";
        foto(3, "Mudou o objeto, mudou a tela, na hora.");
        m.paineis["Página"]["classe do p"] = "aviso alerta";
        foto(4, "Prefira trocar a classe, e deixar as cores para o CSS.");
        m.saida.push("TypeError: Cannot read properties of null (reading 'remove')");
        foto(5, "Não há nada com o id rodape. querySelector devolveu null, e null não tem remove. É dos erros mais comuns: confira o seletor.");
      },
    },
    evento: {
      titulo: "Esperar o clique",
      codigo: ["let conta = 0;", 'botao.addEventListener("click", () => {', "  conta = conta + 1;", "  tela.textContent = conta;", "});"],
      rodar(m, foto) {
        m.paineis = { Estado: { conta: 0 }, Tela: { mostra: 0 } };
        foto(0, "O estado fica numa variável.");
        m.paineis["Botão"] = { "ao clicar": "uma função espera" };
        foto(1, "Entregamos uma função ao botão. Ela não roda agora: roda a cada clique.");
        for (const n of [1, 2]) {
          m.paineis.Estado.conta = n;
          foto(2, n === 1 ? "Clique. Primeiro muda o estado." : "Outro clique, a mesma função.", { olha: ["Tela.mostra"] });
          m.paineis.Tela.mostra = n;
          foto(3, n === 1 ? "Depois a tela copia o estado." : "Estado primeiro, tela depois. Sempre nesta ordem.", { olha: ["Estado.conta"] });
        }
      },
    },
    tarefas: {
      titulo: "A lista de tarefas, sem estragar a original",
      codigo: ["const antes = lista;", 'lista = adicionar(lista, "Pão");', 'lista = adicionar(lista, "Leite");', "lista = alternar(lista, 1);", 'filtrar(lista, "abertas");', "lista = remover(lista, 1);"],
      rodar(m, foto) {
        const T = Tarefas;
        const ver = (lista) => lista.map((t) => `${t.texto}${t.feita ? " (feita)" : ""}`).join(", ") || "vazia";
        let lista = [];
        const antes = lista;
        const mostrarTudo = () => (m.paineis = { Listas: { antes: ver(antes), lista: ver(lista) }, Resumo: { frase: T.resumir(lista) } });
        mostrarTudo();
        foto(0, "Guardamos a primeira lista, vazia, para comparar.");
        const passos = [[T.adicionar, "Pão", "Devolve uma lista nova, com um item a mais. A de antes continua vazia."], [T.adicionar, "Leite", "Outra lista nova."], [T.alternar, 1, "A tarefa 1 trocou de estado. As outras são as mesmas."]];
        passos.forEach(([f, arg, texto], i) => {
          lista = f(lista, arg);
          mostrarTudo();
          foto(i + 1, texto);
        });
        m.paineis["Na tela"] = { abertas: ver(T.filtrar(lista, "abertas")) };
        foto(4, "Filtrar é só um jeito de ver. Nada saiu da lista.", { olha: ["Listas.lista"] });
        lista = T.remover(lista, 1);
        mostrarTudo();
        foto(5, "Agora sim, saiu.");
      },
    },
    ordem: {
      titulo: "O que vem depois pode rodar antes",
      codigo: ['console.log("1: pedir o café");', 'setTimeout(() => console.log("2: café pronto"), 0);', 'Promise.resolve().then(() => console.log("3: recado"));', 'console.log("4: sentar");'],
      rodar(m, foto) {
        m.paineis = { "Na espera": { promessas: "nenhuma", relógio: "nenhum" } };
        m.saida.push("1: pedir o café");
        foto(0, "Roda na hora.");
        m.paineis["Na espera"]["relógio"] = "2: café pronto";
        foto(1, "Mesmo com zero de espera, a função vai para a fila.");
        m.paineis["Na espera"].promessas = "3: recado";
        foto(2, "A promessa tem uma fila própria.");
        m.saida.push("4: sentar");
        foto(3, "O código principal vai até o fim, sem parar. Só então as filas andam.");
        m.saida.push("3: recado");
        m.paineis["Na espera"].promessas = "nenhuma";
        foto(2, "A fila das promessas passa na frente.");
        m.saida.push("2: café pronto");
        m.paineis["Na espera"]["relógio"] = "nenhum";
        foto(1, "O relógio fica por último. É assim que a página não trava enquanto espera a rede.");
      },
    },
    buscar: {
      titulo: "Erro: o 404 que parece sucesso",
      codigo: ['const resposta = await fetch("/precos.json");', "if (!resposta.ok) {", "  throw new Error(`Falhou: ${resposta.status}`);", "}", "const dados = await resposta.json();"],
      rodar(m, foto) {
        const respostas = [{ status: 200, ok: true }, { status: 404, ok: false }];
        m.paineis = { Pedido: { estado: "a caminho" } };
        foto(0, "fetch devolve uma promessa. await espera por ela, sem travar a página.");
        m.paineis = { Resposta: { status: respostas[0].status, ok: sim(respostas[0].ok) } };
        foto(1, "Chegou, com 200. Deu certo, e segue em frente.");
        m.paineis.Dados = { precos: "[30, 8, 12]" };
        foto(4, "json também espera: lê o corpo e transforma em lista.");
        m.paineis = { Resposta: { status: respostas[1].status, ok: sim(respostas[1].ok) } };
        foto(0, "Outra vez, e o arquivo não existe. O fetch não reclama: para ele, houve uma resposta.");
        m.saida.push("Error: Falhou: 404");
        foto(2, "Quem percebe é a nossa pergunta. Sem ela, o json leria uma página de erro. O fetch só falha sozinho se não houver resposta.", { falha: "o servidor respondeu, mas não com o que pedimos", olha: ["Resposta.ok"] });
      },
    },
  };
})());
