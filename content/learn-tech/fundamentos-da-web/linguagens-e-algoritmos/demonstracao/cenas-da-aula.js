// As cenas da aula: linguagens de programação e algoritmos.
globalThis.Laboratorio = Cenas((() => {
  const P = Portugol;
  const NOMES = { "PÕE": "põe", PEGA: "pega", GUARDA: "guarda em", CALCULA: "calcula", ESCREVA: "escreve", PARA: "para" };
  const instrucao = ({ op, arg }) => `${NOMES[op]}${op === "ESCREVA" || arg === undefined ? "" : ` ${P.mostrar(arg)}`}`;
  const numerar = (lista) => Object.fromEntries(lista.map((x, i) => [i + 1, x]));
  const recusa = (codigo) => {
    try {
      P.compilar(codigo);
    } catch (e) {
      return e;
    }
    throw new Error("era para recusar");
  };
  // Roda um programa e guarda as variáveis ao fim de cada instrução.
  const rastro = (codigo, entradas) => {
    const passos = [];
    P.executar(P.compilar(codigo).instrucoes, entradas, { aoPassar: (p) => passos.push(p) });
    return passos;
  };

  return {
    lexico: {
      titulo: "Primeiro, cortar em palavras",
      codigo: ['se nota >= 5 então', '  escreva "Passou"', "fim_se"],
      rodar(m, foto) {
        const palavras = P.lexico(this.codigo.join("\n"));
        const mostrar = (ate) => (m.paineis.Palavras = Object.fromEntries(palavras.filter((p) => p.linha <= ate).map((p) => [p.texto, p.tipo])));
        mostrar(1);
        foto(0, "A análise léxica corta o texto e diz de que tipo é cada pedaço. Os espaços ficam de fora.");
        mostrar(2);
        foto(1, "O que está entre aspas é um pedaço só, mesmo com espaços dentro.");
        mostrar(3);
        foto(2, "São oito palavras. Ninguém olhou ainda se a ordem está certa.");
      },
    },
    erros: {
      titulo: "Erro: três jeitos de errar",
      codigo: ["total <- 10 § 2", "total <- 10 2", 'total <- 10 - "2"', "total <- 10 - 2"],
      rodar(m, foto) {
        const textos = ["Léxico: a linguagem não tem este símbolo. É como uma letra que não existe no alfabeto.", "Sintático: as palavras existem, mas a frase está mal montada. Falta um sinal entre os números.", "Semântico: a frase está bem montada, mas não faz sentido. Não se tira um texto de um número."];
        this.codigo.slice(0, 3).forEach((linha, i) => {
          const e = recusa(linha);
          m.paineis = { "Análise": { parou: e.tipo } };
          foto(i, textos[i], { falha: e.message });
        });
        m.paineis = { "Análise": { parou: "não parou" }, Resultado: { total: P.rodar(this.codigo[3]).variaveis.get("total") } };
        foto(3, "Passou pelas três análises. Só agora o programa pode rodar.");
      },
    },
    traduzir: {
      titulo: "Da frase às instruções",
      codigo: ["x <- 2 + 3 * a", "x <- 2 * 3 + a"],
      rodar(m, foto) {
        const passos = (codigo, otimizar) => P.compilar(`leia a\n${codigo}`, { otimizar }).instrucoes.slice(1, -1).map(instrucao);
        m.paineis["Instruções"] = numerar(passos(this.codigo[0], true));
        foto(0, "A multiplicação vem antes, mesmo escrita depois. A máquina guarda os valores numa pilha e calcula com os dois de cima.");
        m.paineis["Instruções"] = numerar(passos(this.codigo[1], false));
        foto(1, "Outra frase, outra ordem.");
        m.paineis["Instruções"] = numerar(passos(this.codigo[1], true));
        foto(1, "A otimização: 2 * 3 é sempre 6. A conta é feita uma vez, na tradução, e não a cada execução.");
      },
    },
    maquina: {
      titulo: "A máquina de pilha trabalhando",
      codigo: ["preço <- 20", "total <- preço * 3 + 5"],
      rodar(m, foto) {
        const { instrucoes } = P.compilar(this.codigo.join("\n"));
        const textos = ["Põe o 20 na pilha.", "Tira da pilha e guarda na variável.", "Copia a variável para a pilha.", "Põe o 3 por cima.", "Tira os dois, multiplica e devolve o resultado.", "Põe o 5.", "Tira os dois, soma e devolve.", "Guarda o total. A pilha terminou vazia."];
        P.executar(instrucoes, [], {
          aoPassar: (p) => {
            m.paineis = { "Instrução": { agora: instrucao(p) }, Pilha: { "do fundo ao topo": p.pilha.join(", ") || "vazia" }, "Variáveis": Object.fromEntries(p.variaveis) };
            foto(p.linha - 1, textos.shift());
          },
        });
      },
    },
    traduzirOuLer: {
      titulo: "Traduzir tudo antes ou aos poucos",
      codigo: ['escreva "Início"', 'escreva "Meio"', "escreva 10 - "],
      rodar(m, foto) {
        m.paineis = { "Linha por linha": { "traduziu": 1 }, "Tudo antes": { "traduziu": 1 } };
        m.saida.push("Linha por linha: Início");
        foto(0, "Dois tradutores recebem o mesmo programa. O da esquerda traduz uma linha e já executa. O outro só lê.");
        m.paineis["Linha por linha"].traduziu = m.paineis["Tudo antes"].traduziu = 2;
        m.saida.push("Linha por linha: Meio");
        foto(1, "O primeiro já mostrou duas coisas. O segundo, nenhuma.");
        const e = recusa(this.codigo.join("\n"));
        m.paineis["Linha por linha"].traduziu = m.paineis["Tudo antes"].traduziu = "parou na 3";
        m.saida.push(`Os dois: erro ${e.tipo} na linha ${e.linha}`);
        foto(2, "Mesmo erro, efeitos diferentes: o primeiro parou no meio do serviço. O segundo não chegou a começar.");
      },
    },
    decisao: {
      titulo: "Se, então, senão",
      codigo: ["leia nota1, nota2", "media <- (nota1 + nota2) / 2", "se media >= 5 então", '  escreva "Passou"', "senão", '  escreva "Não passou"', "fim_se"],
      rodar(m, foto) {
        const turma = [[4, 7], [3, 6]];
        turma.forEach((notas, vez) => {
          const r = P.rodar(this.codigo.join("\n"), notas);
          const media = r.variaveis.get("media");
          m.paineis = { Notas: { nota1: notas[0], nota2: notas[1] } };
          foto(0, vez ? "Outra pessoa, o mesmo programa." : "Entram as notas 4 e 7.");
          m.paineis["Média"] = { media };
          foto(1, "Os parênteses fazem a soma antes da divisão.", { olha: ["Notas.nota1", "Notas.nota2"] });
          m.paineis["Pergunta"] = { "media >= 5": P.mostrar(media >= 5) };
          foto(2, media >= 5 ? "A resposta é verdadeiro. Segue pelo então." : "A resposta é falso. Pula para o senão.", { olha: ["Média.media"] });
          m.saida.push(r.saida[0]);
          foto(media >= 5 ? 3 : 5, media >= 5 ? "O senão nem é lido." : "Só um dos dois caminhos roda, nunca os dois.");
        });
      },
    },
    enquanto: {
      titulo: "Enquanto: a soma que cresce",
      codigo: ["leia n", "soma <- 0", "i <- 1", "enquanto i <= n faça", "  leia x", "  soma <- soma + x", "  i <- i + 1", "fim_enquanto"],
      rodar(m, foto) {
        const voltas = rastro(this.codigo.join("\n"), [3, 10, 20, 5]).filter((p) => p.op === "GUARDA" && p.arg === "i");
        const textos = ["Antes de repetir: a soma começa em 0, e o contador, em 1.", "Primeira volta. O 10 entrou na soma, e o contador andou.", "Segunda volta. soma <- soma + x: calcula a direita e guarda na esquerda.", "Terceira volta. O contador chegou a 4."];
        voltas.forEach((p, i) => {
          const v = p.variaveis;
          m.paineis["Variáveis"] = { n: v.get("n"), x: v.get("x") ?? "vazio", soma: v.get("soma"), i: v.get("i") };
          m.paineis.Pergunta = { "i <= n": P.mostrar(v.get("i") <= v.get("n")) };
          foto(i ? 6 : 2, textos[i]);
        });
        m.saida.push("Saiu da repetição com soma 35.");
        foto(7, "4 <= 3 é falso. Quem faz a repetição acabar é a linha do contador.", { olha: ["Pergunta.i <= n"] });
      },
    },
    repita: {
      titulo: "Perguntar antes ou depois",
      codigo: ["x <- 10", "enquanto x < 3 faça", "  x <- x + 1", "fim_enquanto", "repita", "  x <- x + 1", "até x >= 3"],
      rodar(m, foto) {
        const c = this.codigo.join("\n");
        const fim = P.rodar(c).variaveis.get("x");
        m.paineis = { "Variável": { x: 10 }, Voltas: { enquanto: 0, repita: 0 } };
        foto(0, "x começa em 10.");
        m.paineis.Pergunta = { "x < 3": "falso" };
        foto(1, "enquanto pergunta antes. Pode não entrar nem uma vez.", { olha: ["Voltas.enquanto"] });
        delete m.paineis.Pergunta;
        m.paineis["Variável"].x = fim;
        m.paineis.Voltas.repita = 1;
        foto(5, "repita faz primeiro. Roda pelo menos uma vez.");
        m.paineis.Pergunta = { "x >= 3": "verdadeiro" };
        foto(6, "Pergunta no fim. E repare: até diz quando parar, e enquanto diz quando seguir.");
      },
    },
    infinita: {
      titulo: "Erro: a repetição sem fim",
      codigo: ["i <- 1", "enquanto i <= 3 faça", "  escreva i", "fim_enquanto"],
      rodar(m, foto) {
        const r = P.rodar(this.codigo.join("\n"), [], { limite: 1000 });
        m.paineis = { "Variável": { i: 1 }, Tela: { linhas: 0 } };
        foto(0, "O contador começa em 1.");
        m.paineis.Tela.linhas = 1;
        foto(2, "Escreveu. Quem vai mudar o i?");
        m.paineis.Tela.linhas = r.saida.length;
        foto(1, "Depois de mil instruções, o i ainda é 1. A pergunta dá sempre verdadeiro.", { falha: "falta i <- i + 1 dentro da repetição", olha: ["Variável.i"] });
      },
    },
    logica: {
      titulo: "Peguei o guarda-chuva: está chovendo?",
      codigo: ["Regra: se chove, levo o guarda-chuva.", "Chove. Então levo?", "Levo. Então chove?", "Não levo. Então não chove?"],
      rodar(m, foto) {
        const casos = [[true, true], [true, false], [false, true], [false, false]];
        const nome = ([c, l]) => `${c ? "chove" : "não chove"}, ${l ? "levo" : "não levo"}`;
        const mostrar = (fica, resposta) => {
          m.paineis["Situações"] = Object.fromEntries(casos.map((x) => [nome(x), fica(x) ? "possível" : "fora"]));
          m.paineis["Dá para concluir?"] = { resposta };
        };
        const regra = ([c, l]) => !c || l;
        mostrar(regra, "ainda não perguntamos");
        foto(0, "A regra só proíbe uma situação: chover e eu não levar.");
        mostrar((x) => regra(x) && x[0], "sim");
        foto(1, "Sobrou uma situação, e nela eu levo. É uma dedução: a conclusão é certa.");
        mostrar((x) => regra(x) && x[1], "não");
        foto(2, "Sobraram duas. Posso ter levado por causa do sol. É só um palpite razoável.");
        mostrar((x) => regra(x) && !x[1], "sim");
        foto(3, "Sobrou uma, e nela não chove. É a mesma regra, lida de trás para a frente.");
      },
    },
    hanoi: {
      titulo: "A torre de Hanói",
      codigo: ["leve(n, de, para, apoio):", "  leve(n - 1, de, apoio, para)", "  mova o disco n, de -> para", "  leve(n - 1, apoio, para, de)"],
      rodar(m, foto) {
        const hastes = { A: [3, 2, 1], B: [], C: [] };
        const mostrar = () => (m.paineis.Hastes = Object.fromEntries(Object.entries(hastes).map(([h, d]) => [h, d.join(" ") || "vazia"])));
        mostrar();
        foto(0, "Levar três discos de A para C, um por vez, e nunca um maior sobre um menor. O 3 é o maior.");
        const textos = ["O disco 1 sai do caminho.", "O 2 vai para o apoio.", "O 1 sobe no 2. Os dois menores já estão no apoio: é o mesmo problema, com dois discos.", "O caminho está livre para o maior.", "Agora trazer os dois menores. O 1 abre caminho.", "O 2 vai para cima do 3.", "Acabou em 7 movimentos. Com n discos, o mínimo é 2 multiplicado por si n vezes, menos 1."];
        Quebra.hanoi(3).forEach(([de, para], i) => {
          const disco = hastes[de].pop();
          hastes[para].push(disco);
          mostrar();
          foto(i < 3 ? 1 : i === 3 ? 2 : 3, `${de} para ${para}. ${textos[i]}`);
        });
      },
    },
    jarras: {
      titulo: "Quatro litros sem medidor",
      codigo: ["A: 8 litros, cheia", "B: 5 litros, vazia", "C: 3 litros, vazia", "Queremos 4 em A e 4 em B."],
      rodar(m, foto) {
        const caminho = Quebra.jarras([8, 5, 3], [8, 0, 0], [4, 4, 0]);
        caminho.forEach((estado, i) => {
          m.paineis.Litros = { A: estado[0], B: estado[1], C: estado[2] };
          if (i === 0) return foto(3, "Só vale despejar até uma jarra esvaziar ou a outra encher.");
          const de = estado.findIndex((n, k) => n < caminho[i - 1][k]);
          const para = estado.findIndex((n, k) => n > caminho[i - 1][k]);
          const passou = caminho[i - 1][de] - estado[de];
          foto(de, `Despejo ${i} de ${caminho.length - 1}: ${passou} de ${"ABC"[de]} para ${"ABC"[para]}.${i === caminho.length - 1 ? " O computador testou todos os caminhos: não há mais curto." : ""}`);
        });
      },
    },
  };
})());
