// Roda as operações de heap e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Heaps = (() => {
  const pai = (i) => Math.floor((i - 1) / 2);
  const trocar = (v, i, j) => ([v[i], v[j]] = [v[j], v[i]]);

  // As n primeiras casas formam a árvore. As outras aparecem só no vetor, como prontas.
  function desenho(casas, { n = casas.length, atual = -1, marcados = [], errado = [] }) {
    const estado = (i) => (errado.includes(i) ? "errado" : i === atual ? "atual" : marcados.includes(i) ? "marcado" : "");
    const nos = [];
    const andar = (i, nivel) => {
      if (i >= n) return;
      andar(2 * i + 1, nivel + 1);
      nos.push({ casa: i, valor: String(casas[i]), coluna: nos.length, nivel, estado: estado(i) });
      andar(2 * i + 2, nivel + 1);
    };
    andar(0, 0);
    const daCasa = (i) => nos.find((no) => no.casa === i);
    const linhas = nos.filter((no) => no.casa > 0).map((no) => [daCasa(pai(no.casa)), no]);
    const frases = [];
    for (let i = 0; 2 * i + 1 < n; i++) {
      const filhos = [2 * i + 1, 2 * i + 2].filter((f) => f < n).map((f) => casas[f]);
      frases.push(`${casas[i]} é pai de ${filhos.join(" e ")}`);
    }
    return {
      nos,
      linhas,
      descricao: n === 0 ? "Heap vazia." : frases.length ? `${frases.join(". ")}.` : `Só a raiz, ${casas[0]}.`,
      vetor: casas.map((v, i) => ({ casa: i, valor: String(v), pronto: i >= n, estado: estado(i) })),
    };
  }

  const CODIGO_DESCER = ["while (tem filho) {", "  int f = o filho que sai antes;", "  if (v[i] >= v[f]) break;", "  swap(v[i], v[f]);  i = f;", "}"];

  // Desce o valor da casa i num heap de máximo e fotografa cada comparação.
  function descer(foto, casas, n, i, base, dizer = "") {
    for (;;) {
      const filhos = [2 * i + 1, 2 * i + 2].filter((f) => f < n);
      if (filhos.length === 0) {
        foto(base, `${dizer}O ${casas[i]} não tem filhos. Está no lugar.`, casas, { n, atual: i }, {});
        return;
      }
      const f = filhos.reduce((a, b) => (casas[b] > casas[a] ? b : a));
      const quais = filhos.length === 2 ? `O maior filho do ${casas[i]} é o ${casas[f]}.` : `O ${casas[i]} só tem um filho, o ${casas[f]}.`;
      if (casas[i] >= casas[f]) {
        foto(base + 2, `${dizer}${quais} O ${casas[i]} é maior e fica.`, casas, { n, atual: i, marcados: filhos }, {});
        return;
      }
      trocar(casas, i, f);
      foto(base + 3, `${dizer}${quais} Ele sobe, e o ${casas[f]} desce para a casa ${f}.`, casas, { n, atual: f, marcados: [i] }, {});
      dizer = "";
      i = f;
    }
  }

  // Cada cena recebe foto(linha, texto, casas, marcas, saida, falha).
  const CENAS = {
    inserir: {
      titulo: "Inserir o 80: entra no fim e sobe",
      codigo: ["v.push_back(80);  i = v.size() - 1;", "while (i > 0) {", "  int pai = (i - 1) / 2;", "  if (v[i] <= v[pai]) break;", "  swap(v[i], v[pai]);  i = pai;", "}"],
      rodar(foto) {
        const v = [90, 70, 50, 40, 60, 30, 20];
        v.push(80);
        let i = 7;
        foto(0, "O 80 entra na primeira casa livre, a 7. A forma da árvore já está certa. Falta a ordem.", v, { atual: i }, {});
        while (v[i] > v[pai(i)]) {
          const p = pai(i);
          trocar(v, i, p);
          foto(4, `(${i} − 1) / 2 = ${p}. O pai era o ${v[i]}, que é menor. Os dois trocam.`, v, { atual: p, marcados: [i] }, {});
          i = p;
        }
        foto(3, `O pai agora é o ${v[pai(i)]}, que é maior. O 80 para aqui. O 50, o 60, o 30 e o 20 nem foram olhados.`, v, { atual: i, marcados: [pai(i)] }, {});
      },
    },
    remover: {
      titulo: "Remover o maior: o último vai para a raiz e desce",
      codigo: ["v[0] = v.back();  v.pop_back();", ...CODIGO_DESCER],
      rodar(foto) {
        const v = [90, 70, 50, 40, 60, 30, 20];
        foto(0, "O maior está sempre na raiz. Mas, se ela sair, fica um buraco.", v, { atual: 0, marcados: [6] }, { saiu: "nada" });
        v[0] = v.pop();
        foto(0, "O último valor, o 20, tapa o buraco. A forma está certa, mas a ordem não.", v, { atual: 0 }, { saiu: "90" });
        descer((l, t, c, m) => foto(l, t, c, m, { saiu: "90" }), v, v.length, 0, 1);
      },
    },
    filhoMenor: {
      titulo: "Erro: trocar com o filho menor",
      codigo: ["int f = 2 * i + 1;", "if (v[f + 1] < v[f]) f++;", "swap(v[i], v[f]);"],
      rodar(foto) {
        const v = [10, 40, 60, 20, 30];
        foto(0, "O 10 acabou de ir para a raiz e precisa descer. Os filhos são o 40 e o 60.", v, { atual: 0, marcados: [1, 2] }, {});
        foto(1, "Este código escolhe o menor dos dois, o 40.", v, { atual: 0, marcados: [1] }, {});
        trocar(v, 0, 1);
        foto(2, "O 40 virou pai do 60. Quem sobe precisa ser maior que o irmão. Por isso, sobe sempre o maior.", v, { atual: 1, errado: [0, 2] }, {}, "a raiz não é mais o maior valor");
      },
    },
    construir: {
      titulo: "Transformar um vetor em heap",
      codigo: ["for (int i = n / 2 - 1; i >= 0; i--) {", ...CODIGO_DESCER.map((l) => `  ${l}`), "}"],
      rodar(foto) {
        const v = [20, 80, 30, 40, 70, 90, 50];
        foto(0, "O vetor está fora de ordem. As folhas, das casas 3 a 6, não têm para onde descer. Começamos pelo último pai: 7 / 2 − 1 = 2.", v, { marcados: [2] }, {});
        for (let i = 2; i >= 0; i--) descer(foto, v, v.length, i, 1, `Casa ${i}. `);
        foto(6, "Todo pai é maior que os filhos: é uma heap. O vetor não ficou em ordem, e nem precisa.", v, {}, {});
      },
    },
    ordenar: {
      titulo: "Ordenar com a heap",
      codigo: ["// v já é uma heap de máximo", "for (int n = v.size() - 1; n > 0; n--) {", "  swap(v[0], v[n]);", "  descer(v, n, 0);", "}"],
      rodar(foto) {
        const v = [90, 70, 50, 40, 60];
        foto(0, "O maior está na raiz. Em ordem crescente, o lugar dele é a última casa.", v, { atual: 0 }, {});
        for (let n = 4; n > 0; n--) {
          trocar(v, 0, n);
          foto(2, `O ${v[n]} vai para a casa ${n} e não sai mais de lá. A heap agora tem ${n} ${n === 1 ? "valor" : "valores"}.`, v, { n, atual: 0 }, {});
          if (n === 1) break;
          const antes = v.slice();
          for (let i = 0; ;) {
            const f = [2 * i + 1, 2 * i + 2].filter((c) => c < n).reduce((a, b) => (a < 0 || v[b] > v[a] ? b : a), -1);
            if (f < 0 || v[i] >= v[f]) break;
            trocar(v, i, f);
            i = f;
          }
          foto(3, antes[0] === v[0] ? `O ${v[0]} já é o maior dos que sobraram e fica.` : `O ${antes[0]} desce, e o ${v[0]} vira a raiz.`, v, { n, atual: 0 }, {});
        }
        foto(4, "Sobrou um valor na heap, e ele já está no lugar. O vetor está em ordem.", v, { n: 0 }, {});
      },
    },
    maiores: {
      titulo: "Os 3 maiores, com uma heap de mínimo",
      codigo: ["for (int x : valores) {", "  melhores.inserir(x);", "  if (melhores.tamanho() > 3)", "    melhores.remover();  // sai o menor", "}"],
      rodar(foto) {
        const valores = [40, 90, 10, 70, 60];
        const v = [];
        const mostrar = (l, t, k, m = {}) => foto(l, t, v, m, { lidos: valores.slice(0, k).join(", ") || "nada" });
        const subir = () => { for (let i = v.length - 1; i > 0 && v[i] < v[pai(i)]; i = pai(i)) trocar(v, i, pai(i)); };
        valores.forEach((x, k) => {
          v.push(x);
          subir();
          mostrar(1, v.length > 3 ? `Entra o ${x}. São 4, e só cabem 3.` : k === 0 ? "Entra o 40. Nesta heap, a raiz é o menor: o pior dos melhores." : `Entra o ${x}. Ainda cabe.`, k + 1, { atual: v.indexOf(x) });
          if (v.length <= 3) return;
          const saiu = v[0];
          v[0] = v.pop();
          const f = v[2] < v[1] ? 2 : 1;
          if (v[f] < v[0]) trocar(v, 0, f);
          mostrar(3, `Sai o ${saiu}, que é a raiz. ${k === 4 ? "Acabaram os valores: ficaram os 3 maiores." : `Agora o pior dos melhores é o ${v[0]}.`}`, k + 1, { atual: 0 });
        });
      },
    },
    empate: {
      titulo: "Erro: empate fora da ordem de chegada",
      codigo: ["// só compara a prioridade", "bool antes(Pedido a, Pedido b) {", "  return a.prioridade > b.prioridade;", "}"],
      rodar(foto) {
        const v = ["A2", "B2", "C2"];
        foto(0, "Os pedidos A, B e C chegaram nessa ordem, todos com prioridade 2. A2 quer dizer: pedido A, prioridade 2.", v, { atual: 0 }, { saiu: "nada" });
        v[0] = v.pop();
        foto(2, "Sai o A. O último da heap, o C, vai para a raiz. O B não sobe, porque a prioridade dele não é maior.", v, { atual: 0, marcados: [1] }, { saiu: "A" });
        v[0] = v.pop();
        foto(2, "Agora sai o C. O B chegou antes e continua esperando.", v, { errado: [0] }, { saiu: "A, C" }, "o C passou na frente do B");
      },
    },
    chegada: {
      titulo: "Empate resolvido: a chegada também conta",
      codigo: ["bool antes(Pedido a, Pedido b) {", "  if (a.prioridade != b.prioridade)", "    return a.prioridade > b.prioridade;", "  return a.chegada < b.chegada;", "}"],
      rodar(foto) {
        const v = ["A2·1", "B2·2", "C2·3"];
        foto(0, "São os mesmos pedidos. Agora cada um também guarda o número de chegada. B2·2 quer dizer: pedido B, prioridade 2, segundo a chegar.", v, { atual: 0 }, { saiu: "nada" });
        v[0] = v.pop();
        foto(3, "Sai o A, e o C vai para a raiz. As prioridades empatam, então vale a chegada: o B vem antes.", v, { atual: 0, marcados: [1] }, { saiu: "A" });
        trocar(v, 0, 1);
        foto(3, "O B sobe.", v, { atual: 1, marcados: [0] }, { saiu: "A" });
        v[0] = v.pop();
        foto(3, "Sai o B, e o C fica por último. É a ordem de chegada.", v, { atual: 0 }, { saiu: "A, B" });
      },
    },
  };

  function rodar(nome) {
    const { titulo, codigo, rodar: acao } = CENAS[nome];
    const fotos = [];
    acao((linha, texto, casas, marcas, saida, falha = null) =>
      fotos.push({ linha, texto, falha, arvore: desenho(casas.slice(), marcas), saida: Object.entries(saida).map(([n, valor]) => ({ nome: n, valor })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
