// A visita pelo mapa: até onde se chega, com fila e com pilha, e a conta das pontas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta, mapa } = Passos;
  const BAIRRO = { Depósito: [52, 30], Praça: [52, 130], Escola: [170, 80], Posto: [170, 180], Feira: [275, 30], Creche: [275, 130] };
  const RUAS = [["Depósito", "Praça"], ["Depósito", "Escola"], ["Praça", "Escola"], ["Escola", "Posto"], ["Feira", "Creche"]];
  const QUADRA = { A: [160, 25], B: [80, 80], C: [240, 80], D: [80, 135], E: [240, 135], F: [80, 190] };
  const LIGACOES = [["A", "B"], ["A", "C"], ["B", "D"], ["C", "E"], ["D", "F"]];
  const vizinhosDe = (ruas, x) => ruas.filter((r) => r.includes(x)).map(([a, b]) => (a === x ? b : a));
  const lista = (l) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : l[0]);

  // Quem chega primeiro sai primeiro.
  const visitar = (titulo, lugares, ruas, inicio, fim) => ({
    titulo,
    codigo: ["marca o começo e põe na fila", "enquanto a fila tem alguém:", "  sai o primeiro da fila", "  vizinho novo? marca", "  e vai para o fim da fila"],
    rodar(foto) {
      const vistos = new Set([inicio]);
      const fila = [inicio];
      const usadas = new Set();
      const ordem = [];
      const ver = (linha, texto, aqui, novos = []) =>
        foto(
          linha,
          texto,
          [{ nome: "Fila: o primeiro é quem sai", itens: fila.map((x) => item(x, "", novos.includes(x) ? "marcado" : "")) }],
          [conta("Marcados", `${vistos.size} de ${Object.keys(lugares).length}`), conta("Visitados, em ordem", ordem.length ? ordem.join(", ") : "nenhum")],
          mapa(lugares, ruas, 210, { ...Object.fromEntries(ordem.map((x) => [x, "pronto"])), ...Object.fromEntries(novos.map((x) => [x, "marcado"])), ...(aqui ? { [aqui]: "atual" } : {}) }, (a, b) => (usadas.has(`${a}-${b}`) || usadas.has(`${b}-${a}`) ? "usada" : "")),
        );
      ver(0, `O começo é ${inicio}. Cada lugar marcado espera a sua vez na fila.`, null, [inicio]);
      while (fila.length) {
        const aqui = fila.shift();
        const vizinhos = vizinhosDe(ruas, aqui);
        const novos = vizinhos.filter((v) => !vistos.has(v));
        for (const v of novos) {
          vistos.add(v);
          fila.push(v);
          usadas.add(`${aqui}-${v}`);
        }
        ordem.push(aqui);
        ver(novos.length ? 4 : 3, `Sai ${aqui}. ${novos.length ? `${novos.length > 1 ? "Entram" : "Entra"} na fila: ${lista(novos)}.` : vizinhos.length > 1 ? `Os vizinhos, ${lista(vizinhos)}, já estão marcados: ninguém entra.` : `O vizinho, ${vizinhos[0]}, já está marcado: ninguém entra.`}`, aqui, novos);
      }
      ver(1, fim([...vistos], Object.keys(lugares).filter((x) => !vistos.has(x))), null);
    },
  });
  const isolados = (chego, fora) => `A fila acabou. Não se chega a ${lista(fora)}: estão em outro pedaço do mapa.`;

  return motor({
    deposito: visitar("Saindo do Depósito", BAIRRO, RUAS, "Depósito", isolados),
    feira: visitar("Saindo da Feira", BAIRRO, RUAS, "Feira", (chego) => `A fila acabou. Daqui só se alcançam ${chego.length} dos 6 lugares: ${lista(chego)}.`),
    largura: visitar("Em largura, com fila", QUADRA, LIGACOES, "A", () => "Primeiro os vizinhos do A, depois os vizinhos deles: A, B, C, D, E, F."),
    profundidade: {
      titulo: "Em profundidade",
      codigo: ["visitar(ponto):", "  marca o ponto", "  para cada vizinho novo:", "    visitar(vizinho)", "  sem vizinho novo, volta"],
      rodar(foto) {
        const vistos = [];
        const pilha = [];
        const usadas = new Set();
        const ver = (linha, texto, aqui) =>
          foto(linha, texto, [{ nome: "Pilha: o caminho até aqui", itens: pilha.map((x) => item(x, "", x === aqui ? "atual" : "")) }], [conta("Marcados", `${vistos.length} de 6`), conta("Visitados, em ordem", vistos.join(", ") || "nenhum")], mapa(QUADRA, LIGACOES, 210, { ...Object.fromEntries(vistos.map((x) => [x, "pronto"])), ...(aqui ? { [aqui]: "atual" } : {}) }, (a, b) => (usadas.has(`${a}-${b}`) ? "usada" : "")));
        ver(0, "A mesma quadra. Agora a visita vai até o fim de um caminho antes de voltar.");
        (function visitar(ponto) {
          vistos.push(ponto);
          pilha.push(ponto);
          ver(1, `Entra em ${ponto}.`, ponto);
          for (const v of vizinhosDe(LIGACOES, ponto)) {
            if (vistos.includes(v)) continue;
            usadas.add(`${ponto}-${v}`);
            visitar(v);
          }
          pilha.pop();
          ver(4, `${ponto} não tem mais vizinho novo: volta${pilha.length ? ` para ${pilha.at(-1)}` : ". Acabou: A, B, D, F, C, E"}.`, pilha.at(-1));
        })("A");
      },
    },
    pontas: {
      titulo: "Conte as pontas",
      codigo: ["para cada ligação:", "  soma 1 numa ponta", "  soma 1 na outra", "soma dos graus = 2 × ligações"],
      rodar(foto) {
        const grau = Object.fromEntries(Object.keys(BAIRRO).map((x) => [x, 0]));
        let feitas = 0;
        const soma = () => Object.values(grau).reduce((a, b) => a + b, 0);
        const ver = (linha, texto, pontas = []) => foto(linha, texto, [], [conta("Ligações contadas", feitas), conta("Soma dos graus", soma())], mapa(BAIRRO, RUAS, 210, Object.fromEntries(pontas.map((x) => [x, "marcado"])), (a, b) => (pontas.includes(a) && pontas.includes(b) ? "usada" : ""), (x) => grau[x]));
        ver(0, "O número embaixo de cada nome é o grau: quantas ligações o lugar tem.");
        for (const [a, b] of RUAS) {
          grau[a]++;
          grau[b]++;
          feitas++;
          ver(2, `A rua entre ${a} e ${b} tem duas pontas: soma 1 em cada uma.`, [a, b]);
        }
        ver(3, `São ${feitas} ruas, e os graus somam ${soma()}: sempre o dobro. Se não der, falta uma ponta na sua lista.`);
      },
    },
  });
})();
