// As operações da matriz esparsa, sem tela. Cada uma devolve também os passos, para a página mostrar um de cada vez.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Esparsa = (() => {
  const criar = (linhas, colunas, triplas = []) => ({ linhas, colunas, triplas });

  // Número com vírgula decimal, como no resto do material.
  const formatar = (n) => n.toLocaleString("pt-BR", { useGrouping: false, maximumFractionDigits: 20 });

  const vemAntes = ([l, c], linha, coluna) => l < linha || (l === linha && c < coluna);

  function validar(m, linha, coluna) {
    const dentro = (n, fim) => Number.isInteger(n) && n >= 0 && n < fim;
    if (!dentro(linha, m.linhas)) throw new RangeError(`A linha vai de 0 a ${m.linhas - 1}.`);
    if (!dentro(coluna, m.colunas)) throw new RangeError(`A coluna vai de 0 a ${m.colunas - 1}.`);
  }

  const passo = (triplas, texto, extra = {}) => ({ triplas, texto, foco: null, faixa: null, ...extra });

  // Busca binária: devolve a posição k onde o par está ou onde ele entraria.
  function buscar(m, linha, coluna) {
    validar(m, linha, coluna);
    const passos = [];
    let inicio = 0;
    let fim = m.triplas.length;
    while (inicio < fim) {
      const meio = inicio + Math.floor((fim - inicio) / 2);
      const [l, c] = m.triplas[meio];
      const antes = vemAntes(m.triplas[meio], linha, coluna);
      const igual = l === linha && c === coluna;
      const relacao = igual
        ? "é o par procurado"
        : `vem ${antes ? "antes" : "depois"} de (${linha}, ${coluna})`;
      passos.push(
        passo(m.triplas, `${passos.length === 0 ? `A busca começa com todas as triplas (${fim}). ` : ""}k = ${meio} guarda (${l}, ${c}), que ${relacao}.`, {
          foco: meio,
          faixa: [inicio, fim],
        }),
      );
      if (igual) return { k: meio, achou: true, passos };
      if (antes) inicio = meio + 1;
      else fim = meio;
    }
    return { k: inicio, achou: false, passos };
  }

  function consultar(m, linha, coluna) {
    const { k, achou, passos } = buscar(m, linha, coluna);
    const valor = achou ? m.triplas[k][2] : 0;
    passos.push(
      passo(
        m.triplas,
        achou
          ? `Achou em k = ${k}: o valor de (${linha}, ${coluna}) é ${formatar(valor)}.`
          : `O par (${linha}, ${coluna}) não está guardado, então o valor é 0.`,
        { foco: achou ? k : null },
      ),
    );
    return { valor, matriz: m, passos };
  }

  function retirar(m, k, passos, motivo) {
    const comVaga = m.triplas.map((t, i) => (i === k ? null : t));
    passos.push(passo(comVaga, `${motivo} A tripla k = ${k} sai e deixa uma vaga.`, { foco: k }));
    const triplas = m.triplas.filter((_, i) => i !== k);
    const andaram = triplas.length - k;
    passos.push(
      passo(
        triplas,
        andaram > 0
          ? `Triplas que andaram uma posição para a esquerda: ${andaram}. A ordem continua certa.`
          : "Era a última tripla, então nada precisa andar.",
      ),
    );
    return { matriz: { ...m, triplas }, passos };
  }

  function atribuir(m, linha, coluna, valor) {
    if (!Number.isFinite(valor)) throw new RangeError("Digite um número no valor.");
    const { k, achou, passos } = buscar(m, linha, coluna);
    if (achou && valor === 0) return retirar(m, k, passos, "Zero não se guarda.");
    if (achou) {
      const triplas = m.triplas.map((t, i) => (i === k ? [linha, coluna, valor] : t));
      passos.push(passo(triplas, `A posição já existe: só o valor em k = ${k} muda para ${formatar(valor)}.`, { foco: k }));
      return { matriz: { ...m, triplas }, passos };
    }
    if (valor === 0) {
      passos.push(passo(m.triplas, "A posição já vale 0 e zero não se guarda: nada muda."));
      return { matriz: m, passos };
    }
    const antes = m.triplas.slice(0, k);
    const depois = m.triplas.slice(k);
    passos.push(
      passo(
        [...antes, null, ...depois],
        `O lugar certo é k = ${k}. Triplas que andam uma posição para a direita: ${depois.length}.`,
        { foco: k },
      ),
    );
    const triplas = [...antes, [linha, coluna, valor], ...depois];
    passos.push(passo(triplas, `(${linha}, ${coluna}, ${formatar(valor)}) entra em k = ${k}, e a ordem continua certa.`, { foco: k }));
    return { matriz: { ...m, triplas }, passos };
  }

  function excluir(m, linha, coluna) {
    const { k, achou, passos } = buscar(m, linha, coluna);
    if (achou) return retirar(m, k, passos, "Posição encontrada.");
    passos.push(passo(m.triplas, `(${linha}, ${coluna}) já vale 0: não há o que excluir.`));
    return { matriz: m, passos };
  }

  function excluirValor(m, valor) {
    if (!Number.isFinite(valor)) throw new RangeError("Digite um número no valor.");
    const passos = m.triplas.map(([l, c, v], i) =>
      passo(m.triplas, `k = ${i}: (${l}, ${c}) vale ${formatar(v)}, ${v === valor ? "então sai" : "então fica"}.`, { foco: i }),
    );
    const triplas = m.triplas.filter(([, , v]) => v !== valor);
    const sairam = m.triplas.length - triplas.length;
    passos.push(passo(triplas, `Triplas com o valor ${formatar(valor)} que saíram: ${sairam}.`));
    return { matriz: { ...m, triplas }, passos };
  }

  // float e int de 4 bytes.
  const memoria = (m) => ({
    cheia: m.linhas * m.colunas * 4,
    esparsa: m.triplas.length * 12,
  });

  const INICIAL = criar(6, 8, [[0, 1, 4], [0, 6, -2], [1, 3, 9], [2, 0, 5], [3, 4, 1.5], [3, 7, 8], [4, 2, -6], [5, 5, 3]]);
  const ABERTURA = "As triplas ficam em ordem de linha e, na mesma linha, de coluna. É essa ordem que deixa a busca rápida.";
  const CENAS = {
    achar: ["Consultar (3, 4), que está guardado", [3, 4], (m) => consultar(m, 3, 4)],
    zero: ["Consultar (2, 5), que vale zero", [2, 5], (m) => consultar(m, 2, 5)],
    trocar: ["Atribuir 2 a (1, 3): só o valor muda", [1, 3], (m) => atribuir(m, 1, 3, 2)],
    inserir: ["Atribuir 7 a (3, 5): abre espaço", [3, 5], (m) => atribuir(m, 3, 5, 7)],
    remover: ["Atribuir 0 a (2, 0): a tripla sai", [2, 0], (m) => atribuir(m, 2, 0, 0)],
    valor: ["Excluir todos os valores 8", null, (m) => excluirValor(m, 8)],
  };
  function rodar(nome) {
    const [titulo, alvo, operar] = CENAS[nome];
    const { matriz, passos } = operar(INICIAL);
    return { titulo, alvo, matriz, fotos: [passo(INICIAL.triplas, ABERTURA), ...passos] };
  }

  return { criar, consultar, atribuir, excluir, excluirValor, memoria, formatar, rodar, cenas: Object.keys(CENAS) };
})();
