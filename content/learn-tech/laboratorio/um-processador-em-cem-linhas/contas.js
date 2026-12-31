// Buscar, entender e fazer; os fios de cada instrução; a instrução achada pelos fios; e o corte que guarda o sinal. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const NOMES = ["RegDst", "ALUSrc", "MemtoReg", "RegWrite", "MemRead", "MemWrite", "Branch"];
  const FIOS = { add: [1, 0, 0, 1, 0, 0, 0], lw: [0, 1, 1, 1, 1, 0, 0], sw: ["–", 1, "–", 0, 0, 1, 0], beq: ["–", 0, "–", 0, 0, 0, 1] };
  // Que instruções combinam com os fios já olhados? O traço combina com qualquer valor.
  const quais = (pistas) => Object.keys(FIOS).filter((n) => pistas.every(([fio, v]) => { const certo = FIOS[n][NOMES.indexOf(fio)]; return certo === "–" || certo === v; }));
  return motor({
    ciclo: {
      titulo: "Buscar, entender, fazer",
      codigo: ["busque o número no endereço do PC", "entenda: corte e ligue os fios", "faça, e ponha o próximo endereço no PC"],
      rodar(foto) {
        const programa = [["addi t0, zero, 2", (r) => { r.t0 = 2; }], ["addi t0, t0, -1", (r) => { r.t0 -= 1; }], ["bne t0, zero, 4", (r) => (r.t0 !== 0 ? 4 : undefined)]];
        const r = { t0: 0 };
        let pc = 0;
        let quantas = 0;
        const ver = (linha, texto, proximo = "…") => foto(linha, texto, [{ nome: "Memória de instruções", itens: programa.map(([n], i) => item(n, `endereço ${i * 4}`, i * 4 === pc ? "atual" : "")) }], [conta("PC", pc), conta("$t0", r.t0), conta("Próximo PC", proximo)]);
        ver(0, "O PC vale 0: a primeira instrução é a do endereço 0.");
        const ENTENDE = ["É uma soma com número: liga o fio que traz o 2 da própria instrução.", "Outra soma. O número agora é −1.", "É um desvio: compara t0 com zero e nada grava."];
        while (pc < programa.length * 4) {
          const i = pc / 4;
          if (quantas < 3) { if (quantas) ver(0, `Busca a instrução do endereço ${pc}.`); ver(1, ENTENDE[i]); }
          const alvo = programa[i][1](r);
          const proximo = alvo ?? pc + 4;
          quantas++;
          ver(2, i === 2 ? (alvo === undefined ? "t0 é 0: não desvia, e o PC anda 4. Acabou o programa." : `t0 é ${r.t0}, e não 0: o próximo endereço é o 4, e não o 12.`) : `t0 passa a ${r.t0}. Sem desvio, o próximo é ${pc} + 4 = ${proximo}.`, proximo);
          pc = proximo;
        }
        ver(undefined, `Três linhas no programa, e ${quantas} instruções feitas. O PC é quem decide a ordem.`);
      },
    },
    fios: {
      titulo: "Os fios de cada instrução",
      codigo: ["o caminho é o mesmo para todas", "o tipo da instrução liga os fios", "tanto faz: ninguém usa esse fio"],
      rodar(foto) {
        const ver = (linha, texto, nome, olhe = []) => foto(linha, texto, [{ nome: nome ? `Fios da instrução ${nome}` : "Os sete fios", itens: NOMES.map((n, i) => item(n, nome ? (FIOS[nome][i] === "–" ? "tanto faz" : FIOS[nome][i]) : "?", olhe.includes(n) ? "atual" : "")) }], [conta("Fios em 1", nome ? FIOS[nome].filter((v) => v === 1).length : "…")]);
        ver(0, "São sete perguntas de sim ou não. Qual delas o lw responde diferente do add?");
        ver(1, "add: o destino vem do terceiro campo, e o resultado é gravado.", "add", ["RegDst", "RegWrite"]);
        ver(1, "lw: soma o endereço com um número da instrução e grava o que veio da memória.", "lw", ["ALUSrc", "MemtoReg", "MemRead"]);
        ver(1, "sw: também soma o endereço, mas grava na memória, e não em registrador.", "sw", ["ALUSrc", "MemWrite"]);
        ver(2, "Se nada vai para registrador, não importa qual seria o destino: tanto faz.", "sw", ["RegDst", "MemtoReg"]);
        ver(1, "beq: compara dois registradores e só liga o fio do desvio.", "beq", ["Branch"]);
      },
    },
    qual: {
      titulo: "Que instrução é?",
      codigo: ["olhe um fio", "descarte quem não o deixaria assim", "sobrou uma? é ela"],
      rodar(foto) {
        const ver = (linha, texto, pistas) => { const sobram = quais(pistas); foto(linha, texto, [{ nome: "Pode ser", itens: Object.keys(FIOS).map((n) => item(n, sobram.includes(n) ? "pode" : "não", sobram.length === 1 && sobram[0] === n ? "atual" : sobram.includes(n) ? "pronto" : "nada")) }], [conta("Fios olhados", pistas.map(([f, v]) => `${f} ${v}`).join(", ") || "nenhum"), conta("Sobram", sobram.length)]); };
        ver(0, "Quatro suspeitas, e nenhum fio à vista. Qual fio você olharia primeiro?", []);
        ver(1, "RegWrite em 0: não grava em registrador. Sobram sw e beq.", [["RegWrite", 0]]);
        ver(2, "ALUSrc em 1: usa o número da instrução. É o sw.", [["RegWrite", 0], ["ALUSrc", 1]]);
        ver(1, "Outra instrução. RegWrite em 1: agora sobram add e lw.", [["RegWrite", 1]]);
        ver(2, "ALUSrc em 0: a conta é entre dois registradores. É o add.", [["RegWrite", 1], ["ALUSrc", 0]]);
        ver(1, "Se o primeiro fio fosse o MemWrite, em 0, só sairia o sw. Ainda seriam três.", [["MemWrite", 0]]);
        ver(undefined, "Um bom primeiro fio divide as suspeitas ao meio. O RegWrite faz isso.", [["RegWrite", 1]]);
      },
    },
    sinal: {
      titulo: "O −1 que vira 65.535",
      codigo: ["palavra & 65535", "(palavra << 16) >> 16"],
      rodar(foto) {
        const palavra = 0x2108ffff;
        const grupos = (n) => (n >>> 0).toString(2).padStart(32, "0").match(/.{8}/g);
        const ver = (linha, texto, n, lido, marca = () => "") => foto(linha, texto, [{ nome: "Os 32 bits, de 8 em 8", itens: grupos(n).map((g, i) => item(g, "", marca(i))) }], [conta("Número lido", lido)]);
        ver(undefined, "Esta é a instrução addi $t0, $t0, -1. O −1 mora nos 16 bits de baixo.", palavra, "…", (i) => (i > 1 ? "atual" : ""));
        ver(0, "Se só apagamos os bits de cima, sobra 65.535. O sinal se perdeu.", palavra & 65535, (palavra & 65535).toLocaleString("pt-BR"), (i) => (i < 2 ? "marcado" : ""));
        ver(1, "Outro jeito: leve os 16 bits para cima. O primeiro agora é o bit do sinal.", palavra << 16, "…", (i) => (i < 2 ? "atual" : ""));
        ver(1, "Volte 16 casas. O >> repete o sinal no caminho: 32 bits iguais a 1.", (palavra << 16) >> 16, `−${Math.abs((palavra << 16) >> 16)}`, (i) => (i < 2 ? "atual" : ""));
        ver(undefined, "É o −1 de verdade. Dois deslocamentos que parecem não fazer nada guardam o sinal.", (palavra << 16) >> 16, `−${Math.abs((palavra << 16) >> 16)}`);
      },
    },
  });
})();
