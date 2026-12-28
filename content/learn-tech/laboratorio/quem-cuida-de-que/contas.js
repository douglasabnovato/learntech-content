// As seis camadas, a falha anunciada e a camada sem dono. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const CAMADAS = ["prédio e energia", "máquina física", "sistema operacional", "programa", "contas e acessos", "dados"];
  const MODELOS = { "embaixo da mesa": 0, infraestrutura: 2, plataforma: 3, "programa pronto": 4 };
  const dono = (modelo, i) => (i >= MODELOS[modelo] ? "nós" : "fornecedor");
  return motor({
    camadas: {
      titulo: "Quem cuida de quê?",
      codigo: ["escolhe o modelo", "camadas do fornecedor", "camadas que sobram para nós"],
      rodar(foto) {
        const ver = (linha, texto, modelo, vistas, atuais = []) => {
          const nossas = CAMADAS.filter((_, i) => dono(modelo, i) === "nós").length;
          foto(linha, texto, [{ nome: "As seis camadas, de baixo para cima", itens: CAMADAS.map((c, i) => item(c, vistas.includes(i) ? dono(modelo, i) : "?", atuais.includes(i) ? "atual" : vistas.includes(i) && dono(modelo, i) === "fornecedor" ? "pronto" : "")) }], [conta("Modelo", modelo), conta("Para nós", linha === 2 ? `${nossas} de 6` : "?")]);
        };
        const TEXTOS = {
          "embaixo da mesa": ["O computador velho, embaixo da mesa do trailer. Quem cuida de cada camada?", "", "Tudo é nosso: do gerador que falha à senha do bilheteiro."],
          infraestrutura: ["Agora a Luzia aluga uma máquina virtual. É a infraestrutura.", "O prédio e a máquina física são do fornecedor. Disco queimado, ele troca.", "Sobram quatro para nós, e a primeira é o sistema. Foi por ali que entraram."],
          plataforma: ["E se ela só entregar o programa, num lugar pronto para rodar? É a plataforma.", "O sistema também passa para o fornecedor. Ele corrige.", "Sobram três: o programa, as contas e os dados."],
          "programa pronto": ["Por fim, um programa pronto, como o e-mail pelo navegador.", "Até o programa é do fornecedor.", "Contas e dados continuam nossos, nos quatro casos. Quem saiu do circo ainda tem a senha?"],
        };
        for (const [modelo, inicio] of Object.entries(MODELOS)) {
          const [dele, nossas] = [CAMADAS.map((_, i) => i).filter((i) => i < inicio), CAMADAS.map((_, i) => i).filter((i) => i >= inicio)];
          ver(0, TEXTOS[modelo][0], modelo, []);
          if (inicio) ver(1, TEXTOS[modelo][1], modelo, dele, dele);
          ver(2, TEXTOS[modelo][2], modelo, [...dele, ...nossas], nossas);
        }
      },
    },
    falha: {
      titulo: "Uma falha é anunciada",
      codigo: ["em que modelo está?", "a camada da falha é nossa?", "sim: corrigir hoje", "não: acompanhar o aviso"],
      rodar(foto) {
        const SISTEMAS = [["site do circo", "infraestrutura"], ["página da escola", "plataforma"], ["e-mail", "programa pronto"], ["caixa do trailer", "embaixo da mesa"]];
        const feitos = {};
        const ver = (linha, texto, atual = "") => foto(linha, texto, [{ nome: "Os sistemas do circo", itens: SISTEMAS.map(([s, m]) => item(s, feitos[s] ?? m, s === atual ? "atual" : feitos[s] === "corrigir" ? "marcado" : feitos[s] ? "pronto" : "")) }], [conta("Corrigir hoje", Object.values(feitos).filter((x) => x === "corrigir").length), conta("Acompanhar", Object.values(feitos).filter((x) => x === "acompanhar").length)]);
        ver(0, "Saiu a notícia: há uma falha grave no sistema operacional. O que fazer com cada um destes quatro?");
        const FRASES = {
          "site do circo": "Máquina virtual: o sistema é nosso. Corrigir hoje, e não daqui a seis meses.",
          "página da escola": "Na plataforma, quem corrige é o fornecedor. Procure o aviso dele e confira se já corrigiu.",
          "e-mail": "Programa pronto: nem o sistema nem o programa são nossos. É acompanhar.",
          "caixa do trailer": "O computador embaixo da mesa é todo nosso. É o que costuma ficar esquecido.",
        };
        for (const [s, m] of SISTEMAS) {
          ver(1, `${s[0].toUpperCase()}${s.slice(1)}: ${m}. De quem é a camada do sistema?`, s);
          const nossa = dono(m, 2) === "nós";
          feitos[s] = nossa ? "corrigir" : "acompanhar";
          ver(nossa ? 2 : 3, FRASES[s], s);
        }
        ver(2, "Dois para corrigir e dois para acompanhar. A lista só saiu depressa porque o modelo de cada um estava escrito.");
      },
    },
    buraco: {
      titulo: "A camada sem dono",
      codigo: ["um nome ao lado de cada camada", "alguma ficou sem nome?", "dar um dono, com data"],
      rodar(foto) {
        const nomes = Array(6).fill("?");
        const ver = (linha, texto, atual = -1, marca = "atual") => foto(linha, texto, [{ nome: "Quem cuida, no site do circo", itens: CAMADAS.map((c, i) => item(c, nomes[i], [].concat(atual).includes(i) ? marca : nomes[i] !== "?" ? "pronto" : "")) }], [conta("Com dono", `${nomes.filter((n) => n !== "?").length} de 6`)]);
        ver(0, "O site mora numa máquina virtual. Ao lado de cada camada, escreva um nome.");
        nomes[0] = nomes[1] = "fornecedor"; ver(0, "O prédio e a máquina física são do fornecedor. Está no contrato.", [0, 1]);
        nomes[3] = "Luzia"; ver(0, "O programa é da Luzia, que fez o site.", 3);
        nomes[4] = nomes[5] = "Dona Irene"; ver(0, "As contas e os dados ficam com a Dona Irene. É ela quem avisa quando alguém sai.", [4, 5]);
        ver(1, "E o sistema? A Luzia achava que era do fornecedor. O fornecedor avisou que era dela. Ninguém corrigiu desde março.", 2, "marcado");
        nomes[2] = "Luzia, segunda"; ver(2, "Agora tem nome e dia: a Luzia corrige toda segunda, e a Dona Irene confere.", 2);
        ver(2, "Seis camadas, seis nomes. O perigo não estava na camada difícil: estava na que cada um achou que era do outro.");
      },
    },
  });
})();
