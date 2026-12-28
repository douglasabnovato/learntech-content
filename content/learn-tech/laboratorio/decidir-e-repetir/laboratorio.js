// Mostra decisões e repetições linha a linha, com o teste de mesa e a resposta de cada teste.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  // Cada cena recebe passo(linha, texto, muda, extra). A linha conta a partir de 1, como na tela.
  // muda: as variáveis que ganharam valor. extra: { teste, tela, usadas, agora, falha, errada }.
  // teste: a resposta da pergunta entre parênteses. errada: a variável com o erro, ou "tela".
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    seSenao: {
      titulo: "Escolher um de dois caminhos",
      codigo: ["int valor = 120;", "int total;", "if (valor >= 150) {", "  total = valor;", "} else {", "  total = valor + 18;", "}", 'printf("%d\\n", total);'],
      variaveis: ["valor", "total"],
      rodar(passo) {
        passo(1, "Uma compra de 120 reais. O frete custa 18, e é grátis a partir de 150.", { valor: 120 });
        passo(2, "Cria total sem valor. Os dois caminhos vão guardar algo nele.", { total: "?" });
        passo(3, "120 é maior ou igual a 150? Não. Então pula para o else.", {}, { teste: false });
        passo(6, "Só este caminho roda. A linha 4 foi pulada.", { total: 138 });
        passo(8, "Os dois caminhos se encontram aqui.", {}, { tela: "138\n" });
      },
    },
    faixas: {
      titulo: "Escolher entre vários",
      codigo: ["int carga = 35;", "if (carga < 20) {", '  printf("Baixa\\n");', "} else if (carga < 80) {", '  printf("Media\\n");', "} else {", '  printf("Cheia\\n");', "}"],
      variaveis: ["carga"],
      rodar(passo) {
        passo(1, "A bateria está com 35 por cento.", { carga: 35 });
        passo(2, "35 é menor que 20? Não. Vai para a próxima pergunta.", {}, { teste: false });
        passo(4, "Quem chega aqui já tem 20 ou mais. 35 é menor que 80? Sim.", {}, { teste: true });
        passo(5, "Achou o caminho. O resto é pulado, mesmo que também servisse.", {}, { tela: "Media\n" });
      },
    },
    umIgual: {
      titulo: "Erro: = no lugar de ==",
      codigo: ["int senha = 7;", "if (senha = 3) {", '  printf("Entrou\\n");', "}"],
      variaveis: ["senha"],
      rodar(passo) {
        passo(1, "A senha certa é 3, e a pessoa digitou 7. Não deveria entrar.", { senha: 7 });
        passo(2, "Um = só guarda: senha virou 3. O valor guardado é a resposta do teste, e tudo que não é zero vale sim.", { senha: 3 }, { teste: true });
        passo(3, "Para comparar são dois sinais: `senha == 3`. O compilador costuma avisar.", {}, { tela: "Entrou\n", falha: "a senha errada foi aceita", errada: "senha" });
      },
    },
    semBreak: {
      titulo: "Erro: esquecer o break",
      codigo: ["int cor = 1;", "switch (cor) {", "  case 1:", '    printf("Pare\\n");', "  case 2:", '    printf("Siga\\n");', "}"],
      variaveis: ["cor"],
      rodar(passo) {
        passo(1, "1 é vermelho, e 2 é verde.", { cor: 1 });
        passo(2, "O switch procura o caso igual ao valor de cor. É o case 1.");
        passo(4, "Certo até aqui. Falta um `break;` depois desta linha.", {}, { tela: "Pare\n" });
        passo(6, "Sem o break, o programa continua no caso de baixo. O case marca só a entrada.", {}, { tela: "Siga\n", falha: "o sinal vermelho mostrou Pare e Siga", errada: "tela" });
      },
    },
    enquanto: {
      titulo: "Repetir enquanto não chega",
      codigo: ["int total = 0, semanas = 0;", "while (total < 40) {", "  total = total + 15;", "  semanas = semanas + 1;", "}"],
      variaveis: ["total", "semanas"],
      rodar(passo) {
        passo(1, "Quantas semanas para juntar 40 reais, com 15 por semana?", { total: 0, semanas: 0 });
        for (let s = 1, total = 0; s <= 3; s++) {
          passo(2, `${total} é menor que 40? Sim. ${s === 1 ? "Entra no laço." : "Mais uma volta."}`, {}, { teste: true });
          total += 15;
          passo(3, "Soma 15 ao que já havia.", { total });
          passo(4, s === 1 ? "Conta uma semana. Na chave, volta para a linha 2." : "Conta a semana e volta para a linha 2.", { semanas: s });
        }
        passo(2, "45 é menor que 40? Não. O laço acaba: foram 3 semanas, e sobraram 5 reais.", {}, { teste: false });
      },
    },
    semFim: {
      titulo: "Erro: o laço sem fim",
      codigo: ["int n = 3;", "while (n > 0) {", '  printf("%d\\n", n);', "}"],
      variaveis: ["n"],
      semFim: true,
      rodar(passo) {
        passo(1, "A ideia é contar 3, 2, 1.", { n: 3 });
        passo(2, "3 é maior que 0? Sim.", {}, { teste: true });
        passo(3, "Mostra o 3.", {}, { tela: "3\n" });
        passo(2, "3 é maior que 0? Sim, de novo.", {}, { teste: true });
        passo(3, "Outro 3. Alguma linha do laço mexe no n?", {}, { tela: "3\n" });
        passo(2, "A resposta será sempre sim. Faltou `n = n - 1;` dentro do laço.", {}, { teste: true, falha: "n nunca muda, e o laço não acaba", errada: "n" });
      },
    },
    perguntar: {
      titulo: "Perguntar até a resposta servir",
      codigo: ["int n = 0;", "do {", '  scanf("%d", &n);', "} while (n < 1 || n > 5);"],
      variaveis: ["n"],
      teclas: ["9", "Enter", "4", "Enter"],
      rodar(passo) {
        passo(1, "Só servem números de 1 a 5. No do, o teste vem no fim: a pergunta é feita ao menos uma vez.", { n: 0 });
        passo(3, "A pessoa digitou 9.", { n: 9 }, { agora: [0] });
        passo(4, "O sinal || quer dizer ou. 9 é menor que 1, ou maior que 5? Sim: repete.", {}, { teste: true, usadas: [0] });
        passo(3, "Agora digitou 4.", { n: 4 }, { usadas: [0], agora: [1, 2] });
        passo(4, "4 é menor que 1? Não. É maior que 5? Não. O laço acaba.", {}, { teste: false, usadas: [0, 1, 2] });
      },
    },
    ateZero: {
      titulo: "Somar até digitar zero",
      codigo: ["int soma = 0, km = 0;", 'scanf("%d", &km);', "while (km != 0) {", "  soma = soma + km;", '  scanf("%d", &km);', "}"],
      variaveis: ["soma", "km"],
      teclas: ["3", "Enter", "5", "Enter", "0", "Enter"],
      rodar(passo) {
        passo(1, "Quantos dias a pessoa caminhou? Não se sabe. Ela digita 0 para terminar.", { soma: 0, km: 0 });
        passo(2, "A primeira leitura vem antes do laço, para o teste ter o que olhar.", { km: 3 }, { agora: [0] });
        passo(3, "O sinal != quer dizer diferente. 3 é diferente de 0? Sim.", {}, { teste: true, usadas: [0] });
        passo(4, "Guarda em soma o que já havia mais 3.", { soma: 3 }, { usadas: [0] });
        passo(5, "Lê o próximo antes de voltar.", { km: 5 }, { usadas: [0], agora: [1, 2] });
        passo(3, "5 é diferente de 0? Sim.", {}, { teste: true, usadas: [0, 1, 2] });
        passo(4, "3 mais 5.", { soma: 8 }, { usadas: [0, 1, 2] });
        passo(5, "Lê o 0.", { km: 0 }, { usadas: [0, 1, 2], agora: [3, 4] });
        passo(3, "0 é diferente de 0? Não. O zero só avisa o fim, e não entra na soma.", {}, { teste: false, usadas: [0, 1, 2, 3, 4] });
      },
    },
    para: {
      titulo: "Contar as voltas com for",
      codigo: ["int soma = 0;", "for (int i = 1; i <= 3; i++) {", "  soma = soma + i;", "}", 'printf("%d\\n", soma);'],
      variaveis: ["soma", "i"],
      rodar(passo) {
        passo(1, "Quanto é 1 + 2 + 3?", { soma: 0 });
        passo(2, "O for junta três partes. Na primeira vez: cria i com 1 e pergunta se 1 é até 3.", { i: 1 }, { teste: true });
        passo(3, "Soma o i.", { soma: 1 });
        passo(2, "Nas outras vezes: `i++` soma 1 ao i, e depois vem a pergunta.", { i: 2 }, { teste: true });
        passo(3, "1 mais 2.", { soma: 3 });
        passo(2, "O i vai para 3. 3 é menor ou igual a 3? Sim.", { i: 3 }, { teste: true });
        passo(3, "3 mais 3.", { soma: 6 });
        passo(2, "O i vai para 4, e a resposta é não. O i passa do limite antes de o laço parar.", { i: 4 }, { teste: false });
        passo(5, "O i só existia dentro do for.", { i: NADA }, { tela: "6\n" });
      },
    },
    umaAMais: {
      titulo: "Erro: uma volta a mais",
      codigo: ["int n = 3;", "for (int i = 0; i <= n; i++) {", '  printf("*");', "}"],
      variaveis: ["n", "i"],
      rodar(passo) {
        passo(1, "A ideia é mostrar 3 asteriscos.", { n: 3 });
        for (let i = 0; i <= 3; i++) {
          passo(2, ["Começa do 0. 0 é até 3? Sim.", "1 é até 3? Sim.", "2 é até 3? Sim.", "3 é até 3? Sim. Já saíram 3 asteriscos, e ele entra de novo."][i], { i }, { teste: true });
          passo(3, "Mostra um asterisco, sem pular linha.", {}, { tela: "*" });
        }
        passo(2, "De 0 a 3 são quatro valores. Para dar 3 voltas a partir do 0, use `i < n`.", { i: 4 }, { teste: false, falha: "saíram 4 asteriscos, e o pedido era 3", errada: "tela" });
      },
    },
    escada: {
      titulo: "Um laço dentro do outro",
      codigo: ["for (int a = 1; a <= 2; a++) {", "  for (int c = 0; c < a; c++) {", '    printf("*");', "  }", '  printf("\\n");', "}"],
      variaveis: ["a", "c"],
      rodar(passo) {
        passo(1, "Uma escada de 2 andares. O a diz o andar. 1 é até 2? Sim.", { a: 1 }, { teste: true });
        passo(2, "O laço de dentro mostra tantos asteriscos quanto o número do andar.", { c: 0 }, { teste: true });
        passo(3, "Um asterisco.", {}, { tela: "*" });
        passo(2, "1 é menor que 1? Não. O laço de dentro acaba.", { c: 1 }, { teste: false });
        passo(5, "Só agora pula de linha. O andar 1 está pronto.", { c: NADA }, { tela: "\n" });
        passo(1, "Segunda volta do laço de fora.", { a: 2 }, { teste: true });
        passo(2, "O de dentro recomeça do zero.", { c: 0 }, { teste: true });
        passo(3, "Primeiro asterisco do andar 2.", {}, { tela: "*" });
        passo(2, "1 é menor que 2? Sim.", { c: 1 }, { teste: true });
        passo(3, "Segundo asterisco.", {}, { tela: "*" });
        passo(2, "2 é menor que 2? Não.", { c: 2 }, { teste: false });
        passo(5, "Pula de linha.", { c: NADA }, { tela: "\n" });
        passo(1, "3 é até 2? Não. Fim dos dois laços.", { a: 3 }, { teste: false });
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, variaveis, teclas = [], semFim = false, rodar: acao } = CENAS[qual];
    const fotos = [];
    let valores = variaveis.map(() => NADA);
    let mesa = [];
    let tela = "";
    acao((linha, texto, muda = {}, { teste = null, tela: escreve = "", usadas = [], agora = [], falha = null, errada = null } = {}) => {
      for (const nome of [...Object.keys(muda), ...(errada && errada !== "tela" ? [errada] : [])]) if (!variaveis.includes(nome)) throw new Error(`${qual}: não há ${nome}`);
      valores = variaveis.map((nome, i) => (nome in muda ? String(muda[nome]) : valores[i]));
      mesa = [...mesa, { linha, valores, teste, novas: variaveis.map((nome, i) => nome in muda && valores[i] !== NADA), erradas: variaveis.map((nome) => nome === errada) }];
      tela += escreve;
      const estado = (i) => (agora.includes(i) ? "atual" : usadas.includes(i) ? "marcado" : "");
      fotos.push({ linha, texto, falha, telaErrada: errada === "tela", mesa, tela, teclas: teclas.map((valor, i) => ({ valor, estado: estado(i) })) });
    });
    return { titulo, codigo, variaveis, semFim, temTela: tela !== "", temTeclas: teclas.length > 0, temTeste: mesa.some((m) => m.teste !== null), fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
