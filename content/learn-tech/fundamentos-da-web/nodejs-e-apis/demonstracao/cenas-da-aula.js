// As cenas da aula: Node.js. As da API usam a mesma regra do servidor de exemplo.
globalThis.Laboratorio = Cenas((() => {
  const json = (v) => JSON.stringify(v);

  // Um pedido por passo, na API de verdade.
  const daApi = (titulo, codigo, passos) => ({
    titulo,
    codigo,
    rodar(m, foto) {
      const api = criarApi([{ titulo: "Contos", paginas: 120 }]);
      for (const [linha, pedido, texto, falha] of passos) {
        const { status, corpo, cabecalhos } = api.atender({ tipo: "application/json", ...pedido, corpo: pedido.corpo && json(pedido.corpo) });
        m.paineis = {
          Resposta: { status, corpo: corpo === undefined ? "vazio" : corpo.erro ?? json(corpo), ...(cabecalhos.location && { location: cabecalhos.location }) },
          "No servidor": Object.fromEntries(api.livros().map((l) => [l.id, `${l.titulo}, ${l.paginas}`])),
        };
        if (!api.livros().length) m.paineis["No servidor"] = { livros: "nenhum" };
        foto(linha, texto, falha ? { falha } : {});
      }
    },
  });

  return {
    lacos: {
      titulo: "Três laços, três usos",
      codigo: ['const cores = ["azul", "verde"];', "for (let i = 0; i < cores.length; i++) console.log(i, cores[i]);", "for (const cor of cores) console.log(cor);", 'const livro = { titulo: "Contos", paginas: 120 };', "for (const chave in livro) console.log(chave, livro[chave]);"],
      rodar(m, foto) {
        const cores = ["azul", "verde"];
        const livro = { titulo: "Contos", paginas: 120 };
        m.paineis = { cores: { ...cores } };
        foto(0, "Uma lista com dois itens, nas posições 0 e 1.");
        for (let i = 0; i < cores.length; i++) m.saida.push(`${i} ${cores[i]}`);
        foto(1, "O for clássico conta as posições. Use quando a posição importa.");
        for (const cor of cores) m.saida.push(cor);
        foto(2, "for...of entrega os valores. É o mais usado com listas.");
        m.paineis.livro = { ...livro };
        foto(3, "Agora um objeto, com duas chaves.");
        for (const chave in livro) m.saida.push(`${chave} ${livro[chave]}`);
        foto(4, "for...in entrega as chaves de um objeto. Não o use em listas: as posições viriam como texto.");
      },
    },
    callback: {
      titulo: "Uma função entregue a outra",
      codigo: ["function avisar(texto) { console.log(texto); }", '["a", "b"].forEach(avisar);', 'setTimeout(avisar, 1000, "um segundo depois");', 'console.log("fim do código");'],
      rodar(m, foto) {
        m.paineis = { Esperando: { funções: 0 } };
        foto(0, "Uma função comum.");
        m.saida.push("a", "b");
        foto(1, "forEach recebe a função e a chama na hora, uma vez por item. Isto é um callback.");
        m.paineis.Esperando["funções"] = 1;
        foto(2, "setTimeout também recebe a função, mas só a chamará daqui a um segundo.");
        m.saida.push("fim do código");
        foto(3, "O programa não fica parado esperando.");
        m.saida.push("um segundo depois");
        m.paineis.Esperando["funções"] = 0;
        foto(0, "Passou o tempo, e a função rodou. O callback pode rodar já ou depois: depende de quem o recebe.");
      },
    },
    erroprimeiro: {
      titulo: "O callback que recebe o erro primeiro",
      codigo: ['import { readFile } from "node:fs";', 'readFile("lista.txt", "utf8", (erro, texto) => {', '  if (erro) return console.log("Falhou:", erro.code);', '  console.log("Li:", texto);', "});"],
      rodar(m, foto) {
        m.paineis = { Arquivo: { "lista.txt": "pão, leite" } };
        foto(1, "Pedimos o arquivo e entregamos uma função. O Node segue com outras coisas.");
        m.paineis.Recebido = { erro: null, texto: "pão, leite" };
        foto(2, "Deu certo: o primeiro valor vem null.", { olha: ["Recebido.erro"] });
        m.saida.push("Li: pão, leite");
        foto(3, "O segundo valor traz o texto.", { olha: ["Recebido.texto"] });
        m.paineis = { Arquivo: { "lista.txt": "não existe" }, Recebido: { erro: "ENOENT", texto: "undefined" } };
        m.saida = ["Falhou: ENOENT"];
        foto(2, "Outra vez, sem o arquivo. O erro vem no primeiro valor. Se você não olhar, ninguém avisa.");
      },
    },
    promessa: {
      titulo: "Os três estados de uma promessa",
      codigo: ["const pedido = new Promise((certo, errado) => {", '  setTimeout(() => certo("café"), 1000);', "});", "pedido.then((x) => console.log(x));", 'errado("acabou o pó");'],
      rodar(m, foto) {
        m.paineis = { Promessa: { estado: "pending", valor: "ainda não há" } };
        foto(0, "pending: em andamento.");
        foto(3, "then guarda o que fazer quando der certo.");
        m.paineis.Promessa = { estado: "fulfilled", valor: "café" };
        foto(1, "Um segundo depois: fulfilled, cumprida. O estado não muda mais.");
        m.saida.push("café");
        foto(3, "Só então a função do then roda, com o valor.", { olha: ["Promessa.valor"] });
        m.paineis.Promessa = { estado: "rejected", valor: "acabou o pó" };
        m.saida = [];
        foto(4, "Se o pedido tivesse chamado errado no lugar de certo: rejected, recusada. O then é pulado, e quem atende é o catch.");
      },
    },
    aguardar: {
      titulo: "A mesma espera, com async e await",
      codigo: ["async function lerPreco() {", "  try {", '    const texto = await readFile("preco.txt", "utf8");', "    return Number(texto);", "  } catch (erro) {", "    return 0;", "  }", "}", "console.log(await lerPreco());"],
      rodar(m, foto) {
        m.paineis = { Arquivo: { "preco.txt": "30" } };
        foto(8, "Chamamos a função e esperamos a resposta.");
        m.paineis["lerPreco"] = { situação: "esperando o disco" };
        foto(2, "await pausa só esta função. O resto do programa continua atendendo.");
        m.paineis["lerPreco"] = { texto: '"30"' };
        foto(3, "O texto chegou, e a função segue da linha seguinte.", { olha: ["Arquivo.preco.txt"] });
        m.saida.push("30");
        foto(8, "Uma função async sempre devolve uma promessa. Por isso o await aqui também.");
        m.paineis = { Arquivo: { "preco.txt": "não existe" }, lerPreco: { erro: "ENOENT" } };
        foto(4, "Outra vez, sem o arquivo. O await transforma a recusa num erro comum, e o catch pega.");
        m.saida.push("0");
        foto(5, "A função responde com um valor combinado.");
      },
    },
    semcatch: {
      titulo: "Erro: a promessa que ninguém cuidou",
      codigo: ["async function buscar() {", '  throw new Error("a rede caiu");', "}", "buscar();", 'console.log("tudo certo?");', "setTimeout(() => console.log(\"mais tarde\"), 100);"],
      rodar(m, foto) {
        m.paineis = { Programa: { situação: "rodando" } };
        foto(3, "Chamamos sem await e sem catch.");
        m.paineis["Promessa"] = { estado: "rejected" };
        foto(1, "O erro não para o código: ele vira uma promessa recusada.");
        m.saida.push("tudo certo?");
        foto(4, "O programa segue como se nada fosse.");
        m.paineis.Programa["situação"] = "encerrado com erro";
        m.saida.push("Error: a rede caiu");
        foto(3, "Quando o código principal acaba, o Node vê que ninguém cuidou e encerra o programa. A última linha nunca roda.", { falha: "uma promessa foi recusada, e não havia catch" });
      },
    },
    juntos: {
      titulo: "Um de cada vez ou todos juntos",
      codigo: ["const a = await buscar(300);", "const b = await buscar(200);", "const [c, d] = await Promise.all([buscar(300), buscar(200)]);"],
      rodar(m, foto) {
        m.paineis = { Relógio: { "tempo (ms)": 300 } };
        foto(0, "Cada busca demora os milissegundos do parêntese. A primeira levou 300.");
        m.paineis["Relógio"]["tempo (ms)"] = 500;
        foto(1, "A segunda só começou depois. Ao todo, 500.");
        m.paineis["Relógio"]["tempo (ms)"] = Math.max(300, 200);
        foto(2, "Zeramos o relógio. Começando as duas juntas, o total é o da mais demorada: 300. Se uma falhar, o Promise.all falha.");
      },
    },
    garcom: {
      titulo: "Um garçom para muitas mesas",
      codigo: ["servidor.on(\"request\", atender);", "async function atender(pedido, resposta) {", "  const conta = await banco.buscar(pedido.mesa);", "  resposta.end(conta);", "}"],
      rodar(m, foto) {
        const ver = (garcom, cozinha, prontas) => (m.paineis = { "Linha de execução": { fazendo: garcom }, "Banco de dados": { preparando: cozinha }, Respostas: { prontas } });
        ver("nada", "nada", "nenhuma");
        foto(0, "O Node roda o seu código numa linha só, como um garçom sozinho no salão.");
        ver("mesa 1", "nada", "nenhuma");
        foto(1, "Chega o pedido da mesa 1.");
        ver("nada", "mesa 1", "nenhuma");
        foto(2, "Ele entrega o pedido à cozinha e fica livre. Não espera na porta.");
        ver("mesa 2", "mesa 1", "nenhuma");
        foto(1, "Enquanto a mesa 1 é preparada, atende a mesa 2.");
        ver("nada", "mesas 1 e 2", "nenhuma");
        foto(2, "As duas estão em preparo ao mesmo tempo.");
        ver("nada", "mesa 1", "mesa 2");
        foto(3, "A mesa 2 ficou pronta antes, e já foi servida. A ordem é a da cozinha.");
      },
    },
    travar: {
      titulo: "O garçom que foi cozinhar",
      codigo: ["function atender(pedido, resposta) {", "  let soma = 0;", "  for (let i = 0; i < 5e9; i++) soma += i;", "  resposta.end(String(soma));", "}"],
      rodar(m, foto) {
        m.paineis = { "Linha de execução": { fazendo: "mesa 1" }, Fila: { esperando: "ninguém" } };
        foto(0, "Este pedido não usa disco nem rede: é uma conta longa.");
        m.paineis.Fila.esperando = "mesas 2, 3 e 4";
        foto(2, "Enquanto o laço roda, ninguém é atendido, nem para um simples olá.");
        m.paineis = { "Linha de execução": { fazendo: "mesa 2" }, Fila: { esperando: "mesas 3 e 4" } };
        foto(3, "Só depois do fim a fila anda. Contas pesadas vão para outro processo ou para worker_threads.");
      },
    },
    ler: daApi("Pedir dados com GET", ["GET /livros", "GET /livros/1", "GET /livros?busca=poe", "GET /livros/9"], [
      [0, { url: "/livros" }, "A coleção inteira, numa lista. 200 quer dizer que deu certo."],
      [1, { url: "/livros/1" }, "Um livro só, pelo id no caminho. Não vem numa lista."],
      [2, { url: "/livros?busca=poe" }, "Depois do ponto de interrogação vêm os filtros. Nada encontrado ainda é um 200, com a lista vazia."],
      [3, { url: "/livros/9" }, "Aqui sim, 404: o endereço aponta para um livro que não existe."],
    ]),
    gravar: daApi("Criar, trocar e apagar", ['POST /livros {"titulo":"Poemas","paginas":80}', 'PUT /livros/2 {"titulo":"Poesia","paginas":90}', 'PATCH /livros/2 {"paginas":95}', "DELETE /livros/2", "DELETE /livros/2"], [
      [0, { metodo: "POST", url: "/livros", corpo: { titulo: "Poemas", paginas: 80 } }, "POST cria. Quem escolhe o id é o servidor, e location diz onde o livro ficou. O código é 201."],
      [1, { metodo: "PUT", url: "/livros/2", corpo: { titulo: "Poesia", paginas: 90 } }, "PUT troca o livro inteiro. É preciso mandar todos os campos."],
      [2, { metodo: "PATCH", url: "/livros/2", corpo: { paginas: 95 } }, "PATCH muda só o que você mandar. O título ficou."],
      [3, { metodo: "DELETE", url: "/livros/2" }, "DELETE apaga. 204 quer dizer: feito, e não há nada para mostrar."],
      [4, { metodo: "DELETE", url: "/livros/2" }, "Apagar de novo não estraga nada: o livro continua não existindo."],
    ]),
    recusar: daApi("Erro: o servidor não confia no pedido", ['POST /livros {"titulo":""}', "DELETE /livros", 'POST /livros {"titulo":"Poemas","paginas":80}'], [
      [0, { metodo: "POST", url: "/livros", corpo: { titulo: "" } }, "Quem confere é sempre o servidor. A conferência no navegador ajuda a pessoa, mas qualquer um pode pular.", "os dados não seguem as regras"],
      [1, { metodo: "DELETE", url: "/livros" }, "Apagar a coleção inteira não foi previsto. 405: o endereço existe, mas não aceita esse método.", "este endereço não aceita DELETE"],
      [2, { metodo: "POST", url: "/livros", corpo: { titulo: "Poemas", paginas: 80 } }, "Com os dados certos, entra."],
    ]),
    modelo: {
      titulo: "Montar a página no servidor",
      codigo: ['const nome = "<b>Ana</b>";', "const a = `<p>Olá, ${nome}</p>`;", "const b = `<p>Olá, ${escapar(nome)}</p>`;", "<p>Olá, <%= nome %></p>"],
      rodar(m, foto) {
        m.paineis = { Dados: { nome: "<b>Ana</b>" } };
        foto(0, "O nome veio de um formulário, e alguém escreveu HTML nele.");
        m.paineis["HTML enviado"] = { a: "<p>Olá, <b>Ana</b></p>" };
        foto(1, "Colado direto, vira HTML de verdade. Podia ser um script, e rodaria no navegador de todos.", { olha: ["Dados.nome"] });
        m.paineis["HTML enviado"].b = "<p>Olá, &lt;b&gt;Ana&lt;/b&gt;</p>";
        foto(2, "Escapado, aparece como texto, com os sinais à vista.");
        m.paineis["HTML enviado"]["com EJS"] = "<p>Olá, &lt;b&gt;Ana&lt;/b&gt;</p>";
        foto(3, "No EJS, <%= já escapa. O <%- não: use só com HTML que você mesmo escreveu.");
      },
    },
  };
})());
