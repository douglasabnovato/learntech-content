// As contas da página: media query, rolagem, pilha, grade, cantos, envio e validação.
globalThis.Regras = (() => {
  // --- Media query: vale ou não vale, para uma janela {largura, altura, tipo}, em px ---
  const COMPARAR = { "<": (a, b) => a < b, "<=": (a, b) => a <= b, ">": (a, b) => a > b, ">=": (a, b) => a >= b, "=": (a, b) => a === b };
  const VIRAR = { "<": ">", "<=": ">=", ">": "<", ">=": "<=", "=": "=" };
  const medida = (t) => {
    const m = /^(\d*\.?\d+)(px|em|rem)$/.exec(t);
    return m ? Number(m[1]) * (m[2] === "px" ? 1 : 16) : t === "0" ? 0 : null;
  };

  function caracteristica(texto, janela) {
    const t = texto.trim().toLowerCase();
    const lado = { width: janela.largura, height: janela.altura };
    let m = /^orientation\s*:\s*(portrait|landscape)$/.exec(t);
    if (m) return (janela.altura >= janela.largura ? "portrait" : "landscape") === m[1];
    m = /^(min-|max-)?(width|height)\s*:\s*(\S+)$/.exec(t);
    if (m && medida(m[3]) !== null) return COMPARAR[m[1] === "min-" ? ">=" : m[1] === "max-" ? "<=" : "="](lado[m[2]], medida(m[3]));
    m = /^(width|height)\s*(<=|>=|<|>|=)\s*(\S+)$/.exec(t);
    if (m && medida(m[3]) !== null) return COMPARAR[m[2]](lado[m[1]], medida(m[3]));
    m = /^(\S+?)\s*(<=|>=|<|>|=)\s*(width|height)(?:\s*(<=|>=|<|>)\s*(\S+))?$/.exec(t);
    if (m && medida(m[1]) !== null) {
      const primeira = COMPARAR[VIRAR[m[2]]](lado[m[3]], medida(m[1]));
      if (!m[4]) return primeira;
      if (medida(m[5]) !== null && m[2][0] === m[4][0]) return primeira && COMPARAR[m[4]](lado[m[3]], medida(m[5]));
    }
    throw new Error(`não entendi "(${texto.trim()})"`);
  }

  function uma(consulta, janela) {
    const pecas = consulta.toLowerCase().match(/\([^()]*\)|[a-z-]+|\S/g) ?? [];
    let i = 0;
    const ler = () => {
      const p = pecas[i++];
      if (!p?.startsWith("(")) throw new Error(p ? `esperava parênteses, veio "${p}"` : "a consulta acaba antes da hora");
      return caracteristica(p.slice(1, -1), janela);
    };
    let nega = false;
    if (pecas[0] === "not" || pecas[0] === "only") nega = pecas[i++] === "not";
    let valor;
    const comTipo = /^[a-z]/.test(pecas[i] ?? "");
    if (comTipo) {
      const tipo = pecas[i++];
      if (["and", "or", "not", "only"].includes(tipo)) throw new Error(`"${tipo}" está fora de lugar`);
      valor = tipo === "all" || tipo === janela.tipo;
    } else {
      if (pecas[0] === "only") throw new Error('"only" pede um tipo, como screen');
      valor = ler();
      if (nega && i < pecas.length) throw new Error("ponha mais parênteses para negar uma parte");
    }
    let ligacao = null;
    while (i < pecas.length) {
      const palavra = pecas[i++];
      if (!["and", "or"].includes(palavra)) throw new Error(`esperava "and" ou "or", veio "${palavra}"`);
      if (palavra === "or" && comTipo) throw new Error('depois do tipo só cabe "and"');
      if (ligacao && palavra !== ligacao) throw new Error('não misture "and" e "or" sem parênteses');
      ligacao = palavra;
      const outra = ler();
      valor = palavra === "and" ? valor && outra : valor || outra;
    }
    return nega ? !valor : valor;
  }

  function media(consulta, janela) {
    const j = { tipo: "screen", ...janela };
    if (!consulta.trim()) return true;
    return consulta.split(",").map((c) => uma(c, j)).some(Boolean);
  }

  // --- Sticky: onde o elemento aparece na janela, depois de rolar ---
  function grudar({ natural, altura, fimDoPai, topo }, rolagem) {
    return Math.max(natural, Math.min(rolagem + topo, fimDoPai - altura)) - rolagem;
  }

  // --- Pilha: do que fica atrás para o que fica na frente ---
  // Cada caixa: {nome, posicionada, z: número ou "auto", transparente, filhos}
  function pilha(caixa) {
    const camadas = [];
    const visitar = (pai, chao) => {
      for (const f of pai.filhos ?? []) {
        const temZ = f.posicionada && typeof f.z === "number";
        if (temZ || f.transparente) camadas.push({ z: temZ ? f.z : 0, nomes: pilha(f) });
        else if (f.posicionada) {
          const nomes = [f.nome];
          camadas.push({ z: 0, nomes });
          visitar(f, nomes);
        } else {
          chao.push(f.nome);
          visitar(f, chao);
        }
      }
    };
    const chao = [];
    visitar(caixa, chao);
    camadas.sort((a, b) => a.z - b.z);
    const juntar = (teste) => camadas.filter(teste).flatMap((c) => c.nomes);
    return [caixa.nome, ...juntar((c) => c.z < 0), ...chao, ...juntar((c) => c.z >= 0)];
  }

  // --- Grade: "1 / 3", "3 / span 2", "1 / -1" viram as colunas ocupadas ---
  function ocupar(texto, colunas) {
    const partes = texto.split("/").map((p) => p.trim());
    const linha = (p) => (Number(p) < 0 ? colunas + 2 + Number(p) : Number(p));
    const vao = (p) => Number(/^span (\d+)$/.exec(p)?.[1] ?? 0);
    const [a, b = "span 1"] = partes;
    if (partes.length > 2 || (!vao(a) && !Number.isInteger(Number(a))) || (!vao(b) && !Number.isInteger(Number(b)))) throw new Error("use números e span");
    if (vao(a) && partes.length > 1 && vao(b)) throw new Error("use span de um lado só");
    if ([a, b].some((p) => !vao(p) && Number(p) === 0)) throw new Error("a linha 0 não existe");
    let [de, ate] = [linha(a), linha(b)];
    if (vao(a)) de = ate - vao(a);
    if (vao(b)) ate = de + vao(b);
    if (de > ate) [de, ate] = [ate, de];
    if (de === ate) ate = de + 1;
    return Array.from({ length: ate - de }, (_, i) => de + i);
  }

  // --- Cantos: se dois não cabem num lado, todos diminuem juntos ---
  function cantos(largura, altura, [te, td, bd, be]) {
    const f = Math.min(1, largura / (te + td), largura / (be + bd), altura / (te + be), altura / (td + bd));
    return [te, td, bd, be].map((r) => r * f);
  }

  // --- Formulário: o que vai no envio ---
  function enviar(campos) {
    const marcaveis = ["checkbox", "radio"];
    const vao = campos.filter((c) => c.nome && !c.desligado && c.tipo !== "button" && (!marcaveis.includes(c.tipo) || c.marcado));
    return new URLSearchParams(vao.map((c) => [c.nome, c.valor ?? (marcaveis.includes(c.tipo) ? "on" : "")])).toString();
  }

  // --- Número: por que o navegador recusa ---
  function numero(valor, { min, max, passo = 1 }) {
    if (min !== undefined && valor < min) return "menor que o mínimo";
    if (max !== undefined && valor > max) return "maior que o máximo";
    const passos = (valor - (min ?? 0)) / passo;
    return Math.abs(passos - Math.round(passos)) < 1e-9 ? "" : "fora do passo";
  }

  return { media, grudar, pilha, ocupar, cantos, enviar, numero };
})();
