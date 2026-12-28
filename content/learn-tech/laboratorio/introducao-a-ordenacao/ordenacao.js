// Roda os métodos de ordenação e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Ordenacao = (() => {
  // Um valor pode ter etiqueta, para acompanhar os iguais: { n: 2, nome: "2a" }.
  const numero = (x) => x?.n ?? x;
  const nome = (x) => (x === null ? "–" : x.nome ?? String(x));
  const trocar = (v, i, j) => ([v[i], v[j]] = [v[j], v[i]]);
  const plural = (n, um, varios) => `${n} ${n === 1 ? um : varios}`;

  function desenho(v, { atual = [], marcados = [], prontos = [], errado = [] }) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : marcados.includes(i) ? "marcado" : "");
    return v.map((x, i) => ({ casa: i, valor: nome(x), altura: x === null ? 0 : numero(x), pronto: prontos.includes(i), estado: estado(i) }));
  }
  const ate = (n) => Array.from({ length: n }, (_, i) => i);
  const desde = (i, n) => ate(n).slice(i);

  const CODIGO_BOLHA = ["for (int fim = n - 1; fim > 0; fim--) {", "  bool trocou = false;", "  for (int i = 0; i < fim; i++)", "    if (v[i + 1] < v[i])", "      { swap(v[i], v[i + 1]); trocou = true; }", "  if (!trocou) break;", "}"];
  const bolha = (inicio, abertura) => (foto) => {
    const v = [...inicio];
    let [comparacoes, trocas] = [0, 0];
    const mostrar = (l, t, m) => foto(l, t, v, m, { comparações: String(comparacoes), trocas: String(trocas) });
    mostrar(0, abertura, {});
    for (let fim = v.length - 1; fim > 0; fim--) {
      let trocou = false;
      for (let i = 0; i < fim; i++) {
        const [a, b] = [v[i], v[i + 1]];
        comparacoes++;
        const troca = b < a;
        if (troca) {
          trocar(v, i, i + 1);
          trocas++;
          trocou = true;
        }
        mostrar(troca ? 4 : 3, `${troca ? `O ${b} é menor que o ${a}: trocam.` : `O ${a} e o ${b} já estão em ordem.`}${i === fim - 1 && fim > 1 ? ` Fim da passada: o ${v[fim]} está no lugar.` : ""}`, { atual: [i, i + 1], prontos: desde(fim + (i === fim - 1 ? 0 : 1), v.length) });
      }
      if (!trocou && fim > 1) {
        mostrar(5, "Uma passada inteira sem nenhuma troca. O vetor está em ordem, e não é preciso continuar.", { prontos: ate(v.length) });
        return;
      }
    }
    mostrar(6, "O vetor está em ordem.", { prontos: ate(v.length) });
  };

  const CODIGO_SELECAO = ["for (int i = 0; i < n - 1; i++) {", "  int m = i;", "  for (int j = i + 1; j < n; j++)", "    if (v[j] < v[m]) m = j;", "  swap(v[i], v[m]);", "}"];

  // Cada cena recebe foto(linha, texto, vetor, marcas, saida, falha).
  const CENAS = {
    bolha: {
      titulo: "Bolha: vizinhos fora de ordem trocam",
      codigo: CODIGO_BOLHA,
      rodar: bolha([5, 2, 4, 1, 3], "Cada passada compara os vizinhos, da esquerda para a direita."),
    },
    bolhaCedo: {
      titulo: "Bolha num vetor quase em ordem",
      codigo: CODIGO_BOLHA,
      rodar: bolha([1, 2, 4, 3, 5], "Só o 4 e o 3 estão fora do lugar. A variável trocou vai poupar trabalho."),
    },
    selecao: {
      titulo: "Seleção: o menor vai para a frente",
      codigo: CODIGO_SELECAO,
      rodar(foto) {
        const v = [5, 2, 4, 1, 3];
        let [comparacoes, trocas] = [0, 0];
        const mostrar = (l, t, m) => foto(l, t, v, m, { comparações: String(comparacoes), trocas: String(trocas) });
        mostrar(0, "Cada passada procura o menor da parte que falta e o põe no começo dela.", {});
        for (let i = 0; i < v.length - 1; i++) {
          const m = desde(i, v.length).reduce((a, b) => (v[b] < v[a] ? b : a));
          comparacoes += v.length - 1 - i;
          mostrar(3, `O menor das casas ${i} a 4 é o ${v[m]}, na casa ${m}. ${i === v.length - 2 ? "Foi precisa 1 comparação" : `Foram precisas ${v.length - 1 - i} comparações`}.`, { atual: [m], prontos: ate(i) });
          if (m === i) {
            mostrar(4, `O ${v[i]} já está no lugar.`, { atual: [i], prontos: ate(i + 1) });
            continue;
          }
          trocar(v, i, m);
          trocas++;
          mostrar(4, `O ${v[i]} e o ${v[m]} trocam de lugar.`, { atual: [i], marcados: [m], prontos: ate(i + 1) });
        }
        mostrar(5, "Sobrou um valor, que só pode ser o maior. São sempre 10 comparações para 5 valores, em qualquer ordem inicial.", { prontos: ate(v.length) });
      },
    },
    insercao: {
      titulo: "Inserção: como arrumar cartas na mão",
      codigo: ["for (int i = 1; i < n; i++) {", "  int pivo = v[i], j = i;", "  while (j > 0 && pivo < v[j - 1]) {", "    v[j] = v[j - 1];  j--;", "  }", "  v[j] = pivo;", "}"],
      rodar(foto) {
        const v = [5, 2, 4, 1, 3];
        const mostrar = (l, t, m, pivo) => foto(l, t, v, m, { pivô: pivo });
        mostrar(0, "O 5 sozinho já é uma parte em ordem. Os outros entram nela um por um.", { marcados: [0] }, "nenhum");
        for (let i = 1; i < v.length; i++) {
          const pivo = v[i];
          v[i] = null;
          mostrar(1, `Guarda o ${pivo}. A casa ${i} fica livre.`, { atual: [i], marcados: ate(i) }, String(pivo));
          let j = i;
          while (j > 0 && pivo < v[j - 1]) {
            v[j] = v[j - 1];
            v[--j] = null;
            mostrar(3, `O ${v[j + 1]} é maior que o ${pivo} e anda uma casa.`, { atual: [j], marcados: ate(i + 1) }, String(pivo));
          }
          const motivo = j === 0 ? "Não há mais ninguém à esquerda." : `O ${v[j - 1]} não é maior que o ${pivo}.`;
          v[j] = pivo;
          mostrar(5, `${motivo} O ${pivo} entra na casa ${j}.${i === 4 ? " O vetor está em ordem." : ""}`, { atual: [j], marcados: ate(i + 1) }, "nenhum");
        }
      },
    },
    shell: {
      titulo: "Shell: saltos grandes primeiro",
      codigo: ["int h = 1;", "while (h < n / 3) h = 3 * h + 1;", "for (; h > 0; h /= 3)", "  for (int i = h; i < n; i++)", "    // inserção, comparando v[j] com v[j - h]"],
      rodar(foto) {
        const v = [8, 6, 3, 7, 5, 2, 4, 1];
        const mostrar = (l, t, m, h) => foto(l, t, v, m, { passo: String(h) });
        mostrar(1, "São 8 valores. O primeiro passo é 4: cada um é comparado com quem está 4 casas antes.", {}, 4);
        for (const h of [4, 1]) {
          if (h === 1) mostrar(2, "Agora o passo é 1: a inserção comum. Mas os pequenos já estão perto do começo, e quase ninguém precisa andar muito.", {}, 1);
          for (let i = h; i < v.length; i++) {
            const pivo = v[i];
            let j = i;
            for (; j >= h && pivo < v[j - h]; j -= h) v[j] = v[j - h];
            v[j] = pivo;
            const casas = i - j;
            mostrar(4, casas === 0 ? `O ${pivo} fica na casa ${i}.` : h === 4 ? `O ${pivo} salta da casa ${i} para a ${j}. Na inserção comum, seriam ${casas} andadas.` : `O ${pivo} anda ${plural(casas, "casa", "casas")}, da ${i} para a ${j}.`, { atual: [j], marcados: h === 4 ? [j === i ? i - h : i] : ate(i + 1) }, h);
          }
        }
        mostrar(2, "O passo chega a 0, e o vetor está em ordem.", { prontos: ate(v.length) }, 0);
      },
    },
    instavel: {
      titulo: "Erro: a seleção embaralha os iguais",
      codigo: CODIGO_SELECAO,
      rodar(foto) {
        const v = [{ n: 2, nome: "2a" }, { n: 2, nome: "2b" }, { n: 1, nome: "1" }];
        foto(0, "Há dois valores 2. O 2a veio antes do 2b, e queremos que continue assim.", v, { marcados: [0, 1] }, {});
        foto(3, "O menor é o 1, na última casa.", v, { atual: [2] }, {});
        trocar(v, 0, 2);
        foto(4, "O 1 vai para a frente, e o 2a salta para o fim, por cima do 2b.", v, { atual: [0], errado: [1, 2], prontos: [0] }, {});
        foto(5, "O resto já parece em ordem, porque 2 não é menor que 2. A ordem de chegada se perdeu.", v, { errado: [1, 2], prontos: ate(3) }, {}, "o 2b ficou na frente do 2a");
      },
    },
    menorOuIgual: {
      titulo: "Erro: usar <= na inserção",
      codigo: ["while (j > 0 && pivo <= v[j - 1]) {", "  v[j] = v[j - 1];  j--;", "}", "v[j] = pivo;"],
      rodar(foto) {
        const v = [{ n: 1, nome: "1" }, { n: 2, nome: "2a" }, { n: 2, nome: "2b" }];
        foto(0, "O vetor já está em ordem. O pivô é o 2b.", v, { atual: [2], marcados: [0, 1] }, { pivô: "2b" });
        v[2] = v[1];
        v[1] = null;
        foto(1, "2 é menor ou igual a 2. O 2a anda uma casa, sem precisar.", v, { atual: [1], marcados: [0, 2] }, { pivô: "2b" });
        v[1] = { n: 2, nome: "2b" };
        foto(3, "O 2b entra na frente. Com < no lugar de <=, os iguais ficam como estavam, e ainda se poupa trabalho.", v, { errado: [1, 2] }, { pivô: "nenhum" }, "o 2b passou na frente do 2a");
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, v, marcas, saida, falha = null) =>
      fotos.push({ linha, texto, falha, vetor: desenho(v, marcas), saida: Object.entries(saida).map(([n, valor]) => ({ nome: n, valor })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
