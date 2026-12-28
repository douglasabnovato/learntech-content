// Roda as operações de lista e fotografa a memória a cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Listas = (() => {
  const nomeDe = (no) => (no === null ? "nada" : String(no.valor));

  class Encadeada {
    constructor(valores, { dupla = false, circular = false } = {}) {
      this.dupla = dupla;
      this.nos = valores.map((valor) => ({ valor, prox: null, ant: null }));
      this.nos.forEach((no, i) => {
        no.prox = this.nos[i + 1] ?? null;
        no.ant = this.nos[i - 1] ?? null;
      });
      if (circular) this.nos.at(-1).prox = this.nos[0];
      this.ponteiros = { primeiro: this.nos[0] };
    }
    // No C++, "new No{5}" preenche o valor e zera a seta.
    novo(valor) {
      const no = { valor, prox: null, ant: null };
      this.nos.push(no);
      this.ponteiros.novo = no;
      return no;
    }
    devolver(no) {
      no.devolvido = true;
    }
    alcancados() {
      const vistos = [];
      for (let p = this.ponteiros.primeiro; p && !vistos.includes(p); p = p.prox) vistos.push(p);
      return vistos;
    }
    // Nós a que algum ponteiro do programa ainda chega, seguindo as setas.
    achaveis() {
      const vistos = new Set();
      const visitar = (no) => {
        if (!no || vistos.has(no)) return;
        vistos.add(no);
        visitar(no.prox);
        visitar(no.ant);
      };
      Object.values(this.ponteiros).forEach(visitar);
      return vistos;
    }
    ler() {
      const vistos = this.alcancados();
      if (vistos.length === 0) return "vazia";
      const fim = vistos.at(-1).prox;
      return `${vistos.map((n) => n.valor).join(" → ")} → ${fim ? `volta ao ${fim.valor}` : nomeDe(fim)}`;
    }
    desenho() {
      const achaveis = this.achaveis();
      return this.nos.map((no) => {
        const linhas = this.dupla ? [`próximo: ${nomeDe(no.prox)}`, `anterior: ${nomeDe(no.ant)}`] : [`próximo: ${nomeDe(no.prox)}`];
        const quem = Object.entries(this.ponteiros).filter(([, alvo]) => alvo === no).map(([nome]) => nome);
        return { valor: String(no.valor), linhas: no.devolvido ? ["devolvido"] : linhas, quem: quem.join(", "), solto: Boolean(no.devolvido), perdido: !achaveis.has(no) };
      });
    }
  }

  class Contigua {
    constructor(valores, capacidade) {
      this.casas = [...valores, ...Array(capacidade - valores.length).fill(null)];
      this.quantos = valores.length;
      this.i = null;
    }
    ler() {
      return this.casas.slice(0, this.quantos).join(", ");
    }
    desenho() {
      return this.casas.map((v, i) => ({
        valor: v === null ? "–" : String(v),
        linhas: [`casa ${i}`, i < this.quantos ? "em uso" : "livre"],
        quem: i === this.i ? "i" : "",
        solto: i >= this.quantos,
      }));
    }
  }

  // Cada cena recebe foto(linha, texto) e contar(nome). O que ela muda na lista aparece na foto seguinte.
  const CENAS = {
    contiguaInserir: {
      titulo: "Contígua: abrir espaço no meio",
      codigo: ["// inserir 25 na casa 1", "for (int i = quantos; i > 1; i--)", "    casas[i] = casas[i - 1];", "casas[1] = 25;", "quantos++;"],
      criar: () => new Contigua([12, 30, 47, 51], 6),
      custo: ["valores movidos"],
      rodar(l, foto, contar) {
        foto(0, "Os valores ficam em casas vizinhas. O 25 precisa entrar entre o 12 e o 30.");
        for (l.i = l.quantos; l.i > 1; l.i--) {
          l.casas[l.i] = l.casas[l.i - 1];
          contar("valores movidos");
          foto(2, `O ${l.casas[l.i]} vai para a casa ${l.i}. Começar pelo fim evita apagar alguém.`);
        }
        l.i = null;
        l.casas[1] = 25;
        foto(3, "Agora a casa 1 pode receber o 25.");
        l.quantos++;
        foto(4, "Três valores andaram para um entrar. No começo da lista, todos andariam.");
      },
    },
    contiguaRemover: {
      titulo: "Contígua: fechar o espaço",
      codigo: ["// remover a casa 1", "for (int i = 1; i < quantos - 1; i++)", "    casas[i] = casas[i + 1];", "quantos--;"],
      criar: () => new Contigua([12, 25, 30, 47], 6),
      custo: ["valores movidos"],
      rodar(l, foto, contar) {
        foto(0, "O 25 vai sair. Não pode ficar um buraco no meio.");
        for (l.i = 1; l.i < l.quantos - 1; l.i++) {
          l.casas[l.i] = l.casas[l.i + 1];
          contar("valores movidos");
          foto(2, `O ${l.casas[l.i]} vem para a casa ${l.i}. Aqui, começamos pela frente.`);
        }
        l.i = null;
        l.quantos--;
        foto(3, "A última casa ainda tem um 47 antigo, mas ela está livre. A lista não olha mais para ela.");
      },
    },
    inicio: {
      titulo: "Encadeada: inserir no começo",
      codigo: ["No* novo = new No{5};", "novo->prox = primeiro;", "primeiro = novo;"],
      criar: () => new Encadeada([12, 30, 47]),
      custo: ["setas mudadas"],
      rodar(l, foto, contar) {
        const novo = l.novo(5);
        foto(0, "O nó novo pode estar em qualquer lugar da memória. Ele ainda não faz parte da lista.");
        novo.prox = l.ponteiros.primeiro;
        contar("setas mudadas");
        foto(1, "O 5 passa a apontar para o 12.");
        l.ponteiros.primeiro = novo;
        contar("setas mudadas");
        foto(2, "Duas setas, e nenhum valor andou. Com um milhão de nós, seriam as mesmas duas.");
      },
    },
    meio: {
      titulo: "Encadeada: inserir no meio",
      codigo: ["No* p = primeiro;", "while (p->prox->valor < 40) p = p->prox;", "No* novo = new No{40};", "novo->prox = p->prox;", "p->prox = novo;"],
      criar: () => new Encadeada([12, 30, 47, 51]),
      custo: ["nós percorridos", "setas mudadas"],
      rodar(l, foto, contar) {
        l.ponteiros.p = l.ponteiros.primeiro;
        foto(0, "O 40 entra em ordem. É preciso achar quem fica antes dele, a partir do primeiro.");
        while (l.ponteiros.p.prox.valor < 40) {
          l.ponteiros.p = l.ponteiros.p.prox;
          contar("nós percorridos");
          foto(1, `O próximo era menor que 40, e p andou para o ${l.ponteiros.p.valor}.`);
        }
        const { p } = l.ponteiros;
        const novo = l.novo(40);
        foto(2, `O próximo de p é o ${p.prox.valor}, que já passa de 40. O nó novo entra depois de p.`);
        novo.prox = p.prox;
        contar("setas mudadas");
        foto(3, "Primeiro, o nó novo segura o resto da lista.");
        p.prox = novo;
        contar("setas mudadas");
        foto(4, "Só depois p solta o resto. Inserir é barato. O que custa é chegar ao lugar.");
      },
    },
    ordemTrocada: {
      titulo: "Erro: mudar as setas na ordem trocada",
      codigo: ["No* novo = new No{40};", "p->prox = novo;", "novo->prox = p->prox;"],
      criar() {
        const l = new Encadeada([12, 30, 47, 51]);
        l.ponteiros.p = l.nos[1];
        return l;
      },
      custo: ["setas mudadas"],
      rodar(l, foto, contar) {
        const { p } = l.ponteiros;
        const novo = l.novo(40);
        foto(0, "O 40 deve entrar depois do 30. São as mesmas duas setas, na ordem errada.");
        p.prox = novo;
        contar("setas mudadas");
        foto(1, "O 30 soltou o 47 antes de alguém segurá-lo. Ninguém mais sabe onde estão o 47 e o 51.");
        novo.prox = p.prox;
        contar("setas mudadas");
        foto(2, "E agora p->prox já é o 40: ele aponta para si mesmo. Quem percorrer a lista não para mais.", "a lista perdeu nós e entrou em círculo");
      },
    },
    remover: {
      titulo: "Encadeada: remover do meio",
      codigo: ["No* p = primeiro;", "while (p->prox->valor != 47) p = p->prox;", "No* alvo = p->prox;", "p->prox = alvo->prox;", "delete alvo;"],
      criar: () => new Encadeada([12, 30, 47, 51]),
      custo: ["nós percorridos", "setas mudadas"],
      rodar(l, foto, contar) {
        l.ponteiros.p = l.ponteiros.primeiro;
        foto(0, "Para tirar o 47, é preciso parar um nó antes dele.");
        while (l.ponteiros.p.prox.valor !== 47) {
          l.ponteiros.p = l.ponteiros.p.prox;
          contar("nós percorridos");
          foto(1, `p andou para o ${l.ponteiros.p.valor}, e o próximo dele é o ${l.ponteiros.p.prox.valor}.`);
        }
        const { p } = l.ponteiros;
        const alvo = p.prox;
        l.ponteiros.alvo = alvo;
        foto(2, "Guardar o endereço do alvo permite devolver o nó depois.");
        p.prox = alvo.prox;
        contar("setas mudadas");
        foto(3, "O 30 pula o 47. Para a lista, ele já saiu, mas ainda ocupa memória.");
        l.devolver(alvo);
        foto(4, "A memória volta para o programa.");
      },
    },
    inverter: {
      titulo: "Encadeada: inverter com uma passada",
      codigo: ["No* feita = nullptr;", "while (primeiro != nullptr) {", "    No* resto = primeiro->prox;", "    primeiro->prox = feita;", "    feita = primeiro;", "    primeiro = resto;", "}", "primeiro = feita;"],
      criar: () => new Encadeada([12, 30, 47]),
      custo: ["setas mudadas"],
      rodar(l, foto, contar) {
        const pt = l.ponteiros;
        pt.feita = null;
        foto(0, "A ideia é virar cada seta para trás. A parte pronta começa vazia.");
        while (pt.primeiro !== null) {
          const no = pt.primeiro;
          pt.resto = no.prox;
          no.prox = pt.feita;
          contar("setas mudadas");
          foto(3, `O ${no.valor} passa a apontar para ${pt.feita ? `o ${pt.feita.valor}` : "nada"}. O resto da lista está guardado em outro ponteiro.`);
          pt.feita = no;
          pt.primeiro = pt.resto;
          foto(5, pt.primeiro ? `A parte pronta começa no ${no.valor}, e falta tratar o ${pt.primeiro.valor}.` : `A parte pronta começa no ${no.valor}, e não falta ninguém.`);
        }
        pt.primeiro = pt.feita;
        delete pt.resto;
        foto(7, "Uma seta por nó, e nenhum nó novo.");
      },
    },
    dupla: {
      titulo: "Dupla: remover sem procurar o anterior",
      codigo: ["// it já aponta para o 30", "it->ant->prox = it->prox;", "it->prox->ant = it->ant;", "delete it;"],
      criar() {
        const l = new Encadeada([12, 30, 47], { dupla: true });
        l.ponteiros.it = l.nos[1];
        return l;
      },
      custo: ["setas mudadas"],
      rodar(l, foto, contar) {
        const { it } = l.ponteiros;
        foto(0, "Cada nó conhece os dois vizinhos. Não é preciso voltar ao começo.");
        it.ant.prox = it.prox;
        contar("setas mudadas");
        foto(1, "O vizinho de trás pula o 30.");
        it.prox.ant = it.ant;
        contar("setas mudadas");
        foto(2, "O vizinho da frente também.");
        l.devolver(it);
        foto(3, "O preço dessa facilidade é guardar uma seta a mais em cada nó.");
      },
    },
    circular: {
      titulo: "Circular: a vez de cada jogador",
      codigo: ["No* vez = primeiro;", "while (jogando) {", "    jogar(vez);", "    vez = vez->prox;", "}"],
      criar: () => new Encadeada([1, 2, 3], { circular: true }),
      custo: ["jogadas"],
      rodar(l, foto, contar) {
        const pt = l.ponteiros;
        pt.vez = pt.primeiro;
        foto(0, "O último aponta para o primeiro. Não existe um fim.");
        for (let i = 0; i < 4; i++) {
          contar("jogadas");
          const quem = pt.vez.valor;
          pt.vez = pt.vez.prox;
          foto(3, pt.vez === pt.primeiro ? `O jogador ${quem} jogou, e a vez voltou sozinha para o 1.` : `O jogador ${quem} jogou. Agora é a vez do ${pt.vez.valor}.`);
        }
      },
    },
  };

  function rodar(nome) {
    const { titulo, codigo, criar, custo, rodar: acao } = CENAS[nome];
    const lista = criar();
    const conta = Object.fromEntries(custo.map((c) => [c, 0]));
    const fotos = [];
    const foto = (linha, texto, falha = null) =>
      fotos.push({ linha, texto, falha, nos: lista.desenho(), saida: [{ nome: "lista", valor: lista.ler() }, ...Object.entries(conta).map(([n, v]) => ({ nome: n, valor: String(v) }))] });
    acao(lista, foto, (oQue) => conta[oQue]++);
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
