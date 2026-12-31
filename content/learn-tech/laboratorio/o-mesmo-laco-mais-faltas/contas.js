// Linhas ou colunas, dois blocos em briga, o lugar de um endereço e o que cada escrita leva à memória. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const milhar = (n) => n.toLocaleString("pt-BR");
  const BLOCO = 64;
  const LUGARES = 16;
  // Cache de 1.024 bytes. Quando o grupo enche, sai o bloco sem uso há mais tempo.
  // Devolve as faltas e os blocos que precisam voltar para a memória, se todos forem escritos.
  function usar(enderecos, vias = 1) {
    const grupos = Array.from({ length: LUGARES / vias }, () => []);
    const faltou = [];
    let sairam = 0;
    for (const e of enderecos) {
      const b = Math.floor(e / BLOCO);
      const g = grupos[b % grupos.length];
      const k = g.indexOf(b);
      faltou.push(k < 0);
      if (k >= 0) g.splice(k, 1);
      else if (g.length === vias) { g.shift(); sairam++; }
      g.push(b);
    }
    return { faltou, faltas: faltou.filter(Boolean).length, blocos: sairam + grupos.flat().length };
  }
  const tabela = (n, linhas) => Array.from({ length: n * n }, (_, k) => { const [a, b] = [Math.floor(k / n), k % n]; return 4 * (linhas ? a * n + b : b * n + a); });
  return motor({
    ordem: {
      titulo: "Por linha ou por coluna",
      codigo: ["tabela de 64 por 64, linha após linha", "cada falta traz 16 números vizinhos", "cabem 16 blocos na cache"],
      rodar(foto) {
        const ver = (linha, texto, n, linhas, quantos) => { const e = tabela(n, linhas).slice(0, quantos ?? n * n); const { faltou, faltas } = usar(e); foto(linha, texto, [{ nome: "Os oito primeiros números visitados", itens: e.slice(0, 8).map((x, i) => item(faltou[i] ? "falta" : "acerta", `endereço ${milhar(x)}`, faltou[i] ? "marcado" : "pronto")) }], [conta("Tabela", `${n} por ${n}`), conta("Visitados", milhar(e.length)), conta("Faltas", milhar(faltas))]); };
        ver(0, "A primeira visita falta sempre: a cache está vazia. E a segunda, do vizinho?", 64, true, 1);
        ver(1, "Acerta. A falta trouxe 16 números, e os 15 seguintes já estavam lá.", 64, true, 16);
        ver(1, "Pelas linhas, a tabela toda: 4.096 ÷ 16 = 256 faltas.", 64, true);
        ver(2, "Agora pelas colunas. Cada passo pula 256 bytes, e cai noutro bloco.", 64, false, 64);
        ver(2, "Ao começar a segunda coluna, tudo já foi trocado. As 4.096 visitas faltam.", 64, false);
        ver(0, "E uma tabela de 16 por 16, também pelas colunas? O problema some: ela cabe inteira.", 16, false);
      },
    },
    briga: {
      titulo: "Dois blocos, um lugar",
      codigo: ["lugar = número do bloco, resto por 16", "leia 0 e 1.024, em alternância", "dê duas vagas a cada grupo"],
      rodar(foto) {
        const e = Array.from({ length: 20 }, (_, i) => (i % 2) * 1024);
        const ver = (linha, texto, vias, quantos) => { const { faltou, faltas } = usar(e.slice(0, quantos), vias); foto(linha, texto, [{ nome: "As seis primeiras leituras", itens: e.slice(0, 6).map((x, i) => item(milhar(x), i < quantos ? (faltou[i] ? "falta" : "acerta") : "…", i < quantos ? (faltou[i] ? "marcado" : "pronto") : "")) }], [conta("Vagas por grupo", vias), conta("Leituras", quantos), conta("Faltas", faltas)]); };
        ver(0, "Os endereços 0 e 1.024 são os blocos 0 e 16. Que lugar cabe a cada um?", 1, 0);
        ver(1, "O lugar 0, aos dois. O segundo a chegar expulsa o primeiro.", 1, 2);
        ver(1, "E o primeiro, ao voltar, expulsa o segundo. Há 15 lugares vazios em volta.", 1, 4);
        ver(1, "Em 20 leituras, 20 faltas.", 1, 20);
        ver(2, "Com duas vagas por grupo, os dois convivem. Quantas faltas agora?", 2, 0);
        ver(2, "Só 2, as da primeira vez. A cache tem o mesmo tamanho.", 2, 20);
      },
    },
    achar: {
      titulo: "Onde está o 5.000?",
      codigo: ["bloco = endereço ÷ 64; posição = resto", "grupo = bloco, resto pelos grupos", "etiqueta = o que sobra da divisão"],
      rodar(foto) {
        const E = 5000;
        const bloco = Math.floor(E / BLOCO);
        const ver = (linha, texto, vias) => { const g = vias && LUGARES / vias; foto(linha, texto, [{ nome: "As três partes do endereço", itens: [item(vias ? Math.floor(bloco / g) : "…", "etiqueta", vias ? "atual" : ""), item(vias ? bloco % g : "…", "grupo", vias ? "atual" : ""), item(linha === undefined ? "…" : E % BLOCO, "posição")] }], [conta("Bloco", linha === undefined ? "…" : bloco), conta("Grupos", g || "…"), conta("Etiquetas a comparar", vias || "…")]); };
        ver(undefined, "A cache tem 16 blocos de 64 bytes. Onde ela procura o endereço 5.000?");
        ver(0, "5.000 ÷ 64 dá 78 e sobra 8: é o bloco 78, na posição 8.");
        ver(1, "Com uma vaga por grupo, são 16 grupos: 78 deixa resto 14. Uma comparação só.", 1);
        ver(1, "Com duas vagas, são 8 grupos: vai para o 6. Compara duas etiquetas.", 2);
        ver(1, "Com quatro, grupo 2, e quatro comparações.", 4);
        ver(2, "Com um grupo só, cabe em qualquer lugar: a etiqueta é o bloco inteiro, e são 16 comparações.", 16);
      },
    },
    escrever: {
      titulo: "Escrever: agora ou depois?",
      codigo: ["direta: 4 bytes por escrita, na hora", "adiada: o bloco de 64, quando sair", "são 1.000 escritas de 4 bytes"],
      rodar(foto) {
        const CASOS = [["o mesmo número", () => 0], ["um vetor em ordem", (i) => i * 4], ["um em cada bloco", (i) => i * BLOCO]];
        const bytes = (f) => usar(Array.from({ length: 1000 }, (_, i) => f(i))).blocos * BLOCO;
        const ver = (linha, texto, quantos) => foto(linha, texto, [{ nome: "Bytes levados, na escrita adiada", itens: CASOS.map(([n, f], i) => item(i < quantos ? milhar(bytes(f)) : "…", n, i >= quantos ? "" : bytes(f) < 4000 ? "pronto" : "marcado")) }], [conta("Na escrita direta", milhar(1000 * 4)), conta("Na adiada, agora", quantos ? milhar(bytes(CASOS[quantos - 1][1])) : "…")]);
        ver(0, "Na escrita direta, são sempre 4.000 bytes. E na adiada?", 0);
        ver(1, "O mesmo número, 1.000 vezes: só o último valor viaja, num bloco de 64.", 1);
        ver(1, "Um vetor em ordem: 63 blocos, 4.032 bytes. Quase empate.", 2);
        ver(1, "Um número em cada bloco: vão 64 bytes para salvar 4. São 64.000.", 3);
        ver(2, "Nenhuma ganha sempre. Os programas costumam repetir, e a adiada é a mais usada.", 3);
      },
    },
  });
})();
