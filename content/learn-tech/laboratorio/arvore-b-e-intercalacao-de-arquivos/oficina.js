// Roda os programas e fotografa cada passo.
globalThis.Oficina = (() => {
  const CASA = 34;
  const VAO = 14;
  const no = (chaves, ...filhos) => ({ chaves, filhos });
  const juntar = (nomes) => (nomes.length === 1 ? String(nomes[0]) : `${nomes.slice(0, -1).join(", ")} e ${nomes.at(-1)}`);
  const estadoDe = (quem, { atual = [], marcados = [], errado = null }) => (quem === errado ? "errado" : atual.includes(quem) ? "atual" : marcados.includes(quem) ? "marcado" : "");

  // Põe cada nó num nível: as folhas lado a lado, e o pai no meio dos filhos. x é o centro do nó.
  // casasDe(no) devolve as casas; cada casa é { valor, estado }.
  function posicionar(raiz, casasDe) {
    const nos = [];
    const linhas = [];
    let livre = 0;
    const andar = (p, nivel) => {
      const filhos = p.filhos.map((f) => andar(f, nivel + 1));
      const eu = { casas: casasDe(p), nivel, rotulo: p.rotulo ?? "", lado: p.lado ?? "" };
      const largura = Math.max(1, eu.casas.length) * CASA;
      if (filhos.length > 0) eu.x = (filhos[0].x + filhos.at(-1).x) / 2;
      else {
        eu.x = livre + largura / 2;
        livre += largura + VAO;
      }
      nos.push(eu);
      filhos.forEach((f, i) => linhas.push([eu, f, i]));
      return eu;
    };
    andar(raiz, 0);
    return { nos, linhas };
  }

  // A árvore B. As marcas trazem chaves: { atual: [30] }.
  function arvoreB(raiz, marcas = {}, nome = "Árvore B") {
    const { nos, linhas } = posicionar(raiz, (p) => p.chaves.map((c) => ({ valor: String(c), estado: estadoDe(c, marcas) })));
    const niveis = [];
    for (const n of nos) (niveis[n.nivel] ??= []).push(n.casas.length ? juntar(n.casas.map((c) => c.valor)) : "vazio");
    const destaque = [...nos].sort((a, b) => a.nivel - b.nivel).flatMap((n) => n.casas).filter((c) => c.estado).map((c) => c.valor);
    const partes = niveis.map((lista, i) => `${i === 0 ? "Raiz" : `Nível ${i + 1}`}: ${lista.join("; ")}.`);
    if (destaque.length) partes.push(`Em destaque: ${juntar(destaque)}.`);
    return { tipo: "arvore", nome, nos, linhas, descricao: `${nome}. ${partes.join(" ")}` };
  }

  function faixa(nome, valores, marcas = {}) {
    return { tipo: "faixa", nome, casas: valores.map((v, i) => ({ valor: String(v), estado: estadoDe(i, marcas) })) };
  }

  // A árvore de perdedores de 4 arquivos. null quer dizer que o arquivo acabou.
  const FIM = "fim";
  function torneio(arquivos, fim = null) {
    const resto = arquivos.map((a) => [...a]);
    const topos = resto.map((a) => a.shift() ?? fim);
    const vence = (a, b) => topos[a] !== null && (topos[b] === null || topos[a] < topos[b] || (topos[a] === topos[b] && a < b));
    const t = { topos, perdedor: [], vencedor: null, saida: [] };
    const disputar = (n) => {
      if (n >= 4) return n - 4;
      const [a, b] = [disputar(2 * n), disputar(2 * n + 1)];
      t.perdedor[n] = vence(a, b) ? b : a;
      return vence(a, b) ? a : b;
    };
    t.vencedor = disputar(1);
    // Tira o vencedor e lê o próximo do mesmo arquivo. As disputas ainda não foram refeitas.
    t.tirar = () => {
      t.saida.push(topos[t.vencedor]);
      topos[t.vencedor] = resto[t.vencedor].shift() ?? fim;
    };
    // Refaz a disputa do nó n, no caminho de quem andou.
    t.refazer = (n) => {
      if (vence(t.perdedor[n], t.vencedor)) [t.perdedor[n], t.vencedor] = [t.vencedor, t.perdedor[n]];
    };
    return t;
  }
  // Os nós: 0 é o vencedor; 1, a disputa final; 2 e 3, as primeiras disputas; 4 a 7, os arquivos.
  const LUGARES = ["Vencedor", "Final", "Disputa dos arquivos 1 e 2", "Disputa dos arquivos 3 e 4", "Arquivo 1", "Arquivo 2", "Arquivo 3", "Arquivo 4"];
  function chaveamento(t, marcas = {}, esconder = []) {
    const valor = (n) => {
      if (esconder.includes(n)) return "?";
      const dono = n === 0 ? t.vencedor : n < 4 ? t.perdedor[n] : n - 4;
      return String(t.topos[dono] ?? FIM);
    };
    const folha = (n) => ({ n, filhos: [], rotulo: `arq. ${n - 3}` });
    const raiz = { n: 0, lado: "vencedor", filhos: [{ n: 1, lado: "perdeu", filhos: [{ n: 2, filhos: [folha(4), folha(5)] }, { n: 3, filhos: [folha(6), folha(7)] }] }] };
    const { nos, linhas } = posicionar(raiz, (p) => [{ valor: valor(p.n), estado: estadoDe(p.n, marcas) }]);
    const partes = LUGARES.map((lugar, n) => `${lugar}: ${n > 0 && n < 4 ? "perdeu " : ""}${valor(n) === "?" ? "a definir" : valor(n)}.`);
    const destaque = LUGARES.filter((_, n) => estadoDe(n, marcas));
    if (destaque.length) partes.push(`Em destaque: ${juntar(destaque)}.`);
    return { tipo: "arvore", nome: "Disputas", nos, linhas, descricao: `Disputas. ${partes.join(" ")}` };
  }
  const saida = (t, marcas) => faixa("Saída", t.saida, marcas);
  const ultimo = (t) => ({ atual: [t.saida.length - 1] });

  const BUSCAR = ["while (no) {", "  i = posicao(no, chave);", "  if (achou(no, i, chave)) return true;", "  no = no->filhos[i];", "}", "return false;"];
  const INSERIR = ["desce até a folha", "põe a chave na folha", "while (passou de 2d chaves)", "  corta o nó em dois;", "  a do meio sobe para o pai;", "se a raiz foi cortada:", "  nasce outra raiz em cima"];
  const REMOVER = ["tira a chave da folha", "while (tem menos de d chaves) {", "  desce a chave que separa os irmãos", "  junta tudo num nó só", "  if (passou de 2d chaves)", "    corta em dois: a do meio sobe", "}"];
  const JUNTAR = ["escreve o vencedor na saída", "lê o próximo do mesmo arquivo", "for (cada disputa do caminho dele)", "  if (o perdedor de lá é menor)", "    os dois trocam de lugar;"];
  const ARQUIVOS = [[3, 9], [5, 6], [2, 8], [7]];

  // Cada cena recebe foto(linha, texto, desenhos, variaveis, falha).
  const CENAS = {
    buscar: {
      titulo: "Buscar: poucos nós, muitas chaves",
      codigo: BUSCAR,
      rodar(foto) {
        const t = no([20, 40], no([5, 10]), no([30, 35]), no([50, 60]));
        foto(0, "Uma árvore B de ordem 1: cada nó guarda de 1 a 2 chaves. Numa de verdade, são centenas. Vamos buscar o 35.", [arvoreB(t)], { chave: 35 });
        foto(1, "O 35 está entre o 20 e o 40. O caminho é o filho do meio.", [arvoreB(t, { marcados: [20, 40] })], { chave: 35, i: 1 });
        foto(2, "O 35 está neste nó. Foram lidos 2 nós. No disco, cada nó é uma leitura, e é isso que demora.", [arvoreB(t, { atual: [35] })], { chave: 35, i: 1 });
      },
    },
    cortar: {
      titulo: "Inserir: a folha cheia se divide",
      codigo: INSERIR,
      rodar(foto) {
        foto(0, "Vai entrar o 50. Ele é maior que o 20: o lugar dele é a folha da direita, que já tem 2 chaves.", [arvoreB(no([20], no([5, 10]), no([30, 40])), { marcados: [30, 40] })]);
        foto(2, "O 50 entrou, e a folha ficou com 3 chaves. O limite é 2.", [arvoreB(no([20], no([5, 10]), no([30, 40, 50])), { atual: [50], marcados: [30, 40] })]);
        foto(4, "A folha se divide em duas, e a chave do meio, o 40, sobe para o pai. As folhas continuam no mesmo nível.", [arvoreB(no([20, 40], no([5, 10]), no([30]), no([50])), { atual: [40], marcados: [30, 50] })]);
      },
    },
    raiz: {
      titulo: "A árvore cresce por cima",
      codigo: INSERIR,
      rodar(foto) {
        foto(2, "Entrou o 70, e a última folha passou do limite.", [arvoreB(no([20, 40], no([5, 10]), no([30]), no([50, 60, 70])), { atual: [70], marcados: [50, 60] })], { níveis: 2 });
        foto(4, "O 60 subiu. Agora é a raiz que tem 3 chaves.", [arvoreB(no([20, 40, 60], no([5, 10]), no([30]), no([50]), no([70])), { atual: [60], marcados: [20, 40] })], { níveis: 2 });
        foto(6, "A raiz também se divide, e o 40 vira uma raiz nova. A árvore ganhou um nível em cima, e todas as folhas desceram juntas.", [arvoreB(no([40], no([20], no([5, 10]), no([30])), no([60], no([50]), no([70]))), { atual: [40], marcados: [20, 60] })], { níveis: 3 });
      },
    },
    juntar: {
      titulo: "Remover: juntar com o irmão",
      codigo: REMOVER,
      rodar(foto) {
        foto(0, "Vai sair o 30. É a única chave da folha dele.", [arvoreB(no([20, 40], no([10]), no([30]), no([50])), { atual: [30] })]);
        foto(1, "A folha ficou vazia, e o mínimo é 1 chave. O irmão da esquerda tem o 10, e quem separa os dois é o 20.", [arvoreB(no([20, 40], no([10]), no([]), no([50])), { marcados: [10, 20] })]);
        foto(3, "O 20 desce, e os três viram um nó só, com 2 chaves: cabe. O pai perdeu uma chave e um filho.", [arvoreB(no([40], no([10, 20]), no([50])), { atual: [10, 20] })]);
      },
    },
    repartir: {
      titulo: "Remover: repartir com o irmão",
      codigo: REMOVER,
      rodar(foto) {
        foto(0, "Agora sai o 50, que também está sozinho na folha.", [arvoreB(no([40], no([10, 20]), no([50])), { atual: [50] })]);
        foto(1, "A folha ficou vazia. Desta vez, o irmão tem 2 chaves.", [arvoreB(no([40], no([10, 20]), no([])), { marcados: [10, 20, 40] })]);
        foto(4, "O 40 desce, e a raiz fica vazia por um instante. Juntos, seriam 3 chaves: não cabe num nó.", [arvoreB(no([], no([10, 20, 40])), { marcados: [10, 20, 40] })]);
        foto(5, "Então o nó se divide outra vez, e a do meio, o 20, sobe. O pai continua com 1 chave, e nada muda acima dele.", [arvoreB(no([20], no([10]), no([40])), { atual: [20], marcados: [10, 40] })]);
      },
    },
    semSubir: {
      titulo: "Erro: cortar e não subir a chave",
      codigo: ["corta o nó em dois;", "pai->filhos.push_back(novo);", "// falta subir a chave do meio", "busca o 50"],
      rodar(foto) {
        foto(0, "O 50 entrou, e a folha passou do limite. Este programa vai cortar o nó.", [arvoreB(no([20], no([5, 10]), no([30, 40, 50])), { marcados: [30, 40, 50] })]);
        foto(1, "Ele corta e pendura o nó novo no pai, mas nenhuma chave sobe. O pai tem 1 chave e 3 filhos.", [arvoreB(no([20], no([5, 10]), no([30, 40]), no([50])), { marcados: [20] })]);
        foto(3, "Buscar o 50: ele é maior que o 20, então a busca desce no segundo filho. O terceiro nunca é aberto.", [arvoreB(no([20], no([5, 10]), no([30, 40]), no([50])), { marcados: [30, 40], errado: 50 })], {}, "o 50 está na árvore e não foi achado");
      },
    },
    disputar: {
      titulo: "Juntar 4 arquivos: as disputas",
      codigo: ["for (cada arquivo) lê o primeiro;", "disputa, de dois em dois;", "cada disputa guarda quem perdeu;", "o vencedor é o menor de todos;"],
      rodar(foto) {
        const t = torneio(ARQUIVOS);
        foto(0, "São 4 arquivos, cada um já em ordem. Na memória fica só o topo de cada um: 3, 5, 2 e 7.", ARQUIVOS.map((a, i) => faixa(`Arquivo ${i + 1}`, a, { atual: [0] })));
        foto(2, "Os topos disputam de dois em dois, e o menor vence. O 3 vence o 5, e o 2 vence o 7. Cada disputa guarda quem perdeu: 5 e 7.", [chaveamento(t, { atual: [2, 3], marcados: [4, 5, 6, 7] }, [0, 1])]);
        foto(3, "Na final, o 2 vence o 3. Ele é o menor de todos, e vai ser o primeiro da saída. Foram 3 comparações.", [chaveamento(t, { atual: [0], marcados: [1] })]);
      },
    },
    refazer: {
      titulo: "Refazer só um caminho",
      codigo: JUNTAR,
      rodar(foto) {
        const t = torneio(ARQUIVOS);
        t.tirar();
        foto(1, "O 2 foi para a saída. Ele era do arquivo 3, e o próximo de lá é o 8. Só as disputas do caminho dele precisam ser refeitas.", [chaveamento(t, { atual: [6], marcados: [3, 1] }, [0]), saida(t, ultimo(t))]);
        t.refazer(3);
        foto(4, "Na primeira, o 8 encontra o 7, que tinha perdido. O 7 é menor: ele segue, e o 8 fica como perdedor.", [chaveamento(t, { atual: [3], marcados: [6, 7] }, [0]), saida(t)]);
        t.refazer(1);
        foto(4, "Na final, o 7 encontra o 3. O 3 vence, e o 7 fica. Foram 2 comparações, e a dos arquivos 1 e 2 não foi refeita.", [chaveamento(t, { atual: [0, 1] }), saida(t)]);
        t.tirar();
        foto(0, "O 3 vai para a saída, e tudo se repete. Com 64 arquivos, são só 6 disputas por número.", [chaveamento(t, { atual: [4], marcados: [2, 1] }, [0]), saida(t, ultimo(t))]);
      },
    },
    acabou: {
      titulo: "Um arquivo acabou",
      codigo: JUNTAR,
      rodar(foto) {
        const t = torneio(ARQUIVOS);
        const andar = () => {
          t.tirar();
          for (let n = Math.floor((4 + t.vencedor) / 2); n > 0; n = Math.floor(n / 2)) t.refazer(n);
        };
        for (let i = 0; i < 4; i++) andar();
        foto(0, "A saída já tem 2, 3, 5 e 6. O arquivo 2 acabou, e quem vence agora é o 7, do arquivo 4.", [chaveamento(t, { atual: [0], marcados: [5] }), saida(t)]);
        andar();
        foto(4, "O 7 saiu, e o arquivo 4 também acabou. Quem acabou perde de qualquer número. O 8 vence.", [chaveamento(t, { atual: [0], marcados: [5, 7] }), saida(t, ultimo(t))]);
        andar();
        andar();
        foto(0, "Saíram o 8 e o 9. O vencedor é um “fim”: não sobrou nenhum número, e o trabalho terminou.", [chaveamento(t, { atual: [0] }), saida(t, { atual: [5, 6] })]);
      },
    },
    zero: {
      titulo: "Erro: o fim do arquivo vale 0",
      codigo: ["int lido = 0;", "arquivo >> lido;", "topo = lido;"],
      rodar(foto) {
        const t = torneio([[3, 9], [5, 6], [2], [7]], 0);
        foto(1, "O arquivo 3 só tem o 2. Este programa não confere se a leitura deu certo.", [chaveamento(t, { atual: [0], marcados: [6] }), saida(t)]);
        t.tirar();
        for (const n of [3, 1]) t.refazer(n);
        foto(2, "O 2 saiu, e o arquivo 3 acabou. A leitura falhou, e o topo ficou 0. Só que 0 é menor que todos.", [chaveamento(t, { atual: [6], marcados: [0] }), saida(t)]);
        for (let i = 0; i < 3; i++) t.tirar();
        foto(2, "O 0 vence sempre. A saída se enche de zeros, e a vez do 3 nunca chega.", [chaveamento(t, { marcados: [0, 6] }), saida(t, { errado: 1 })], {}, "o 0 não está em nenhum arquivo, e o programa não termina");
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, desenhos, variaveis = {}, falha = null) => fotos.push({ linha, texto, falha, desenhos, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
