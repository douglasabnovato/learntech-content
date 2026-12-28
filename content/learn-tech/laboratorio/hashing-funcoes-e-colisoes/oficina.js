// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const LIVRE = "";
  const REMOVIDA = "×";
  const vazia = (tamanho) => Array(tamanho).fill(LIVRE);

  // Uma faixa de casas. Embaixo de cada uma vai o número da posição, ou o que vier em rotulos.
  function faixa(nome, valores, { atual = [], lidas = [], errado = [] } = {}, rotulos = valores.map((_, i) => String(i))) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    return { nome, casas: valores.map((valor, i) => ({ valor: String(valor), rotulo: rotulos[i], estado: estado(i) })) };
  }

  const BUSCAR = ["int p = chave % 7;", "while (a casa p não está livre) {", "  if (casas[p] == chave) return p;", "  p = (p + 1) % 7;", "}", "return -1;"];
  const INSERIR = ["int p = chave % 7;", "while (a casa p está ocupada) {", "  p = (p + 1) % 7;", "}", "casas[p] = chave;"];

  // Anda pela tabela a partir da posição da chave, até parar dizer que chega. Devolve as posições olhadas.
  function andar(t, chave, parar, passo = 1) {
    const olhadas = [chave % t.length];
    while (!parar(t[olhadas.at(-1)])) olhadas.push((olhadas.at(-1) + passo) % t.length);
    return olhadas;
  }
  const temVaga = (casa) => casa === LIVRE || casa === REMOVIDA;
  const inserir = (t, chave) => (t[andar(t, chave, temVaga).at(-1)] = chave);
  function pronta() {
    const t = vazia(7);
    for (const chave of [15, 24, 8, 10, 22]) inserir(t, chave);
    return t;
  }
  // Fotografa uma busca, casa por casa. Devolve a última posição.
  function buscar(foto, t, chave, fim, abertura = "") {
    const olhadas = andar(t, chave, (casa) => casa === chave || casa === LIVRE);
    olhadas.forEach((p, i) => {
      const lidas = olhadas.slice(0, i);
      const onde = i === 0 ? `${abertura}${chave} % 7 = ${p}. Ali` : `Na posição ${p},`;
      if (i + 1 < olhadas.length) foto(3, `${onde} está ${t[p] === REMOVIDA ? "a marca de removida" : `o ${t[p]}`}. Segue para a próxima.`, [faixa("Tabela", t, { atual: [p], lidas })], { chave });
      else fim(p, lidas);
    });
  }

  // Cada cena recebe foto(linha, texto, faixas, variaveis, falha).
  const CENAS = {
    dividir: {
      titulo: "Da chave para a posição",
      codigo: ["int p = chave % 7;", "casas[p] = chave;"],
      rodar(foto) {
        const t = vazia(7);
        foto(0, "Uma tabela com 7 posições, de 0 a 6. A própria chave diz onde fica: é o resto da divisão por 7.", [faixa("Tabela", t)]);
        for (const chave of [15, 24, 40]) {
          const p = chave % 7;
          foto(0, `${chave} dividido por 7 dá ${Math.trunc(chave / 7)} e sobram ${p}.`.replace("sobram 1.", "sobra 1."), [faixa("Tabela", t, { atual: [p] })], { chave, p });
          t[p] = chave;
          foto(1, `O ${chave} fica na posição ${p}.`, [faixa("Tabela", t, { atual: [p] })], { chave, p });
        }
        foto(0, "Para achar o 24, a mesma conta leva direto à posição 3. Nenhuma outra casa é olhada.", [faixa("Tabela", t, { atual: [3] })], { chave: 24, p: 3 });
      },
    },
    multiplicar: {
      titulo: "Multiplicar para espalhar",
      codigo: ["double x = chave * 0.618034;", "double resto = x - int(x);", "int p = int(resto * 8);"],
      rodar(foto) {
        const t = vazia(8);
        foto(0, "Outra função, para uma tabela de 8 posições. Ela multiplica a chave por cerca de 0,618 e usa só a parte depois da vírgula.", [faixa("Tabela", t)]);
        for (let chave = 1; chave <= 8; chave++) {
          const x = chave * 0.618034;
          const p = Math.trunc((x - Math.trunc(x)) * 8);
          t[p] = chave;
          const br = (n, casas) => n.toFixed(casas).replace(".", ",");
          foto(2, chave <= 2 ? `${chave} × 0,618 = ${br(x, 3)}. A parte depois da vírgula, vezes 8, dá ${br((x - Math.trunc(x)) * 8, 2)}: posição ${p}.` : `O ${chave} vai para a posição ${p}${chave === 8 ? ". Oito chaves seguidas, e nenhuma colisão. Nem sempre é perfeito assim, mas elas se espalham." : "."}`,
            [faixa("Tabela", t, { atual: [p] })], { chave, p });
        }
      },
    },
    tamanho: {
      titulo: "Erro: um tamanho que combina com as chaves",
      codigo: ["int p = chave % 8;"],
      rodar(foto) {
        const listas = Array.from({ length: 8 }, () => 0);
        const chaves = [16, 24, 40, 56];
        const mostrar = (texto, marcas, falha) => foto(0, texto, [faixa("Quantas chaves em cada posição", listas, marcas)], {}, falha);
        mostrar("As chaves são códigos de caixas: 16, 24, 40, 56. Todas são múltiplas de 8, e a tabela tem 8 posições.");
        chaves.forEach((chave, i) => {
          listas[chave % 8]++;
          const fim = i + 1 === chaves.length;
          mostrar(`${chave} % 8 = ${chave % 8}.${fim ? " As 4 chaves disputam uma posição só. Com 7 posições, elas iriam para 2, 3, 5 e 0. Por isso se usa um número primo." : ""}`, { [fim ? "errado" : "atual"]: [chave % 8] }, fim ? "todas as chaves na posição 0" : null);
        });
      },
    },
    letras: {
      titulo: "Erro: só somar as letras",
      codigo: ["int soma = 0;", "for (char letra : palavra)", "  soma += letra;", "int p = soma % 7;"],
      rodar(foto) {
        const palavras = ["AMOR", "ROMA", "MORA"];
        const faixas = [];
        foto(0, "Para o computador, cada letra é um número: A é 65, M é 77, O é 79 e R é 82. Este programa soma os números da palavra.", [faixa("Palavra (letra e código)", [..."AMOR"], {}, [..."AMOR"].map((l) => l.charCodeAt(0)))]);
        palavras.forEach((palavra, i) => {
          const codigos = [...palavra].map((l) => l.charCodeAt(0));
          const soma = codigos.reduce((a, b) => a + b, 0);
          faixas.push([palavra, codigos]);
          const fim = i + 1 === palavras.length;
          const marcas = (k) => (fim ? { errado: [0, 1, 2, 3] } : k === i ? { atual: [0, 1, 2, 3] } : {});
          foto(3, `${codigos.join(" + ")} = ${soma}, e ${soma} % 7 = ${soma % 7}.${fim ? " A soma não vê a ordem das letras. Uma saída: h = h * 31 + letra." : ""}`,
            faixas.map(([p, cs], k) => faixa(`Palavra ${k + 1} (letra e código)`, [...p], marcas(k), cs.map(String))), {}, fim ? "três palavras, a mesma posição" : null);
        });
      },
    },
    linear: {
      titulo: "Colisão: ir para a próxima casa",
      codigo: INSERIR,
      rodar(foto) {
        const t = vazia(7);
        for (const chave of [15, 24]) inserir(t, chave);
        foto(0, "O 15 e o 24 já estão na tabela. Quando a casa de uma chave está ocupada, há uma colisão. Aqui, a chave vai para a próxima casa vaga.", [faixa("Tabela", t)]);
        for (const chave of [8, 10, 22]) {
          const olhadas = andar(t, chave, temVaga);
          const [casa, p] = [olhadas[0], olhadas.at(-1)];
          foto(0, `${chave} % 7 = ${casa}, mas ali está o ${t[casa]}.`, [faixa("Tabela", t, { atual: [casa] })], { chave, p: casa });
          t[p] = chave;
          const olhou = olhadas.slice(0, -1);
          foto(4, `O ${chave} ${olhou.length === 1 ? "andou 1 casa" : `andou ${olhou.length} casas`} e ficou na posição ${p}.${chave === 22 ? " As casas cheias viraram um bloco. Quem cai nele anda até o fim e deixa o bloco maior." : ""}`, [faixa("Tabela", t, { atual: [p], lidas: olhou })], { chave, p });
        }
      },
    },
    busca: {
      titulo: "Buscar: seguir até uma casa livre",
      codigo: BUSCAR,
      rodar(foto) {
        const t = pronta();
        foto(0, "A busca faz o mesmo caminho da inserção. Primeiro, o 22.", [faixa("Tabela", t)], { chave: 22 });
        buscar(foto, t, 22, (p, lidas) => foto(2, `Na posição ${p}, está o 22. Achou, depois de olhar ${lidas.length + 1} casas.`, [faixa("Tabela", t, { atual: [p], lidas })], { chave: 22 }));
        buscar(foto, t, 29, (p, lidas) => foto(5, `A posição ${p} está livre. Se o 29 estivesse na tabela, teria ficado aqui ou antes. A busca pode parar: ele não está.`, [faixa("Tabela", t, { atual: [p], lidas })], { chave: 29 }), "Agora, o 29, que não está na tabela. ");
      },
    },
    apagar: {
      titulo: "Erro: remover e deixar a casa livre",
      codigo: ["casas[3] = LIVRE;", ...BUSCAR],
      rodar(foto) {
        const t = pronta();
        foto(0, "Agora o 24 sai da tabela. Este programa só deixa a casa dele livre.", [faixa("Tabela", t, { atual: [3] })]);
        t[3] = LIVRE;
        foto(0, "Parece certo. Mas o 22 está na posição 5, e o caminho até ele passa por aqui.", [faixa("Tabela", t, { atual: [3], lidas: [5] })]);
        const mais1 = (linha, ...resto) => foto(linha + 1, ...resto);
        buscar(mais1, t, 22, (p, lidas) => mais1(5, `A posição ${p} está livre. A busca para e responde que o 22 não está.`, [faixa("Tabela", t, { errado: [p], lidas })], { chave: 22 }, "o 22 está na tabela e não foi achado"));
      },
    },
    remover: {
      titulo: "Remover deixando uma marca",
      codigo: ["casas[3] = REMOVIDA;", ...BUSCAR, "// se a busca não achou:", "casas[vaga] = chave;"],
      rodar(foto) {
        const t = pronta();
        t[3] = REMOVIDA;
        foto(0, "O 24 saiu, e a casa ficou com uma marca: ×. Ela não tem chave, mas também não está livre.", [faixa("Tabela", t, { atual: [3] })]);
        const mais1 = (linha, ...resto) => foto(linha + 1, ...resto);
        buscar(mais1, t, 22, (p, lidas) => mais1(2, `Na posição ${p}, está o 22. A marca não parou a busca.`, [faixa("Tabela", t, { atual: [p], lidas })], { chave: 22 }));
        const p = andar(t, 17, temVaga).at(-1);
        t[p] = 17;
        foto(8, `Agora, guardar o 17. A busca por ele não acha nada, e 17 % 7 = ${p}: ele pode ocupar a casa marcada.`, [faixa("Tabela", t, { atual: [p] })], { chave: 17 });
      },
    },
    duplo: {
      titulo: "Hash duplo: cada chave com seu passo",
      codigo: ["int p = chave % 7;", "int passo = 1 + chave % 6;", "while (a casa p está ocupada) {", "  p = (p + passo) % 7;", "}", "casas[p] = chave;"],
      rodar(foto) {
        const t = vazia(7);
        for (const chave of [15, 24]) inserir(t, chave);
        foto(1, "As mesmas chaves, com outra regra. Na colisão, a chave não anda de 1 em 1: uma segunda função diz o tamanho do passo.", [faixa("Tabela", t)]);
        for (const chave of [8, 22]) {
          const passo = 1 + (chave % 6);
          const [casa, p] = [chave % 7, andar(t, chave, temVaga, passo).at(-1)];
          foto(1, `O ${chave} quer a posição ${casa}, que tem o ${t[casa]}. O passo dele é 1 + ${chave} % 6 = ${passo}.`, [faixa("Tabela", t, { atual: [casa] })], { chave, passo });
          t[p] = chave;
          foto(5, `${casa} + ${passo} = ${p}: vai direto para a posição ${p}.${chave === 22 ? " O 8 e o 22 queriam a mesma casa e foram para lugares diferentes. Não se formou um bloco." : ""}`, [faixa("Tabela", t, { atual: [p], lidas: [casa] })], { chave, passo });
        }
      },
    },
    listas: {
      titulo: "Uma lista em cada posição",
      codigo: ["int p = chave % 5;", "listas[p].push_front(chave);"],
      rodar(foto) {
        const listas = Array.from({ length: 5 }, () => []);
        const mostrar = (l, texto, qual, variaveis) => foto(l, texto, listas.map((lista, p) => (lista.length === 0 ? faixa(`Posição ${p}`, ["vazia"], {}, [""]) : faixa(`Posição ${p}`, lista, p === qual ? { atual: [0] } : {}, lista.map(() => "")))), variaveis);
        mostrar(0, "Outra saída para a colisão: cada posição guarda uma lista ligada. Aqui, são 5 posições.");
        for (const chave of [15, 24, 8, 9, 14]) {
          const p = chave % 5;
          listas[p].unshift(chave);
          const n = listas[p].length;
          mostrar(1, `${chave} % 5 = ${p}. ${n === 1 ? "A lista estava vazia." : `Colisão, sem problema: o ${chave} entra na frente da lista.`}${chave === 14 ? " Para achar o 24, a busca olha 3 chaves. As outras listas nem são abertas." : ""}`, p, { chave, p });
        }
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis = {}, falha = null) => fotos.push({ linha, texto, falha, faixas, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
