// A linha de cinco etapas, as esperas com e sem atalho, a ordem trocada e a aposta no desvio. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ETAPAS = ["busca", "leitura", "conta", "memória", "gravação"];
  const I = (nome, escreve, le, desviou = false) => ({ nome, escreve, le, desviou });
  // Em que ciclo cada instrução lê os registradores, e quantos ciclos se perdem. A gravação é na primeira
  // metade do ciclo, e a leitura, na segunda. O desvio só é decidido na conta: duas instruções vão fora.
  function contar(lista, atalho) {
    const pronto = {};
    const ciclos = [];
    const r = { ciclos, esperas: 0, perdidos: 0, porInstrucao: [] };
    let leitura = 1;
    for (const i of lista) {
      leitura++;
      const quando = Math.max(leitura, ...i.le.map((x) => pronto[x] ?? 0));
      r.esperas += quando - leitura;
      r.porInstrucao.push(quando - leitura);
      leitura = quando;
      ciclos.push(leitura);
      if (i.escreve) pronto[i.escreve] = atalho ? leitura + (i.nome.startsWith("lw") ? 2 : 1) : leitura + 3;
      if (i.desviou) { leitura += 2; r.perdidos += 2; }
    }
    r.total = lista.length + 4 + r.esperas + r.perdidos;
    return r;
  }
  const soma = (n) => {
    const l = [I("addi t0", "t0", []), I("addi t1", "t1", [])];
    for (let k = n; k > 0; k--) l.push(I("add t1", "t1", ["t1", "t0"]), I("addi t0", "t0", ["t0"]), I("bne t0", null, ["t0"], k > 1));
    return [...l, I("sw t1", null, ["t1"])];
  };
  const esperou = (n) => (n === 0 ? "não espera" : `espera ${n}`);
  return motor({
    andando: {
      titulo: "Quatro instruções na linha",
      codigo: ["a cada ciclo, todas andam uma etapa", "entra uma nova na busca", "sai uma pronta da gravação"],
      rodar(foto) {
        const NOMES = ["A", "B", "C", "D"];
        const na = (ciclo, etapa) => NOMES[ciclo - 1 - etapa];
        const ver = (linha, texto, ciclo) => foto(linha, texto, [{ nome: "As cinco etapas", itens: ETAPAS.map((e, k) => item(na(ciclo, k) ?? "vazia", e, na(ciclo, k) ? (ciclo && k === 4 ? "pronto" : k === 0 ? "atual" : "") : "nada")) }], [conta("Ciclo", ciclo), conta("Prontas", Math.min(4, Math.max(0, ciclo - 4)))]);
        ver(0, "Quatro instruções, cinco etapas cada. Uma de cada vez, seriam 20 ciclos. Quantos aqui?", 0);
        const TEXTOS = ["A entra na busca.", "A vai para a leitura, e B entra atrás. Duas ao mesmo tempo.", "Três na linha.", "Quatro na linha: cada uma numa etapa diferente.", "A está na gravação: a primeira fica pronta no ciclo 5.", "B fica pronta. Agora sai uma por ciclo.", "C fica pronta.", "D fica pronta: 8 ciclos, que são 4 instruções mais 4."];
        TEXTOS.forEach((t, i) => ver(i < 4 ? 1 : 2, t, i + 1));
      },
    },
    atalho: {
      titulo: "Esperar ou usar o atalho",
      codigo: ["add t1, t1, t0", "addi t0, t0, -1", "bne t0, zero, volta"],
      rodar(foto) {
        const volta = [I("add t1", "t1", ["t1", "t0"]), I("addi t0", "t0", ["t0"]), I("bne t0", null, ["t0"])];
        const cinco = soma(5);
        const ver = (linha, texto, atalho, mostra) => { const r = contar(volta, atalho); foto(linha, texto, [{ nome: "Uma volta do laço", itens: volta.map((i, k) => item(i.nome, k <= mostra ? esperou(r.porInstrucao[k]) : "…", k > mostra ? "" : r.porInstrucao[k] ? "marcado" : "pronto")) }], [conta("Atalho", atalho ? "sim" : "não"), conta("Esperas na volta", mostra === 2 ? r.esperas : "…")]); };
        const inteiro = (linha, texto, casos) => foto(linha, texto, [{ nome: "A soma de 5 até 1, em ciclos", itens: casos.map(([n, v], k) => item(v, n, k === casos.length - 1 ? "atual" : "")) }], [conta("Instruções", cinco.length), conta("Perdidos em desvio", casos.length > 1 ? contar(cinco, true).perdidos : "…")]);
        ver(1, "Quem lê um valor que a instrução de cima ainda não gravou?", false, -1);
        ver(1, "O addi lê o t0, que ninguém acabou de mudar. Não espera.", false, 1);
        ver(2, "O bne lê o t0 que o addi acabou de calcular. Sem atalho, espera 2 ciclos.", false, 2);
        ver(2, "Com atalho, a conta do addi vai por um fio direto para a do bne. A espera some.", true, 2);
        const ideal = cinco.length + 4;
        inteiro(undefined, "Agora o programa inteiro. Sem nenhuma parada, seriam 18 + 4 = 22 ciclos.", [["ideal", ideal]]);
        inteiro(undefined, "Sem atalho, são 12 esperas e 8 ciclos perdidos nos desvios: 42.", [["ideal", ideal], ["sem atalho", contar(cinco, false).total]]);
        inteiro(undefined, "Com atalho, 30. Sobraram só os 8 dos desvios, que o atalho não resolve.", [["ideal", ideal], ["sem atalho", contar(cinco, false).total], ["com atalho", contar(cinco, true).total]]);
      },
    },
    ordem: {
      titulo: "Subir uma linha",
      codigo: ["lw traz o valor só no fim da memória", "quem o usa logo depois espera 1", "ponha outra coisa no meio"],
      rodar(foto) {
        const [a, b, c, d, e] = [I("lw t0", "t0", ["s0"]), I("add t0", "t1", ["t1", "t0"]), I("lw t2", "t2", ["s0"]), I("add t2", "t1", ["t1", "t2"]), I("sw t1", null, ["t1", "s0"])];
        const ver = (linha, texto, l, sabe, subiu = false) => { const r = contar(l, true); foto(linha, texto, [{ nome: "Com atalho, na ordem do programa", itens: l.map((i, k) => item(i.nome, sabe ? esperou(r.porInstrucao[k]) : "…", sabe && r.porInstrucao[k] ? "marcado" : subiu && i === c ? "atual" : "")) }], [conta("Esperas", sabe ? r.esperas : "…"), conta("Ciclos", sabe ? r.total : "…")]); };
        ver(0, "Traz um número, soma; traz outro, soma; guarda. Onde a linha para, mesmo com atalho?", [a, b, c, d, e], false);
        ver(1, "Nos dois add: cada um usa o que o lw de cima acabou de pedir. São 11 ciclos.", [a, b, c, d, e], true);
        ver(2, "Suba o segundo lw uma linha. O resultado muda?", [a, c, b, d, e], false, true);
        ver(2, "Não muda, e as duas esperas somem: 9 ciclos. O compilador faz isso por você.", [a, c, b, d, e], true, true);
      },
    },
    aposta: {
      titulo: "Apostar no desvio",
      codigo: ["aposte antes de saber", "acertou: nada se perde", "errou: jogue 2 ciclos fora"],
      rodar(foto) {
        const real = [true, true, true, true, false];
        const joga = (regra) => { let ultima = false; return real.map((v) => { const a = regra === "última" ? ultima : regra; ultima = v; return a === v; }); };
        const ver = (linha, texto, regra, quantas) => { const c = regra === null ? [] : joga(regra); const erros = c.slice(0, quantas).filter((x) => !x).length; foto(linha, texto, [{ nome: "O bne em cada volta", itens: real.map((v, i) => item(v ? "volta" : "segue", i < quantas ? (c[i] ? "acertou" : "errou") : "…", i < quantas ? (c[i] ? "pronto" : "marcado") : "")) }], [conta("Aposta", regra === null ? "…" : regra === "última" ? "igual à anterior" : regra ? "sempre volta" : "nunca volta"), conta("Erros", regra === null ? "…" : erros), conta("Ciclos perdidos", regra === null ? "…" : erros * 2)]); };
        ver(0, "O laço roda 5 vezes: o desvio volta 4 e segue na última. Em que você apostaria?", null, 0);
        ver(2, "Apostar que nunca volta erra 4 em 5: são os 8 ciclos perdidos do exemplo.", false, 5);
        ver(1, "Apostar que sempre volta erra só a última: 2 ciclos.", true, 5);
        ver(2, "E repetir o que aconteceu antes? Na primeira vez não há histórico, e ela erra.", "última", 1);
        ver(1, "Depois acerta três seguidas, sem ninguém dizer que era um laço.", "última", 4);
        ver(2, "E erra a saída: 2 erros. Ganha onde não se sabe, de antemão, qual lado é o comum.", "última", 5);
      },
    },
  });
})();
