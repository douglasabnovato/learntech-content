// A cabra e o cabo: fila, estrela, anel e malha. Sem tela.
globalThis.Contas = (() => {
  const { motor, conta, mapa } = Passos;
  // O motor fala em ruas; aqui são cabos, também para quem ouve a página.
  const cabos = (...partes) => {
    const d = mapa(...partes);
    return { ...d, descricao: d.descricao.replace("Mapa sem ruas desenhadas", "Nenhum cabo no desenho").replace("Mapa. ", "Cabos: ").replace("Sem rua no desenho", "Sem cabo") };
  };
  // O estado de cada aparelho também vai no texto do desenho, para quem usa leitor de tela.
  const falar = (d, parado, caem) => ({ ...d, descricao: [d.descricao, parado && `Parou: ${parado === R ? R : `chalé ${parado}`}.`, caem.length ? `Sem rede: ${caem.length > 1 ? "chalés" : "chalé"} ${caem.join(", ").replace(/, (?=[^,]*$)/, " e ")}.` : ""].filter(Boolean).join(" ") });
  const R = "recepção";
  const CHALES = ["1", "2", "3", "4"];
  const DESENHOS = {
    fila: { alto: 80, lugares: { [R]: [48, 40], 1: [125, 40], 2: [180, 40], 3: [235, 40], 4: [290, 40] }, fios: [[R, "1"], ["1", "2"], ["2", "3"], ["3", "4"]] },
    estrela: { alto: 144, lugares: { [R]: [160, 72], 1: [40, 24], 2: [280, 24], 3: [40, 120], 4: [280, 120] }, fios: CHALES.map((c) => [R, c]) },
    anel: { alto: 144, lugares: { [R]: [160, 22], 1: [285, 62], 2: [230, 120], 3: [90, 120], 4: [35, 62] }, fios: [[R, "1"], ["1", "2"], ["2", "3"], ["3", "4"], ["4", R]] },
  };
  // Quem a recepção ainda alcança com estes cabos?
  const alcanca = (fios) => {
    const vistos = new Set([R]);
    for (let mudou = true; mudou; ) {
      mudou = false;
      for (const [a, b] of fios) if (vistos.has(a) !== vistos.has(b)) { vistos.add(a).add(b); mudou = true; }
    }
    return vistos;
  };
  const desenhar = (foto, nome) => (linha, texto, { cortes = [], parado = "" } = {}) => {
    const { alto, lugares, fios } = DESENHOS[nome];
    const inteiros = fios.filter((f, i) => !cortes.includes(i));
    const vivos = inteiros.filter((f) => !f.includes(parado));
    const chega = parado === R ? new Set() : alcanca(vivos);
    const estado = (x) => (x === parado ? "marcado" : chega.has(x) ? "pronto" : "marcado");
    const caem = CHALES.filter((c) => !chega.has(c));
    foto(linha, texto, [], [conta("Cabos no desenho", fios.length), conta("Sem internet", caem.length ? `chalé ${caem.join(", ")}` : "nenhum")],
      falar(cabos(lugares, inteiros, alto, Object.fromEntries(Object.keys(lugares).map((x) => [x, estado(x)])), () => "", (x) => (x === parado ? "parou" : x === R ? "" : chega.has(x) ? "ok" : "caiu")), parado, caem.filter((c) => c !== parado)));
  };
  return motor({
    fila: {
      titulo: "Fila: um varal",
      codigo: ["liga tudo", "corta um cabo", "desliga um aparelho"],
      rodar(foto) {
        const ver = desenhar(foto, "fila");
        ver(0, "Um chalé ligado ao próximo, como um varal. São quatro cabos. Qual corte dói mais?");
        ver(1, "A cabra roeu o cabo entre os chalés 1 e 2. Só o 1 ficou do lado da recepção.", { cortes: [1] });
        ver(1, "Se fosse o último cabo, só o chalé 4 cairia.", { cortes: [3] });
        ver(1, "Se fosse o primeiro, cairiam os quatro. Tudo depende de qual cabo a cabra escolhe.", { cortes: [0] });
        ver(2, "E se queima o aparelho do chalé 1? Os cabos estão inteiros, e os quatro ficam sem rede.", { parado: "1" });
      },
    },
    estrela: {
      titulo: "Estrela: um centro",
      codigo: ["liga tudo", "corta um cabo", "desliga o centro"],
      rodar(foto) {
        const ver = desenhar(foto, "estrela");
        ver(0, "Cada chalé tem o seu cabo até a recepção. Também são quatro, só que mais compridos.");
        ver(1, "A cabra roeu o cabo do chalé 2. Cai só ele.", { cortes: [1] });
        ver(1, "Qualquer outro cabo dá no mesmo: um corte, um chalé. E já se sabe onde procurar.", { cortes: [2] });
        ver(2, "Agora quem para é o aparelho do centro. Os cabos estão inteiros, e ninguém tem rede.", { parado: R });
        ver(0, "O ponto fraco mudou de lugar. O centro pede energia de reserva e um aparelho igual no armário.");
      },
    },
    anel: {
      titulo: "Anel: dar a volta",
      codigo: ["fecha a fila", "corta um cabo", "corta dois cabos"],
      rodar(foto) {
        const ver = desenhar(foto, "anel");
        ver(0, "Um cabo a mais, do chalé 4 até a recepção, fecha a volta. Agora são cinco.");
        ver(1, "Cortou entre o 1 e o 2? O 2 vai pelo outro lado, passando pelo 3 e pelo 4.", { cortes: [1] });
        ver(1, "Qualquer corte sozinho dá no mesmo: ninguém cai. Mas os aparelhos precisam saber dar a volta.", { cortes: [4] });
        ver(2, "Com dois cortes, o anel se parte. Quem ficou no pedaço sem a recepção cai: o 2 e o 3.", { cortes: [1, 3] });
        ver(0, "Cuidado: sem a proteção certa nos aparelhos, um aviso pode rodar para sempre no anel e derrubar a rede.");
      },
    },
    malha: {
      titulo: "Malha: todos com todos",
      codigo: ["entra mais um ponto", "liga o novo a todos os outros", "conta os cabos"],
      rodar(foto) {
        const LUGARES = { A: [160, 22], B: [270, 58], C: [228, 122], D: [92, 122], E: [50, 58] };
        const NOMES = Object.keys(LUGARES);
        const ver = (linha, texto, n, novo = "") => {
          const pontos = NOMES.slice(0, n);
          const fios = pontos.flatMap((a, i) => pontos.slice(i + 1).map((b) => [a, b]));
          foto(linha, texto, [], [conta("Cabos na malha", fios.length), conta("Cabos na estrela", n - 1)], cabos(Object.fromEntries(pontos.map((p) => [p, LUGARES[p]])), fios, 144, novo ? { [novo]: "atual" } : {}, (a, b) => (b === novo ? "usada" : "")));
        };
        ver(0, "Dois pontos, um cabo. E se cada ponto novo se ligar a todos os outros?", 2);
        ver(1, "O terceiro puxa dois cabos: um para cada ponto que já estava lá.", 3, "C");
        ver(1, "O quarto puxa três. Já são seis, e a estrela usaria três.", 4, "D");
        ver(1, "O quinto puxa quatro. São dez cabos para cinco pontos.", 5, "E");
        ver(2, "Aqui são 10 cabos. Com 50 pontos, seriam 1.225. Por isso a malha completa fica para poucos pontos.", 5);
      },
    },
  });
})();
