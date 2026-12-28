// Mostra uma estrutura como uma ficha: uma coluna para cada campo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Laboratorio = (() => {
  const NADA = "–"; // a variável não existe agora

  const HORA = ["typedef struct {", "  int hora, minuto;", "} Hora;"];
  const DATA = ["typedef struct {", "  int dia, mes;", "} Data;"];

  // Cada cena recebe passo(linha, texto, extra). A linha conta a partir de 1, como na tela.
  // extra: cria (uma ficha nova), poe (campos que mudaram), le (campos lidos), muda (variáveis simples),
  // some (fichas que deixaram de existir), teste, volta, tela, falha e errada (o campo, a variável ou "tela" com o erro).
  // Entre crases, no texto: um trecho de código.
  const CENAS = {
    criar: {
      titulo: "Criar e usar uma ficha",
      codigo: [...HORA, "Hora a = {8, 30};", 'printf("%d\\n", a.hora);', "a.minuto = 45;", 'printf("%d\\n", a.minuto);'],
      rodar(passo) {
        passo(4, "O `typedef struct` descreve uma estrutura, que aqui chamamos de ficha. A variável nasce nesta linha.", { cria: { a: { hora: 8, minuto: 30 } } });
        passo(5, "O nome da variável, um ponto e o nome do campo.", { le: ["a.hora"], tela: "8\n" });
        passo(6, "Muda um campo. O outro fica como estava.", { poe: { "a.minuto": 45 } });
        passo(7, "Cada campo é usado como uma variável qualquer.", { le: ["a.minuto"], tela: "45\n" });
      },
    },
    ordem: {
      titulo: "Erro: valores na ordem errada",
      codigo: [...DATA, "// 25 de dezembro:", "Data d = {12, 25};", 'printf("%d/%d", d.dia, d.mes);'],
      rodar(passo) {
        passo(5, "Os valores entram na ordem em que os campos foram escritos.", { cria: { d: { dia: 12, mes: 25 } } });
        passo(6, "O dia vem primeiro. O certo é `{25, 12}`. São dois `int`: o compilador não percebe a troca.", { le: ["d.dia", "d.mes"], tela: "12/25", falha: "não existe mês 25", errada: "d.mes" });
      },
    },
    copiar: {
      titulo: "Copiar a ficha inteira",
      codigo: [...HORA, "Hora a = {8, 30};", "Hora b = a;", "b.hora = 9;", 'printf("%d\\n", a.hora);'],
      rodar(passo) {
        passo(4, "Uma ficha.", { cria: { a: { hora: 8, minuto: 30 } } });
        passo(5, "O = copia todos os campos de uma vez. Com vetor, isso não era possível.", { cria: { b: { hora: 8, minuto: 30 } }, le: ["a.hora", "a.minuto"] });
        passo(6, "Muda só a cópia.", { poe: { "b.hora": 9 } });
        passo(7, "A primeira ficha continua com 8.", { le: ["a.hora"], tela: "8\n" });
      },
    },
    comparar: {
      titulo: "Comparar campo por campo",
      codigo: [...HORA, "Hora a = {8, 30}, b = {8, 45};", "if (a.hora == b.hora", "    && a.minuto == b.minuto) {", '  printf("Mesma hora\\n");', "} else {", '  printf("Outra hora\\n");', "}"],
      rodar(passo) {
        passo(4, "Duas fichas.", { cria: { a: { hora: 8, minuto: 30 }, b: { hora: 8, minuto: 45 } } });
        passo(5, "`a == b` não compila. Compare campo por campo. A hora é igual, mas o minuto, não.", { le: ["a.hora", "b.hora", "a.minuto", "b.minuto"], teste: false });
        passo(9, "Basta um campo diferente.", { tela: "Outra hora\n" });
      },
    },
    texto: {
      titulo: "Uma ficha com um texto",
      codigo: ["typedef struct {", "  char nome[8];", "  int ramal;", "} Contato;", 'Contato c = {"Eva", 201};', 'strcpy(c.nome, "Rui");', 'printf("%s\\n", c.nome);'],
      rodar(passo) {
        passo(5, "Os campos podem ser de tipos diferentes. É o que falta num vetor.", { cria: { c: { nome: "Eva", ramal: 201 } } });
        passo(6, "O campo `c.nome` é um vetor de letras: vale o que você viu no capítulo 5. Com =, não compila.", { poe: { "c.nome": "Rui" } });
        passo(7, "O `%s` mostra o campo inteiro. O ramal continua 201.", { le: ["c.nome"], tela: "Rui\n" });
      },
    },
    dentro: {
      titulo: "Uma ficha dentro de outra",
      codigo: [...HORA, "typedef struct {", "  int numero;", "  Hora saida;", "} Voo;", "Voo v = {702, {8, 30}};", "v.saida.hora = 9;", 'printf("%d\\n", v.saida.hora);'],
      rodar(passo) {
        passo(8, "O voo tem um número e uma hora de saída, que também é uma ficha.", { cria: { v: { numero: 702, saida: { hora: 8, minuto: 30 } } } });
        passo(9, "Leia da esquerda para a direita: o voo, a saída dele, a hora dela.", { poe: { "v.saida.hora": 9 } });
        passo(10, "Um ponto para cada nível.", { le: ["v.saida.hora"], tela: "9\n" });
      },
    },
    vetor: {
      titulo: "Um vetor de fichas",
      codigo: ["typedef struct {", "  int codigo, qtd;", "} Item;", "Item v[2] = {{7, 3}, {9, 5}};", "int s = 0;", "for (int i = 0; i < 2; i++) {", "  s = s + v[i].qtd;", "}", 'printf("%d\\n", s);'],
      variaveis: ["s", "i"],
      rodar(passo) {
        passo(4, "Cada posição do vetor é uma ficha inteira.", { cria: { v: [{ codigo: 7, qtd: 3 }, { codigo: 9, qtd: 5 }] } });
        passo(5, "O acumulador.", { muda: { s: 0 } });
        [3, 8].forEach((s, i) => {
          passo(6, ["O i escolhe a ficha.", "A próxima."][i], { muda: { i }, teste: true });
          passo(7, ["Primeiro a posição, depois o campo: 0 + 3 = 3.", "3 + 5 = 8."][i], { muda: { s }, le: [`v[${i}].qtd`] });
        });
        passo(6, "Acabou.", { muda: { i: 2 }, teste: false });
        passo(9, "Parece uma matriz, mas cada coluna tem nome e pode ter outro tipo.", { muda: { i: NADA }, tela: "8\n" });
      },
    },
    perdeu: {
      titulo: "Erro: a função muda a cópia",
      codigo: [...HORA, "void adiar(Hora h) {", "  h.hora = h.hora + 1;", "}", "int main(void) {", "  Hora a = {8, 30};", "  adiar(a);", '  printf("%d\\n", a.hora);', "}"],
      rodar(passo) {
        passo(8, "Uma ficha no main.", { cria: { a: { hora: 8, minuto: 30 } } });
        passo(9, "Chama adiar.");
        passo(4, "O h é uma cópia de a, campo por campo.", { cria: { "adiar.h": { hora: 8, minuto: 30 } }, le: ["a.hora", "a.minuto"] });
        passo(5, "Muda a cópia.", { poe: { "adiar.h.hora": 9 } });
        passo(9, "A cópia sumiu com a função.", { some: ["adiar.h"], volta: true });
        passo(10, "Um vetor teria mudado. Uma ficha, não. Falta devolver a cópia.", { le: ["a.hora"], tela: "8\n", falha: "era para aparecer 9", errada: "tela" });
      },
    },
    devolver: {
      titulo: "A função devolve a ficha",
      codigo: [...HORA, "Hora adiar(Hora h) {", "  h.hora = h.hora + 1;", "  return h;", "}", "int main(void) {", "  Hora a = {8, 30};", "  a = adiar(a);", "}"],
      rodar(passo) {
        passo(9, "Uma ficha no main.", { cria: { a: { hora: 8, minuto: 30 } } });
        passo(10, "Chama adiar.");
        passo(4, "O h é uma cópia de a.", { cria: { "adiar.h": { hora: 8, minuto: 30 } }, le: ["a.hora", "a.minuto"] });
        passo(5, "Muda a cópia.", { poe: { "adiar.h.hora": 9 } });
        passo(6, "Devolve a ficha inteira: dois valores num `return` só.", { le: ["adiar.h.hora", "adiar.h.minuto"] });
        passo(10, "Agora a recebe todos os campos.", { poe: { "a.hora": 9, "a.minuto": 30 }, some: ["adiar.h"], volta: true });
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
