// As leis de Fitts e de Hick, a soma das ações (KLM) e o que 0,3 segundo vale por dia. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 0) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  // 100 e 150 são inventados para o exercício; medidos, mudam com a pessoa e o aparelho.
  const dificuldade = (distancia, tamanho) => Math.log2(distancia / tamanho + 1);
  const fitts = (distancia, tamanho) => 100 + 150 * dificuldade(distancia, tamanho);
  const hick = (n) => 150 * Math.log2(n + 1);
  const ACAO = { pensar: 1.35, apontar: 1.1, clicar: 0.2, mão: 0.4, tecla: 0.28 };
  const soma = (acoes) => acoes.reduce((s, a) => s + ACAO[a], 0);
  return motor({
    botao: {
      titulo: "Maior ou mais perto?",
      codigo: ["dificuldade = log₂(distância ÷ tamanho + 1)", "tempo = 100 + 150 × dificuldade"],
      rodar(foto) {
        const ver = (linha, texto, d, t, mudou = "", sabe = true) => foto(linha, texto, [{ nome: "O botão", itens: [item("distância", `${d}`, mudou === "d" ? "atual" : ""), item("tamanho", `${t}`, mudou === "t" ? "atual" : "")] }], [conta("Dificuldade", sabe ? br(dificuldade(d, t), 2) : "…"), conta("Tempo", sabe ? `${br(fitts(d, t))} ms` : "…")]);
        ver(0, "Um botão longe e pequeno. O que ajuda mais: dobrar o tamanho ou cortar a distância ao meio?", 600, 20, "", false);
        ver(1, "Assim como está, 843 milésimos.", 600, 20);
        ver(1, "Com o dobro do tamanho, 700.", 600, 40, "t");
        ver(1, "Com metade da distância, 700 também. A conta só vê a divisão.", 300, 20, "d");
        ver(1, "A linha inteira clicável, com 120: 488. É o conserto mais fácil.", 600, 120, "t");
      },
    },
    menu: {
      titulo: "Partir o menu ajuda?",
      codigo: ["tempo = 150 × log₂(opções + 1)", "dois menus: soma os dois"],
      rodar(foto) {
        const CASOS = [["7 opções", () => hick(7)], ["15 opções", () => hick(15)], ["64 opções", () => hick(64)], ["8 e depois 8", () => 2 * hick(8)]];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Tempo de escolher", itens: CASOS.map(([nome, t], i) => item(nome, i < ate ? `${br(t())} ms` : "?", i === ate - 1 ? "atual" : "")) }], [conta("Tempo", ate ? `${br(CASOS[ate - 1][1]())} ms` : "…")]);
        ver(0, "São 64 itens em ordem, e a pessoa sabe o que procura. Um menu só, ou dois de 8?", 0);
        ver(0, "Com 7 opções, 450 milésimos.", 1);
        ver(0, "Com 15, 600: o dobro de opções, um terço a mais de tempo.", 2);
        ver(0, "Com 64, 903.", 3);
        ver(1, "Dois menus de 8: 951, e um clique a mais. Partir não ajudou. Sem ordem, a conta não vale.", 4);
      },
    },
    cidade: {
      titulo: "Três jeitos de escolher a cidade",
      codigo: ["escreve as ações do caminho", "soma os tempos"],
      rodar(foto) {
        const lista = ["pensar", "apontar", "clicar"];
        const CAMINHOS = [["três listas", [...lista, ...lista, ...lista]], ["digitar", [...lista, "mão", ...Array(10).fill("tecla")]], ["já preenchida", ["pensar", "tecla", "tecla"]]];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Caminhos", itens: CAMINHOS.map(([nome, a], i) => item(nome, i < ate ? `${br(soma(a), 2)} s` : `${a.length} ações`, i === ate - 1 ? "atual" : "")) }], [conta("Vezes que se pensa", ate ? CAMINHOS[ate - 1][1].filter((a) => a === "pensar").length : "…")]);
        ver(0, "Três listas, digitar dez letras ou a última cidade já preenchida. Qual é o mais rápido?", 0);
        ver(1, "Três listas: três vezes pensar, apontar e clicar. São 7,95 segundos.", 1);
        ver(1, "Digitar tem mais ações e leva menos: 5,85. A pessoa pensa uma vez só.", 2);
        ver(1, "Já preenchida, com duas teclas para aceitar: 1,91. A tela quase não perguntou.", 3);
      },
    },
    loja: {
      titulo: "Vale a pena poupar 0,3 segundo?",
      codigo: ["ganho = 0,3 × vezes × lugares", "em horas: ÷ 3.600"],
      rodar(foto) {
        const ver = (linha, texto, vezes, lugares, nome, sabe = true) => { const s = 0.3 * vezes * lugares; foto(linha, texto, [{ nome: "Onde se usa", itens: [item("vezes", br(vezes)), item(nome, br(lugares), sabe ? "atual" : "")] }], [conta("Ganho", sabe ? `${br(s)} s` : "…"), conta("Em horas", sabe ? (s >= 3600 ? br(s / 3600, 1) : "menos de uma") : "…")]); };
        ver(0, "Um botão maior poupa 0,3 segundo, mil vezes por dia, em 200 lojas. Quanto dá num dia?", 1000, 200, "lojas", false);
        ver(0, "Numa loja, 300 segundos: 5 minutos.", 1000, 1, "loja");
        ver(1, "Em 200 lojas, 60 mil segundos: 16,7 horas por dia.", 1000, 200, "lojas");
        ver(0, "Numa tela usada uma vez por ano, por 200 pessoas: um minuto. Ali, invista em ser entendida.", 1, 200, "pessoas");
      },
    },
  });
})();
