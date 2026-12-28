// Roda os programas linha a linha e monta o teste de mesa, com as variáveis de cada função.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, muda, extra). A linha conta a partir de 1, como na tela.
  // muda: { "funcao.variavel": valor }. extra: { acaba, tela, falha, errada }.
  // Entre crases, no texto: um trecho de código.
  // acaba: a função que terminou, e cujas variáveis deixam de existir.
  const CENAS = {
    chamar: {
      titulo: "Chamar uma função",
      codigo: ["int dobro(int n) {", "  return 2 * n;", "}", "int main(void) {", "  int a = 5;", "  int b = dobro(a);", '  printf("%d\\n", b);', "}"],
      variaveis: { main: ["a", "b"], dobro: ["n"] },
      rodar(passo) {
        passo(5, "O programa começa em main, e não na primeira linha do arquivo.", { "main.a": 5 });
        passo(6, "Antes de criar b, precisa da resposta de dobro. O main espera nesta linha.");
        passo(1, "dobro começa. O n nasce com uma cópia do valor de a.", { "dobro.n": 5 });
        passo(2, "Calcula 2 vezes 5 e devolve 10. O return termina a função.");
        passo(6, "De volta ao main. O 10 entra no lugar de dobro(a) e vai para b. O n deixou de existir.", { "main.b": 10 }, { acaba: "dobro" });
        passo(7, "Mostra o valor de b.", {}, { tela: "10\n" });
      },
    },
    duasVezes: {
      titulo: "Escrever uma vez, usar duas",
      codigo: ["int dobro(int n) {", "  return 2 * n;", "}", "int main(void) {", "  int a = dobro(3);", "  int b = dobro(a + 1);", "}"],
      variaveis: { main: ["a", "b"], dobro: ["n"] },
      rodar(passo) {
        passo(5, "A primeira chamada. O valor pode ser um número escrito direto.");
        passo(1, "O n nasce com 3.", { "dobro.n": 3 });
        passo(2, "Devolve 6.");
        passo(5, "O 6 vai para a, e o n some.", { "main.a": 6 }, { acaba: "dobro" });
        passo(6, "A segunda chamada. Primeiro faz a conta entre parênteses: 6 + 1 é 7.");
        passo(1, "Nasce outro n, agora com 7. Ele não lembra do 3.", { "dobro.n": 7 });
        passo(2, "Devolve 14.");
        passo(6, "O 14 vai para b.", { "main.b": 14 }, { acaba: "dobro" });
      },
    },
    semGuardar: {
      titulo: "Erro: não guardar a resposta",
      codigo: ["int dobro(int n) {", "  return 2 * n;", "}", "int main(void) {", "  int a = 5;", "  dobro(a);", '  printf("%d\\n", a);', "}"],
      variaveis: { main: ["a"], dobro: ["n"] },
      rodar(passo) {
        passo(5, "A ideia era deixar a com 10.", { "main.a": 5 });
        passo(6, "Chama dobro, mas não há = nesta linha.");
        passo(1, "O n nasce com 5.", { "dobro.n": 5 });
        passo(2, "Devolve 10 para a linha 6.");
        passo(6, "O 10 chegou, e ninguém guardou. Ele se perde. Faltou escrever `a = dobro(a);`.", {}, { acaba: "dobro" });
        passo(7, "O a nunca mudou.", {}, { tela: "5\n", falha: "a tela mostra 5, e a ideia era 10", errada: "main.a" });
      },
    },
    copia: {
      titulo: "Erro: mudar só a cópia",
      codigo: ["void dobrar(int n) {", "  n = 2 * n;", "}", "int main(void) {", "  int a = 5;", "  dobrar(a);", '  printf("%d\\n", a);', "}"],
      variaveis: { main: ["a"], dobrar: ["n"] },
      rodar(passo) {
        passo(5, "Agora a função se chama dobrar, e a palavra void diz que ela não devolve nada.", { "main.a": 5 });
        passo(6, "Chama dobrar com o valor de a.");
        passo(1, "O n é outra caixa, com uma cópia do 5.", { "dobrar.n": 5 });
        passo(2, "O n virou 10. Olhe a coluna do a: continua 5.", { "dobrar.n": 10 });
        passo(6, "A função acabou, e o n some com o 10 dentro.", {}, { acaba: "dobrar" });
        passo(7, "Quem precisa da resposta deve recebê-la por return.", {}, { tela: "5\n", falha: "a função mudou a cópia, e não o a", errada: "main.a" });
      },
    },
    mesmoNome: {
      titulo: "O mesmo nome, duas caixas",
      codigo: ["int proximo(int x) {", "  x = x + 1;", "  return x;", "}", "int main(void) {", "  int x = 7;", "  int y = proximo(x);", "}"],
      variaveis: { main: ["x", "y"], proximo: ["x"] },
      rodar(passo) {
        passo(6, "O main tem uma variável chamada x.", { "main.x": 7 });
        passo(7, "Chama proximo com o valor 7.");
        passo(1, "proximo também tem um x. É outra caixa: cada função só enxerga as suas.", { "proximo.x": 7 });
        passo(2, "Muda o x de proximo. O x de main fica com 7.", { "proximo.x": 8 });
        passo(3, "Devolve 8.");
        passo(7, "O 8 vai para y. O x de main nunca mudou.", { "main.y": 8 }, { acaba: "proximo" });
      },
    },
    soMostra: {
      titulo: "Uma função que só mostra",
      codigo: ["void item(int n, int preco) {", '  printf("%d\\n", n * preco);', "}", "int main(void) {", "  item(2, 5);", "  item(3, 4);", "}"],
      variaveis: { main: [], item: ["n", "preco"] },
      rodar(passo) {
        passo(5, "Uma função void é chamada sozinha na linha: não há resposta para guardar.");
        passo(1, "São dois valores, entregues na ordem: n recebe 2, e preco recebe 5.", { "item.n": 2, "item.preco": 5 });
        passo(2, "Mostra 2 vezes 5.", {}, { tela: "10\n" });
        passo(5, "Sem return: a função termina na chave que fecha.", {}, { acaba: "item" });
        passo(6, "Chama de novo, com outros valores.");
        passo(1, "Nascem outro n e outro preco.", { "item.n": 3, "item.preco": 4 });
        passo(2, "Mostra 3 vezes 4.", {}, { tela: "12\n" });
        passo(6, "Fim. O cálculo foi escrito uma vez e usado duas.", {}, { acaba: "item" });
      },
    },
    ordem: {
      titulo: "Erro: valores fora de ordem",
      codigo: ["int troco(int deu, int preco) {", "  return deu - preco;", "}", "int main(void) {", "  int t = troco(30, 50);", '  printf("%d\\n", t);', "}"],
      variaveis: { main: ["t"], troco: ["deu", "preco"] },
      rodar(passo) {
        passo(5, "O preço é 30, e a pessoa pagou com 50. O troco deveria ser 20.");
        passo(1, "Vale a ordem, e não a intenção: o primeiro valor vai para deu, e o segundo, para preco.", { "troco.deu": 30, "troco.preco": 50 });
        passo(2, "30 menos 50 é −20.");
        passo(5, "O compilador não avisa: são dois inteiros, como a função pede.", { "main.t": -20 }, { acaba: "troco" });
        passo(6, "O certo é `troco(50, 30)`. Bons nomes de parâmetro ajudam a conferir.", {}, { tela: "-20\n", falha: "o troco ficou negativo", errada: "main.t" });
      },
    },
    dentro: {
      titulo: "Uma função chama outra",
      codigo: ["int area(int larg, int alt) {", "  return larg * alt;", "}", "int custo(int larg, int alt) {", "  return 20 * area(larg, alt);", "}", "int main(void) {", "  int c = custo(3, 2);", "}"],
      variaveis: { main: ["c"], custo: ["larg", "alt"], area: ["larg", "alt"] },
      rodar(passo) {
        passo(8, "Quanto custa um piso de 3 por 2 metros, a 20 reais o metro quadrado?");
        passo(4, "custo começa, com larg = 3 e alt = 2.", { "custo.larg": 3, "custo.alt": 2 });
        passo(5, "Precisa da área. Agora custo espera, e main também.");
        passo(1, "area começa, com as próprias cópias.", { "area.larg": 3, "area.alt": 2 });
        passo(2, "Devolve 6 para quem chamou, que é custo.");
        passo(5, "20 vezes 6 é 120. custo devolve 120 para main.", {}, { acaba: "area" });
        passo(8, "O 120 vai para c. A última que começou foi a primeira que acabou.", { "main.c": 120 }, { acaba: "custo" });
      },
    },
  };

  // Em que função está cada linha do código.
  function donos(codigo) {
    let dono = "";
    return codigo.map((linha) => (dono = linha.match(/^\w+ (\w+)\(/)?.[1] ?? dono));
  }

  function rodar(qual) {
    const { titulo, codigo, variaveis, rodar: acao } = CENAS[qual];
    const nomes = Object.entries(variaveis).flatMap(([funcao, lista]) => lista.map((v) => `${funcao}.${v}`));
    const dono = donos(codigo);
    const fotos = [];
    let valores = nomes.map(() => NADA);
    let mesa = [];
    let tela = "";
    acao((linha, texto, muda = {}, { acaba = null, tela: escreve = "", falha = null, errada = null } = {}) => {
      for (const nome of [...Object.keys(muda), ...(errada ? [errada] : [])]) if (!nomes.includes(nome)) throw new Error(`${qual}: não há ${nome}`);
      if (acaba && !(acaba in variaveis)) throw new Error(`${qual}: não há ${acaba}`);
      valores = nomes.map((nome, i) => (nome in muda ? String(muda[nome]).replace("-", "−") : acaba && nome.startsWith(`${acaba}.`) ? NADA : valores[i]));
      mesa = [...mesa, { linha, volta: acaba !== null, valores, novas: nomes.map((nome) => nome in muda), erradas: nomes.map((nome) => nome === errada) }];
      tela += escreve;
      fotos.push({ linha, funcao: dono[linha - 1], texto, falha, mesa, tela });
    });
    return { titulo, codigo, variaveis, nomes, temTela: tela !== "", fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
