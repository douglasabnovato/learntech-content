// As etapas de cada instrução, três processadores, a conta que não coube e a batida que empata. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const milhar = (n) => n.toLocaleString("pt-BR");
  const ETAPAS = { lw: ["buscar", "entender", "conta", "memória", "gravar"], sw: ["buscar", "entender", "conta", "memória"], add: ["buscar", "entender", "conta", "gravar"], beq: ["buscar", "entender", "conta"], j: ["buscar", "entender", "conta"] };
  const batidas = (tipo, contas = 1) => (tipo === "mult" ? 2 + contas : ETAPAS[tipo].length);
  const total = (lista, contas) => lista.reduce((s, [tipo, n]) => s + n * batidas(tipo, contas), 0);
  // Quantas instruções de cada tamanho, na soma de 5 até 1 e na pirâmide de 5 camadas de laranjas. "add" vale por addi e mflo; "j", por jal e jr.
  const SOMA = [["add", 12], ["beq", 5], ["sw", 1]];
  const PIRAMIDE = [["add", 28], ["lw", 10], ["sw", 11], ["beq", 6], ["j", 13], ["mult", 5]];
  return motor({
    etapas: {
      titulo: "Só as etapas de que precisa",
      codigo: ["buscar e entender: todas", "conta: quase todas usam", "memória e gravar: só quem precisa"],
      rodar(foto) {
        const TODAS = ETAPAS.lw;
        const ver = (linha, texto, nome, somadas) => foto(linha, texto, [{ nome: nome ? `Etapas de ${nome}` : "As cinco etapas", itens: TODAS.map((e) => { const usa = nome && ETAPAS[nome].includes(e); return item(e, nome ? (usa ? `batida ${ETAPAS[nome].indexOf(e) + 1}` : "não usa") : "?", nome ? (usa ? "" : "nada") : ""); }) }], [conta("Batidas", nome ? batidas(nome) : "…"), conta("Somadas até aqui", somadas)]);
        ver(0, "Cinco instruções vão passar. Quais delas usam as cinco etapas?", null, 0);
        let s = 0;
        for (const [nome, linha, texto] of [["lw", 2, "lw: soma o endereço, lê a memória e grava no registrador. Usa todas."], ["sw", 2, "sw: escreve na memória e acaba. Não grava em registrador."], ["add", 2, "add: não vai à memória. Da conta, passa direto a gravar."], ["beq", 1, "beq: compara e decide. Três batidas."], ["j", 1, "j: na terceira batida, só põe o destino no PC. Total: 19, e não 25."]]) {
          s += batidas(nome);
          ver(linha, texto, nome, s);
        }
      },
    },
    tres: {
      titulo: "Três processadores",
      codigo: ["um ciclo: instruções × 1.000 ps", "várias batidas: batidas × 300 ps", "linha de montagem: 30 × 300 ps"],
      rodar(foto) {
        const n = (l) => l.reduce((s, [, k]) => s + k, 0);
        const ver = (linha, texto, nome, casos, quantos, bat) => foto(linha, texto, [{ nome: "Tempo total, em picossegundos", itens: casos.map(([k, v], i) => item(i < quantos ? milhar(v) : "…", k, i < quantos ? (v === Math.min(...casos.slice(0, quantos).map((c) => c[1])) && quantos > 1 ? "pronto" : "") : "")) }], [conta("Programa", nome), conta("Batidas, em etapas", quantos > 1 ? bat : "…")]);
        const soma = [["um ciclo", n(SOMA) * 1000], ["várias batidas", total(SOMA) * 300], ["linha", 30 * 300]];
        const lento = 250 + 150 + 32 * 200 + 100;
        const pir = [["um ciclo", n(PIRAMIDE) * lento], ["várias batidas", total(PIRAMIDE, 32) * 300]];
        ver(0, "A soma de 5 até 1: 18 instruções de 1.000 ps. Partir em etapas vai ajudar?", "soma", soma, 1, total(SOMA));
        ver(1, "Não: 67 batidas de 300 dão 20.100. A etapa mais longa manda, e as outras sobram.", "soma", soma, 2, total(SOMA));
        ver(2, "A linha de montagem usa a mesma batida e faz em 9.000.", "soma", soma, 3, total(SOMA));
        ver(0, "Agora a pirâmide, com multiplicações de 32 contas. O ciclo único vai a 6.900 ps.", "pirâmide", pir, 1, total(PIRAMIDE, 32));
        ver(1, "Aqui as várias batidas ganham: só as 5 multiplicações demoram, e não todas as 73.", "pirâmide", pir, 2, total(PIRAMIDE, 32));
      },
    },
    estouro: {
      titulo: "A conta que não coube",
      codigo: ["0: addi $t0, $zero, 1", "4: sll $t0, $t0, 30", "8: add $t0, $t0, $t0", "12: addi $t1, $zero, 7"],
      rodar(foto) {
        let t0 = 0;
        const ver = (linha, texto, epc = "…", causa = "…", marca = "") => foto(linha, texto, [{ nome: "Registradores", itens: [item(milhar(t0), "$t0", marca === "t0" ? "atual" : ""), item(epc, "EPC", marca === "epc" ? "atual" : ""), item(causa, "causa", marca === "epc" ? "atual" : "")] }], [conta("Maior número possível", milhar(2 ** 31 - 1)), conta("Programa", causa === "…" ? "rodando" : "parado")]);
        t0 = 1;
        ver(0, "t0 recebe 1.", "…", "…", "t0");
        t0 <<= 30;
        ver(1, "Anda 30 casas: 1.073.741.824. Cabe em 32 bits com sinal. E o dobro?", "…", "…", "t0");
        const dobro = t0 * 2;
        const coube = dobro === (dobro | 0);
        ver(2, `A conta dá ${milhar(dobro)}, ${coube ? "e coube" : "um a mais que o maior possível"}. Descobre-se na terceira batida.`);
        ver(2, "Gravar seria a quarta, e não acontece. O t0 continua com o valor antigo.", "…", "…");
        const pc = 12;
        ver(2, "O PC já tinha andado para 12. A culpada é a de antes: 12 − 4 = 8. A causa é 12.", pc - 4, 12, "epc");
        ver(undefined, "Agora manda o tratador. A última linha só roda se ele deixar.", pc - 4, 12);
      },
    },
    batida: {
      titulo: "De que tamanho é a batida?",
      codigo: ["um ciclo: 18 × 1.000 = 18.000 ps", "várias: 67 × a maior etapa"],
      rodar(foto) {
        const n = total(SOMA);
        const ver = (linha, texto, etapas) => { const maior = Math.max(...etapas); const t = n * maior; foto(linha, texto, [{ nome: "As cinco etapas, em ps", itens: ETAPAS.lw.map((e, i) => item(etapas[i], e, etapas[i] === maior ? "marcado" : "")) }], [conta("Batida", `${maior} ps`), conta("Várias batidas", `${milhar(t)} ps`), conta("Ganha do ciclo único", t < 18000 ? "sim" : "não")]); };
        ver(1, "A soma tem 67 batidas, e cada uma dura a maior etapa. Dá para ganhar de 18.000?", [250, 150, 200, 300, 100]);
        ver(1, "Tire 50 da memória e ponha na gravação: a batida cai para 250, e já ganha.", [250, 150, 200, 250, 150]);
        ver(1, "Reparta por igual, com o mesmo total de 1.000: 13.400.", [200, 200, 200, 200, 200]);
        ver(1, "O empate fica perto de 269: 18.000 ÷ 67. Com 270, ainda perde, por pouco.", [250, 150, 200, 270, 130]);
      },
    },
  });
})();
