// As cenas desta demonstração: os mutantes, as beiradas, o teste que não confere e os casos em pares.
globalThis.Oficina = Memoria(
  (() => {
    const FUNCAO = ["(dias, socio) => {", "  if (dias <= 2) return 0;", "  let valor = dias * 2;", "  if (dias > 10) valor = 20;", "  return socio ? valor / 2 : valor;", "}"];
    // Cada peça que se pode trocar tem a versão certa e a estragada.
    const CERTA = { folga: (d) => d <= 2, preco: 2, limite: (d) => d > 10, teto: 20, metade: 2 };
    const TROCAS = {
      "<= 2 vira < 2": { folga: (d) => d < 2 },
      "* 2 vira * 3": { preco: 3 },
      "> 10 vira >= 10": { limite: (d) => d >= 10 },
      "= 20 vira = 21": { teto: 21 },
      "/ 2 vira / 1": { metade: 1 },
    };
    const multa = (dias, socio, troca = {}) => {
      const p = { ...CERTA, ...troca };
      if (p.folga(dias)) return 0;
      const valor = p.limite(dias) ? p.teto : dias * p.preco;
      return socio ? valor / p.metade : valor;
    };
    const quem = (socio) => (socio ? "associado" : "comum");

    // Roda um caso contra os mutantes que ainda estão vivos.
    function rodarCaso(mutantes, dias, socio) {
      const certo = multa(dias, socio);
      const pegos = Object.keys(TROCAS).filter((t) => mutantes[t] === "vivo" && multa(dias, socio, TROCAS[t]) !== certo);
      for (const t of pegos) mutantes[t] = "notado";
      return pegos;
    }
    const novos = () => Object.fromEntries(Object.keys(TROCAS).map((t) => [t, "vivo"]));
    const vivos = (mutantes) => Object.values(mutantes).filter((e) => e === "vivo").length;

    const OPCOES = { papel: ["A4", "A5", "ofício"], cor: ["preto", "azul", "todas"], capa: ["mole", "dura", "sem"], cópias: ["1", "10", "100"] };
    const pares = (c) => {
      const nomes = Object.keys(c);
      return nomes.flatMap((a, i) => nomes.slice(i + 1).map((b) => `${a} ${c[a]}, ${b} ${c[b]}`));
    };

    return {
      mutantes: {
        titulo: "Estragar de propósito",
        codigo: FUNCAO,
        rodar(m, foto) {
          const v = m.variaveis;
          const mutantes = m.criar("Trocas no código", novos()).campos;
          v.vivos = 5;
          foto(0, "Cinco versões estragadas, uma troca em cada. Algum teste percebe?", { olha: ["1"] });
          for (const [dias, socio, linha] of [
            [0, false, 1],
            [5, false, 2],
            [20, true, 4],
          ]) {
            v.caso = `${dias} dias, ${quem(socio)} → ${multa(dias, socio)}`;
            const pegos = rodarCaso(mutantes, dias, socio);
            v.vivos = vivos(mutantes);
            foto(linha, pegos.length ? `Este caso percebe: ${pegos.join("; ")}.` : "Com 0 dias, todas as versões devolvem 0. Ninguém é notado.", {
              muda: ["caso", ...(pegos.length ? ["vivos"] : []), ...pegos.map((t) => `1.${t}`)],
            });
          }
          foto(5, "Todas as linhas foram executadas, os três testes passam, e dois defeitos ficaram.", { olha: ["vivos", "1.<= 2 vira < 2", "1.> 10 vira >= 10"] });
        },
      },
      beiradas: {
        titulo: "Testar as beiradas",
        codigo: FUNCAO,
        rodar(m, foto) {
          const v = m.variaveis;
          const mutantes = m.criar("Trocas no código", novos()).campos;
          for (const [d, s] of [[0, false], [5, false], [20, true]]) rodarCaso(mutantes, d, s);
          v.vivos = vivos(mutantes);
          foto(0, "Sobraram dois. Os dois mexem numa beirada.", { olha: ["1.<= 2 vira < 2", "1.> 10 vira >= 10"] });
          for (const [dias, linha, texto] of [
            [2, 1, "O último dia da folga. A versão estragada cobraria 4."],
            [3, 2, "O primeiro dia que paga. Nenhuma novidade."],
            [11, 3, "O primeiro dia do teto. Também nada."],
          ]) {
            v.caso = `${dias} dias, comum → ${multa(dias, false)}`;
            const pegos = rodarCaso(mutantes, dias, false);
            v.vivos = vivos(mutantes);
            foto(linha, texto, { muda: ["caso", ...(pegos.length ? ["vivos"] : []), ...pegos.map((t) => `1.${t}`)] });
          }
          v.caso = `10 dias, comum → ${multa(10, false)}`;
          foto(3, "10 × 2 já é 20. As duas versões dão sempre o mesmo: é um mutante equivalente.", { muda: ["caso"], olha: ["vivos", "1.> 10 vira >= 10"] });
        },
      },
      vazio: {
        titulo: "Erro: executar e não conferir",
        codigo: ["multa(0, false)", "multa(20, true)", "o teste termina", "# o certo", "multa(20, true) tem de dar 10"],
        rodar(m, foto) {
          const v = m.variaveis;
          const mutantes = m.criar("Trocas no código", novos()).campos;
          Object.assign(v, { "linhas executadas": "1 de 4", teste: "rodando" });
          foto(0, "Entra e sai pela folga.", { muda: ["linhas executadas"] });
          v["linhas executadas"] = "4 de 4";
          foto(1, "Agora passou por todas. A cobertura está completa.", { muda: ["linhas executadas"] });
          v.teste = "passou";
          foto(2, "Nada foi comparado. O teste passaria com qualquer resposta.", { errado: ["teste"], olha: ["linhas executadas", "1"], falha: "cobertura de 100%, e nenhum dos 5 defeitos notado" });
          const pegos = rodarCaso(mutantes, 20, true);
          v.teste = "confere o valor";
          foto(4, `Com o valor esperado escrito, este caso sozinho nota ${pegos.length}.`, { muda: ["teste", ...pegos.map((t) => `1.${t}`)] });
        },
      },
      pares: {
        titulo: "Nove casos no lugar de 81",
        codigo: ["escreva todos os pares", "ache o caso com mais pares novos", "risque os pares dele", "repita até não faltar nenhum"],
        rodar(m, foto) {
          const todos = Object.entries(OPCOES).reduce((l, [n, vs]) => l.flatMap((c) => vs.map((x) => ({ ...c, [n]: x }))), [{}]);
          const falta = new Set(todos.flatMap(pares));
          const caso = m.criar("Caso", { papel: "—", cor: "—", capa: "—", cópias: "—" }).campos;
          const v = m.variaveis;
          Object.assign(v, { casos: 0, "pares que faltam": falta.size });
          foto(0, `Uma loja de cópias, 4 opções de 3 valores: ${todos.length} casos, e só ${falta.size} pares.`, { olha: ["pares que faltam"] });
          const quantos = (c) => pares(c).filter((p) => falta.has(p)).length;
          while (falta.size) {
            const melhor = todos.reduce((a, b) => (quantos(b) > quantos(a) ? b : a));
            const n = quantos(melhor);
            for (const p of pares(melhor)) falta.delete(p);
            Object.assign(caso, melhor);
            v.casos += 1;
            v["pares que faltam"] = falta.size;
            foto(falta.size ? 2 : 3, falta.size ? `Este caso risca ${n} pares de uma vez.` : "Todo par apareceu ao menos uma vez. Três opções juntas, não: é um começo.", {
              muda: ["casos", "pares que faltam", "1"],
            });
          }
        },
      },
    };
  })(),
);
