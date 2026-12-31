// Roda os programas e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Oficina = (() => {
  const de = (inicio, fim) => Array.from({ length: Math.max(fim - inicio, 0) }, (_, i) => inicio + i);

  // Uma fileira de casas. nomes diz o que aparece embaixo de cada uma: { 0: "topo" }.
  function fileira(nome, valores, { atual = [], lidas = [], errado = [] } = {}, nomes = {}) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    const casas = valores.map((valor, i) => ({ valor: String(valor), rotulo: nomes[i] ?? "", estado: estado(i) }));
    return { nome: valores.length === 0 ? `${nome}: vazia` : nome, casas, setas: false, depois: null };
  }
  // A pilha é desenhada deitada, com o topo à direita. Com uma casa só, ela é o topo.
  const pilha = (nome, valores, marcas) => fileira(nome, valores, marcas, { 0: "base", [valores.length - 1]: "topo" });
  // A fila é uma lista circular: a seta do último volta para o primeiro.
  function circular(nome, valores, marcas, nomes) {
    const faixa = fileira(nome, valores, marcas, nomes);
    return valores.length === 0 ? faixa : { ...faixa, setas: true, depois: valores[0] };
  }

  const FORCA = { "+": 1, "-": 1, "*": 2, "/": 2 };
  const CONTA = { "+": (a, b) => a + b, "-": (a, b) => a - b, "*": (a, b) => a * b, "/": (a, b) => a / b };

  // Cada cena recebe foto(linha, texto, faixas, variaveis, falha).
  const CENAS = {
    calcular: {
      titulo: "Calcular sem parênteses",
      codigo: ["while (partes >> parte) {", "  // número: empilha", "  // operação: desempilha b,", "  // desempilha a", "  // e empilha a conta", "}", "return pilha.top();"],
      rodar(foto) {
        const partes = "5 3 - 4 2 + *".split(" ");
        let p = [];
        const mostrar = (l, t, i, marcas = {}) => foto(l, t, [fileira("Expressão", partes, { atual: i < partes.length ? [i] : [], lidas: de(0, i) }), pilha("Pilha", p, marcas)]);
        mostrar(0, "É a conta (5 - 3) * (4 + 2), escrita na forma pós-fixada: a operação vem depois dos dois números.", 0);
        partes.forEach((parte, i) => {
          if (FORCA[parte] === undefined) {
            p = [...p, Number(parte)];
            mostrar(1, `O ${parte} é um número: vai para a pilha.`, i, { atual: [p.length - 1] });
          } else {
            const [a, b] = p.slice(-2);
            const conta = CONTA[parte](a, b);
            p = [...p.slice(0, -2), conta];
            mostrar(4, `Saem b = ${b} e a = ${a}. A conta é ${a} ${parte} ${b}, e o ${conta} vai para a pilha.`, i, { atual: [p.length - 1] });
          }
        });
        mostrar(6, `Sobrou um número só, o ${p[0]}: é o resultado.`, partes.length, { atual: [0] });
      },
    },
    trocada: {
      titulo: "Erro: inverter o a e o b",
      codigo: ["double a = pilha.top();", "pilha.pop();", "double b = pilha.top();", "pilha.pop();", "pilha.push(a - b);"],
      rodar(foto) {
        const partes = ["8", "2", "-"];
        const expressao = fileira("Expressão", partes, { atual: [2], lidas: [0, 1] });
        foto(0, "A conta é 8 - 2. O programa lê o topo e o chama de a.", [expressao, pilha("Pilha", [8, 2], { atual: [1] })], { a: 2 });
        foto(2, "Depois, lê o de baixo e o chama de b.", [expressao, pilha("Pilha", [8], { atual: [0] })], { a: 2, b: 8 });
        foto(4, "Quem sai primeiro da pilha entrou por último: é o segundo número da conta. Na soma e na multiplicação, o erro nem aparece.", [expressao, pilha("Pilha", [-6], { errado: [0] })], { a: 2, b: 8 }, "calculou 2 - 8, e não 8 - 2");
      },
    },
    traduzir: {
      titulo: "Da forma comum para a pós-fixada",
      codigo: ["// número: vai para a saída", "// operação: enquanto a do topo", "//   tem força igual ou maior,", "//   passa a do topo para a saída", "// depois, empilha a operação", "// no fim, esvazia a pilha"],
      rodar(foto) {
        const partes = "8 - 2 - 3 * 4".split(" ");
        let [p, saida] = [[], []];
        const mostrar = (l, t, i, marcaP = {}, marcaS = {}) =>
          foto(l, t, [fileira("Forma comum", partes, { atual: i < partes.length ? [i] : [], lidas: de(0, i) }), pilha("Pilha", p, marcaP), fileira("Saída", saida, marcaS)]);
        partes.forEach((parte, i) => {
          if (FORCA[parte] === undefined) {
            saida = [...saida, parte];
            mostrar(0, `O ${parte} vai direto para a saída.`, i, {}, { atual: [saida.length - 1] });
            return;
          }
          let texto = p.length === 0 ? "A pilha está vazia" : `O ${parte} tem mais força que o ${p.at(-1)}, que espera embaixo`;
          const antes = saida.length;
          while (p.length > 0 && FORCA[p.at(-1)] >= FORCA[parte]) {
            texto = `O ${p.at(-1)} do topo tem força igual ou maior e vai para a saída`;
            saida = [...saida, p.at(-1)];
            p = p.slice(0, -1);
          }
          p = [...p, parte];
          mostrar(4, `${texto}. O ${parte} entra na pilha.`, i, { atual: [p.length - 1] }, { atual: de(antes, saida.length) });
        });
        const antes = saida.length;
        saida = [...saida, ...[...p].reverse()];
        p = [];
        mostrar(5, "A conta acabou. O que está na pilha sai do topo para a base.", partes.length, {}, { atual: de(antes, saida.length) });
      },
    },
    frente: {
      titulo: "Pôr na frente sem andar",
      codigo: ["No* novo = new No{x, nullptr};", "novo->prox = ultimo->prox;", "ultimo->prox = novo;"],
      rodar(foto) {
        const v = [4, 8, 1];
        foto(0, "A seta do último volta para o primeiro. O 9 travou na impressora e volta para a frente de todos.", [circular("Fila", v, {}, { 2: "ultimo" }), fileira("Nó novo", [9], { atual: [0] })]);
        foto(1, "O 9 aponta para o 4, que era o primeiro. O endereço dele estava na seta do último.", [circular("Fila", v, { lidas: [0] }, { 2: "ultimo" }), fileira("Nó novo, com a seta para o 4", [9], { atual: [0] })]);
        foto(2, "A seta do último passa a levar ao 9. Foram duas setas, seja a fila de 3 ou de 3 mil.", [circular("Fila", [9, ...v], { atual: [0] }, { 3: "ultimo" })]);
      },
    },
    entrar: {
      titulo: "Entrar no fim: pôr na frente e andar um",
      codigo: ["void entrar(T valor) {", "  porNaFrente(valor);", "  ultimo = ultimo->prox;", "}"],
      rodar(foto) {
        foto(0, "Agora o 9 vai entrar no fim, como manda a fila.", [circular("Fila", [4, 8, 1], {}, { 2: "ultimo" })]);
        foto(1, "Primeiro, ele entra na frente: fica entre o último e o primeiro.", [circular("Fila", [9, 4, 8, 1], { atual: [0] }, { 3: "ultimo" })]);
        foto(2, "Depois, ultimo anda um nó e para no 9. O círculo é o mesmo: mudou só onde ele começa.", [circular("Fila", [4, 8, 1, 9], { atual: [3] }, { 3: "ultimo" })]);
      },
    },
    unico: {
      titulo: "Erro: tirar o único da fila",
      codigo: ["No* saiu = ultimo->prox;", "ultimo->prox = saiu->prox;", "delete saiu;", "// faltou ultimo = nullptr", "return ultimo == nullptr;"],
      rodar(foto) {
        foto(0, "Só há um nó, e a seta dele volta para ele mesmo. Ele é o primeiro e o último.", [circular("Fila", [4], { atual: [0] }, { 0: "ultimo, saiu" })]);
        foto(2, "O nó foi devolvido, mas ultimo ainda guarda o endereço dele.", [fileira("Nó devolvido", ["?"], {}, { 0: "ultimo" })]);
        foto(4, "A função vazia() responde que ainda há alguém. Quem tentar tirar outro vai ler o nó devolvido.", [fileira("Nó devolvido", ["?"], { errado: [0] }, { 0: "ultimo" })], { "está vazia?": "não" }, "a fila acabou, mas parece ter alguém");
      },
    },
    graus: {
      titulo: "Uma fila para cada grau",
      empilhar: true,  // um grau embaixo do outro: a linha é a pressa, e a coluna, a chegada
      codigo: ["bool entrar(nome, grau) {", "  // entra na fila do seu grau", "}", "proximo() {", "  // do maior grau para o menor:", "  // o primeiro da fila com trabalho", "}"],
      rodar(foto) {
        const filas = { 3: [], 2: [], 1: [] };
        const graus = [3, 2, 1];
        const mostrar = (l, t, grau, i) => foto(l, t, graus.map((g) => fileira(`Grau ${g}`, filas[g], g === grau ? { atual: [i] } : {}, { 0: "sai" })));
        mostrar(0, "A impressora tem três graus de pressa. O 3 sai antes.");
        for (const [nome, grau] of [["A", 2], ["B", 3], ["C", 2], ["D", 3]]) {
          filas[grau] = [...filas[grau], nome];
          mostrar(1, `${nome} chega com grau ${grau} e entra no fim da fila ${grau}.`, grau, filas[grau].length - 1);
        }
        for (let vez = 0; vez < 3; vez++) {
          const grau = graus.find((g) => filas[g].length > 0);
          const [nome, ...resto] = filas[grau];
          filas[grau] = resto;
          mostrar(5, vez < 2 ? `Sai ${nome}: grau ${grau}, o mais antigo.` : `Nada mais no 3. Sai ${nome}, que chegou antes de ${resto[0]}.`);
        }
      },
    },
    base: {
      titulo: "Levar do meio para a base",
      codigo: ["while (!p.empty() && p.top() != x)", "  passar(p, auxiliar);", "if (!p.empty()) {", "  p.pop();", "  while (!p.empty()) passar(p, auxiliar);", "  p.push(x);", "}", "while (!auxiliar.empty())", "  passar(auxiliar, p);"],
      rodar(foto) {
        const x = 7;
        let [p, auxiliar] = [[6, 2, x, 3], []];
        const mostrar = (l, t, marcaP = {}, marcaA = {}) => foto(l, t, [pilha("Pilha", p, marcaP), pilha("Auxiliar", auxiliar, marcaA)], { x });
        const guardar = (l, texto) => {
          const valor = p.at(-1);
          p = p.slice(0, -1);
          auxiliar = [...auxiliar, valor];
          mostrar(l, texto(valor), {}, { atual: [auxiliar.length - 1] });
        };
        mostrar(0, "O 7 vai para a base. Antes, é preciso tirar quem está em cima dele. A função passar leva o topo de uma pilha para a outra.", { atual: [3] });
        while (p.at(-1) !== x) guardar(1, (valor) => `O ${valor} não é o 7: vai para a auxiliar.`);
        p = p.slice(0, -1);
        mostrar(3, "O 7 chegou ao topo e saiu. O valor dele continua em x.");
        while (p.length > 0) guardar(4, (valor) => `O ${valor} estava embaixo do 7 e também vai para a auxiliar.`);
        p = [x];
        mostrar(5, "A pilha estava vazia: o 7 entra e é a base.", { atual: [0] });
        while (auxiliar.length > 0) {
          const valor = auxiliar.at(-1);
          auxiliar = auxiliar.slice(0, -1);
          p = [...p, valor];
          mostrar(8, auxiliar.length > 0 ? `O ${valor} volta. O último a sair é o primeiro a voltar.` : `O ${valor} volta para o topo. A ordem dos outros é a mesma.`, { atual: [p.length - 1] });
        }
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, empilhar = false, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis = {}, falha = null) =>
      fotos.push({ linha, texto, falha, faixas, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, empilhar, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
