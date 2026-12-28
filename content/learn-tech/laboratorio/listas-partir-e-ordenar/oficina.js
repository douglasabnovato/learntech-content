// Roda os programas e fotografa cada passo.
// Script comum, e não módulo, para a página abrir com dois cliques, sem servidor.
globalThis.Oficina = (() => {
  const de = (inicio, fim) => Array.from({ length: Math.max(fim - inicio, 0) }, (_, i) => inicio + i);

  // Uma lista: os nós em ordem, com setas entre eles. nomes diz quem aponta para cada nó: { 0: "lento" }.
  // depois diz para onde vai a última seta: "fim", o valor para onde ela volta, ou nada.
  function lista(nome, valores, { atual = [], lidas = [], errado = [] } = {}, nomes = {}, depois = "fim") {
    const estado = (i) => (errado.includes(i) ? "errado" : atual.includes(i) ? "atual" : lidas.includes(i) ? "marcado" : "");
    const casas = valores.map((valor, i) => ({ valor: String(valor), rotulo: nomes[i] ?? "", estado: estado(i) }));
    return valores.length === 0 ? { nome: `${nome}: vazia`, casas, depois: null } : { nome, casas, depois };
  }
  // Junta os nomes de ponteiros que estão no mesmo nó.
  function apontar(ponteiros) {
    const nomes = {};
    for (const [nome, i] of Object.entries(ponteiros)) nomes[i] = nomes[i] ? `${nomes[i]}, ${nome}` : nome;
    return nomes;
  }

  // Cada cena recebe foto(linha, texto, listas, variaveis, falha).
  const CENAS = {
    meio: {
      titulo: "Achar o meio numa passada",
      codigo: ["No* lento = p;", "No* rapido = p->prox;", "while (rapido && rapido->prox) {", "  lento = lento->prox;", "  rapido = rapido->prox->prox;", "}", "return lento;"],
      rodar(foto) {
        const v = [4, 8, 1, 9, 3];
        let [lento, rapido] = [0, 1];
        const mostrar = (l, t, marcas) => foto(l, t, [lista("Lista", v, marcas ?? { atual: [lento], lidas: [rapido] }, apontar({ lento, rapido }))]);
        mostrar(1, "A lista não diz quantos nós tem. lento sai do começo e anda de 1 em 1. rapido sai um nó à frente e anda de 2 em 2.");
        while (rapido < v.length && rapido + 1 < v.length) {
          lento += 1;
          rapido += 2;
          mostrar(4, rapido < v.length ? `lento vai para o ${v[lento]}, e rapido, para o ${v[rapido]}.` : `lento vai para o ${v[lento]}, e rapido passa do fim.`);
        }
        mostrar(6, "Quem anda o dobro chegou ao fim, e o outro está no meio. A primeira metade termina no 1, e a segunda começa no 9.", { atual: [lento], lidas: de(0, lento) });
      },
    },
    partir: {
      titulo: "Partir a lista num valor",
      codigo: ["while (p && p->valor != x) {", "  anterior = p;  p = p->prox;", "}", "nova.primeiro = p;", "nova.ultimo = ultimo;", "anterior->prox = nullptr;", "ultimo = anterior;"],
      rodar(foto) {
        const v = [4, 8, 9, 3, 7];
        const x = 9;
        let p = 0;
        const nomes = () => apontar({ ...(p > 0 ? { anterior: p - 1 } : {}), p });
        foto(0, "Tudo a partir do 9 vai para uma lista nova. É preciso achar o 9 e saber quem vem antes dele.", [lista("Lista", v, { atual: [p] }, nomes())], { x });
        while (v[p] !== x) {
          p++;
          foto(1, v[p] === x ? "Achou o 9. anterior ficou no 8." : `O ${v[p - 1]} não é o 9. Os dois ponteiros andam.`, [lista("Lista", v, { atual: [p], lidas: de(0, p) }, nomes())], { x });
        }
        foto(4, "A lista nova começa no 9 e termina onde a antiga terminava. Por enquanto, os nós ainda estão ligados.", [lista("Lista", v, { atual: de(p, v.length) }, apontar({ anterior: p - 1, "nova.primeiro": p, "nova.ultimo": v.length - 1 }))], { x });
        foto(5, "Corta a seta do 8. Agora são duas listas.", [lista("Lista", v.slice(0, p), { atual: [p - 1] }), lista("Lista nova", v.slice(p))], { x });
        foto(6, "O 8 é o novo último. Nenhum nó foi criado nem copiado: mudaram só os endereços.", [lista("Lista", v.slice(0, p), {}, apontar({ ultimo: p - 1 })), lista("Lista nova", v.slice(p))], { x });
      },
    },
    semCorte: {
      titulo: "Erro: esquecer de cortar a seta",
      codigo: ["nova.primeiro = p;", "nova.ultimo = ultimo;", "// faltou anterior->prox = nullptr", "ultimo = anterior;", "}  // as listas acabam"],
      rodar(foto) {
        const [v, p] = [[4, 8, 9, 3, 7], 2];
        const comuns = de(p, v.length);
        foto(1, "A lista nova já sabe onde começa e onde termina.", [lista("Lista", v, { lidas: comuns }), lista("Lista nova", v.slice(p), { atual: [0, 2] })]);
        foto(3, "ultimo está certo, mas a seta do 8 ainda leva ao 9, e não ao fim. Quem percorre a lista antiga passa pelos cinco nós.", [lista("Lista", v, { atual: [p - 1], lidas: comuns }, { 1: "ultimo" }), lista("Lista nova", v.slice(p))]);
        foto(4, "Cada lista devolve os nós que alcança. O 9, o 3 e o 7 estão nas duas.", [lista("Lista", v, { errado: comuns }), lista("Lista nova", v.slice(p), { errado: [0, 1, 2] })], {}, "três nós devolvidos duas vezes");
      },
    },
    intercalar: {
      titulo: "Intercalar sem criar nós",
      codigo: ["while (a && b) {", "  if (b->valor < a->valor) {", "    // passa o nó de b", "  } else {", "    // passa o nó de a", "  }", "}", "// anexa o que sobrou"],
      rodar(foto) {
        let [a, b, pronta] = [[2, 7], [3, 5, 9], []];
        const mostrar = (l, t, marcaA = {}, marcaB = {}, marcaP = {}) => foto(l, t, [lista("a", a, marcaA), lista("b", b, marcaB), lista("Pronta", pronta, marcaP)]);
        mostrar(0, "Duas listas em ordem. O menor de todos só pode ser um dos dois primeiros.", { atual: [0] }, { atual: [0] });
        while (a.length > 0 && b.length > 0) {
          const veioDeB = b[0] < a[0];
          const [menor, outro] = veioDeB ? [b[0], a[0]] : [a[0], b[0]];
          if (veioDeB) b = b.slice(1);
          else a = a.slice(1);
          pronta = [...pronta, menor];
          mostrar(veioDeB ? 2 : 4, `Entre ${menor} e ${outro}, o ${menor} vai para o fim da pronta.`, {}, {}, { atual: [pronta.length - 1] });
        }
        const antes = pronta.length;
        pronta = [...pronta, ...a, ...b];
        [a, b] = [[], []];
        mostrar(7, "a acabou. O que sobrou de b já está em ordem e entra de uma vez, com uma seta só.", {}, {}, { atual: de(antes, pronta.length) });
      },
    },
    ordenar: {
      titulo: "Ordenar: partir e intercalar",
      codigo: ["No* ordenarNos(No* p) {", "  if (!p || !p->prox) return p;", "  // corta no meio", "  // ordena cada metade", "  // intercala as duas", "}"],
      rodar(foto) {
        const v = [6, 2, 9, 4];
        const mostrar = (l, t, partes, marcas = {}) => foto(l, t, partes.map((parte, i) => lista(partes.length === 1 ? "Lista" : `Parte ${i + 1}`, parte, marcas)));
        const cortar = (partes) => partes.flatMap((x) => [x.slice(0, Math.ceil(x.length / 2)), x.slice(Math.ceil(x.length / 2))]);
        const juntar = (partes) => de(0, partes.length / 2).map((i) => [...partes[2 * i], ...partes[2 * i + 1]].sort((x, y) => x - y));
        let partes = [v];
        mostrar(0, "Numa lista, não dá para saltar para uma posição. Partir e intercalar só andam para a frente.", partes);
        partes = cortar(partes);
        mostrar(2, "Corta no meio.", partes);
        partes = cortar(partes);
        mostrar(1, "Corta cada metade. Uma lista de 1 nó já está em ordem: é o caso base.", partes);
        partes = juntar(partes);
        mostrar(4, "Intercala de duas em duas: 2 e 6, 4 e 9.", partes, { atual: [0, 1] });
        partes = juntar(partes);
        mostrar(4, "Intercala as duas metades, e a lista está em ordem. No programa, uma metade fica pronta antes de a outra começar; aqui, elas andam juntas.", partes, { atual: de(0, 4) });
      },
    },
    repetidos: {
      titulo: "Tirar os repetidos",
      codigo: ["while (p && p->prox) {", "  No* seguinte = p->prox;", "  if (seguinte->valor == p->valor) {", "    p->prox = seguinte->prox;", "    delete seguinte;", "  } else p = seguinte;", "}"],
      rodar(foto) {
        let v = [2, 2, 5, 8, 8, 8];
        let p = 0;
        let sairam = 0;
        const mostrar = (l, t, marcas) => foto(l, t, [lista("Lista em ordem", v, marcas ?? { atual: [p] }, { [p]: "p" })], { saíram: sairam });
        mostrar(0, "Com a lista em ordem, os iguais são vizinhos. Basta comparar cada nó com o seguinte.");
        while (p + 1 < v.length) {
          if (v[p + 1] === v[p]) {
            const igual = v[p];
            v = v.filter((_, i) => i !== p + 1);
            sairam++;
            mostrar(4, `O seguinte também é ${igual}: sai. p fica parado, porque pode haver outro igual.`);
          } else {
            p++;
            mostrar(5, `O seguinte é diferente: p anda para o ${v[p]}.`);
          }
        }
        mostrar(6, "Não há mais seguinte: acabou, numa passada só.", { lidas: de(0, v.length) });
      },
    },
    aposDelete: {
      titulo: "Erro: ler o nó já devolvido",
      codigo: ["while (primeiro != nullptr) {", "  delete primeiro;", "  primeiro = primeiro->prox;", "}"],
      rodar(foto) {
        foto(0, "Um destrutor que devolve os nós, um por um.", [lista("Lista", [4, 8, 1], { atual: [0] }, { 0: "primeiro" })]);
        foto(1, "O nó do 4 foi devolvido, e a seta para o 8 foi junto.", [lista("Nó devolvido", ["?"], {}, { 0: "primeiro" }, null), lista("Resto da lista", [8, 1])]);
        foto(2, "O certo é guardar o próximo numa variável antes do delete.", [lista("Nó devolvido", ["?"], { errado: [0] }, { 0: "primeiro" }, null), lista("Resto da lista", [8, 1])], {}, "leu a seta de um nó que já foi devolvido");
      },
    },
    ciclo: {
      titulo: "A lista tem fim?",
      codigo: ["while (rapido && rapido->prox) {", "  lento = lento->prox;", "  rapido = rapido->prox->prox;", "  if (lento == rapido) return true;", "}", "return false;"],
      rodar(foto) {
        const v = [4, 8, 1, 9, 3];
        const volta = 2;
        const seguir = (i) => (i === v.length - 1 ? volta : i + 1);
        let [lento, rapido] = [0, 0];
        const mostrar = (l, t) => foto(l, t, [lista("Lista", v, { atual: [lento], lidas: [rapido] }, apontar({ lento, rapido }), v[volta])]);
        mostrar(0, "Por engano, a seta do 3 volta para o 1. Quem percorrer esta lista nunca para. Como descobrir?");
        do {
          lento = seguir(lento);
          rapido = seguir(seguir(rapido));
          mostrar(lento === rapido ? 3 : 2, lento === rapido ? `Os dois se encontraram no ${v[lento]}. Numa lista com fim, isso não acontece: rapido sairia na frente e acabaria primeiro.` : `lento está no ${v[lento]}, e rapido, no ${v[rapido]}.`);
        } while (lento !== rapido);
      },
    },
  };

  function rodar(qual) {
    const { titulo, codigo, rodar: acao } = CENAS[qual];
    const fotos = [];
    acao((linha, texto, faixas, variaveis = {}, falha = null) =>
      fotos.push({ linha, texto, falha, faixas, saida: Object.entries(variaveis).map(([nome, valor]) => ({ nome, valor: String(valor) })) }));
    return { titulo, codigo, fotos };
  }

  return { rodar, cenas: Object.keys(CENAS) };
})();
