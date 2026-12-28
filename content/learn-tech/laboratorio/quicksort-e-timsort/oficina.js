// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const de = (inicio, fim) => Array.from({ length: Math.max(fim - inicio, 0) }, (_, i) => inicio + i);

  // Uma faixa de casas. nomes diz o que se escreve embaixo de cada uma: { 0: "i" }.
  function faixa(nome, valores, { atual = [], lidas = [], errado = [] } = {}, nomes = {}) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    return { nome, casas: valores.map((valor, i) => ({ valor: String(valor), rotulo: nomes[i] ?? "", estado: estado(i) })) };
  }
  // Junta os nomes de índices que estão na mesma casa.
  function apontar(indices) {
    const nomes = {};
    for (const [nome, i] of Object.entries(indices)) nomes[i] = nomes[i] ? `${nomes[i]}, ${nome}` : nome;
    return nomes;
  }
  // A mesma partição do C++, sem fotos.
  function partir(v, ini, fim) {
    const pivo = v[ini + Math.trunc((fim - ini) / 2)];
    let [i, j] = [ini - 1, fim + 1];
    while (true) {
      do i++; while (v[i] < pivo);
      do j--; while (v[j] > pivo);
      if (i >= j) return j;
      [v[i], v[j]] = [v[j], v[i]];
    }
  }

  const PARTIR = ["do i++; while (v[i] < pivo);", "do j--; while (v[j] > pivo);", "if (i >= j) return j;", "std::swap(v[i], v[j]);"];

  // Cada cena recebe foto(linha, texto, faixas, variaveis, falha).
  const CENAS = {
    partir: {
      titulo: "Partir em volta de um pivô",
      codigo: PARTIR,
      rodar(foto) {
        const v = [7, 2, 9, 5, 4, 8, 3];
        const pivo = v[3];
        let [i, j] = [-1, v.length];
        const mostrar = (l, t, marcas) => foto(l, t, [faixa("Vetor", v, marcas ?? { atual: [i, j] }, apontar({ ...(i >= 0 ? { i } : {}), ...(j < v.length ? { j } : {}) }))], { pivo });
        mostrar(0, "O pivô é o valor do meio: 5. Menores vão para a esquerda, e maiores, para a direita. i vem do começo, e j, do fim.", { atual: [3] });
        while (true) {
          do i++; while (v[i] < pivo);
          mostrar(0, v[i] === pivo ? `i para no ${v[i]}, o próprio pivô. Nos iguais, também para.` : `i para no ${v[i]}: ele é maior que 5 e está do lado errado.`, { atual: [i] });
          do j--; while (v[j] > pivo);
          if (i >= j) break;
          mostrar(1, `j para no ${v[j]}: ele é menor que 5 e está do lado errado.`);
          [v[i], v[j]] = [v[j], v[i]];
          mostrar(3, `Troca os dois: ${v[i]} vai para a esquerda, e ${v[j]}, para a direita.`);
        }
        foto(2, `j anda até o ${v[j]}, e os dois índices se encontraram: acabou.`, [faixa("Vetor", v, { atual: [j] }, apontar({ i, j }))], { pivo });
        foto(2, "Nenhum valor da esquerda é maior que um da direita. Cada parte ainda está fora de ordem, mas uma não precisa mais da outra.", [faixa("Esquerda", v.slice(0, j + 1), { lidas: de(0, j + 1) }), faixa("Direita", v.slice(j + 1))], { pivo });
      },
    },
    niveis: {
      titulo: "Quicksort: partir de novo cada parte",
      codigo: ["while (ini < fim) {", "  int j = partir(v, ini, fim);", "  // ordena a parte menor", "  // continua na parte maior", "}"],
      rodar(foto) {
        const v = [6, 2, 9, 4, 7, 1];
        let partes = [[0, v.length - 1]];
        const mostrar = (l, t) => foto(l, t, partes.map(([a, b]) => faixa(`Posições ${a} a ${b}`.replace(/^Posições (\d+) a \1$/, "Posição $1"), v.slice(a, b + 1), a === b ? { lidas: [0] } : {})));
        mostrar(0, "O vetor inteiro é uma parte só. O pivô de cada parte é o valor do meio.");
        while (partes.some(([a, b]) => a < b)) {
          const pivos = partes.filter(([a, b]) => a < b).map(([a, b]) => v[a + Math.trunc((b - a) / 2)]);
          partes = partes.flatMap(([a, b]) => {
            if (a === b) return [[a, b]];
            const j = partir(v, a, b);
            return [[a, j], [j + 1, b]];
          });
          const fim = partes.every(([a, b]) => a === b);
          mostrar(fim ? 4 : 1, `${pivos.length === 1 ? "Parte com o pivô" : "Parte cada uma, com os pivôs"} ${pivos.join(" e ")}.${fim ? " Todas têm 1 valor: o vetor está em ordem, e não foi preciso juntar nada." : ""}`);
        }
      },
    },
    ponta: {
      titulo: "Erro: o pivô na ponta",
      codigo: ["// vetor que já está em ordem", "int pivo = v[ini];", "int j = partir(v, ini, fim);"],
      rodar(foto) {
        const v = [1, 2, 3, 4, 5, 6];
        foto(0, "Um vetor que já está em ordem parece o caso mais fácil.", [faixa("Vetor", v)], { partições: 0 });
        for (let ini = 0; ini + 1 < v.length; ini++) {
          const ultima = ini + 2 === v.length;
          foto(2, ultima ? "Cinco partições para 6 valores. Com 1.000 valores, seriam 999 partições e mais de 500 mil comparações. Com o pivô no meio, menos de 11 mil." : `O pivô é o ${v[ini]}, o menor da parte. À esquerda fica 1 valor, e à direita, ${v.length - ini - 1}.`,
            [faixa("Vetor", v, { [ultima ? "errado" : "atual"]: [ini], lidas: de(0, ini) }, { [ini]: "pivô" })], { partições: ini + 1 }, ultima ? "cada partição só separou um valor" : null);
        }
      },
    },
    iguais: {
      titulo: "Erro: passar direto pelos iguais",
      codigo: ["do i++; while (v[i] <= pivo);"],
      rodar(foto) {
        const v = [5, 5, 5];
        foto(0, "Parece inútil parar num valor igual ao pivô. Este programa usa <= para seguir em frente.", [faixa("Vetor", v, { atual: [1] }, { 1: "pivô" })]);
        for (const i of de(0, v.length)) foto(0, `v[${i}] é 5, e 5 <= 5: i segue.`, [faixa("Vetor", v, { atual: [i] }, { [i]: "i" })]);
        foto(0, "A posição 3 não existe. Com o <, i para em cada igual, e o próprio pivô serve de barreira.", [faixa("Vetor e a memória depois dele", [...v, "?"], { errado: [3] }, { 3: "i" })], {}, "i saiu do vetor");
      },
    },
    instavel: {
      titulo: "O Quicksort embaralha os iguais",
      codigo: PARTIR,
      rodar(foto) {
        const v = ["5a", "5b", "2"];
        foto(0, "Dois valores iguais. As letras dizem quem chegou primeiro. O pivô é o 5b, do meio.", [faixa("Vetor", v, { atual: [1] }, { 1: "pivô" })]);
        foto(1, "i para no 5a, e j, no 2.", [faixa("Vetor", v, { atual: [0, 2] }, { 0: "i", 2: "j" })]);
        [v[0], v[2]] = [v[2], v[0]];
        foto(3, "A troca é de longe: o 5a pulou por cima do 5b.", [faixa("Vetor", v, { atual: [0, 2] }, { 0: "i", 2: "j" })]);
        foto(2, "A ordem dos valores está certa, mas o 5b ficou antes do 5a. O método não é estável. Isso importa quando cada valor traz outros dados junto.", [faixa("Vetor", v, { lidas: [1, 2] })]);
      },
    },
    sequencias: {
      titulo: "Timsort: aproveitar o que está em ordem",
      codigo: ["if (v[ini + 1] < v[ini]) {", "  // anda enquanto desce", "  // e vira ao contrário", "} else {", "  // anda enquanto não desce", "}"],
      rodar(foto) {
        const v = [3, 5, 8, 9, 6, 2, 4, 7];
        const partes = [];
        const mostrar = (l, t, ini, fim) => foto(l, t, [...partes.map((p, k) => faixa(`Trecho ${k + 1}`, p)), ...(ini < v.length ? [faixa("Falta ver", v.slice(ini), { atual: de(0, fim - ini) })] : [])]);
        mostrar(0, "Dados de verdade costumam ter pedaços já em ordem. O Timsort procura esses pedaços da esquerda para a direita.", 0, 0);
        let ini = 0;
        while (ini < v.length) {
          let fim = ini + 2;
          const desce = v[ini + 1] < v[ini];
          while (fim < v.length && v[fim] < v[fim - 1] === desce) fim++;
          const achado = v.slice(ini, fim);
          mostrar(desce ? 1 : 4, `${achado.join(", ")}: ${desce ? "só desce" : "não desce nunca"}.${fim < v.length ? ` O ${v[fim]} quebra a sequência.` : " O vetor acabou."}`, ini, fim);
          partes.push(desce ? achado.reverse() : achado);
          ini = fim;
          if (desce) mostrar(2, "Virar ao contrário põe o trecho em ordem, sem comparar mais nada.", ini, ini);
        }
        mostrar(5, `São ${partes.length} trechos em ordem. Falta juntar.`, ini, ini);
      },
    },
    completar: {
      titulo: "Trecho curto: completar por inserção",
      codigo: ["int fim = acharSequencia(v, ini, n);", "int alvo = std::min(n, ini + minimo);", "if (fim < alvo) {", "  inserir(v, ini, fim, alvo);", "}"],
      rodar(foto) {
        const v = [4, 7, 5, 1, 9];
        const [pronto, alvo] = [2, 4];
        const casas = () => v.slice(0, alvo);
        foto(0, "A sequência tem só 2 valores: 4 e 7. Trechos curtos demais dariam muitas junções.", [faixa("Trecho", v.slice(0, pronto), { lidas: de(0, pronto) }), faixa("Falta ver", v.slice(pronto))], { minimo: alvo });
        foto(1, "Aqui, o mínimo é 4. No programa, ele fica entre 32 e 64. Faltam 2 valores.", [faixa("Trecho", v.slice(0, pronto), { lidas: de(0, pronto) }), faixa("Falta ver", v.slice(pronto), { atual: [0, 1] })], { minimo: alvo });
        for (let k = pronto; k < alvo; k++) {
          const nova = v[k];
          let p = k;
          for (; p > 0 && v[p - 1] > nova; p--) v[p] = v[p - 1];
          v[p] = nova;
          foto(3, `O ${nova} entra no lugar dele. ${p === 0 ? "Todos os outros andam uma casa." : `Só o ${v[k]} precisou andar.`}`, [faixa("Trecho", v.slice(0, k + 1), { atual: [p] }), faixa("Falta ver", v.slice(k + 1))], { minimo: alvo });
        }
        foto(4, "O trecho tem 4 valores e está pronto. A busca pela próxima sequência começa no 9.", [faixa("Trecho", casas(), { lidas: de(0, alvo) }), faixa("Falta ver", v.slice(alvo))], { minimo: alvo });
      },
    },
    intercalar: {
      titulo: "Juntar copiando só um lado",
      codigo: ["// copia o lado esquerdo", "if (v[j] < copia[i])", "  v[k++] = v[j++];", "else", "  v[k++] = copia[i++];"],
      rodar(foto) {
        const v = [3, 6, 8, 2, 6, 9];
        const meio = 3;
        const copia = v.slice(0, meio);
        let [i, j, k] = [0, meio, 0];
        const mostrar = (l, t, marcas) => {
          const livre = v.map((x, p) => (p >= k && p < j ? "" : x));
          foto(l, t, [faixa("Cópia", copia, { atual: i < copia.length && j < v.length ? [i] : [] }, i < copia.length ? { [i]: "i" } : {}), faixa("Vetor", livre, marcas ?? {}, apontar({ ...(k < v.length ? { k } : {}), ...(j < v.length ? { j } : {}) }))]);
        };
        foto(0, "Dois trechos vizinhos em ordem: 3, 6, 8 e 2, 6, 9.", [faixa("Vetor", v, { lidas: de(0, meio) })]);
        mostrar(0, "Só o lado esquerdo vai para fora. As casas dele ficam livres para receber o resultado.", { atual: [j] });
        while (i < copia.length && j < v.length) {
          const [a, b] = [copia[i], v[j]];
          const daDireita = b < a;
          v[k++] = daDireita ? v[j++] : copia[i++];
          mostrar(daDireita ? 2 : 4, a === b ? `Empate no ${a}: sai o da cópia, que estava antes. Assim, iguais mantêm a ordem.` : `Entre ${a} e ${b}, sai o ${Math.min(a, b)}.`, { atual: [k - 1] });
        }
        foto(4, `A cópia acabou. O ${v[j]} já estava no lugar.`, [faixa("Vetor", v, { lidas: de(0, v.length) })]);
      },
    },
    virar: {
      titulo: "Erro: virar uma sequência com iguais",
      codigo: ["// anda enquanto não sobe", "while (v[i] <= v[i - 1]) i++;", "std::reverse(inicio, fim);"],
      rodar(foto) {
        const v = ["5a", "5b", "3"];
        foto(0, "Este programa aceita iguais numa sequência que desce. Parece melhor: o trecho fica maior.", [faixa("Vetor", v, { atual: [0] })]);
        foto(1, "5a, 5b, 3: nenhum sobe. O trecho tem os três.", [faixa("Vetor", v, { atual: [0, 1, 2] })]);
        foto(2, "Virou, e o 5b passou à frente do 5a. Por isso, para virar, a sequência tem de descer de verdade: com <, e não <=.", [faixa("Vetor", v.reverse(), { errado: [1, 2] })], {}, "os iguais trocaram de ordem");
      },
    },
    pilha: {
      titulo: "Quais trechos juntar primeiro?",
      codigo: ["// cada trecho deve ser maior que", "// a soma dos dois seguintes,", "// e maior que o seguinte", "while (a regra falha)", "  // junta dois vizinhos"],
      rodar(foto) {
        const chegam = [20, 10, 6, 5];
        let pilha = [];
        const mostrar = (l, t, marcas) => foto(l, t, [faixa("Tamanhos dos trechos", pilha, marcas ?? { atual: [pilha.length - 1] }, pilha.length > 0 ? { [pilha.length - 1]: "topo" } : {})]);
        for (const tamanho of chegam) {
          pilha = [...pilha, tamanho];
          const n = pilha.length;
          const soma = n > 2 ? pilha[n - 2] + pilha[n - 1] : 0;
          if (n === 1) mostrar(0, "Juntar um trecho grande com um pequeno desperdiça trabalho. Por isso, os tamanhos ficam anotados. O primeiro tem 20 valores.");
          else if (n === 2) mostrar(2, `Chega um de ${tamanho}. O 20 é maior que ele: a regra vale.`);
          else if (pilha[n - 3] > soma) mostrar(1, `Chega um de ${tamanho}. O ${pilha[n - 3]} é maior que ${pilha[n - 2]} + ${tamanho} = ${soma}: a regra vale.`);
          else mostrar(3, `Chega um de ${tamanho}. O ${pilha[n - 3]} não é maior que ${pilha[n - 2]} + ${tamanho} = ${soma}: a regra falhou.`, { atual: de(n - 3, n) });
        }
        pilha = [20, 10, 11];
        mostrar(4, "Entre os vizinhos do 6, o menor é o 5. Juntos, fazem 11.", { atual: [2] });
        pilha = [20, 21];
        mostrar(4, "Agora o 10 é menor que o 11: junta de novo, e dá 21.", { atual: [1] });
        pilha = [41];
        mostrar(4, "E o 20 é menor que o 21. Sobra um trecho só. As junções foram entre tamanhos parecidos: 6 e 5, 10 e 11, 20 e 21.", { atual: [0] });
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis = {}, falha = null) =>
      fotos.push({ linha, texto, falha, faixas: faixas.filter((f) => f.casas.length > 0), saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
