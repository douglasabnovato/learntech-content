// A fila com volta, a memória curta, o maior da janela e pilha contra fila. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    volta: {
      titulo: "O próximo é o senhor",
      codigo: ["atual = fila.popleft()", "fila.popleft()", "fila.appendleft(atual)", "com lista: insert(0, atual)"],
      rodar(foto) {
        const fila = ["Seu Gil", "Ana", "Beto"];
        const ver = (linha, texto, novo, andaram) => foto(linha, texto, [{ nome: "Fila, da frente para trás", itens: fila.map((n) => item(n, "", n === novo ? "atual" : "")) }], [conta("Pessoas empurradas", andaram)]);
        ver(0, "Seu Gil é o primeiro. Mas esqueceu a etiqueta no ônibus.", "Seu Gil", 0);
        const atual = fila.shift();
        ver(0, "Ele sai pela frente e vai buscar. No deque, ninguém precisa andar.", "", 0);
        fila.shift();
        ver(1, "Enquanto isso, a Ana é atendida.", "", 0);
        fila.unshift(atual);
        ver(2, "Ele volta e entra pela frente. O Beto continua onde estava.", atual, 0);
        ver(3, "Numa lista, a fila ficaria igual. Mas todos os de trás seriam empurrados: aqui, um.", atual, fila.length - 1);
      },
    },
    ultimos: {
      titulo: "Só os três últimos",
      codigo: ["ultimos = deque(maxlen=3)", "ultimos.append(movimento)", "cheio: o mais antigo sai sozinho"],
      rodar(foto) {
        const caixa = [];
        let fora = 0;
        foto(0, "A caixa começa vazia, com lugar para três.", [{ nome: "Últimos", itens: [] }], [conta("Jogados fora", 0)]);
        for (const [m, texto] of [["guardou 12", "Entra o primeiro movimento."], ["retirou 7", "Entra o segundo."], ["guardou 7", "Com o terceiro, a caixa encheu."], ["retirou 12", "O quarto entra por trás, e o “guardou 12” sai pela frente, sem ninguém pedir."]]) {
          caixa.push(m);
          const cheia = caixa.length > 3;
          if (cheia) {
            caixa.shift();
            fora++;
          }
          foto(cheia ? 2 : 1, texto, [{ nome: "Últimos", itens: caixa.map((x) => item(x, "", x === m ? "atual" : "")) }], [conta("Jogados fora", fora)]);
        }
      },
    },
    janela: {
      titulo: "Quem ainda tem chance?",
      codigo: ["menor ou igual ao novo: sai por trás", "o novo entra por trás", "venceu o prazo: sai pela frente", "o maior é o da frente"],
      rodar(foto) {
        const malas = [4, 2, 5, 1, 3, 2, 6];
        const chance = [];
        const TEXTOS = ["Primeira hora: 4 malas. Ainda não há três horas para comparar.", "O 2 é menor que o 4, mas fica: quando o 4 vencer, ele pode ser o maior.", "Chegou o 5. O 4 e o 2 perderam a chance: são menores e vencem antes.", "O 1 entra na espera. O maior das três últimas continua sendo o 5.", "O 3 tira o 1. O 5 ainda está no prazo.", "O 5 venceu: já não está entre as três últimas horas. O maior agora é o 3.", "O 6 tira todos os outros."];
        const LINHA = [1, 1, 0, 3, 0, 2, 0];
        malas.forEach((valor, i) => {
          while (chance.length && malas[chance.at(-1)] <= valor) chance.pop();
          chance.push(i);
          if (chance[0] <= i - 3) chance.shift();
          foto(LINHA[i], TEXTOS[i], [{ nome: "Malas por hora", itens: malas.slice(0, i + 1).map((m, k) => item(String(m), "", k === i ? "atual" : k > i - 3 ? "marcado" : "")) }, { nome: "Ainda têm chance", itens: chance.map((k, n) => item(String(malas[k]), "", n === 0 && i >= 2 ? "pronto" : "")) }], [conta("Maior das três", i < 2 ? "ainda não" : malas[chance[0]])]);
        });
      },
    },
    pontas: {
      titulo: "Pilha ou fila?",
      codigo: ["append: entra por trás", "pop: sai por trás", "popleft: sai pela frente"],
      rodar(foto) {
        const d = [];
        const saiu = [];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Caixa", itens: d.map((n) => item(String(n), "", "")) }, { nome: "Já saíram", itens: saiu.map((n, i) => item(String(n), "", i === saiu.length - 1 ? "atual" : "")) }], [conta("Na caixa", d.length)]);
        d.push(1, 2, 3);
        ver(0, "Entraram 1, 2 e 3, nessa ordem.");
        saiu.push(d.pop());
        ver(1, "O pop tira o último que entrou. É assim que uma pilha funciona.");
        saiu.push(d.shift());
        ver(2, "O popleft tira o primeiro que entrou. É assim que uma fila funciona.");
        saiu.push(d.pop());
        ver(1, "Sobrou o 2, que sai por qualquer ponta. Mais um pop daria erro: a caixa está vazia.");
      },
    },
  });
})();
