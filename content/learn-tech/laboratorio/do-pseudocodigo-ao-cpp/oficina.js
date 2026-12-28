// Roda os programas e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Oficina = (() => {
  // Marca as casas: { atual: [1], errado: [2] }. As outras ficam sem destaque.
  function casas(valores, { atual = [], lidas = [], errado = [] } = {}, rotulos = valores.map((_, i) => i)) {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    return valores.map((valor, i) => ({ valor: String(valor), rotulo: String(rotulos[i]), estado: estado(i) }));
  }
  const ate = (n) => Array.from({ length: n }, (_, i) => i);
  const aspas = (textos) => (textos.length === 0 ? "nenhum" : textos.map((t) => `"${t}"`).join(" "));

  const CODIGO_CHUVA = ["int dias = 0;", "double soma = 0, x = 0;", "std::cin >> x;", "while (x >= 0) {", "  dias++;  soma += x;", "  std::cin >> x;", "}", "double media = soma / dias;"];

  // Cada cena recebe foto(linha, texto, casas, variaveis, falha).
  const CENAS = {
    repita: {
      titulo: "Repita até: contar algarismos",
      painel: "O número n",
      codigo: ["int quantos = 0;", "do {", "  n /= 10;", "  quantos++;", "} while (n != 0);"],
      rodar(foto) {
        let [n, quantos] = [407, 0];
        const mostrar = (l, t) => foto(l, t, casas([n], { atual: [0] }, ["n"]), { quantos });
        mostrar(0, "No pseudocódigo: repita, até n = 0. Em C++, o do repete enquanto a condição for verdadeira. Por isso ela vira n != 0.");
        while (true) {
          const antes = n;
          n = Math.trunc(n / 10);
          quantos++;
          mostrar(3, `${antes} dividido por 10 dá ${n}, sem a parte decimal. Conta mais um algarismo.`);
          if (n === 0) break;
          mostrar(4, `O teste vem depois: ${n} é diferente de 0, e o laço repete.`);
        }
        mostrar(4, "Agora n é 0, e o laço para. O 407 tem 3 algarismos.");
      },
    },
    testeAntes: {
      titulo: "Erro: testar antes, com o número 0",
      painel: "O número n",
      codigo: ["int quantos = 0;", "while (n != 0) {", "  n /= 10;", "  quantos++;", "}"],
      rodar(foto) {
        const agora = casas([0], { atual: [0] }, ["n"]);
        foto(0, "O mesmo programa, com while no lugar de do. O número é 0.", agora, { quantos: 0 });
        foto(1, "O teste vem primeiro: 0 não é diferente de 0. O laço não roda nenhuma vez.", agora, { quantos: 0 });
        foto(4, "Quando algo precisa acontecer ao menos uma vez, o teste vai no fim.", agora, { quantos: 0 }, "o 0 ficou com nenhum algarismo, mas tem 1");
      },
    },
    escolha: {
      titulo: "Escolha: quantos dias tem abril",
      painel: "O mês",
      codigo: ["int dias = 0;", "switch (mes) {", "  case 2: dias = 28; break;", "  case 4: case 6: case 9: case 11:", "    dias = 30; break;", "  default: dias = 31;", "}"],
      rodar(foto) {
        const abril = casas([4], { atual: [0] }, ["mes"]);
        foto(1, "O switch procura o case igual ao valor de mes, que é 4.", abril, { dias: 0 });
        foto(3, "Quatro casos dividem a mesma resposta: basta escrever um depois do outro.", abril, { dias: 0 });
        foto(4, "Guarda 30, e o break sai do switch.", abril, { dias: 30 });
        foto(6, "Abril tem 30 dias. O default só vale para quem não apareceu antes.", abril, { dias: 30 });
      },
    },
    semBreak: {
      titulo: "Erro: esquecer o break",
      painel: "O mês",
      codigo: ["int dias = 0;", "switch (mes) {", "  case 2: dias = 28;", "  case 4: case 6: case 9: case 11:", "    dias = 30; break;", "  default: dias = 31;", "}"],
      rodar(foto) {
        const fevereiro = casas([2], { atual: [0] }, ["mes"]);
        foto(1, "Agora o mês é 2, e falta o break no primeiro caso.", fevereiro, { dias: 0 });
        foto(2, "Achou o case 2 e guardou 28. Até aqui, certo.", fevereiro, { dias: 28 });
        foto(4, "Sem break, o programa segue para o caso de baixo, sem conferir se ele serve. O 30 entra no lugar do 28.", fevereiro, { dias: 30 });
        foto(6, "O programa compila e roda. Com -Wextra, o g++ avisa.", fevereiro, { dias: 30 }, "fevereiro ficou com 30 dias");
      },
    },
    chuva: {
      titulo: "Valor que encerra: a chuva",
      painel: "O que foi digitado",
      codigo: CODIGO_CHUVA,
      rodar(foto) {
        const entrada = [12, 0, 6, -1];
        let [dias, soma, i] = [0, 0, 0];
        const mostrar = (l, t, media = "–") => foto(l, t, casas(entrada, { atual: [i], lidas: ate(i) }), { dias, soma, média: media });
        mostrar(2, "Os números são a chuva de cada dia, em milímetros. O −1 avisa que acabou. A primeira leitura vem antes do laço.");
        while (entrada[i] >= 0) {
          dias++;
          soma += entrada[i];
          mostrar(4, `${entrada[i]} não é negativo: entra na conta.`);
          i++;
          mostrar(5, `Lê o próximo: ${String(entrada[i]).replace("-", "−")}.`);
        }
        mostrar(3, "−1 é negativo: o laço para, e ele não entra na conta.");
        mostrar(7, "18 dividido por 3 dias: média de 6 mm.", soma / dias);
      },
    },
    contaOFim: {
      titulo: "Erro: somar o valor que encerra",
      painel: "O que foi digitado",
      codigo: ["int dias = 0;", "double soma = 0, x = 0;", "while (x >= 0) {", "  std::cin >> x;", "  dias++;  soma += x;", "}", "double media = soma / dias;"],
      rodar(foto) {
        const entrada = [12, 0, 6, -1];
        let [dias, soma] = [0, 0];
        const mostrar = (l, t, i, media = "–", falha = null) =>
          foto(l, t, casas(entrada, { atual: i === null ? [] : [i], lidas: ate(i ?? 3), errado: i === null ? [3] : [] }), { dias, soma, média: media }, falha);
        foto(2, "Aqui a leitura vem depois do teste. Parece mais curto.", casas(entrada), { dias, soma, média: "–" });
        entrada.forEach((x, i) => {
          dias++;
          soma += x;
          mostrar(4, x >= 0 ? `Lê ${x} e soma.` : "Lê −1 e soma também: o teste só acontece na próxima volta.", i);
        });
        mostrar(6, "São 4 dias em vez de 3, e a soma perdeu 1. O certo era 6 mm.", null, "4,25", "o −1 entrou na média");
      },
    },
    textoC: {
      titulo: "Texto em C: onde ele acaba?",
      painel: "A memória",
      codigo: ["char s[] = \"Lua\";", "int i = 0;", "while (s[i] != '\\0') i++;", "// i é o tamanho"],
      rodar(foto) {
        const memoria = ["L", "u", "a", "\\0"];
        foto(0, "São 3 letras e 4 casas. A última guarda o \\0, que marca o fim.", casas(memoria), { i: "–" });
        for (let i = 0; i < 3; i++) foto(2, `A casa ${i} tem "${memoria[i]}", que não é o fim. Anda uma casa.`, casas(memoria, { atual: [i], lidas: ate(i) }), { i: i + 1 });
        foto(2, "A casa 3 tem o \\0. O laço para.", casas(memoria, { atual: [3], lidas: ate(3) }), { i: 3 });
        foto(3, "O tamanho é 3: o \\0 ocupa uma casa, mas não conta.", casas(memoria, { lidas: ate(3) }), { i: 3 });
      },
    },
    semFim: {
      titulo: "Erro: texto em C sem o fim",
      painel: "A memória",
      codigo: ["char s[] = {'L', 'u', 'a'};", "int i = 0;", "while (s[i] != '\\0') i++;"],
      rodar(foto) {
        const memoria = ["L", "u", "a", "?"];
        const rotulos = [0, 1, 2, "fora"];
        foto(0, "Letra por letra, o C++ não põe o \\0. O vetor tem só 3 casas. O que vem depois não é dele.", casas(memoria, {}, rotulos), { i: "–" });
        foto(2, "Nenhuma das 3 casas tem o \\0.", casas(memoria, { lidas: ate(3) }, rotulos), { i: 3 });
        foto(2, "O laço continua fora do vetor. Pode dar um número errado, lixo na tela ou uma parada. Nada é garantido.", casas(memoria, { errado: [3], lidas: ate(3) }, rotulos), { i: "?" }, "leitura fora do vetor");
      },
    },
    partir: {
      titulo: "Partir um texto em pedaços",
      painel: "O texto",
      codigo: ["std::string pedaco;", "for (char c : texto) {", "  if (c == ';') {", "    pedacos.push_back(pedaco);", "    pedaco.clear();", "  } else pedaco += c;", "}", "pedacos.push_back(pedaco);"],
      rodar(foto) {
        const texto = [..."sol;;ar"];
        const pedacos = [];
        let pedaco = "";
        const mostrar = (l, t, i) => foto(l, t, casas(texto, { atual: i < texto.length ? [i] : [], lidas: ate(Math.min(i, texto.length)) }), { pedaço: `"${pedaco}"`, prontos: aspas(pedacos) });
        foto(0, "Cada letra vai para o pedaço atual. O ponto e vírgula fecha o pedaço.", casas(texto), { pedaço: '""', prontos: "nenhum" });
        texto.forEach((c, i) => {
          if (c !== ";") {
            pedaco += c;
            mostrar(5, `"${c}" entra no pedaço.`, i);
            return;
          }
          const vazio = pedaco === "";
          pedacos.push(pedaco);
          pedaco = "";
          mostrar(3, vazio ? "Outro ponto e vírgula, sem nada antes: o pedaço vazio também conta." : "Ponto e vírgula: guarda o pedaço e começa outro.", i);
        });
        pedacos.push(pedaco);
        mostrar(7, "O texto acabou sem ponto e vírgula. Esta última linha salva o pedaço que sobrou: 2 separadores, 3 pedaços.", texto.length);
      },
    },
    ligar: {
      titulo: "Vários arquivos: compilar e ligar",
      painel: "Os arquivos",
      codigo: ["g++ -c main.cpp", "g++ -c controle.cpp", "g++ main.o controle.o -o programa"],
      largo: true,
      rodar(foto) {
        const nomes = ["main.cpp", "controle.cpp"];
        const papeis = ["chama diasDoMes", "tem o corpo de diasDoMes"];
        const fazer = (l, t, novos, papel, marcas) => {
          nomes.push(...novos);
          papeis.push(...papel);
          foto(l, t, casas(nomes, marcas, papeis), {});
        };
        fazer(0, "Os dois incluem controle.h, que só diz que a função existe, o que ela recebe e o que devolve.", [], [], {});
        fazer(0, "Compila main.cpp sozinho. O cabeçalho basta para conferir a chamada. O endereço da função fica em branco.", ["main.o"], ["falta achar diasDoMes"], { atual: [2], lidas: [0] });
        fazer(1, "Compila o outro arquivo. Aqui está o corpo da função.", ["controle.o"], ["tem diasDoMes pronta"], { atual: [3], lidas: [1] });
        papeis[2] = "chama diasDoMes";
        fazer(2, "A ligação junta os dois e preenche o que faltava. Se só um mudar, só ele é compilado de novo.", ["programa"], ["pronto para rodar"], { atual: [4], lidas: [2, 3] });
      },
    },
    faltaArquivo: {
      titulo: "Erro: falta um arquivo na ligação",
      painel: "Os arquivos",
      codigo: ["g++ -c main.cpp", "g++ main.o -o programa"],
      largo: true,
      rodar(foto) {
        const nomes = ["main.cpp", "controle.cpp", "main.o"];
        const papeis = ["chama diasDoMes", "ficou de fora", "falta achar diasDoMes"];
        foto(0, "main.cpp compila sem erro, porque o cabeçalho foi incluído.", casas(nomes, { atual: [2], lidas: [0] }, papeis), {});
        nomes.push("controle.o");
        papeis.push("não foi feito, e falta no comando");
        foto(1, "A mensagem não aponta uma linha errada do seu código, porque o erro não está lá. Falta compilar controle.cpp e pôr controle.o no comando.", casas(nomes, { errado: [3], lidas: [2] }, papeis), {}, "undefined reference to diasDoMes, na ligação");
      },
    },
  };

  function rodar(qual) {
    const { titulo, painel, codigo, largo = false, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, lista, variaveis, falha = null) =>
      fotos.push({ linha, texto, falha, casas: lista, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, painel, codigo, largo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
