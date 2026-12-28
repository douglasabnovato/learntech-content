// O mapa da trilha e as contas da página.
globalThis.Trilha = (() => {
  // precisa: as aulas que vêm antes.
  const AULAS = {
    "sistemas-e-aplicacoes": { nome: "Sistemas e aplicações", precisa: [] },
    "html": { nome: "HTML e elementos", precisa: ["sistemas-e-aplicacoes"] },
    "linguagens-e-algoritmos": { nome: "Linguagens e algoritmos", precisa: ["sistemas-e-aplicacoes"] },
    "git-e-github": { nome: "Git e GitHub", precisa: ["sistemas-e-aplicacoes"] },
    "css": { nome: "CSS", precisa: ["html"] },
    "elementos-da-pagina": { nome: "Elementos da página", precisa: ["css"] },
    "html-semantico-e-flexbox": { nome: "HTML semântico e flexbox", precisa: ["html"] },
    "javascript": { nome: "JavaScript", precisa: ["html", "linguagens-e-algoritmos"] },
    "computacao": { nome: "Computação", precisa: ["linguagens-e-algoritmos"] },
    "banco-de-dados-e-sql": { nome: "Banco de dados e SQL", precisa: ["linguagens-e-algoritmos"] },
    "orientacao-a-objetos": { nome: "Orientação a objetos", precisa: ["javascript"] },
    "nodejs-e-apis": { nome: "Node.js e APIs", precisa: ["javascript"] },
    "react-e-redux": { nome: "React e Redux", precisa: ["javascript", "html-semantico-e-flexbox"] },
    "react-hooks": { nome: "React Hooks", precisa: ["react-e-redux"] },
  };
  // O caminho até um objetivo: cada aula só entra depois das que ela precisa.
  function caminho(objetivos, feitas = [], aulas = AULAS) {
    const pronta = new Set(feitas);
    const visitando = new Set();
    const ordem = [];
    const visitar = (id) => {
      if (pronta.has(id)) return;
      if (visitando.has(id)) throw new Error(`${id} depende dela mesma`);
      visitando.add(id);
      for (const antes of aulas[id].precisa) visitar(antes);
      pronta.add(id);
      ordem.push(id);
    };
    objetivos.forEach(visitar);
    return ordem;
  }

  // Datas em UTC, para o horário de verão não mudar o dia.
  const somarDias = (data, dias) => new Date(Date.parse(`${data}T00:00:00Z`) + dias * 86400000).toISOString().slice(0, 10);
  function plano({ aulas, horasPorAula, horasPorSemana, inicio }) {
    if (!(horasPorAula > 0) || !(horasPorSemana > 0)) throw new Error("as horas precisam ser maiores que zero");
    return aulas.map((id, i) => {
      const fim = somarDias(inicio, Math.ceil((((i + 1) * horasPorAula) / horasPorSemana) * 7) - 1);
      return { id, fim, revisar: [1, 7, 30].map((d) => somarDias(fim, d)) };
    });
  }

  // aulas vazias: a trilha não cobre. O quarto item é a palavra que não conta depois de um ponto: o js de Node.js.
  // Sem (?<!…), que os navegadores antigos não leem: o erro derrubaria a página inteira.
  const TEMAS = [
    ["HTML", /html5?/, ["html", "html-semantico-e-flexbox"]],
    ["CSS", /css3?/, ["css", "elementos-da-pagina", "html-semantico-e-flexbox"]],
    ["JavaScript", /javascript/, ["javascript"], /js/],
    ["TypeScript", /typescript/, []],
    ["React", /react(?:\.?js)?/, ["react-e-redux", "react-hooks"]],
    ["Node.js", /node(?:\.?js)?/, ["nodejs-e-apis"]],
    ["Express", /express/, ["nodejs-e-apis"]],
    ["API e HTTP", /apis?|rest|http/, ["nodejs-e-apis", "sistemas-e-aplicacoes"]],
    ["SQL", /sql|mysql|postgres(?:ql)?|bancos? de dados/, ["banco-de-dados-e-sql"]],
    ["Git", /git|github|controle de vers(?:ão|ões)/, ["git-e-github"]],
    ["Orientação a objetos", /poo|orienta(?:ção|da) a objetos?/, ["orientacao-a-objetos"]],
    ["Algoritmos", /algoritmos?|estruturas? de dados/, ["linguagens-e-algoritmos", "computacao"]],
    ["Testes automáticos", /testes? (?:unitários?|de software|automa\S+)|unit-testing|jest|cypress/, []],
    ["Python", /python/, []],
    ["Java", /java/, []],
    ["GraphQL", /graphql/, []],
    ["Next.js", /next(?:\.?js)/, []],
    ["Docker", /docker/, []],
    ["AWS", /aws/, []],
    ["Entrega contínua", /ci\/cd|continuous (?:integration|deployment|delivery)|integração contínua/, []],
    ["Styled Components", /styled[ -]components/, []],
    ["Inglês", /inglês/, []],
  ].map(([nome, padrao, aulas, solta]) => {
    const palavra = (p, antes = "") => `(?:^|[^\\p{L}\\p{N}${antes}])(?:${p.source})(?![\\p{L}\\p{N}])`;
    return { nome, padrao: new RegExp(solta ? `${palavra(padrao)}|${palavra(solta, ".")}` : palavra(padrao), "iu"), aulas };
  });
  const lerVaga = (texto) => TEMAS.filter((t) => t.padrao.test(texto)).map(({ nome, aulas }) => ({ nome, aulas }));

  const LISTA = [
    ["funciona", "O principal funciona do começo ao fim"],
    ["erros", "Um dado errado mostra uma mensagem clara"],
    ["celular", "Cabe numa tela de 320 px"],
    ["teclado", "Dá para usar só com o teclado"],
    ["testes", "O que importa tem teste"],
    ["segredos", "Nenhuma senha ou chave no repositório"],
    ["readme", "O README diz o que é e como rodar"],
    ["credito", "O design e o código de outros têm crédito"],
    ["ar", "O link do projeto no ar abre"],
  ].map(([id, texto]) => ({ id, texto }));
  // respostas: { id: { feito, como } }
  function leiame(nome, respostas) {
    const linhas = LISTA.map(({ id, texto }) => {
      const { feito = false, como = "" } = respostas[id] ?? {};
      return `- [${feito ? "x" : " "}] ${texto}${como.trim() ? `: ${como.trim().replace(/\s+/g, " ")}` : ""}`;
    });
    return `# ${nome.trim() || "Nome do projeto"}\n\n## O que foi atendido\n${linhas.join("\n")}\n`;
  }

  return { AULAS, caminho, plano, somarDias, TEMAS, lerVaga, LISTA, leiame };
})();
