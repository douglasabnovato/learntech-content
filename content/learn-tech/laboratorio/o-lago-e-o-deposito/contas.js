// Quanto se lê por linha e por coluna, os iguais em sequência e a conferência ao ler. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const TABELA = [["1001", "08:00", "12", "ok"], ["1001", "08:15", "7", "ok"], ["1002", "08:00", "9", "ok"], ["1002", "08:15", "4", "ok"]];
  const COLUNAS = ["casa", "hora", "litros", "estado"];
  const CRU = ['{"casa":1001,"litros":120}', '{"id":"1002","m3":0.35}', '{"casa":1003,"litros":-5}', '{"casa":1004,"litros":', '{"casa":1005,"consumo":80}'];
  const ler = (texto) => {
    let d;
    try { d = JSON.parse(texto); } catch { return { linha: 0, erro: "cortado" }; }
    const litros = typeof d.litros === "number" ? d.litros : typeof d.m3 === "number" ? Math.round(d.m3 * 1000) : undefined;
    if (litros === undefined) return { linha: 1, erro: "sem unidade" };
    if (litros < 0) return { linha: 2, erro: "negativo" };
    return { linha: 3, casa: Number(d.casa ?? d.id), litros };
  };
  return motor({
    linha: {
      titulo: "Por linha ou por coluna",
      codigo: ["por linha: passa por tudo", "por coluna: lê só a que interessa", "uma casa inteira, por coluna:", "  um pedaço em cada coluna"],
      rodar(foto) {
        const ver = (linha, texto, porColuna, lido) => {
          const grupos = porColuna ? COLUNAS.map((c, k) => [c, TABELA.map((l, i) => [l[k], i, k])]) : TABELA.map((l, i) => [`linha ${i + 1}`, l.map((v, k) => [v, i, k])]);
          const marcados = TABELA.flatMap((l, i) => l.map((_, k) => lido(i, k))).filter(Boolean).length;
          const trechos = grupos.filter(([, c]) => c.some(([, i, k]) => lido(i, k))).length;
          foto(linha, texto, [{ nome: porColuna ? "O arquivo, coluna por coluna" : "O arquivo, linha por linha", itens: grupos.map(([n, c]) => item(c.map(([v]) => v).join(" "), n, c.every(([, i, k]) => lido(i, k)) ? "atual" : c.some(([, i, k]) => lido(i, k)) ? "marcado" : "")) }], [conta("Valores lidos, de 16", marcados), conta("Pedaços do arquivo", trechos)]);
        };
        ver(0, "Quatro leituras, com quatro dados cada uma. A pergunta é: quantos litros, ao todo?", false, () => false);
        ver(0, "Gravado por linha, o programa passa por tudo para achar os litros.", false, () => true);
        ver(1, "Gravado por coluna, ele pula as outras três e lê só os litros: um quarto dos valores.", true, (_, k) => k === 2);
        ver(0, "Agora outra pergunta: tudo sobre a primeira leitura. Por linha, ela está inteira num lugar só.", false, (i) => i === 0);
        ver(3, "Por coluna, é preciso buscar um valor em cada uma das quatro. Este é o preço da coluna.", true, (i) => i === 0);
      },
    },
    iguais: {
      titulo: "Iguais em sequência",
      codigo: ["para cada valor da coluna:", "  igual ao anterior: conta mais um", "  diferente: começa outro grupo", "guarda “quantas vezes” e o valor"],
      rodar(foto) {
        const ver = (linha, texto, nome, valores, i, grupos, fim) => {
          const depois = grupos.map((g) => `${g.n}x${g.v}`);
          foto(linha, texto, [{ nome: `Coluna ${nome}`, itens: valores.map((v, k) => item(v, "", k === i ? "atual" : k < i ? "pronto" : "")) }, { nome: "Como fica guardada", itens: depois.map((d, k) => item(d, "", fim || k === depois.length - 1 ? "marcado" : "pronto")) }], [conta("Letras antes", valores.join(";").length), conta("Letras depois", fim ? depois.join(";").length : "-")]);
        };
        const comprimir = (valores) => valores.reduce((g, v) => (g.at(-1)?.v === v ? [...g.slice(0, -1), { v, n: g.at(-1).n + 1 }] : [...g, { v, n: 1 }]), []);
        const casas = ["1001", "1001", "1001", "1002", "1002", "1002"];
        casas.forEach((v, i) => {
          const novo = i === 0 || casas[i - 1] !== v;
          ver(novo ? 2 : 1, i === 0 ? "A coluna das casas repete muito. Em vez de escrever cada uma, contamos." : novo ? "Mudou a casa: começa outro grupo." : `Outra ${v}, igual à anterior: só aumenta a conta.`, "casa", casas, i, comprimir(casas.slice(0, i + 1)), false);
        });
        ver(3, "Seis valores viraram dois grupos. Com milhões de linhas iguais, a economia é enorme.", "casa", casas, casas.length, comprimir(casas), true);
        const litros = ["12", "7", "9", "4", "11", "3"];
        ver(3, "Com os litros, o mesmo truque piora: nada se repete, e ainda se escreve “1x” em cada um.", "litros", litros, litros.length, comprimir(litros), true);
      },
    },
    conferir: {
      titulo: "Conferir ao ler",
      codigo: ["chegou inteiro?", "tem litros ou metros cúbicos?", "o consumo é zero ou mais?", "sim nas três: aceita, em litros"],
      rodar(foto) {
        const [limpos, recusados] = [[], []];
        const ver = (linha, texto, i, aceito) => foto(linha, texto, [{ nome: "Chegou", itens: i >= 0 && i < CRU.length ? [item(CRU[i], "", "marcado")] : [] }, { nome: "Limpos", itens: limpos.map((l, k) => item(l.casa, `${l.litros} L`, aceito && k === limpos.length - 1 ? "atual" : "pronto")) }, { nome: "Recusados, com o motivo", itens: recusados.map((x, k) => item(x.casa, x.erro, aceito === false && k === recusados.length - 1 ? "atual" : "pronto")) }], [conta("Entraram", limpos.length + recusados.length), conta("Recusados", recusados.length)]);
        ver(0, "Dois fabricantes mandam dados, cada um do seu jeito. Antes de cada clique, diga: aceita ou recusa?", -1);
        const FALAS = ["Aceita. Já veio em litros.", "Aceita. São 0,35 metro cúbico, ou 350 litros. O nome “id” também quer dizer casa.", "Recusa. Ninguém gasta menos que zero: o medidor errou.", "Recusa. A mensagem chegou cortada no meio.", "Recusa. São 80 de quê? Se for metro cúbico, o erro é de mil vezes. Pergunte ao fabricante."];
        CRU.forEach((texto, i) => {
          const r = ler(texto);
          if (r.erro) recusados.push({ casa: 1001 + i, erro: r.erro }); else limpos.push(r);
          ver(r.linha, FALAS[i], i, !r.erro);
        });
        ver(3, `Entraram ${CRU.length}, passaram ${limpos.length}. Quem não conta os recusados acha que chegou tudo.`, -1);
      },
    },
  });
})();
