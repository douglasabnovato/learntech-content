// Roda as operações de pilha e de fila e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.PilhasFilas = (() => {
  // Do topo para o fundo.
  const daPilha = (titulo, itens) => ({
    titulo,
    blocos: itens.toReversed().map((v, i) => ({ valor: String(v), quem: i === 0 ? "topo" : "" })),
  });
  const daFila = (titulo, itens) => ({
    titulo,
    blocos: itens.map((v, i) => ({ valor: String(v), quem: [i === 0 && "começo", i === itens.length - 1 && "fim"].filter(Boolean).join(", ") })),
  });

  // Fila num vetor de 4 casas. "fim" é a casa onde entra o próximo.
  class Vetor {
    casas = [7, 2, 9, null];
    comeco = 0;
    fim = 3;
    quantos = 3;
    livre(i) {
      return (i - this.comeco + 4) % 4 >= this.quantos;
    }
    parte() {
      const blocos = this.casas.map((v, i) => ({
        valor: v === null ? "–" : String(v),
        nota: `casa ${i}, ${this.livre(i) ? "livre" : "em uso"}`,
        quem: [i === this.comeco && "começo", i === this.fim && (this.quantos === 4 ? "fim (cheia)" : "fim: entra aqui")].filter(Boolean).join(", "),
        solto: this.livre(i),
      }));
      return { titulo: "Vetor", blocos };
    }
  }

  const ABRE = { "(": ")", "[": "]", "{": "}" };

  // Cada cena recebe foto(linha, texto, partes, saida, falha).
  const CENAS = {
    pilha: {
      titulo: "Pilha: sai o último que entrou",
      codigo: ["pilha.empilhar(7);", "pilha.empilhar(2);", "pilha.empilhar(9);", "pilha.desempilhar();", "pilha.empilhar(4);", "pilha.desempilhar();"],
      rodar(foto) {
        const itens = [];
        const saiu = [];
        const mostrar = (linha, texto) => foto(linha, texto, [daPilha("Pilha", itens)], { saiu: saiu.join(", ") || "nada" });
        itens.push(7);
        mostrar(0, "O 7 é o primeiro. Ele é o topo e também o fundo.");
        itens.push(2);
        mostrar(1, "O 2 entra em cima do 7.");
        itens.push(9);
        mostrar(2, "O 9 entra em cima do 2. Só dá para mexer no topo.");
        saiu.push(itens.pop());
        mostrar(3, "Sai o 9, que foi o último a entrar.");
        itens.push(4);
        mostrar(4, "O 4 entra no lugar em que o 9 estava.");
        saiu.push(itens.pop());
        mostrar(5, "Sai o 4. O 7 chegou primeiro e continua esperando.");
      },
    },
    fila: {
      titulo: "Fila: sai o primeiro que entrou",
      codigo: ["fila.entrar(7);", "fila.entrar(2);", "fila.entrar(9);", "fila.sair();", "fila.entrar(4);", "fila.sair();"],
      rodar(foto) {
        const itens = [];
        const saiu = [];
        const mostrar = (linha, texto) => foto(linha, texto, [daFila("Fila", itens)], { saiu: saiu.join(", ") || "nada" });
        itens.push(7);
        mostrar(0, "São os mesmos valores da cena da pilha. O 7 é o primeiro da fila.");
        itens.push(2);
        mostrar(1, "O 2 entra no fim.");
        itens.push(9);
        mostrar(2, "O 9 entra atrás do 2.");
        saiu.push(itens.shift());
        mostrar(3, "Sai o 7, que foi o primeiro a entrar. Na pilha, saiu o 9.");
        itens.push(4);
        mostrar(4, "O 4 entra no fim, atrás do 9.");
        saiu.push(itens.shift());
        mostrar(5, "Sai o 2. Ninguém passa na frente.");
      },
    },
    vetorAnda: {
      titulo: "Erro: a fila que anda até o fim do vetor",
      codigo: ["casas[fim] = 4;  fim++;", "comeco++;  // sai o 7", "comeco++;  // sai o 2", "if (fim == 4) erro(\"fila cheia\");"],
      rodar(foto) {
        const v = new Vetor();
        const mostrar = (linha, texto, falha) => foto(linha, texto, [v.parte()], { "na fila": String(v.quantos), "casas livres": String(4 - v.quantos), fim: `casa ${v.fim}, fora do vetor` }, falha);
        v.casas[v.fim++] = 4;
        v.quantos++;
        mostrar(0, "O 4 ocupa a última casa. O fim passa do vetor.");
        for (const linha of [1, 2]) {
          const sai = v.casas[v.comeco++];
          v.quantos--;
          mostrar(linha, `Para tirar o ${sai}, basta andar com o começo. A casa ${v.comeco - 1} fica livre.`);
        }
        mostrar(3, "Agora o 5 quer entrar. Há duas casas livres, mas elas ficaram para trás.", "a fila se diz cheia com metade do vetor livre");
      },
    },
    circular: {
      titulo: "Fila circular: depois da última casa vem a primeira",
      codigo: ["// entrar", "if (quantos == 4) erro(\"fila cheia\");", "casas[fim] = valor;", "fim = (fim + 1) % 4;  quantos++;", "// sair", "comeco = (comeco + 1) % 4;  quantos--;"],
      rodar(foto) {
        const v = new Vetor();
        const mostrar = (linha, texto) => foto(linha, texto, [v.parte()], { quantos: String(v.quantos) });
        const entrar = (valor) => {
          v.casas[v.fim] = valor;
          mostrar(2, `O ${valor} vai para a casa ${v.fim}, que está livre.`);
          const antes = v.fim;
          v.fim = (v.fim + 1) % 4;
          v.quantos++;
          mostrar(3, `(${antes} + 1) % 4 = ${v.fim}. ${v.fim === 0 ? "O fim deu a volta." : v.quantos === 4 ? "O fim alcançou o começo: a fila encheu." : `O próximo entra na casa ${v.fim}.`}`);
        };
        const sair = () => {
          const valor = v.casas[v.comeco];
          v.comeco = (v.comeco + 1) % 4;
          v.quantos--;
          mostrar(5, `Sai o ${valor}. O número continua na casa, mas ela já conta como livre.`);
        };
        entrar(4);
        sair();
        sair();
        entrar(5);
        entrar(8);
        mostrar(1, "As 4 casas estão em uso. Agora a fila está cheia de verdade, e quem chegar será recusado.");
      },
    },
    semContador: {
      titulo: "Erro: cheia ou vazia?",
      codigo: ["bool vazia() { return comeco == fim; }", "casas[fim] = 4;", "fim = (fim + 1) % 4;", "vazia();"],
      rodar(foto) {
        const v = new Vetor();
        const mostrar = (linha, texto, falha) => foto(linha, texto, [v.parte()], { "comeco == fim": v.comeco === v.fim ? "sim" : "não" }, falha);
        mostrar(0, "Esta fila circular não conta quantos tem. Ela se diz vazia quando começo e fim estão na mesma casa.");
        v.casas[v.fim] = 4;
        mostrar(1, "O 4 ocupa a última casa livre.");
        v.fim = (v.fim + 1) % 4;
        v.quantos++;
        mostrar(2, "O fim dá a volta e para na mesma casa do começo.");
        mostrar(3, "Há 4 valores, e a resposta é que não há nenhum. Guardar a quantidade resolve.", "a fila cheia parece vazia");
      },
    },
    balanceada: {
      titulo: "Parênteses que combinam: {[()]}",
      texto: "{[()]}",
      rodar: conferirTexto,
    },
    trocada: {
      titulo: "Parênteses que não combinam: ([)]",
      texto: "([)]",
      rodar: conferirTexto,
    },
    binario: {
      titulo: "13 em binário: a pilha vira a ordem",
      codigo: ["while (n > 0) {", "    pilha.empilhar(n % 2);", "    n = n / 2;", "}", "while (!pilha.vazia())", "    cout << pilha.desempilhar();"],
      rodar(foto) {
        const itens = [];
        let n = 13;
        let tela = "";
        const mostrar = (linha, texto) => foto(linha, texto, [daPilha("Pilha", itens)], { n: String(n), "na tela": tela || "nada" });
        mostrar(0, "Dividir por 2 dá os algarismos de trás para a frente. A pilha vai desfazer isso.");
        while (n > 0) {
          const antes = n;
          itens.push(n % 2);
          n = Math.floor(n / 2);
          mostrar(1, `${antes} dividido por 2 dá ${n}, com resto ${itens.at(-1)}. O resto vai para a pilha.`);
        }
        while (itens.length > 0) {
          tela += itens.pop();
          mostrar(5, `Sai o ${tela.at(-1)}. ${itens.length ? `Na tela: ${tela}.` : "13 em binário é 1101."}`);
        }
      },
    },
    inverter: {
      titulo: "Inverter uma fila com uma pilha",
      codigo: ["while (!fila.vazia())", "    pilha.empilhar(fila.sair());", "while (!pilha.vazia())", "    fila.entrar(pilha.desempilhar());"],
      rodar(foto) {
        const fila = [1, 2, 3];
        const pilha = [];
        const mostrar = (linha, texto) => foto(linha, texto, [daFila("Fila", fila), daPilha("Pilha", pilha)], {});
        mostrar(0, "A fila devolve na ordem de chegada, e a pilha, na ordem contrária. Juntas, elas invertem.");
        while (fila.length) {
          pilha.push(fila.shift());
          mostrar(1, `O ${pilha.at(-1)} sai da fila e vai para o topo da pilha.`);
        }
        while (pilha.length) {
          fila.push(pilha.pop());
          mostrar(3, pilha.length ? `O ${fila.at(-1)} sai do topo e entra na fila.` : "O 1, que era o primeiro, agora é o último.");
        }
      },
    },
    desistencia: {
      titulo: "Sala de espera: quem está no meio desiste",
      codigo: ["for (int i = fila.tamanho(); i > 0; i--) {", "    std::string nome = fila.sair();", "    if (nome == \"B\") continue;", "    fila.entrar(nome);", "}", "fila.entrar(\"D\");"],
      rodar(foto) {
        const fila = ["A", "B", "C"];
        const mostrar = (linha, texto) => foto(linha, texto, [daFila("Fila", fila)], {});
        mostrar(0, "O B desiste, mas o A está na frente. A solução é uma volta completa na fila.");
        for (let i = fila.length; i > 0; i--) {
          const nome = fila.shift();
          if (nome === "B") {
            mostrar(2, "O B sai e não volta.");
          } else {
            fila.push(nome);
            mostrar(3, `O ${nome} sai e entra de novo no fim.`);
          }
        }
        fila.push("D");
        mostrar(5, "A volta terminou com A e C na ordem de antes. O D chega e entra no fim, como sempre.");
      },
    },
  };

  const CODIGO_DO_TEXTO = ["for (char c : texto) {", "    if (abre(c)) pilha.empilhar(par(c));", "    else if (pilha.vazia() || pilha.desempilhar() != c)", "        return false;", "}", "return pilha.vazia();"];
  CENAS.balanceada.codigo = CENAS.trocada.codigo = CODIGO_DO_TEXTO;

  function conferirTexto(foto) {
    const itens = [];
    let lido = "";
    let resposta = "?";
    const mostrar = (linha, texto) => foto(linha, texto, [daPilha("Fechamentos esperados", itens)], { lido: lido || "nada", combina: resposta });
    mostrar(0, "Cada abertura guarda na pilha o fechamento que ela pede. O mais recente precisa vir primeiro.");
    for (const c of this.texto) {
      lido += c;
      if (ABRE[c]) {
        itens.push(ABRE[c]);
        mostrar(1, `O ${c} abre. Agora falta um ${ABRE[c]}.`);
        continue;
      }
      const esperado = itens.pop();
      if (esperado !== c) {
        resposta = "não";
        mostrar(3, `Veio ${c}, mas o topo pedia ${esperado}. Não é preciso ler o resto.`);
        return;
      }
      mostrar(2, `Veio ${c}, que era o esperado no topo.`);
    }
    resposta = "sim";
    mostrar(5, "O texto acabou, e a pilha está vazia: tudo o que abriu fechou.");
  }

  function rodar(nome) {
    const cena = CENAS[nome];
    const fotos = [];
    cena.rodar((linha, texto, partes, saida, falha = null) =>
      fotos.push({ linha, texto, falha, partes, saida: Object.entries(saida).map(([n, valor]) => ({ nome: n, valor })) }));
    return { titulo: cena.titulo, codigo: cena.codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
