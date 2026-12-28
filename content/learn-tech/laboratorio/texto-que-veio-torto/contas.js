// Três jeitos de escrever um livro, a data que não existe, a ordem das datas e o número com vírgula. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const limpar = (t) => t.trim().split(/\s+/).join(" ");
  const visivel = (t) => t.replace(/ /g, "·");
  const semAcento = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  return motor({
    chave: {
      titulo: "Quatro jeitos, um livro",
      codigo: ["o que foi digitado", "tira os espaços sobrando", "iguala as maiúsculas", "tira os acentos"],
      rodar(foto) {
        const VIERAM = ["  Memórias Póstumas", "MEMÓRIAS PÓSTUMAS", "Memorias Postumas", "Memórias  Póstumas "];
        let antes = VIERAM;
        const ver = (linha, texto, passo) => {
          const lista = VIERAM.map(passo);
          const eram = antes;
          antes = lista;
          const vistos = new Set(lista).size;
          foto(linha, texto, [{ nome: "A chave de cada um (· é um espaço)", itens: lista.map((t, i) => item(visivel(t), "", vistos === 1 ? "pronto" : t !== eram[i] ? "atual" : "")) }], [conta("Livros diferentes", vistos)]);
        };
        ver(0, "Para a Dona Célia, é um livro só. Para o programa, são quatro textos diferentes.", (t) => t);
        ver(1, "Sem os espaços do começo, do fim e os repetidos, dois já ficaram iguais.", limpar);
        ver(2, "Com tudo em minúsculas, sobra uma diferença: o acento.", (t) => limpar(t).toLowerCase());
        ver(3, "Sem os acentos, todos têm a mesma chave. Ela serve para comparar; na tela, mostre o texto limpo.", (t) => semAcento(limpar(t).toLowerCase()));
      },
    },
    data: {
      titulo: "A data que não existe",
      codigo: ["separa dia, mês e ano", "essa data existe?", "guarda como ano-mês-dia", "não existe: diz como corrigir"],
      rodar(foto) {
        const ver = (linha, texto, veio, partes, guarda) => foto(linha, texto, [{ nome: "Digitado", itens: [item(veio)] }, { nome: "Dia, mês e ano", itens: partes.map((p, i) => item(p, ["dia", "mês", "ano"][i], linha === 0 ? "atual" : p === "31" ? "marcado" : "")) }], [conta("Guardado", guarda)]);
        ver(0, "Chega uma data. O programa separa as três partes.", "10/05/2026", ["10", "05", "2026"], "?");
        ver(2, "Existe. É guardada numa forma só, que não deixa dúvida entre dia e mês.", "10/05/2026", ["10", "05", "2026"], "2026-05-10");
        ver(1, "Esta tem o mesmo desenho: dois algarismos, dois e quatro. Mas fevereiro não tem 31.", "31/02/2026", ["31", "02", "2026"], "?");
        ver(3, "Nada é guardado. A mensagem diz: não achei 31/02/2026 no calendário; confira o dia e o mês.", "31/02/2026", ["31", "02", "2026"], "nada");
      },
    },
    ordem: {
      titulo: "A ordem das datas",
      codigo: ["ordena como texto", "vira ano-mês-dia", "ordena de novo", "mostra como a pessoa lê"],
      rodar(foto) {
        const VIERAM = ["10/05/2026", "02/06/2026", "28/01/2026"];
        const iso = (t) => t.split("/").reverse().join("-");
        const ver = (linha, texto, lista, estado = "") => foto(linha, texto, [{ nome: "A lista", itens: lista.map((t) => item(t, "", estado)) }], [conta("Primeira da lista", lista[0])]);
        ver(0, "Três datas, como foram digitadas. Qual vem primeiro no tempo? Janeiro.", VIERAM);
        ver(0, "Como texto, o programa compara o dia primeiro. Junho ficou na frente de janeiro.", [...VIERAM].sort(), "marcado");
        ver(1, "Escreva o ano na frente, depois o mês e o dia.", VIERAM.map(iso), "atual");
        ver(2, "Agora a ordem do texto é a do tempo.", VIERAM.map(iso).sort(), "pronto");
        ver(3, "Na tela, volta a forma que a pessoa conhece, já na ordem certa.", VIERAM.map(iso).sort().map((t) => t.split("-").reverse().join("/")), "pronto");
      },
    },
    numero: {
      titulo: "O ponto e a vírgula",
      codigo: ["tira o ponto do milhar", "troca a vírgula por ponto", "vira número"],
      rodar(foto) {
        const ver = (linha, texto, t, fim, estado = "") => foto(linha, texto, [{ nome: "O texto agora", itens: [item(t, "", estado)] }], [conta("Número", fim)]);
        const VEIO = "1.234,56";
        const a = VEIO.replaceAll(".", "");
        const b = a.replace(",", ".");
        const c = VEIO.replace(",", ".");
        const d = c.replaceAll(".", "");
        ver(0, "No Brasil, o ponto separa o milhar, e a vírgula, os centavos. O Python quer ponto nos centavos e nada no milhar.", VEIO, "?");
        ver(0, "Primeiro, sai o ponto do milhar.", a, "?", "atual");
        ver(1, "Depois, a vírgula vira ponto.", b, "?", "atual");
        ver(2, "Vira o número certo.", b, String(Number(b)), "pronto");
        ver(1, "E na ordem contrária? A vírgula vira ponto antes.", c, "?", "atual");
        ver(0, "Ao tirar os pontos, saem os dois.", d, "?", "atual");
        ver(2, "Sumiu a casa decimal: o valor ficou cem vezes maior. Nenhum erro avisou.", d, String(Number(d)), "marcado");
      },
    },
  });
})();
