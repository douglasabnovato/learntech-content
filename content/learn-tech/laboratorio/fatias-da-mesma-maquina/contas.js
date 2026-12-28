// Os pedidos nas máquinas, a outra arrumação, o molde e a foto perdida. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PEDIDOS = [[8, 16], [4, 32], [2, 8], [8, 32], [4, 8], [2, 16], [4, 16]];
  const nomeDe = (i) => `pedido ${i + 1}`;
  const tamanho = ([cpu, gb]) => `${cpu} proc., ${gb} GB`;
  // Põe cada pedido na máquina que "escolher" indicar e fotografa.
  const encaixar = (foto, escolher, abertura, frase, fecho) => {
    const maquinas = [];
    const onde = [];
    const ver = (linha, texto, atual = -1, cheia = -1) => foto(linha, texto, [
      { nome: "Pedidos", itens: PEDIDOS.map((p, i) => item(nomeDe(i), tamanho(p), i === atual ? "atual" : onde[i] !== undefined ? "pronto" : "")) },
      { nome: "O que sobra em cada máquina", itens: maquinas.map((m, i) => item(`máquina ${i + 1}`, tamanho([m.cpu, m.gb]), i === cheia ? "atual" : "")) },
    ], [conta("Máquinas ligadas", maquinas.length), conta("Pedidos atendidos", `${onde.filter((x) => x !== undefined).length} de 7`)]);
    ver(0, abertura);
    PEDIDOS.forEach((p, i) => {
      let m = escolher(maquinas, p, i);
      const nova = m === -1 || m >= maquinas.length;
      if (nova) { maquinas.push({ cpu: 16, gb: 64 }); m = maquinas.length - 1; }
      maquinas[m].cpu -= p[0]; maquinas[m].gb -= p[1]; onde[i] = m;
      ver(nova ? 2 : 1, frase(i, m, nova, maquinas), i, m);
    });
    ver(3, fecho);
  };
  return motor({
    encaixar: {
      titulo: "A primeira em que cabe",
      codigo: ["chega um pedido", "cabe em uma já ligada?", "não: liga outra", "o que sobrou?"],
      rodar(foto) {
        encaixar(foto, (ms, [cpu, gb]) => ms.findIndex((m) => m.cpu >= cpu && m.gb >= gb), "Cada máquina tem 16 processadores e 64 GB. Chegam sete pedidos. Quantas máquinas serão ligadas?", (i, m, nova, ms) => (nova ? (i === 0 ? "Não há nenhuma ligada. Liga a primeira." : i === 3 ? "O pedido 4 quer 8 processadores, e na primeira sobram 2. Liga a segunda." : `Nem a primeira nem a segunda servem ao pedido ${i + 1}. Liga a terceira, quase vazia.`) : `Cabe na máquina ${m + 1}. Lá, sobram ${ms[m].cpu} processadores e ${ms[m].gb} GB.`), "Sete clientes em três máquinas. Mas, somados, os pedidos dão 32 processadores e 128 GB: exatamente duas máquinas.");
      },
    },
    arrumar: {
      titulo: "Com outra arrumação",
      codigo: ["olha todos os pedidos antes", "põe onde fecha a conta", "liga outra máquina", "o que sobrou?"],
      rodar(foto) {
        const LUGAR = [0, 0, 1, 1, 1, 1, 0];
        encaixar(foto, (ms, p, i) => LUGAR[i], "Os mesmos sete pedidos. Desta vez, a arrumação foi pensada antes. Cabe tudo em duas?", (i, m, nova, ms) => (nova ? (i === 0 ? "O pedido 1 abre a primeira máquina." : "O pedido 3 caberia na primeira. Mas vai para a segunda, e guarda lugar para o 7.") : ms[m].cpu === 0 ? `O pedido ${i + 1} fecha a máquina ${m + 1}: não sobra nada nela.` : `O pedido ${i + 1} vai para a máquina ${m + 1}. Lá, sobram ${ms[m].cpu} processadores e ${ms[m].gb} GB.`), "Duas máquinas, sem sobra. Só deu porque se viu a lista inteira. Na vida real, os pedidos chegam um por um.");
      },
    },
    molde: {
      titulo: "O conserto que sumiu",
      codigo: ["a receita gera a imagem", "a imagem liga as cópias", "conserto feito na cópia", "cópia trocada por outra", "conserto feito na receita"],
      rodar(foto) {
        const copias = [];
        let imagem = "versão 1, com defeito";
        const ver = (linha, texto, atual = -1, marca = "atual", naImagem = "") => foto(linha, texto, [
          { nome: "O molde", itens: [item("imagem", imagem, naImagem)] },
          { nome: "As cópias ligadas", itens: copias.map((c, i) => item(`cópia ${i + 1}`, c, i === atual || atual === "todas" ? marca : "")) },
        ], [conta("Cópias com defeito", copias.filter((c) => c === "com defeito").length)]);
        ver(0, "A imagem do site saiu com um defeito que ninguém viu.", -1, "", "atual");
        copias.push("com defeito", "com defeito", "com defeito");
        ver(1, "Três cópias ligadas do mesmo molde. As três têm o mesmo defeito.", "todas");
        copias[0] = "consertada à mão"; ver(2, "A Luzia entra na cópia 1 e conserta ali mesmo, às pressas. Funcionou.", 0);
        copias[0] = "com defeito"; ver(3, "De madrugada, a cópia 1 morreu, e outra nasceu no lugar. Nasceu do molde, e o defeito voltou.", 0, "marcado");
        imagem = "versão 2, corrigida"; ver(4, "Agora o conserto vai para a receita, que gera a versão 2 da imagem.", -1, "", "atual");
        [0, 1, 2].forEach((i) => { copias[i] = "corrigida"; ver(1, ["Troca a cópia 1 por outra, do molde novo. As demais seguem atendendo.", "Troca a segunda.", "E a terceira. Daqui em diante, toda cópia nasce corrigida."][i], i); });
      },
    },
    foto: {
      titulo: "A foto que some",
      codigo: ["a foto chega a uma cópia", "a visita seguinte cai em outra", "a foto vai para fora das cópias"],
      rodar(foto) {
        const ver = (linha, texto, discos, fora, atual = "", marca = "atual", achou = "") => foto(linha, texto, [
          { nome: "O disco de cada cópia", itens: ["A", "B", "C"].map((c, i) => item(`cópia ${c}`, discos[i], c === atual ? marca : "")) },
          { nome: "O armazenamento separado", itens: [item("fotos", fora, atual === "fora" ? marca : "")] },
        ], [conta("A visita vê a foto?", achou || "ainda não pediu")]);
        ver(0, "O mágico envia uma foto. O balanceador mandou o envio para a cópia A.", ["leao.jpg", "vazio", "vazio"], "vazio", "A");
        ver(1, "A primeira visita cai na cópia A. A foto está lá.", ["leao.jpg", "vazio", "vazio"], "vazio", "A", "atual", "sim");
        ver(1, "A segunda visita cai na B, que nunca viu essa foto.", ["leao.jpg", "vazio", "vazio"], "vazio", "B", "marcado", "não");
        ver(1, "A cópia A foi trocada por outra. Agora ninguém mais tem a foto.", ["vazio", "vazio", "vazio"], "vazio", "A", "marcado", "não");
        ver(2, "O mágico envia de novo. Desta vez, o programa guarda a foto fora das cópias.", ["vazio", "vazio", "vazio"], "leao.jpg", "fora");
        ver(2, "Qualquer cópia busca no mesmo lugar, e qualquer cópia pode sumir. Nada importante mora nela.", ["vazio", "vazio", "vazio"], "leao.jpg", "fora", "atual", "sim");
      },
    },
  });
})();
