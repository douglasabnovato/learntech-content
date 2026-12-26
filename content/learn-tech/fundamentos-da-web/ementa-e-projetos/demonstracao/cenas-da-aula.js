// As cenas da aula: Ementa e projetos.
globalThis.Laboratorio = Cenas((() => {
  const roteiro = (titulo, codigo, passos) => ({
    titulo,
    codigo,
    rodar(m, foto) {
      for (const [linha, paineis, dito, falha] of passos) {
        m.paineis = paineis;
        foto(linha, dito, falha ? { falha } : {});
      }
    },
  });

  return {
    ementa: roteiro("Ler uma ementa", ["Módulo: Front-end", "HTML e CSS", "DOM", "React", "Projeto"], [
      [0, { Pergunta: { texto: "o que vou saber fazer?" } }, "Uma ementa lista assuntos. Transforme cada um em algo que você possa mostrar."],
      [1, { "Vou saber": { "HTML e CSS": "fazer uma página" } }, "HTML e CSS viram uma página no ar."],
      [2, { "Vou saber": { "HTML e CSS": "fazer uma página", DOM: "reagir ao clique" } }, "DOM vira uma página que responde."],
      [3, { "Vou saber": { "HTML e CSS": "fazer uma página", DOM: "reagir ao clique", React: "montar telas grandes" } }, "React vem depois do JavaScript, e nunca antes."],
      [4, { Prova: { projeto: "tudo junto, no ar" } }, "O projeto é a prova. Sem ele, a ementa é só uma lista."],
    ]),
    caminho: {
      titulo: "O caminho até os Hooks",
      codigo: ["visitar(aula):", "  para cada aula que vem antes: visitar", "  pôr a aula no fim da lista"],
      rodar(m, foto) {
        m.paineis.Objetivo = { aula: "React Hooks" };
        foto(0, "Quero chegar aos Hooks. O que preciso ver antes?");
        const lista = (m.paineis.Caminho = {});
        Trilha.caminho(["react-hooks"]).forEach((id, i, todas) => {
          const nome = (x) => Trilha.AULAS[x].nome;
          lista[i + 1] = nome(id);
          const antes = Trilha.AULAS[id].precisa;
          foto(2, i === todas.length - 1 ? `Chegamos, em ${todas.length} aulas: ${todas.map(nome).join(", ")}.` : antes.length ? `${nome(id)} entra: ${antes.map(nome).join(" e ")} já ${antes.length > 1 ? "estão" : "está"} na lista.` : `${nome(id)} não depende de nenhuma aula. É por ela que se começa.`);
        });
      },
    },
    circulo: roteiro("Erro: uma depende da outra", ["A precisa de B", "B precisa de A"], [
      [0, { Espera: { A: "por B" } }, "Para começar A, primeiro B."],
      [1, { Espera: { A: "por B", B: "por A" } }, "Para começar B, primeiro A. Ninguém começa.", "dependência em círculo"],
      [0, { Ordem: { 1: "o básico de B", 2: "A", 3: "o resto de B" } }, "Quebre uma delas em duas partes. O círculo se abre."],
    ]),
    revisar: roteiro("Rever antes de esquecer", ["estudar", "amanhã: lembrar sem olhar", "em uma semana: de novo", "em um mês: de novo"], [
      [0, { Dia: { 0: "estudar" } }, "Reler tudo na véspera parece funcionar, e some logo."],
      [1, { Dia: { 0: "estudar", 1: "5 perguntas" } }, "No dia seguinte, feche o material e responda. O esforço de lembrar é o que fixa."],
      [2, { Dia: { 0: "estudar", 1: "5 perguntas", 7: "as que errou" } }, "Uma semana depois, volte às que errou."],
      [3, { Dia: { 0: "estudar", 1: "5 perguntas", 7: "as que errou", 30: "todas" } }, "Um mês depois, todas. Quatro sessões curtas ganham de uma longa."],
    ]),
    recorte: roteiro("Do pedido à lista de tarefas", ["Quero um aplicativo de tarefas", "quem usa, e para quê?", "histórias", "pronto quando..."], [
      [0, { Pedido: { texto: "um aplicativo de tarefas" } }, "Isto não dá para programar: ninguém sabe quando acabou."],
      [1, { Pedido: { quem: "quem estuda", para: "não perder prazos" } }, "Quem usa e para quê decide o que entra."],
      [2, { Histórias: { 1: "criar uma tarefa com prazo", 2: "ver as de hoje", 3: "marcar como feita" } }, "Cada história entrega algo que a pessoa usa."],
      [3, { "Ver as de hoje": { "pronta quando": "só aparecem as que vencem hoje" } }, "Com uma frase que dá para testar, todos sabem quando acabou."],
    ]),
    branches: roteiro("Versões do mesmo projeto", ["main", "developer", "v-dev-social-tree", "v-dev-links-card"], [
      [0, { Branches: { main: "no ar" } }, "Um jeito comum: a main guarda o que está no ar."],
      [1, { Branches: { main: "no ar", developer: "em trabalho" } }, "A developer recebe as tarefas."],
      [3, { Branches: { main: "no ar", developer: "em trabalho", "v-dev-social-tree": "design 1", "v-dev-links-card": "design 2" } }, "Cada personalização do design ganha uma branch que fica."],
      [3, { Branches: { main: "no ar", developer: "em trabalho" }, Tags: { "social-tree-1.0": "design 1", "links-card-1.0": "design 2" } }, "Se a versão está pronta e não muda mais, uma tag guarda o ponto, sem branch parada."],
    ]),
    segredo: roteiro("Erro: a chave foi junto", ["const chave = \"abc-123\";", "git commit", "git push", "trocar a chave no serviço", "const chave = process.env.CHAVE;"], [
      [0, { Código: { chave: "escrita no arquivo" } }, "Para testar rápido, a chave foi escrita no código."],
      [2, { GitHub: { chave: "pública" } }, "Depois do push, qualquer pessoa pode ler.", "apagar a linha não resolve: ela fica no histórico"],
      [3, { Serviço: { "chave antiga": "não vale mais" } }, "Primeiro, troque a chave no serviço. É o que resolve."],
      [4, { Código: { chave: "vem do ambiente" }, ".gitignore": { ".env": "fora do Git" } }, "Depois, tire a chave do código e deixe o arquivo dela fora do Git."],
    ]),
    readme: roteiro("Um README que funciona", ["# Nome", "O que é, em uma frase", "Link e imagem", "Como rodar", "O que foi atendido, e como"], [
      [0, { Visita: { pergunta: "o que é isto?" } }, "O README é a primeira coisa que alguém lê. Muitas vezes, a única."],
      [1, { Visita: { pergunta: "o que é isto?", resposta: "uma frase" } }, "Diga o que faz e para quem. Sem \"projeto do curso\"."],
      [2, { Visita: { pergunta: "funciona?", resposta: "o link abre" } }, "O link mostra mais que qualquer texto."],
      [3, { Visita: { pergunta: "consigo rodar?", resposta: "copiar e colar" } }, "Teste os comandos numa pasta nova."],
      [4, { Visita: { pergunta: "o que a pessoa sabe?", resposta: "o item e a forma" } }, "Diga o item atendido e como foi feito."],
    ]),
    vaga: roteiro("Ler uma vaga", ["requisitos: React, um ano de prática", "requisitos: Styled Components", "diferencial: GraphQL", "diferencial: TypeScript"], [
      [0, { Tenho: { React: "um projeto no ar" } }, "Separe o que é requisito do que é diferencial."],
      [1, { Tenho: { React: "um projeto no ar" }, Falta: { "Styled Components": "aprendo em dias" } }, "Já sei CSS e React. Esta falta é pequena."],
      [2, { Tenho: { React: "um projeto no ar" }, Falta: { "Styled Components": "aprendo em dias" }, "Pode esperar": { GraphQL: "diferencial" } }, "Diferencial ajuda. Não impede."],
      [3, { Próximo: { estudar: "TypeScript" } }, "Se um diferencial aparece em muitas vagas, ele é o próximo estudo."],
    ]),
    star: roteiro("Contar o que você fez", ["Situação", "Tarefa", "Ação", "Resultado"], [
      [0, { História: { situação: "a lista demorava a abrir" } }, "Perguntam: conte um problema que você resolveu. Comece pelo cenário, em uma frase."],
      [1, { História: { situação: "a lista demorava a abrir", tarefa: "descobrir por quê" } }, "Diga qual era a sua parte."],
      [2, { História: { situação: "a lista demorava a abrir", tarefa: "descobrir por quê", ação: "medi e troquei um laço por um Map" } }, "A ação é a parte mais longa. Diga eu fiz, e não a gente fez."],
      [3, { História: { situação: "a lista demorava a abrir", tarefa: "descobrir por quê", ação: "medi e troquei um laço por um Map", resultado: "de 3 s para 0,2 s" } }, "Termine com o que mudou. Um número medido vale mais que um adjetivo. Nunca invente um."],
    ]),
    prazo: {
      titulo: "Quanto tempo leva?",
      codigo: ["semanas = aulas * horas por aula / horas por semana"],
      rodar(m, foto) {
        const c = (m.paineis.Conta = { aulas: 8, "horas por aula": 6, "horas por semana": 6 });
        foto(0, "Oito aulas, seis horas cada uma. Tenho seis horas por semana.");
        c.semanas = (8 * 6) / 6;
        foto(0, "São 8 semanas.");
        c["horas por semana"] = 4;
        c.semanas = (8 * 6) / 4;
        foto(0, "Com 4 horas de verdade, são 12. Use as horas que você tem, e não as que gostaria de ter.");
      },
    },
    travou: roteiro("Erro: só mais um tutorial", ["assistir", "assistir outro", "fechar e refazer sozinho"], [
      [0, { Sensação: { diz: "entendi tudo" } }, "Seguir alguém dá a sensação de saber."],
      [1, { Sensação: { diz: "entendi tudo" }, Prova: { "sozinho, faz": "nada ainda" } }, "O segundo tutorial repete a sensação.", "ninguém mediu o que ficou"],
      [2, { Prova: { "sozinho, faz": "metade", "o que falta": "esta é a lista de estudo" } }, "Refaça sem olhar. Onde travar, está o que estudar."],
    ]),
  };
})());
