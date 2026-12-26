// As cenas da aula: Introdução a sistemas e aplicações.
globalThis.Laboratorio = Cenas((() => {
  const PROGRAMA = ["CARREGAR 5", "SOMAR 6", "GUARDAR 7", "PARAR"];
  const memoria = (instrucoes, a, b) => ({ 0: instrucoes[0], 1: instrucoes[1], 2: instrucoes[2], 3: instrucoes[3], 5: a, 6: b, 7: 0 });
  const cpuDe = ({ proxima, acumulador }) => ({ "próxima instrução": proxima, acumulador });
  const explicar = {
    CARREGAR: (e, c) => `CARREGAR ${e}: a CPU busca o valor do endereço ${e}. O acumulador fica com ${c.acumulador}.`,
    SOMAR: (e, c) => `SOMAR ${e}: a CPU soma ao acumulador o que está no endereço ${e}. Agora ele tem ${c.acumulador}.`,
    SUBTRAIR: (e, c) => `SUBTRAIR ${e}: a CPU tira do acumulador o que está no endereço ${e}. Agora ele tem ${c.acumulador}.`,
    GUARDAR: (e, c) => `GUARDAR ${e}: o ${c.acumulador} vai do acumulador para o endereço ${e} da memória.`,
    PARAR: () => "PARAR: o programa acabou. O resultado ficou no endereço 7.",
  };
  function rodarCpu(m, foto, mem) {
    m.paineis["Memória"] = mem;
    Modelos.executar(mem, ({ onde, ordem, endereco, cpu }) => {
      m.paineis.CPU = cpuDe(cpu);
      foto(onde, explicar[ordem](endereco, cpu), { olha: [`Memória.${onde}`, ...(Number.isNaN(endereco) ? [] : [`Memória.${endereco}`])] });
    });
  }

  return {
    cpu: {
      titulo: "A CPU soma dois números",
      codigo: [...PROGRAMA],
      rodar(m, foto) {
        const mem = memoria(PROGRAMA, 2, 3);
        m.paineis = { CPU: cpuDe({ proxima: 0, acumulador: 0 }), "Memória": mem };
        foto(0, "O programa ocupa os endereços 0 a 3 da memória. Os dados estão no 5 e no 6. É tudo a mesma memória.");
        rodarCpu(m, foto, mem);
      },
    },
    armazenado: {
      titulo: "Trocar o programa sem mexer na máquina",
      codigo: ["CARREGAR 5", "SUBTRAIR 6", "GUARDAR 7", "PARAR"],
      rodar(m, foto) {
        const mem = memoria(PROGRAMA, 9, 4);
        m.paineis = { CPU: cpuDe({ proxima: 0, acumulador: 0 }), "Memória": mem };
        foto(0, "Na memória está o programa que soma. Queremos o que subtrai.");
        mem[1] = "SUBTRAIR 6";
        foto(1, "Basta escrever outra instrução no endereço 1. Ninguém troca um fio: o programa também é um dado.");
        rodarCpu(m, foto, mem);
      },
    },
    memorias: {
      titulo: "Erro: desligar antes de salvar",
      codigo: ["abrir trabalho.txt", "escrever mais uma linha", "(falta de energia)", "abrir trabalho.txt"],
      rodar(m, foto) {
        const ram = {};
        m.paineis = { "Memória RAM": ram, SSD: { "trabalho.txt": "1 linha" } };
        ram["trabalho.txt"] = "1 linha";
        foto(0, "Abrir é copiar do SSD para a memória RAM, que a CPU alcança depressa.");
        ram["trabalho.txt"] = "2 linhas";
        foto(1, "A linha nova está só na RAM. O arquivo no SSD continua com uma linha.", { olha: ["SSD.trabalho.txt"] });
        delete ram["trabalho.txt"];
        foto(2, "Sem energia, a RAM perde tudo. O SSD guarda o que tem.", { falha: "a linha nova não tinha sido salva", olha: ["SSD.trabalho.txt"] });
        ram["trabalho.txt"] = "1 linha";
        foto(3, "Voltou a versão antiga. Salvar é copiar da RAM para o SSD.", { olha: ["SSD.trabalho.txt"] });
      },
    },
    rodizio: {
      titulo: "Três programas e uma CPU",
      codigo: ["enquanto houver programa na fila:", "  dar a CPU ao primeiro, por 2 fatias", "  se ainda falta, voltar para o fim da fila", "fim"],
      rodar(m, foto) {
        const programas = { navegador: 3, "música": 2, conversa: 4 };
        const mostrar = (fila, falta) => {
          m.paineis.Fila = { ordem: fila.join(", ") || "vazia" };
          m.paineis["Falta para terminar"] = { ...falta };
        };
        mostrar(Object.keys(programas), programas);
        foto(0, "Três programas querem a mesma CPU. O sistema operacional organiza a fila.");
        Modelos.rodizio(programas, 2, ({ nome, usou, falta, fila }) => {
          mostrar(fila, falta);
          m.saida.push(`${nome}: ${usou}`);
          const resto = falta[nome];
          foto(resto ? 2 : 1, resto ? `${nome} usou ${usou}, ainda falta ${resto}, e foi para o fim da fila.` : `${nome} usou ${usou} e terminou. Saiu da fila.`);
        });
        foto(3, "Todos terminaram. Como cada fatia dura muito pouco, parece que rodaram ao mesmo tempo.");
      },
    },
    pacotes: {
      titulo: "Uma mensagem em pacotes",
      codigo: ["cortar a mensagem em pacotes numerados", "mandar cada um pelo caminho que houver", "pedir de novo o que não chegou", "juntar pela ordem dos números"],
      rodar(m, foto) {
        const pacotes = { 1: "BOM ", 2: "DIA, ", 3: "MARIA" };
        const chegou = {};
        const montar = () => Object.keys(pacotes).map((n) => chegou[n] ?? "____").join("");
        m.paineis = { Enviados: { ...pacotes }, Chegaram: chegou };
        foto(0, "A mensagem foi cortada em três. Cada pacote leva o seu número.");
        chegou[3] = pacotes[3];
        foto(1, "O pacote 3 achou um caminho mais rápido e chegou primeiro.", { olha: ["Enviados.3"] });
        chegou[1] = pacotes[1];
        m.saida = [montar()];
        foto(1, "Chegou o 1. O 2 se perdeu numa linha com defeito. Pelos números, dá para ver o buraco.", { olha: ["Enviados.1"] });
        chegou[2] = pacotes[2];
        foto(2, "O destino não confirma o 2, e a origem manda outra vez, por outro caminho.", { olha: ["Enviados.2"] });
        m.saida = [montar()];
        foto(3, "Agora é só juntar na ordem. Quem numera, confere e pede de novo é o TCP.", { olha: ["Chegaram.1", "Chegaram.2", "Chegaram.3"] });
      },
    },
    visita: {
      titulo: "Do endereço até a página",
      codigo: ["https://cantina.example/cardapio", "perguntar o IP ao DNS", "abrir a conexão na porta 443", "GET /cardapio", "200 OK, com o HTML", "GET /estilo.css", "desenhar a página"],
      rodar(m, foto) {
        const nav = { servidor: "cantina.example", caminho: "/cardapio" };
        m.paineis = { Navegador: nav };
        foto(0, "O navegador separa o endereço: com quem falar e o que pedir.");
        nav.IP = "203.0.113.7";
        foto(1, "O nome é para pessoas. O DNS responde com o número que a rede usa.", { olha: ["Navegador.servidor"] });
        nav["conexão"] = "aberta";
        foto(2, "A porta 443 é a padrão do https. Agora os dois lados podem conversar.", { olha: ["Navegador.IP"] });
        m.saida.push("GET /cardapio");
        foto(3, "O pedido: um verbo, GET, e o caminho.", { olha: ["Navegador.caminho"] });
        nav.HTML = "chegou";
        m.saida.push("200 OK");
        foto(4, "A resposta traz um código, 200, e o conteúdo. O HTML cita um arquivo de estilo.");
        nav.CSS = "chegou";
        m.saida.push("GET /estilo.css", "200 OK");
        foto(5, "Cada arquivo citado é mais um pedido. Uma página comum faz dezenas.", { olha: ["Navegador.HTML"] });
        nav["página"] = "pronta";
        foto(6, "Com o HTML e o CSS, o navegador desenha.", { olha: ["Navegador.HTML", "Navegador.CSS"] });
      },
    },
    naoExiste: {
      titulo: "Erro: a página não existe",
      codigo: ["https://cantina.example/cardapo", "perguntar o IP ao DNS", "GET /cardapo", "404 Not Found"],
      rodar(m, foto) {
        const nav = { servidor: "cantina.example", caminho: "/cardapo" };
        m.paineis = { Navegador: nav };
        foto(0, "Faltou um i no caminho.");
        nav.IP = "203.0.113.7";
        foto(1, "O nome do servidor está certo, e o DNS responde.", { olha: ["Navegador.servidor"] });
        m.saida.push("GET /cardapo");
        foto(2, "O servidor recebe o pedido.", { olha: ["Navegador.caminho"] });
        m.saida.push("404 Not Found");
        foto(3, "O 404 é uma resposta: o servidor existe e não tem aquilo. Com o nome errado, ninguém responderia.", { falha: "não há nada no caminho /cardapo" });
      },
    },
    dinamico: {
      titulo: "Site estático e site dinâmico",
      codigo: ["pedir a página dos dois sites", "o preço do suco muda para 9", "pedir de novo", "editar o HTML e publicar o arquivo"],
      rodar(m, foto) {
        const estatico = { "arquivo pronto": "Suco: R$ 8" };
        const banco = { suco: 8 };
        const montar = () => `Suco: R$ ${banco.suco}`;
        const visitar = () => (m.paineis["O visitante vê"] = { "estático": estatico["arquivo pronto"], "dinâmico": montar() });
        m.paineis = { "Site estático": estatico, "Banco do site dinâmico": banco };
        visitar();
        foto(0, "O estático entrega um arquivo pronto. O dinâmico monta a página na hora, com o preço que está no banco.");
        banco.suco = 9;
        foto(1, "Quem cuida da cantina mudou o preço numa tela, sem abrir código.");
        visitar();
        foto(2, "O dinâmico já mostra o preço novo. O estático ainda mostra o antigo.", { olha: ["Site estático.arquivo pronto", "Banco do site dinâmico.suco"] });
        estatico["arquivo pronto"] = "Suco: R$ 9";
        visitar();
        foto(3, "No estático, alguém precisa mexer no arquivo e publicar.");
      },
    },
    api: {
      titulo: "O front-end pede, e o back-end responde",
      codigo: ['const resposta = await fetch("/api/pratos/7");', "// no servidor: buscar o prato 7 no banco", "// no servidor: responder em JSON", "const prato = await resposta.json();", "titulo.textContent = prato.nome;"],
      rodar(m, foto) {
        const prato = { nome: "Feijoada", preco: 32 };
        m.paineis = { "Front-end": {}, "Back-end": {} };
        m.paineis["Front-end"].pedido = "GET /api/pratos/7";
        foto(0, "O front-end roda no navegador. Ele não alcança o banco: só pede.");
        m.paineis["Back-end"]["prato 7"] = `${prato.nome}, ${prato.preco}`;
        foto(1, "O back-end roda no servidor. Ele confere o pedido e busca no banco.", { olha: ["Front-end.pedido"] });
        const texto = JSON.stringify(prato);
        m.paineis["Back-end"].resposta = texto;
        foto(2, "Pela rede vai texto. O JSON é um jeito combinado de escrever dados em texto.", { olha: ["Back-end.prato 7"] });
        const lido = JSON.parse(texto);
        m.paineis["Front-end"]["prato.nome"] = lido.nome;
        m.paineis["Front-end"]["prato.preco"] = lido.preco;
        foto(3, "O front-end lê o texto e volta a ter um objeto, com campos.", { olha: ["Back-end.resposta"] });
        m.saida.push(lido.nome);
        foto(4, "Só agora algo aparece na tela.", { olha: ["Front-end.prato.nome"] });
      },
    },
    spa: {
      titulo: "Site tradicional e SPA: quantos documentos?",
      codigo: ["abrir o início", "clicar em Cardápio", "clicar em Contato"],
      rodar(m, foto) {
        const t = { "documentos HTML": 0, "pedidos de dados": 0 };
        const s = { "documentos HTML": 0, "pedidos de dados": 0 };
        m.paineis = { Tradicional: t, SPA: s };
        t["documentos HTML"]++;
        s["documentos HTML"]++;
        foto(0, "Os dois carregam um documento. O da SPA costuma trazer junto o código do site inteiro, e por isso pesa mais.");
        t["documentos HTML"]++;
        s["pedidos de dados"]++;
        foto(1, "O tradicional busca outro documento. A SPA busca só os dados e troca o miolo da página.");
        t["documentos HTML"]++;
        foto(2, "Contato é só texto, e a SPA já tinha tudo. Ela tem várias telas, mas carrega um documento só.");
      },
    },
  };
})());
