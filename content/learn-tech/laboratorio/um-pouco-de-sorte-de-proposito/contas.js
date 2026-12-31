// A lista do sorteio, a melhor de várias rotas, a chance que se soma e a semente. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 1) => n.toLocaleString("pt-BR", { minimumFractionDigits: casas, maximumFractionDigits: casas });
  function sorteador(semente) {
    let a = semente >>> 0;
    return () => {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = Math.imul(a ^ (a >>> 15), a | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function pontos(n, semente) {
    const s = sorteador(semente);
    const p = Array.from({ length: n }, () => [Math.floor(s() * 100), Math.floor(s() * 100)]);
    return p.map((a) => p.map((b) => Math.hypot(a[0] - b[0], a[1] - b[1])));
  }
  const naLista = (d, folga) => { const [a, b] = [Math.min(...d), Math.max(...d)]; return d.filter((x) => x <= a + folga * (b - a) + 1e-12); };
  function rota(d, folga, s) {
    const r = [0];
    while (r.length < d.length) {
      const livres = d.map((_, i) => i).filter((i) => !r.includes(i));
      const lista = naLista(livres.map((i) => d[r.at(-1)][i]), folga);
      const perto = livres.filter((i) => lista.includes(d[r.at(-1)][i]));
      r.push(perto[Math.floor(s() * perto.length)]);
    }
    return r.reduce((soma, x, i) => soma + d[x][r[(i + 1) % r.length]], 0);
  }
  return motor({
    lista: {
      titulo: "Quem entra no sorteio",
      codigo: ["menor + folga × a diferença", "até o limite, entra", "sorteie um da lista"],
      rodar(foto) {
        const D = [10, 14, 20, 50];
        const ver = (linha, texto, folga) => foto(linha, texto, [{ nome: "Distâncias", itens: D.map((x) => item(x, folga === null ? "?" : naLista(D, folga).includes(x) ? "entra" : "fora", folga !== null && naLista(D, folga).includes(x) ? "atual" : "")) }], [conta("Folga", folga === null ? "…" : String(folga).replace(".", ",")), conta("Limite", folga === null ? "…" : 10 + folga * 40)]);
        ver(undefined, "Quatro pontos livres, a 10, 14, 20 e 50. Quem pode ser sorteado?", null);
        ver(0, "Folga 0: o limite é o menor. Só um entra, e é o guloso.", 0);
        ver(1, "Folga 0,1: o limite sobe para 14.", 0.1);
        ver(1, "Folga 0,3: agora são três.", 0.3);
        ver(2, "Folga 1: entram todos. É sorteio puro.", 1);
      },
    },
    melhor: {
      titulo: "A melhor de seis",
      codigo: ["construa com folga 0,2", "é a menor até aqui? guarde", "repita"],
      rodar(foto) {
        const d = pontos(15, 4), s = sorteador(9);
        const t = Array.from({ length: 6 }, () => rota(d, 0.2, s));
        const ver = (linha, texto, n) => { const v = t.slice(0, n), m = Math.min(...v); foto(linha, texto, [{ nome: "Rotas construídas, folga 0,2", itens: t.map((x, i) => item(`${i + 1}ª`, i < n ? br(x) : "?", i < n && x === m ? "pronto" : i === n - 1 ? "atual" : "")) }], [conta("Média", n ? br(v.reduce((a, b) => a + b, 0) / n) : "…"), conta("A melhor", n ? br(m) : "…")]); };
        ver(undefined, "O guloso dá sempre 427,4 neste mapa. E se ele errar um pouco, seis vezes?", 0);
        for (let i = 1; i <= 6; i++) { const nova = t[i - 1], antes = Math.min(...t.slice(0, i - 1)); ver(i === 1 ? 0 : 1, i === 1 ? "A primeira saiu pior que a do guloso. É o preço da folga." : nova < antes ? "Esta é a menor até aqui: guarde." : "Não ganhou da melhor: esqueça.", i); }
        ver(2, "Nenhuma das seis ganhou do guloso. Com mil tentativas, a melhor chega a 393,8.", 6);
      },
    },
    chances: {
      titulo: "Dez por cento de cada vez",
      codigo: ["chance de errar uma: 90%", "errar todas: 90% vezes 90%…", "acertar ao menos uma: o resto"],
      rodar(foto) {
        const N = [1, 5, 10, 20, 44];
        const ver = (linha, texto, k) => foto(linha, texto, [{ nome: "Tentativas", itens: N.map((n, i) => item(n, i < k ? `${br(100 * (1 - 0.9 ** n), 0)}%` : "?", i === k - 1 ? "atual" : "")) }], [conta("Errar todas", k ? `${br(100 * 0.9 ** N[k - 1], 0)}%` : "…")]);
        ver(undefined, "Cada tentativa acha a melhor rota em 10% das vezes. E várias?", 0);
        ver(0, "Uma só: 10%.", 1);
        ver(1, "Cinco não dão 50%: algumas acertariam juntas.", 2);
        ver(1, "Dez não dão 100%.", 3);
        ver(2, "Com vinte, é quase certo.", 4);
        ver(2, "Para 99%, são 44. Os últimos pontos custam caro.", 5);
      },
    },
    semente: {
      titulo: "A mesma sorte, duas vezes",
      codigo: ["semente 7: sorteie cinco", "semente 7 de novo", "semente 8"],
      rodar(foto) {
        const cinco = (x) => { const s = sorteador(x); return Array.from({ length: 5 }, () => Math.floor(s() * 100)); };
        const F = [["Semente 7", 7], ["Semente 7, no dia seguinte", 7], ["Semente 8", 8]];
        const ver = (linha, texto, n) => foto(linha, texto, F.map(([nome, x], i) => ({ nome, itens: i < n ? cinco(x).map((y) => item(y, "", i === n - 1 ? "atual" : "")) : [item("?")] })));
        ver(undefined, "Sorteie cinco números. Dá para sortear os mesmos amanhã?", 0);
        ver(0, "Parecem ao acaso, e nascem de uma conta que começa no 7.", 1);
        ver(1, "O mesmo começo dá os mesmos números. Dá para repetir a execução.", 2);
        ver(2, "Outra semente, outra sorte.", 3);
      },
    },
  });
})();
