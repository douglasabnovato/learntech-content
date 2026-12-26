// As contas do CSS: especificidade, cascata, caixa, margens, letras, fundo e cores.
globalThis.Contas = (() => {
  // Corta nas vírgulas que não estão dentro de parênteses, colchetes ou aspas.
  function cortar(texto) {
    const partes = [""];
    let fundo = 0;
    let aspas = "";
    for (const letra of texto) {
      if (aspas) aspas = letra === aspas ? "" : aspas;
      else if (letra === '"' || letra === "'") aspas = letra;
      else if ("([".includes(letra)) fundo++;
      else if (")]".includes(letra)) fundo--;
      if (letra === "," && !fundo && !aspas) partes.push("");
      else partes[partes.length - 1] += letra;
    }
    return partes.map((p) => p.trim());
  }

  const comparar = (a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2];
  const NOME = "-?(?:[_a-zA-Z\\u0080-\\uffff]|\\\\.)(?:[-\\w\\u0080-\\uffff]|\\\\.)*";

  // Devolve [ids, classes, elementos]. Aceita um seletor só, sem vírgula por fora.
  function especificidade(seletor) {
    const total = [0, 0, 0];
    let resto = seletor.trim();
    if (!resto || cortar(resto).length > 1) throw new Error("escreva um seletor só");
    const comer = (padrao) => {
      const achado = new RegExp(`^(?:${padrao})`, "u").exec(resto);
      if (achado) resto = resto.slice(achado[0].length);
      return achado;
    };
    while (resto) {
      let achado;
      if (comer("\\s*[>+~]\\s*|\\s+|\\*")) continue;
      if (comer(`#(?:[-\\w\\u0080-\\uffff]|\\\\.)+`)) total[0]++;
      else if (comer(`\\.${NOME}`) || comer(`\\[(?:"[^"]*"|'[^']*'|[^\\]"'])+\\]`)) total[1]++;
      else if ((achado = comer(`::?(${NOME})`))) {
        const nome = achado[1].toLowerCase();
        let dentro = null;
        if (resto[0] === "(") {
          let fundo = 0;
          const fim = [...resto].findIndex((c) => (fundo += c === "(" ? 1 : c === ")" ? -1 : 0) === 0);
          if (fim < 0) throw new Error("falta fechar o parêntese");
          dentro = resto.slice(1, fim);
          resto = resto.slice(fim + 1);
        }
        const deElemento = achado[0].startsWith("::") || ["before", "after", "first-line", "first-letter"].includes(nome);
        if (nome === "where") continue;
        if (["is", "not", "has"].includes(nome) && dentro !== null) {
          const maior = cortar(dentro).map((s) => especificidade(s.replace(/^[>+~]\s*/, ""))).sort(comparar).at(-1);
          maior.forEach((n, i) => (total[i] += n));
        } else total[deElemento ? 2 : 1]++;
      } else if (comer(NOME)) total[2]++;
      else throw new Error(`não entendi "${resto}"`);
    }
    return total;
  }

  // Qual declaração vale: importante, depois estilo na tag, depois especificidade, depois a última.
  function vencedora(declaracoes) {
    const forca = (d) => [d.importante ? 1 : 0, d.naTag ? 1 : 0, ...(d.naTag ? [0, 0, 0] : especificidade(d.seletor))];
    return declaracoes.reduce((melhor, d) => {
      const a = forca(melhor);
      const b = forca(d);
      const i = a.findIndex((n, k) => n !== b[k]);
      return i < 0 || b[i] > a[i] ? d : melhor;
    });
  }

  // "10px 20px" vira [topo, direita, base, esquerda].
  function lados(valores) {
    const [topo, direita = topo, base = topo, esquerda = direita] = valores;
    return [topo, direita, base, esquerda];
  }

  // Um lado de cada, igual dos dois lados.
  function caixa({ largura, padding = 0, borda = 0, margem = 0, modo = "content-box" }) {
    const extra = 2 * (padding + borda);
    const conteudo = modo === "border-box" ? Math.max(0, largura - extra) : largura;
    return { conteudo, visivel: conteudo + extra, espaco: conteudo + extra + 2 * margem };
  }

  // Margens verticais que se encostam viram uma só.
  const juntar = (...m) => Math.max(0, ...m) + Math.min(0, ...m);

  function fundo(caixaL, caixaA, imagemL, imagemA, modo) {
    const escala = Math[modo === "cover" ? "max" : "min"](caixaL / imagemL, caixaA / imagemA);
    return [imagemL * escala, imagemA * escala];
  }

  const paraHex = (rgb) => `#${rgb.map((n) => n.toString(16).padStart(2, "0")).join("")}`;
  function deHex(texto) {
    const achado = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(texto.trim());
    if (!achado) return null;
    const longo = achado[1].length === 3 ? achado[1].replace(/./g, "$&$&") : achado[1];
    return [0, 2, 4].map((i) => parseInt(longo.slice(i, i + 2), 16));
  }
  function paraHsl(rgb) {
    const [r, g, b] = rgb.map((n) => n / 255);
    const maior = Math.max(r, g, b);
    const d = maior - Math.min(r, g, b);
    const l = maior - d / 2;
    const h = d === 0 ? 0 : maior === r ? ((g - b) / d + 6) % 6 : maior === g ? (b - r) / d + 2 : (r - g) / d + 4;
    return [h * 60, d === 0 ? 0 : (100 * d) / (1 - Math.abs(2 * l - 1)), 100 * l];
  }
  function deHsl([h, s, l]) {
    const a = (s / 100) * Math.min(l / 100, 1 - l / 100);
    return [0, 8, 4].map((n) => {
      const k = (n + h / 30) % 12;
      return Math.round(255 * (l / 100 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))) + 0; // + 0 tira o -0
    });
  }
  const luz = (rgb) => {
    const [r, g, b] = rgb.map((n) => n / 255).map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  function contraste(a, b) {
    const [clara, escura] = [luz(a), luz(b)].sort((x, y) => y - x);
    return (clara + 0.05) / (escura + 0.05);
  }

  return { cortar, comparar, especificidade, vencedora, lados, caixa, juntar, fundo, paraHex, deHex, paraHsl, deHsl, contraste };
})();
