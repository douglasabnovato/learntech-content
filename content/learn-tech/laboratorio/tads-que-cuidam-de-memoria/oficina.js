// Roda os programas e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Oficina = (() => {
  // Marca as casas: { atual: [1], errado: [2] }. As outras ficam sem destaque.
  function casas(valores, { atual = [], lidas = [], errado = [] } = {}, rotulos = valores.map((_, i) => i)) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    return valores.map((valor, i) => ({ valor: String(valor), rotulo: String(rotulos[i]), estado: estado(i) }));
  }
  const de = (inicio, fim) => Array.from({ length: Math.max(fim - inicio, 0) }, (_, i) => inicio + i);
  // Um objeto Medidas: quantas medidas tem e para que bloco aponta.
  const objeto = (nome, n, bloco, marcas) => [nome, casas([n, bloco ? `→ ${bloco}` : "nada"], marcas, ["n", "v"])];
  const TUDO = { atual: [0, 1, 2] };
  const PERDIDO = ["?", "?", "?"];

  // Cada cena recebe foto(linha, texto, faixas, variaveis, falha). Uma faixa é [nome, casas].
  const CENAS = {
    vida: {
      titulo: "O objeto pede e devolve",
      codigo: ["{", "  Medidas a(3);", "  a.gravar(0, 7);", "}  // fim do bloco"],
      rodar(foto) {
        const v = [0, 0, 0];
        foto(1, "O construtor pede um bloco de 3 casas e põe zero em todas. O objeto guarda só o tamanho e o endereço.", [objeto("Objeto a", 3, "bloco 1", { atual: [0, 1] }), ["Bloco 1", casas(v, TUDO)]]);
        v[0] = 7;
        foto(2, "A operação confere a posição e grava no bloco.", [objeto("Objeto a", 3, "bloco 1", { lidas: [1] }), ["Bloco 1", casas(v, { atual: [0] })]]);
        foto(3, "a deixa de existir. O destrutor roda sozinho e devolve o bloco. Quem usa a classe não escreve new nem delete.", [["Bloco 1, devolvido", casas(PERDIDO)]]);
      },
    },
    porValor: {
      titulo: "Erro: copiar só o endereço",
      codigo: ["double maior(Medidas m);", "// a classe só tem o destrutor", "double x = maior(a);", "a.gravar(0, 1);"],
      rodar(foto) {
        const v = [7, 9, 4];
        foto(1, "Alguém escreveu o destrutor e esqueceu a cópia. O C++ cria uma, que copia os campos como estão.", [objeto("Objeto a", 3, "bloco 1"), ["Bloco 1", casas(v)]]);
        foto(2, "maior recebe m por valor. A cópia automática leva o endereço, e não o bloco.", [objeto("Objeto a", 3, "bloco 1", { lidas: [1] }), objeto("Objeto m", 3, "bloco 1", { atual: [1] }), ["Bloco 1", casas(v)]]);
        foto(2, "maior termina, e m deixa de existir. O destrutor dele devolve o bloco, que também era de a.", [objeto("Objeto a", 3, "bloco 1", { lidas: [1] }), ["Bloco 1, devolvido", casas(PERDIDO)]]);
        foto(3, "Ninguém mexeu em a, e ele ficou sem bloco. No fim, o destrutor de a ainda devolve o mesmo bloco outra vez.", [objeto("Objeto a", 3, "bloco 1", { errado: [1] }), ["Bloco 1, devolvido", casas(PERDIDO, { errado: [0] })]], {}, "gravou num bloco que já foi devolvido");
      },
    },
    copia: {
      titulo: "Copiar também o bloco",
      codigo: ["Medidas(const Medidas& outra)", "  : n(outra.n),", "    v(new double[outra.n]) {", "  // copia de outra.v para v", "}", "Medidas b = a;"],
      rodar(foto) {
        const v = [7, 9, 4];
        const novo = ["", "", ""];
        const a = () => [objeto("Objeto a", 3, "bloco 1", { lidas: [0, 1] }), ["Bloco 1", casas(v, { lidas: [0, 1, 2] })]];
        foto(5, "b nasce como cópia de a. Quem trabalha é o construtor de cópia.", [objeto("Objeto a", 3, "bloco 1"), ["Bloco 1", casas(v)]]);
        foto(2, "b copia o tamanho e pede um bloco só dele.", [...a(), objeto("Objeto b", 3, "bloco 2", { atual: [0, 1] }), ["Bloco 2", casas(novo)]]);
        v.forEach((x, i) => (novo[i] = x));
        foto(3, "Os valores vão de um bloco para o outro. Agora, mudar b não muda a, e cada destrutor devolve o seu.", [...a(), objeto("Objeto b", 3, "bloco 2"), ["Bloco 2", casas(novo, TUDO)]]);
      },
    },
    atribuir: {
      titulo: "Atribuir: trocar com a cópia",
      codigo: ["operator=(Medidas outra) {", "  std::swap(n, outra.n);", "  std::swap(v, outra.v);", "  return *this;", "}", "b = a;"],
      rodar(foto) {
        const [antigo, novo] = [[5, 5], [7, 9, 4]];
        let [b, outra] = [[2, "bloco 2"], [3, "bloco 3"]];
        const mostrar = (l, t, marcas = {}) => foto(l, t, [objeto("Objeto b", ...b, marcas), ["Bloco 2", casas(antigo)], objeto("Objeto outra", ...outra, marcas), ["Bloco 3", casas(novo)]]);
        foto(5, "b já existe e tem o bloco 2. Por isso, isto é uma atribuição, e não uma cópia que nasce.", [objeto("Objeto b", ...b), ["Bloco 2", casas(antigo)]]);
        mostrar(0, "outra chega por valor: já é uma cópia de a, com um bloco novo. Se faltasse memória, o erro viria aqui, e b estaria inteiro.");
        [b[0], outra[0]] = [outra[0], b[0]];
        mostrar(1, "Troca os tamanhos.", { atual: [0] });
        [b[1], outra[1]] = [outra[1], b[1]];
        mostrar(2, "Troca os endereços. b fica com o bloco novo, e outra, com o antigo.", { atual: [1] });
        foto(4, "outra deixa de existir e leva o bloco antigo com ela. Nenhum delete precisou ser escrito aqui.", [objeto("Objeto b", ...b), ["Bloco 3", casas(novo)], ["Bloco 2, devolvido", casas(["?", "?"])]]);
      },
    },
    siMesmo: {
      titulo: "Erro: a = a apaga os valores",
      codigo: ["operator=(const Medidas& outra) {", "  delete[] v;", "  n = outra.n;", "  v = new double[n];", "  // copia de outra.v para v", "}", "a = a;"],
      rodar(foto) {
        const v = [7, 9, 4];
        const a = (bloco, marcas) => objeto("Objeto a, que também é outra", 3, bloco, marcas);
        foto(6, "Outra versão da atribuição: devolver, pedir e copiar. Parece certa. Ninguém escreve a = a, mas lista[i] = lista[j] dá nisso quando i e j são iguais.", [a("bloco 1"), ["Bloco 1", casas(v)]]);
        foto(1, "Devolve o bloco de a. Mas outra é o próprio a: os valores que iam ser copiados se foram.", [a("bloco 1", { atual: [1] }), ["Bloco 1, devolvido", casas(PERDIDO)]]);
        foto(3, "Pede um bloco novo, ainda sem valores.", [a("bloco 2", { atual: [1] }), ["Bloco 2", casas(PERDIDO)]]);
        foto(4, "Copia o bloco novo para ele mesmo. A versão que troca com uma cópia não tem este defeito.", [a("bloco 2"), ["Bloco 2", casas(PERDIDO, { errado: [0, 1, 2] })]], {}, "o 7, o 9 e o 4 se perderam");
      },
    },
    mover: {
      titulo: "Mover: ficar com o bloco",
      codigo: ["Medidas(Medidas&& outra) noexcept", "  : n(outra.n), v(outra.v) {", "  outra.n = 0;", "  outra.v = nullptr;", "}", "Medidas b = std::move(a);"],
      rodar(foto) {
        const bloco = ["Bloco 1", casas([7, 9, 4])];
        foto(5, "a não será mais usado. Copiar o bloco inteiro seria trabalho à toa.", [objeto("Objeto a", 3, "bloco 1"), bloco]);
        foto(1, "b copia só os dois campos. Por um instante, os dois apontam para o mesmo bloco.", [objeto("Objeto a", 3, "bloco 1", { lidas: [0, 1] }), objeto("Objeto b", 3, "bloco 1", { atual: [0, 1] }), bloco]);
        foto(2, "a passa a ter 0 medidas.", [objeto("Objeto a", 0, "bloco 1", { atual: [0] }), objeto("Objeto b", 3, "bloco 1"), bloco]);
        foto(3, "a solta o bloco. O destrutor dele não terá o que devolver, e o dono agora é b. Nenhum valor foi copiado.", [objeto("Objeto a", 0, null, { atual: [1] }), objeto("Objeto b", 3, "bloco 1", { lidas: [1] }), bloco]);
      },
    },
    extremos: {
      titulo: "Média sem os extremos",
      codigo: ["double soma = v[0];", "double menor = v[0], maior = v[0];", "for (int i = 1; i < n; i++) {", "  soma += v[i];", "  // atualiza menor e maior", "}", "(soma - menor - maior) / (n - 2)"],
      rodar(foto) {
        const v = [7, 9, 4, 8];
        let [soma, menor, maior] = [v[0], v[0], v[0]];
        foto(1, "Quatro notas. A primeira é, por enquanto, a menor e a maior. Começar com 0 erraria a menor.", [["Notas", casas(v, { atual: [0] })]], { soma, menor, maior });
        for (let i = 1; i < v.length; i++) {
          soma += v[i];
          const mudou = v[i] < menor ? "é a menor até agora" : v[i] > maior ? "é a maior até agora" : "não muda a menor nem a maior";
          menor = Math.min(menor, v[i]);
          maior = Math.max(maior, v[i]);
          foto(4, `${v[i]} entra na soma e ${mudou}.`, [["Notas", casas(v, { atual: [i], lidas: de(0, i) })]], { soma, menor, maior });
        }
        const media = String((soma - menor - maior) / (v.length - 2)).replace(".", ",");
        foto(6, `Tira ${menor} e ${maior} da soma e divide pelas 2 notas que sobraram: ${media}.`, [["Notas", casas(v, { lidas: v.flatMap((x, i) => (x === menor || x === maior ? [] : [i])) })]], { soma, menor, maior, média: media });
      },
    },
    vezesVetor: {
      titulo: "Matriz vezes vetor",
      codigo: ["for (int i = 0; i < nl; i++) {", "  double soma = 0;", "  for (int j = 0; j < nc; j++)", "    soma += v[i * nc + j] * x[j];", "  y[i] = soma;", "}"],
      rodar(foto) {
        const [v, nl, nc, x] = [[2, 0, 1, 1, 3, 1], 2, 3, [4, 5, 6]];
        const y = ["", ""];
        const nomes = v.map((_, k) => `${Math.floor(k / nc)},${k % nc}`);
        const mostrar = (l, t, k, j, soma, i, noY = []) =>
          foto(l, t, [["Matriz 2 × 3, num vetor só", casas(v, { atual: k, lidas: de(i * nc, i * nc + nc) }, nomes)], ["Vetor x", casas(x, { atual: j })], ["Resposta y", casas(y, { atual: noY })]], { i, soma });
        for (let i = 0; i < nl; i++) {
          let soma = 0;
          for (let j = 0; j < nc; j++) {
            const k = i * nc + j;
            soma += v[k] * x[j];
            mostrar(3, `${j === 0 ? `Linha ${i}: a posição é ${i} × 3 + 0 = ${k}. ` : ""}${v[k]} × ${x[j]} = ${v[k] * x[j]}.`, [k], [j], soma, i);
          }
          y[i] = soma;
          mostrar(4, i === 0 ? `A linha 0 acabou: y[0] é ${soma}.` : `y[1] é ${soma}. Cada linha da matriz deu um valor da resposta.`, [], [], soma, i, [i]);
        }
      },
    },
    transposta: {
      titulo: "Transposta: para onde vai?",
      codigo: ["Matriz t(nc, nl);", "for (int i = 0; i < nl; i++)", "  for (int j = 0; j < nc; j++)", "    t.v[j * nl + i] = v[i * nc + j];", "return t;"],
      rodar(foto) {
        const [v, nl, nc] = [[5, 8, 1, 9, 3, 7], 2, 3];
        const t = new Array(6).fill("");
        const nomes = (colunas) => v.map((_, k) => `${Math.floor(k / colunas)},${k % colunas}`);
        const mostrar = (l, texto, deOnde, para, antes = 0) =>
          foto(l, texto, [["Matriz 2 × 3", casas(v, { atual: deOnde, lidas: de(0, antes) }, nomes(nc))], ["Transposta 3 × 2", casas(t, { atual: para }, nomes(nl))]]);
        mostrar(0, "A transposta tem 3 linhas e 2 colunas: as medidas se invertem.", [], []);
        for (let i = 0; i < nl; i++) {
          for (let j = 0; j < nc; j++) {
            const [k, destino] = [i * nc + j, j * nl + i];
            t[destino] = v[k];
            mostrar(3, `A casa ${i},${j} vai para ${j},${i}: posição ${j} × 2 + ${i} = ${destino}.`, [k], [destino], k);
          }
        }
        mostrar(4, "Devolve a matriz inteira, e não um ponteiro. Quem recebe não precisa de delete.", [], de(0, 6), 6);
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis = {}, falha = null) =>
      fotos.push({ linha, texto, falha, faixas: faixas.map(([nome, lista]) => ({ nome, casas: lista })), saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
