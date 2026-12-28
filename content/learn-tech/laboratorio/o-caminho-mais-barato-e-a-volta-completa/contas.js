// O caminho mais rápido, o caso em que o método falha, e duas voltas pelos mesmos lugares. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const BAIRRO = { Depósito: [48, 105], Praça: [105, 30], Escola: [160, 180], Feira: [225, 60], Creche: [283, 180] };
  const RUAS = [["Depósito", "Praça", 4], ["Depósito", "Escola", 9], ["Praça", "Escola", 3], ["Praça", "Feira", 10], ["Escola", "Feira", 5], ["Escola", "Creche", 12], ["Feira", "Creche", 4]];
  const LETRAS = { A: [40, 105], C: [130, 35], B: [180, 165], D: [285, 105] };
  const DESCONTO = [["A", "B", 2], ["A", "C", 3], ["C", "B", -2], ["B", "D", 1]];
  const min = (n) => `${n < 0 ? "−" : ""}${Math.abs(n)}`;

  // Fecha sempre o aberto com o menor tempo. Com sentido, a rua só vai da primeira para a segunda ponta.
  const chegar = (titulo, lugares, ruas, inicio, comSentido, fim) => ({
    titulo,
    codigo: ["tempo do começo = 0", "enquanto há lugar aberto:", "  fecha o de menor tempo", "  por ele, o vizinho melhora?", "  se sim, anota o tempo novo"],
    rodar(foto) {
      const nomes = Object.keys(lugares);
      const tempo = Object.fromEntries(nomes.map((x) => [x, Infinity]));
      const veioDe = {};
      const abertos = new Set(nomes);
      const mostrar = (x) => (tempo[x] === Infinity ? "?" : min(tempo[x]));
      const usada = (a, b) => veioDe[b] === a || (!comSentido && veioDe[a] === b);
      const ver = (linha, texto, estados = {}) =>
        foto(
          linha,
          texto,
          [{ nome: "Tempo até cada lugar", itens: nomes.map((x) => item(x, abertos.has(x) ? mostrar(x) : `${mostrar(x)} ✓`, estados[x] ?? (abertos.has(x) ? "" : "pronto"))) }],
          [conta("Fechados (✓)", `${nomes.length - abertos.size} de ${nomes.length}`)],
          mapa(lugares, ruas.map(([a, b, m]) => [a, b, min(m)]), 210, { ...Object.fromEntries(nomes.filter((x) => !abertos.has(x)).map((x) => [x, "pronto"])), ...estados }, (a, b) => (usada(a, b) ? "usada" : ""), () => "", comSentido),
        );
      tempo[inicio] = 0;
      ver(0, comSentido ? "Aqui só se vai de A para B e C, de C para B e de B para D. De C para B há um desconto: −2." : `Só se sabe uma coisa: chegar ao começo custa 0. O sinal ? quer dizer "ainda não sei".`, { [inicio]: "marcado" });
      while (abertos.size) {
        const aqui = [...abertos].reduce((a, b) => (tempo[b] < tempo[a] ? b : a));
        abertos.delete(aqui);
        const melhores = [];
        const tarde = [];
        for (const [a, b, m] of ruas) {
          for (const [de, para] of comSentido ? [[a, b]] : [[a, b], [b, a]]) {
            if (de !== aqui || tempo[aqui] + m >= tempo[para]) continue;
            if (!abertos.has(para)) {
              tarde.push(`${para} cairia de ${min(tempo[para])} para ${min(tempo[aqui] + m)}, mas já está fechado`);
              continue;
            }
            melhores.push(`${para} ${tempo[para] === Infinity ? "fica com" : `cai de ${min(tempo[para])} para`} ${min(tempo[aqui] + m)}`);
            tempo[para] = tempo[aqui] + m;
            veioDe[para] = aqui;
          }
        }
        ver(melhores.length ? 4 : 2, `Fecha ${aqui}, com ${min(tempo[aqui])}. ${[...melhores, ...tarde].length ? `Dali: ${[...melhores, ...tarde].join("; ")}.` : "Dali, nada melhora."}`, { [aqui]: "atual" });
      }
      ver(1, fim(tempo, veioDe));
    },
  });

  const PARADAS = { Depósito: [160, 22], "Bairro Novo": [80, 188], Colégio: [45, 90], Abrigo: [278, 90], "Dona Lia": [240, 188] };
  const M = {
    Depósito: { Abrigo: 10, "Bairro Novo": 12, Colégio: 11, "Dona Lia": 14 },
    Abrigo: { Depósito: 10, "Bairro Novo": 13, Colégio: 5, "Dona Lia": 8 },
    "Bairro Novo": { Depósito: 12, Abrigo: 13, Colégio: 9, "Dona Lia": 19 },
    Colégio: { Depósito: 11, Abrigo: 5, "Bairro Novo": 9, "Dona Lia": 10 },
    "Dona Lia": { Depósito: 14, Abrigo: 8, "Bairro Novo": 19, Colégio: 10 },
  };
  const somar = (ordem) => ordem.reduce((t, p, i) => t + (i ? M[ordem[i - 1]][p] : 0), 0);
  function permutar(l) {
    return l.length ? l.flatMap((x) => permutar(l.filter((y) => y !== x)).map((r) => [x, ...r])) : [[]];
  }
  const voltas = permutar(Object.keys(PARADAS).slice(1)).map((r) => ["Depósito", ...r, "Depósito"]);
  const melhor = voltas.reduce((a, b) => (somar(b) < somar(a) ? b : a));

  function verVolta(foto, linha, texto, feito, duvida = []) {
    const aqui = feito.at(-1);
    const trechos = feito.slice(1).map((p, i) => [feito[i], p, M[feito[i]][p]]);
    const talvez = duvida.map((p) => [aqui, p, M[aqui][p]]);
    foto(
      linha,
      texto,
      [{ nome: "A volta até aqui", itens: feito.map((p, i) => item(p, i ? `+${M[feito[i - 1]][p]}` : "saída", i === feito.length - 1 ? "atual" : "pronto")) }],
      [conta("Minutos", somar(feito))],
      mapa(PARADAS, [...trechos, ...talvez], 210, { ...Object.fromEntries(feito.map((p) => [p, "pronto"])), ...Object.fromEntries(duvida.map((p) => [p, "marcado"])), [aqui]: "atual" }, (a, b) => (trechos.some((t) => t[0] === a && t[1] === b) ? "usada" : "talvez")),
    );
  }

  return motor({
    caminho: chegar("Do Depósito à Creche", BAIRRO, RUAS, "Depósito", false, (tempo, veioDe) => {
      const rota = ["Creche"];
      while (veioDe[rota[0]]) rota.unshift(veioDe[rota[0]]);
      return `O melhor até a Creche: ${rota.join(", ")}. São ${tempo.Creche} minutos.`;
    }),
    desconto: chegar("Quando há desconto", LETRAS, DESCONTO, "A", true, (tempo) => `O método diz ${tempo.D} até D. Mas por C se chega a B com 1, e a D com 2. Fechou cedo demais.`),
    proximo: {
      titulo: "O vizinho mais próximo",
      codigo: ["começa no Depósito", "enquanto falta lugar:", "  vai ao mais perto dos que faltam", "volta para o Depósito"],
      rodar(foto) {
        const feito = ["Depósito"];
        let faltam = Object.keys(PARADAS).slice(1);
        while (faltam.length) {
          const aqui = feito.at(-1);
          const vai = faltam.reduce((a, b) => (M[aqui][b] < M[aqui][a] ? b : a));
          verVolta(foto, 1, faltam.length > 1 ? `Em ${aqui}: qual é o mais perto dos ${faltam.length} que faltam?` : `Em ${aqui}: só falta ${vai}, a ${M[aqui][vai]} minutos. Não há escolha.`, feito, faltam);
          feito.push(vai);
          faltam = faltam.filter((x) => x !== vai);
          verVolta(foto, 2, `Próximo: ${vai}, mais ${M[aqui][vai]} minutos.`, feito);
        }
        feito.push("Depósito");
        verVolta(foto, 3, `Volta ao Depósito. A volta toda dá ${somar(feito)} minutos. Será que há outra melhor?`, feito);
      },
    },
    melhor: {
      titulo: "A melhor das 24 ordens",
      codigo: ["para cada ordem possível:", "  soma os trechos da volta", "  guarda a menor soma"],
      rodar(foto) {
        verVolta(foto, 0, `Um programa testou as ${voltas.length} ordens. Veja a melhor, trecho por trecho.`, ["Depósito"]);
        for (let i = 2; i < melhor.length; i++) {
          const [de, para] = [melhor[i - 2], melhor[i - 1]];
          const perto = Math.min(...Object.keys(PARADAS).filter((x) => !melhor.slice(0, i - 1).includes(x)).map((x) => M[de][x]));
          verVolta(foto, 1, `Próximo: ${para}, mais ${M[de][para]} minutos.${M[de][para] > perto ? ` Não era o mais perto, que ficava a ${perto}.` : ""}`, melhor.slice(0, i));
        }
        verVolta(foto, 2, `A volta toda dá ${somar(melhor)} minutos, contra 57 do vizinho mais próximo. Começar pior saiu mais barato.`, melhor);
      },
    },
  });
})();
