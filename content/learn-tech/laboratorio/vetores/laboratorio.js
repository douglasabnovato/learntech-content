// Mostra um vetor como uma fila de caixas numeradas, com o teste de mesa ao lado.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (um vetor novo), poe (posições que mudaram), le (posições lidas), muda (variáveis simples),
  // teste, volta, tela, falha e errada (a posição, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    criar: {
      titulo: "Criar e usar um vetor",
      codigo: ["int v[4] = {5, 8, 2, 6};", 'printf("%d\\n", v[0]);', "v[2] = 9;", 'printf("%d\\n", v[3] + v[2]);'],
      rodar(passo) {
        passo(1, "Quatro caixas em fila, com um nome só. O número embaixo é a posição, e a primeira é a 0.", { cria: { v: [5, 8, 2, 6] } });
        passo(2, "`v[0]` é a primeira caixa.", { le: ["v[0]"], tela: "5\n" });
        passo(3, "Cada caixa se comporta como uma variável. A terceira recebe 9, e o 2 some.", { poe: { "v[2]": 9 } });
        passo(4, "A última é a 3, e não a 4: são quatro caixas, de 0 a 3. A soma é 6 mais 9.", { le: ["v[2]", "v[3]"], tela: "15\n" });
      },
    },
    somar: {
      titulo: "Percorrer com um for",
      codigo: ["int v[3] = {5, 8, 2};", "int soma = 0;", "for (int i = 0; i < 3; i++) {", "  soma = soma + v[i];", "}"],
      variaveis: ["soma", "i"],
      rodar(passo) {
        passo(1, "Três caixas, nas posições 0, 1 e 2.", { cria: { v: [5, 8, 2] } });
        passo(2, "O acumulador começa em zero.", { muda: { soma: 0 } });
        passo(3, "O i será a posição. Começa em 0, a primeira.", { muda: { i: 0 }, teste: true });
        passo(4, "Com i igual a 0, `v[i]` é `v[0]`.", { muda: { soma: 5 }, le: ["v[0]"] });
        passo(3, "Próxima posição.", { muda: { i: 1 }, teste: true });
        passo(4, "A mesma linha, agora com outra caixa: 5 mais 8.", { muda: { soma: 13 }, le: ["v[1]"] });
        passo(3, "Próxima posição.", { muda: { i: 2 }, teste: true });
        passo(4, "13 mais 2.", { muda: { soma: 15 }, le: ["v[2]"] });
        passo(3, "3 é menor que 3? Não. O laço para antes de usar uma posição que não existe.", { muda: { i: 3 }, teste: false });
      },
    },
    maior: {
      titulo: "Achar o maior e onde está",
      codigo: ["int v[4] = {5, 8, 2, 9};", "int m = 0;", "for (int i = 1; i < 4; i++) {", "  if (v[i] > v[m]) {", "    m = i;", "  }", "}", 'printf("%d\\n", v[m]);'],
      variaveis: ["m", "i"],
      rodar(passo) {
        passo(1, "Quatro valores.", { cria: { v: [5, 8, 2, 9] } });
        passo(2, "O m guarda a posição do maior até agora, e não o valor. Começa com a primeira.", { muda: { m: 0 } });
        passo(3, "A posição 0 já foi vista. O i começa em 1.", { muda: { i: 1 }, teste: true });
        passo(4, "8 é maior que 5? Sim.", { le: ["v[0]", "v[1]"], teste: true });
        passo(5, "O maior até agora está na posição 1.", { muda: { m: 1 } });
        passo(3, "Próxima posição.", { muda: { i: 2 }, teste: true });
        passo(4, "2 é maior que 8? Não. O m fica como está.", { le: ["v[1]", "v[2]"], teste: false });
        passo(3, "Próxima posição.", { muda: { i: 3 }, teste: true });
        passo(4, "9 é maior que 8? Sim.", { le: ["v[1]", "v[3]"], teste: true });
        passo(5, "Agora é a posição 3.", { muda: { m: 3 } });
        passo(3, "Acabaram as posições.", { muda: { i: 4 }, teste: false });
        passo(8, "Com a posição, dá para achar o valor. Só com o valor, não se sabe a posição.", { muda: { i: NADA }, le: ["v[3]"], tela: "9\n" });
      },
    },
    fora: {
      titulo: "Erro: passar do fim",
      codigo: ["int v[3] = {5, 8, 2};", "for (int i = 0; i <= 3; i++) {", '  printf("%d\\n", v[i]);', "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "Três caixas: 0, 1 e 2.", { cria: { v: [5, 8, 2] } });
        [5, 8, 2].forEach((valor, i) => {
          passo(2, ["Repare no sinal: `i <= 3`.", "1 é até 3? Sim.", "2 é até 3? Sim."][i], { muda: { i }, teste: true });
          passo(3, ["Mostra a primeira.", "Mostra a segunda.", "Mostra a terceira, que é a última."][i], { le: [`v[${i}]`], tela: `${valor}\n` });
        });
        passo(2, "3 é até 3? Sim, e o laço entra de novo.", { muda: { i: 3 }, teste: true });
        passo(3, "O C não confere a posição. Pode mostrar um número qualquer, parar o programa ou parecer certo. Use `i < 3`.", { falha: "a posição 3 não existe", errada: "v[3]" });
      },
    },
    procurar: {
      titulo: "Procurar um valor",
      codigo: ["int v[4] = {7, 3, 9, 4};", "int onde = -1;", "for (int i = 0; i < 4; i++) {", "  if (v[i] == 9) {", "    onde = i;", "    break;", "  }", "}"],
      variaveis: ["onde", "i"],
      rodar(passo) {
        passo(1, "Em que posição está o 9?", { cria: { v: [7, 3, 9, 4] } });
        passo(2, "Começa com −1, que nunca é uma posição. Se ficar assim, é porque não achou.", { muda: { onde: -1 } });
        passo(3, "Desde o começo.", { muda: { i: 0 }, teste: true });
        passo(4, "7 é igual a 9? Não.", { le: ["v[0]"], teste: false });
        passo(3, "Próxima.", { muda: { i: 1 }, teste: true });
        passo(4, "3 é igual a 9? Não.", { le: ["v[1]"], teste: false });
        passo(3, "Próxima.", { muda: { i: 2 }, teste: true });
        passo(4, "9 é igual a 9? Sim.", { le: ["v[2]"], teste: true });
        passo(5, "Guarda a posição.", { muda: { onde: 2 } });
        passo(6, "Já achou: o break sai do laço, e o 4 nem é olhado.");
      },
    },
    contar: {
      titulo: "Uma caixa para cada contador",
      codigo: ["int face[3] = {1, 3, 1};", "int vezes[4] = {0};", "for (int i = 0; i < 3; i++) {", "  int f = face[i];", "  vezes[f] = vezes[f] + 1;", "}"],
      variaveis: ["i", "f"],
      rodar(passo) {
        passo(1, "Um dado de 3 faces foi jogado três vezes. Quantas vezes saiu cada face?", { cria: { face: [1, 3, 1] } });
        passo(2, "Um contador para cada face. Com menos valores do que caixas, o resto vira zero. A caixa 0 vai sobrar.", { cria: { vezes: [0, 0, 0, 0] } });
        const vezes = [0, 0, 0, 0];
        [1, 3, 1].forEach((f, i) => {
          passo(3, ["Primeira jogada.", "Segunda jogada.", "Terceira jogada."][i], { muda: { i, f: NADA }, teste: true });
          passo(4, `Saiu a face ${f}.`, { muda: { f }, le: [`face[${i}]`] });
          vezes[f]++;
          passo(5, ["A face é a posição do contador: soma 1 na caixa 1. Nenhum if foi preciso.", "Agora, na caixa 3.", "De novo na caixa 1, que vai para 2."][i], { poe: { [`vezes[${f}]`]: vezes[f] } });
        });
        passo(3, "Fim: a face 1 saiu duas vezes, a 2, nenhuma, e a 3, uma.", { muda: { i: 3, f: NADA }, teste: false });
      },
    },
    funcao: {
      titulo: "A função muda o vetor",
      codigo: ["void dobrar(int x[], int n) {", "  for (int i = 0; i < n; i++) {", "    x[i] = 2 * x[i];", "  }", "}", "int main(void) {", "  int v[2] = {5, 8};", "  dobrar(v, 2);", '  printf("%d\\n", v[0]);', "}"],
      variaveis: ["dobrar.n", "dobrar.i"],
      rodar(passo) {
        passo(7, "Duas caixas.", { cria: { v: [5, 8] } });
        passo(8, "Chama dobrar. O vetor vai sem colchetes, e o tamanho vai junto.");
        passo(1, "O n é uma cópia do 2. O x não é cópia: é outro nome para as caixas de v.", { muda: { "dobrar.n": 2 } });
        passo(2, "Percorre as posições.", { muda: { "dobrar.i": 0 }, teste: true });
        passo(3, "Muda `x[0]`, que é a mesma caixa que `v[0]`.", { poe: { "v[0]": 10 } });
        passo(2, "Próxima.", { muda: { "dobrar.i": 1 }, teste: true });
        passo(3, "E a segunda.", { poe: { "v[1]": 16 } });
        passo(2, "Acabou.", { muda: { "dobrar.i": 2 }, teste: false });
        passo(8, "O n e o i sumiram. As caixas de v ficaram mudadas.", { muda: { "dobrar.n": NADA, "dobrar.i": NADA }, volta: true });
        passo(9, "No capítulo 2, a função mudava só a cópia. Com vetor, ela muda o original.", { le: ["v[0]"], tela: "10\n" });
      },
    },
    inverter: {
      titulo: "Inverter trocando as pontas",
      codigo: ["int v[4] = {1, 2, 3, 4};", "for (int i = 0; i < 2; i++) {", "  int g = v[i];", "  v[i] = v[3 - i];", "  v[3 - i] = g;", "}"],
      variaveis: ["i", "g"],
      rodar(passo) {
        passo(1, "A ideia é ficar com 4, 3, 2, 1, sem criar outro vetor.", { cria: { v: [1, 2, 3, 4] } });
        passo(2, "São 4 caixas, e só 2 trocas: cada troca arruma duas.", { muda: { i: 0 }, teste: true });
        passo(3, "Guarda o 1 antes de apagar, como na troca do capítulo 1.", { muda: { g: 1 }, le: ["v[0]"] });
        passo(4, "A posição do outro lado é 3 menos i: com i igual a 0, é a 3.", { poe: { "v[0]": 4 }, le: ["v[3]"] });
        passo(5, "O 1 vai para o fim.", { poe: { "v[3]": 1 } });
        passo(2, "Agora as de dentro.", { muda: { i: 1, g: NADA }, teste: true });
        passo(3, "Guarda o 2.", { muda: { g: 2 }, le: ["v[1]"] });
        passo(4, "Do outro lado está a posição 2.", { poe: { "v[1]": 3 }, le: ["v[2]"] });
        passo(5, "Pronto.", { poe: { "v[2]": 2 } });
        passo(2, "Se fosse até 4, trocaria tudo de volta.", { muda: { i: 2, g: NADA }, teste: false });
      },
    },
    empurrar: {
      titulo: "Erro: apagar antes de copiar",
      codigo: ["int v[4] = {5, 8, 2, 0};", "for (int i = 0; i < 3; i++) {", "  v[i + 1] = v[i];", "}"],
      variaveis: ["i"],
      rodar(passo) {
        passo(1, "A ideia é empurrar o 5, o 8 e o 2 uma casa para a direita, para abrir lugar no começo.", { cria: { v: [5, 8, 2, 0] } });
        passo(2, "Do começo para o fim.", { muda: { i: 0 }, teste: true });
        passo(3, "O 5 foi para a posição 1. O 8, que estava ali, sumiu.", { poe: { "v[1]": 5 }, le: ["v[0]"] });
        passo(2, "Próxima.", { muda: { i: 1 }, teste: true });
        passo(3, "Copia o 5 de novo, e apaga o 2.", { poe: { "v[2]": 5 }, le: ["v[1]"] });
        passo(2, "Próxima.", { muda: { i: 2 }, teste: true });
        passo(3, "E de novo.", { poe: { "v[3]": 5 }, le: ["v[2]"] });
        passo(2, "Comece pelo fim, onde há lugar livre: `int i = 2; i >= 0; i--`.", { muda: { i: 3 }, teste: false, falha: "aqui devia estar o 8, e só sobrou o 5", errada: "v[2]" });
      },
    },
  };

  const texto = (valor) => (typeof valor === "number" ? String(valor).replace("-", "−") : valor);
  // De { v: [5, 8] } para [["v[0]", 5], ["v[1]", 8]], e de { p: { x: 1 } } para [["p.x", 1]].
  function achatar(nome, valor) {
    if (Array.isArray(valor)) return valor.flatMap((x, i) => achatar(`${nome}[${i}]`, x));
    if (valor !== null && typeof valor === "object") return Object.entries(valor).flatMap(([k, x]) => achatar(`${nome}.${k}`, x));
    return [[nome, valor]];
  }

  // Em que função está cada linha do código. Uma cena sem funções fica toda no main.
  function donos(codigo) {
    let dono = "main";
    return codigo.map((linha) => (dono = linha.match(/^\w+ (\w+)\(.*\) \{$/)?.[1] ?? dono));
  }

  function rodar(qual) {
    const { titulo, codigo, variaveis = [], teclas = [], rodar: acao } = CENAS[qual];
    const dono = donos(codigo);
    const fotos = [];
    const formas = {}; // o desenho de cada vetor, matriz ou estrutura
    let guardado = {}; // "v[0]" -> valor
    let valores = variaveis.map(() => NADA);
    let mesa = [];
    let tela = "";

    // O que vai na página: caixas em fila, ou uma tabela com linhas e colunas.
    function desenho(nome, estado) {
      const forma = formas[nome];
      const casa = (onde) => ({ valor: texto(guardado[onde] ?? "?"), estado: estado(onde) });
      if (!Array.isArray(forma)) {
        // Uma estrutura dentro de outra vira colunas como "saida.hora".
        const colunas = achatar("", forma).map(([onde]) => onde.slice(1));
        return { nome, colunas, linhas: [{ rotulo: null, casas: colunas.map((k) => casa(`${nome}.${k}`)) }] };
      }
      if (typeof forma[0] !== "object") {
        const casas = forma.map((_, i) => ({ indice: i, ...casa(`${nome}[${i}]`) }));
        // Uma posição que não existe só aparece no passo em que o programa a usa.
        if (estado(`${nome}[${forma.length}]`)) casas.push({ indice: forma.length, valor: "fora", estado: "errado" });
        return { nome, casas };
      }
      const colunas = Object.keys(forma[0]);
      const campo = (k) => (Array.isArray(forma[0]) ? `[${k}]` : `.${k}`);
      return { nome, colunas, linhas: forma.map((_, i) => ({ rotulo: String(i), casas: colunas.map((k) => casa(`${nome}[${i}]${campo(k)}`)) })) };
    }

    acao((linha, narra, { muda = {}, cria = {}, poe = {}, le = [], teste = null, volta = false, tela: escreve = "", usadas = [], agora = [], falha = null, errada = null, some = [] } = {}) => {
      for (const nome of Object.keys(muda)) if (!variaveis.includes(nome)) throw new Error(`${qual}: não há ${nome}`);
      Object.assign(formas, cria);
      const criadas = Object.entries(cria).flatMap(([nome, valor]) => achatar(nome, valor));
      for (const onde of [...Object.keys(poe), ...le]) if (!(onde in guardado)) throw new Error(`${qual}: não há ${onde}`);
      for (const nome of some) delete formas[nome];
      guardado = { ...guardado, ...Object.fromEntries(criadas), ...poe };
      const novas = new Set([...criadas.map(([onde]) => onde), ...Object.keys(poe)]);
      const estado = (onde) => (onde === errada ? "errado" : novas.has(onde) ? "novo" : le.includes(onde) ? "lido" : "");
      valores = variaveis.map((nome, i) => (nome in muda ? texto(muda[nome]) : valores[i]));
      mesa = [...mesa, { linha, volta, valores, teste, novas: variaveis.map((nome, i) => nome in muda && valores[i] !== NADA), erradas: variaveis.map((nome) => nome === errada) }];
      tela += escreve;
      const tecla = (i) => (agora.includes(i) ? "atual" : usadas.includes(i) ? "marcado" : "");
      fotos.push({
        linha, texto: narra, falha, mesa, tela, funcao: dono[linha - 1], telaErrada: errada === "tela",
        memoria: Object.keys(formas).map((nome) => desenho(nome, estado)),
        criou: criadas.length > 0,
        poe: Object.keys(poe), le,
        teclas: teclas.map((valor, i) => ({ valor, estado: tecla(i) })),
      });
    });
    return {
      titulo, codigo, variaveis, funcoes: new Set(dono).size, fotos,
      temTela: tela !== "", temTeclas: teclas.length > 0, temTeste: mesa.some((m) => m.teste !== null), temMemoria: fotos.some((f) => f.memoria.length > 0),
    };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
