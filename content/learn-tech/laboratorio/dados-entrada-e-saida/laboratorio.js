// Roda os programas linha a linha e monta o teste de mesa.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável ainda não existe
  const LIXO = "?"; // existe, mas ninguém guardou nada nela

  // Cada cena recebe passo(linha, texto, muda, extra). A linha conta a partir de 1, como na tela.
  // muda: as variáveis que ganharam valor. extra: { tela, nota, usadas, agora, falha, errada }.
  // Entre crases, no texto: um trecho de código. nota: um aviso embaixo da tela.
  const CENAS = {
    ola: {
      titulo: "O primeiro programa",
      codigo: ["#include <stdio.h>", "", "int main(void) {", '  printf("Ola, turma!\\n");', "  return 0;", "}"],
      variaveis: [],
      rodar(passo) {
        passo(1, "Traz as ferramentas de ler o teclado e escrever na tela. O printf vem daqui.");
        passo(3, "Todo programa em C começa em main. As chaves marcam o começo e o fim dele.");
        passo(4, "Escreve o texto entre aspas. O \\n não aparece: ele pula para a linha de baixo.", {}, { tela: "Ola, turma!\n" });
        passo(5, "Termina e avisa que deu tudo certo. O 0 quer dizer: nenhum problema.");
      },
    },
    trocar: {
      titulo: "Trocar dois valores",
      codigo: ["int a = 3, b = 8;", "int guarda = a;", "a = b;", "b = guarda;"],
      variaveis: ["a", "b", "guarda"],
      rodar(passo) {
        passo(1, "Cria duas variáveis. Cada uma é uma caixa com nome, e guarda um valor por vez. A caixa guarda ainda não existe: por isso o traço.", { a: 3, b: 8 });
        passo(2, "Copia o valor de a para guarda. O a continua com 3.", { guarda: 3 });
        passo(3, "a recebe o valor de b. O 3 que estava em a some, mas há uma cópia dele.", { a: 8 });
        passo(4, "b recebe a cópia. Agora os dois trocaram.", { b: 3 });
      },
    },
    trocaErrada: {
      titulo: "Erro: trocar sem guardar",
      codigo: ["int a = 3, b = 8;", "a = b;", "b = a;"],
      variaveis: ["a", "b"],
      rodar(passo) {
        passo(1, "Os mesmos valores, sem a terceira variável.", { a: 3, b: 8 });
        passo(2, "a recebe 8. O 3 foi apagado, e ninguém guardou uma cópia.", { a: 8 });
        passo(3, "b recebe o valor de a, que agora é 8. As linhas rodam uma por vez, de cima para baixo.", { b: 8 }, { falha: "os dois ficaram com 8, e o 3 se perdeu", errada: ["b"] });
      },
    },
    mediaErrada: {
      titulo: "Erro: a média sem a metade",
      codigo: ["int a = 7, b = 8;", "double media = (a + b) / 2;", 'printf("%.1f\\n", media);'],
      variaveis: ["a", "b", "media"],
      rodar(passo) {
        passo(1, "Duas notas inteiras. A média certa é 7.5. Em C, a parte decimal vem depois de um ponto.", { a: 7, b: 8 });
        passo(2, "7 + 8 dá 15. O 15 e o 2 são inteiros, e a divisão entre inteiros joga fora a parte decimal: dá 7. Só depois o 7 vai para media.", { media: "7.0" });
        passo(3, "O %.1f mostra uma casa decimal, mas o meio ponto já se perdeu na linha 2.", {}, { tela: "7.0\n", falha: "a tela mostra 7.0, e a média é 7.5", errada: ["media"] });
      },
    },
    mediaCerta: {
      titulo: "A média com a metade",
      codigo: ["int a = 7, b = 8;", "double media = (a + b) / 2.0;", 'printf("%.1f\\n", media);'],
      variaveis: ["a", "b", "media"],
      rodar(passo) {
        passo(1, "As mesmas notas. Só a linha 2 muda: 2.0 no lugar de 2.", { a: 7, b: 8 });
        passo(2, "Agora um dos lados é real. A conta é feita com reais: 15 dividido por 2.0 dá 7.5.", { media: "7.5" });
        passo(3, "A tela mostra a média certa.", {}, { tela: "7.5\n" });
      },
    },
    caixas: {
      titulo: "Separar em caixas: / e %",
      codigo: ["int resto = 75;", "int c30 = resto / 30;", "resto = resto % 30;", "int c12 = resto / 12;", "resto = resto % 12;"],
      variaveis: ["resto", "c30", "c12"],
      rodar(passo) {
        passo(1, "Quantas caixas de 30 e de 12 enchem com 75 ovos?", { resto: 75 });
        passo(2, "Entre inteiros, / diz quantas vezes cabe: o 30 cabe 2 vezes no 75.", { c30: 2 });
        passo(3, "O % dá o que sobra dessa divisão: 75 menos 60 é 15.", { resto: 15 });
        passo(4, "O 12 cabe 1 vez no 15.", { c12: 1 });
        passo(5, "Sobram 3 ovos. Confira: 30 + 30 + 12 + 3 é 75.", { resto: 3 });
      },
    },
    conta: {
      titulo: "Mostrar não muda o valor",
      codigo: ["double total = 100;", "int pessoas = 3;", "double cada = total / pessoas;", 'printf("%.2f\\n", cada);'],
      variaveis: ["total", "pessoas", "cada"],
      rodar(passo) {
        passo(1, "Uma conta de 100 reais. O double guarda números com parte decimal.", { total: "100.0" });
        passo(2, "Três pessoas. Para contar gente, um inteiro basta.", { pessoas: 3 });
        passo(3, "A divisão não termina: 33.333 e assim por diante. O double guarda muitas casas, mas não todas.", { cada: "33.333…" });
        passo(4, "A tela mostra 2 casas. A variável não mudou. Três vezes 33.33 é 99.99: falta 1 centavo.", {}, { tela: "33.33\n" });
      },
    },
    lixo: {
      titulo: "Erro: usar antes de guardar",
      codigo: ["int soma;", "int x = 5;", "soma = soma + x;", 'printf("%d\\n", soma);'],
      variaveis: ["soma", "x"],
      rodar(passo) {
        passo(1, "Cria soma, mas não guarda nada nela. O C não põe zero sozinho: o valor é desconhecido.", { soma: LIXO });
        passo(2, "x começa com 5.", { x: 5 });
        passo(3, "A conta usa o valor desconhecido. Desconhecido mais 5 continua desconhecido.", { soma: LIXO });
        passo(4, "Pode aparecer qualquer número, até o 5 que você esperava. O certo é `int soma = 0;`", {}, { tela: "21845\n", nota: "Um número qualquer: muda a cada vez.", falha: "soma foi usada sem ter um valor", errada: ["soma"] });
      },
    },
    ler: {
      titulo: "Ler do teclado",
      codigo: ["int dias = 0, horas = 0;", 'scanf("%d", &dias);', 'scanf("%d", &horas);', 'printf("%d\\n", dias * horas);'],
      variaveis: ["dias", "horas"],
      teclas: ["4", "Enter", "6", "Enter"],
      rodar(passo) {
        passo(1, "Quantas horas de estudo na semana? São 4 dias, com 6 horas em cada um.", { dias: 0, horas: 0 });
        passo(2, "Lê um inteiro. O & diz onde guardar: no lugar de dias. A leitura para no Enter, que fica esperando.", { dias: 4 }, { agora: [0] });
        passo(3, "O %d pula o Enter que sobrou e lê o 6.", { horas: 6 }, { usadas: [0], agora: [1, 2] });
        passo(4, "Mostra a conta: 4 vezes 6. O printf aceita uma conta no lugar da variável.", {}, { usadas: [0, 1, 2], tela: "24\n" });
      },
    },
    sobra: {
      titulo: "Erro: ler o Enter que sobrou",
      codigo: ["int sala = 0;", "char turma = 'x';", 'scanf("%d", &sala);', 'scanf("%c", &turma);'],
      variaveis: ["sala", "turma"],
      teclas: ["1", "2", "Enter", "B", "Enter"],
      rodar(passo) {
        passo(1, "A pessoa digita a sala, 12, e depois a turma, B.", { sala: 0 });
        passo(2, "O char guarda um caractere só, entre aspas simples.", { turma: "'x'" });
        passo(3, "Lê o 1 e o 2, e para no Enter. O Enter continua na fila.", { sala: 12 }, { agora: [0, 1] });
        passo(4, 'O %c não pula nada: o Enter também é um caractere. Com um espaço antes, `" %c"`, ele pularia e leria o B.', { turma: "Enter" }, { usadas: [0, 1], agora: [2], falha: "turma guardou o Enter, e não o B", errada: ["turma"] });
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, variaveis, teclas = [], rodar: acao } = CENAS[qual];
    const fotos = [];
    let valores = variaveis.map(() => NADA);
    let mesa = [];
    let tela = "";
    acao((linha, texto, muda = {}, { tela: escreve = "", nota = null, usadas = [], agora = [], falha = null, errada = [] } = {}) => {
      for (const nome of [...Object.keys(muda), ...errada]) if (!variaveis.includes(nome)) throw new Error(`${qual}: não há ${nome}`);
      valores = variaveis.map((nome, i) => (nome in muda ? String(muda[nome]) : valores[i]));
      mesa = [...mesa, { linha, valores, novas: variaveis.map((nome) => nome in muda), erradas: variaveis.map((nome) => errada.includes(nome)) }];
      tela += escreve;
      const estado = (i) => (agora.includes(i) ? "atual" : usadas.includes(i) ? "marcado" : "");
      fotos.push({ linha, texto, falha, mesa, tela, nota, teclas: teclas.map((valor, i) => ({ valor, estado: estado(i) })) });
    });
    return { titulo, codigo, variaveis, temTela: tela !== "", temTeclas: teclas.length > 0, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
