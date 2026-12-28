// A árvore de pacotes, o caminho até o defeito, a regra do ^ e o selo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const PEDE = { site: ["calendário", "som"], calendário: ["datas", "cores"], som: ["cores", "ondas"], datas: ["fusos"], ondas: ["matriz"], cores: [], fusos: [], matriz: [] };
  const LUGARES = { site: [160, 20], calendário: [90, 66], som: [230, 66], datas: [40, 112], cores: [160, 112], ondas: [280, 112], fusos: [40, 158], matriz: [280, 158] };
  const desenho = (quem, estados, usada = () => false, detalhe = () => "", fala = "") => {
    const ruas = quem.flatMap((a) => PEDE[a].filter((b) => quem.includes(b)).map((b) => [a, b]));
    const d = mapa(Object.fromEntries(quem.map((n) => [n, LUGARES[n]])), ruas, 180, estados, (a, b) => (usada(a, b) ? "usada" : ""), detalhe, true);
    return { ...d, descricao: ruas.length ? `${fala}Quem pede quem: ${ruas.map(([a, b]) => `${a} pede ${b}`).join("; ")}.` : "Só o site, sem pacotes." };
  };
  const partes = (v) => v.split(".").map(Number);
  const aceita = (base, v) => {
    const [[a, b, c], [x, y, z]] = [partes(base), partes(v)];
    if ((x - a || y - b || z - c) < 0) return false;
    return a > 0 ? x === a : b > 0 ? x === 0 && y === b : x === 0 && y === 0 && z === c;
  };
  return motor({
    veio: {
      titulo: "Quem veio junto?",
      codigo: ["instala o que o site pede", "cada pacote pede os dele", "acabou a fila: conta"],
      rodar(foto) {
        const quem = ["site"];
        const ver = (linha, texto, novos = []) => foto(linha, texto, [], [conta("Pedi", 2), conta("Vieram", quem.length - 1)], desenho(quem, Object.fromEntries(novos.map((n) => [n, "atual"])), undefined, undefined, novos.length ? `Chegaram agora: ${novos.join(" e ")}. ` : ""));
        ver(0, "O site da rádio pede dois pacotes: um calendário e um botão de som. Quantos vão chegar?");
        quem.push("calendário", "som");
        ver(0, "Chegaram os dois pedidos. Mas cada um também tem a lista dele.", ["calendário", "som"]);
        quem.push("datas", "cores");
        ver(1, "O calendário pede datas e cores.", ["datas", "cores"]);
        quem.push("ondas");
        ver(1, "O som pede cores, que já está aqui, e ondas.", ["ondas"]);
        quem.push("fusos", "matriz");
        ver(1, "Datas pede fusos, e ondas pede matriz.", ["fusos", "matriz"]);
        ver(2, "Pediu dois, vieram sete. Todos rodam com os poderes do seu programa.");
      },
    },
    defeito: {
      titulo: "O defeito é em cores",
      codigo: ["temos esse pacote?", "por que caminhos ele chega?", "tirar um pacote resolve?"],
      rodar(foto) {
        const TODOS = Object.keys(PEDE);
        const SEM = ["site", "calendário", "datas", "cores", "fusos"];
        const ver = (linha, texto, quem, caminhos, meio = "") => foto(linha, texto, [], [conta("Pacotes", quem.length - 1), conta("Caminhos até cores", caminhos)], desenho(quem, { cores: "marcado" }, por(meio), (n) => (n === "cores" ? "defeito" : ""), `Defeito: cores. ${meio ? `Caminho: site, ${meio}, cores. ` : ""}`));
        const por = (meio) => (a, b) => (a === "site" && b === meio) || (a === meio && b === "cores");
        ver(0, "Chega a notícia: há um defeito no pacote cores. Quem tem a lista responde na hora: temos.", TODOS, "?");
        ver(1, "Ele chega pelo calendário.", TODOS, 1, "calendário");
        ver(1, "E chega também pelo som. Atualizar só um pode deixar o outro com a versão velha.", TODOS, 2, "som");
        ver(2, "Tirar o som leva embora ondas e matriz. Mas cores fica: o calendário ainda precisa dele.", SEM, 1, "calendário");
      },
    },
    versao: {
      titulo: "O que o ^ aceita",
      codigo: ["é mais velha? recusa", "o primeiro número mudou? recusa", "começa com zero: o segundo também conta"],
      rodar(foto) {
        const ver = (linha, texto, base, versoes) => foto(linha, texto, [{ nome: `O projeto diz ^${base}. Versões que existem:`, itens: versoes.map((v) => item(v, linha < 0 ? "" : aceita(base, v) ? "aceita" : "não", aceita(base, v) ? "pronto" : "")) }], []);
        ver(1, "O sinal ^ quer dizer: esta ou mais nova, sem mudar o primeiro número. A 1.9.0 serve, e a 2.0.0, não.", "1.4.2", ["1.4.2", "1.9.0", "2.0.0"]);
        ver(0, "A 1.4.1 é mais velha que a pedida: não serve.", "1.4.2", ["1.4.1", "1.4.2"]);
        ver(2, "Com zero na frente, a regra aperta: agora é o segundo número que não pode mudar.", "0.4.2", ["0.4.2", "0.4.9", "0.5.0"]);
        ver(1, "Hoje instala a 1.4.2; amanhã, a 1.9.0, sem ninguém mexer em nada. O arquivo de trava impede a surpresa.", "1.4.2", ["1.4.2", "1.9.0"]);
      },
    },
    selo: {
      titulo: "O selo e a traição",
      codigo: ["na hora de travar, calcula o selo", "na hora de instalar, calcula de novo", "iguais? instala; diferentes? para"],
      rodar(foto) {
        const ver = (linha, texto, travado, chegou, fim, estado = "") => foto(linha, texto, [{ nome: "Os selos", itens: [item("travado", travado, linha === 0 ? "atual" : ""), item("do que chegou", chegou, linha === 1 ? "atual" : "")] }, { nome: "O resultado", itens: [item(fim, "", estado)] }], []);
        ver(0, "O selo é um resumo do conteúdo: mudou uma letra, muda o selo. (Os códigos aqui são inventados.)", "7c1e", "?", "?");
        ver(2, "O pacote chegou igual ao que foi travado. Instala.", "7c1e", "7c1e", "instala", "pronto");
        ver(1, "Alguém trocou o conteúdo no caminho. O selo sai diferente.", "7c1e", "b930", "?");
        ver(2, "Não bate: a instalação para. O selo pega a troca.", "7c1e", "b930", "para", "pronto");
        ver(2, "Mas, se o pacote já era ruim quando foi travado, o selo confere. Igual não quer dizer bom.", "f04a", "f04a", "instala o ruim", "marcado");
        ver(2, "Tirar o pacote não desfaz o que ele já rodou. Trate a máquina como invadida; troque as chaves em outra, limpa.", "f04a", "f04a", "máquina invadida", "marcado");
      },
    },
  });
})();
