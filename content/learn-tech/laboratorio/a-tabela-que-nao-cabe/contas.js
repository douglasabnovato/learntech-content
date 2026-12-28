// O endereço em três partes, a TLB, o tamanho da página e a divisão dos quadros. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const milhar = (n) => n.toLocaleString("pt-BR");
  // Conta traduções perdidas ao andar numa tabela de n por n números de 8 bytes. Sai a menos recente.
  // As páginas ficam numa fila ligada, da mais antiga à mais nova: são um milhão de acessos por cena.
  function perdas(n, porLinha, lugares, pagina) {
    const paginas = Math.ceil((n * n * 8) / pagina);
    const [antes, depois] = [new Int32Array(paginas + 1), new Int32Array(paginas + 1)];
    const dentro = new Uint8Array(paginas);
    const PONTA = paginas;
    antes[PONTA] = depois[PONTA] = PONTA;
    const tirar = (p) => {
      depois[antes[p]] = depois[p];
      antes[depois[p]] = antes[p];
    };
    let faltas = 0;
    let quantas = 0;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const p = Math.floor(((porLinha ? i * n + j : j * n + i) * 8) / pagina);
        if (dentro[p]) tirar(p);
        else {
          faltas++;
          dentro[p] = 1;
          if (quantas === lugares) {
            const velha = depois[PONTA];
            tirar(velha);
            dentro[velha] = 0;
          } else quantas++;
        }
        antes[p] = antes[PONTA];
        depois[p] = PONTA;
        depois[antes[PONTA]] = p;
        antes[PONTA] = p;
      }
    return faltas;
  }
  function emVolta(paginas, quadros) {
    const na = [];
    let faltas = 0;
    for (let i = 0; i < 40; i++) {
      const p = i % paginas;
      const k = na.indexOf(p);
      if (k >= 0) na.splice(k, 1);
      else {
        faltas++;
        if (na.length === quadros) na.shift();
      }
      na.push(p);
    }
    return faltas;
  }
  return motor({
    cortar: {
      titulo: "O endereço 4.206.629",
      codigo: ["os 12 últimos bits: posição na página", "os 10 do meio: linha da segunda tabela", "os 10 primeiros: linha da principal"],
      rodar(foto) {
        const E = 4206629;
        const partes = [Math.floor(E / 2 ** 22), Math.floor(E / 2 ** 12) % 1024, E % 4096];
        const NOMES = ["principal", "segunda", "posição"];
        const ver = (linha, texto, quais) => foto(linha, texto, [{ nome: "As três partes", itens: partes.map((v, i) => item(quais.includes(i) ? v : "…", NOMES[i], quais[0] === i ? "atual" : "")) }], [conta("Conta de volta", quais.length === 3 ? milhar(partes[0] * 2 ** 22 + partes[1] * 4096 + partes[2]) : "…")]);
        ver(0, "Divida por 4.096. O resto é a posição dentro da página: 37.", [2]);
        ver(1, "Do que sobrou, divida por 1.024. O resto é 3: a linha da segunda tabela.", [1, 2]);
        ver(2, "E sobra 1: a linha da principal, que diz onde está a segunda.", [0, 1, 2]);
      },
    },
    niveis: {
      titulo: "Criar só o que se usa",
      codigo: ["a inteira: uma linha por página possível", "em dois níveis: a principal", "e um pedaço para cada 1.024 páginas em uso"],
      rodar(foto) {
        const usadas = [0, 1, 2, 1024, 2 ** 20 - 1];
        const ver = (linha, texto, pedacos, kb) => foto(linha, texto, [{ nome: "Páginas em uso", itens: usadas.map((p) => item(milhar(p), `pedaço ${milhar(Math.floor(p / 1024))}`, pedacos.includes(Math.floor(p / 1024)) ? "pronto" : "")) }], [conta("Tabelas", linha === 0 ? "1, inteira" : 1 + pedacos.length), conta("Tamanho", `${milhar(kb)} KB`)]);
        ver(0, "O programa usa cinco páginas. A tabela inteira tem 1.048.576 linhas de 4 bytes: 4 MB.", [], 4096);
        ver(1, "Em dois níveis, comece só com a principal: 4 KB.", [], 4);
        ver(2, "As páginas 0, 1 e 2 moram no mesmo pedaço. Crie um.", [0], 8);
        ver(2, "A 1.024 e a última pedem mais dois. Total: 16 KB, e não 4 MB.", [0, 1, 1023], 16);
      },
    },
    tlb: {
      titulo: "Linha, coluna e a TLB",
      codigo: ["1.000 por 1.000 números, 64 lugares", "por linha: a mesma página muitas vezes", "por coluna: outra página a cada número"],
      rodar(foto) {
        const vistos = [];
        for (const [linha, texto, nome, ...p] of [[1, "Por linha, cada página serve 512 vezes seguidas. Quase nada se perde.", "por linha", true, 64, 4096], [2, "Por coluna, quando se volta à página, ela já saiu. Um milhão de perdas.", "por coluna", false, 64, 4096], [2, "Com 1.024 lugares, a coluna inteira cabe, e a perda quase some.", "1.024 lugares", false, 1024, 4096], [2, "Ou páginas de 2 MB: quatro bastam para a tabela toda.", "páginas de 2 MB", false, 64, 2 ** 21]]) {
          vistos.push([nome, perdas(1000, ...p)]);
          foto(linha, texto, [{ nome: "Traduções perdidas", itens: vistos.map(([n, v], i) => item(milhar(v), n, i === vistos.length - 1 ? "atual" : "")) }], [conta("Acessos", milhar(1e6)), conta("Perdidas", milhar(vistos.at(-1)[1]))]);
        }
      },
    },
    tamanho: {
      titulo: "De que tamanho é a página?",
      codigo: ["programa de 1 MB, 8 bytes por linha da tabela", "tabela: menor com página grande", "sobra: meia página, em média"],
      rodar(foto) {
        const vistos = [];
        for (const [p, texto] of [[1024, "Página pequena: a tabela pesa 8.192, e a sobra, só 512."], [2048, "Dobrou a página: a tabela cai pela metade."], [4096, "Aqui a tabela e a sobra empatam, em 2.048 cada. É o menor total."], [8192, "Passou do ponto: agora é a sobra que cresce."], [65536, "Página enorme: quase tudo é sobra."]]) {
          const [tabela, sobra] = [(2 ** 20 / p) * 8, p / 2];
          vistos.push([p, tabela + sobra]);
          const menor = Math.min(...vistos.map((v) => v[1]));
          foto(p === 1024 ? 0 : p <= 4096 ? 1 : 2, texto, [{ nome: "Tabela mais sobra, em bytes", itens: vistos.map(([n, v], i) => item(milhar(v), `de ${milhar(n)}`, v === menor ? "pronto" : i === vistos.length - 1 ? "atual" : "")) }], [conta("Tabela", milhar(tabela)), conta("Sobra", milhar(sobra))]);
        }
      },
    },
    quadros: {
      titulo: "Seis quadros para dois",
      codigo: ["A dá voltas em 4 páginas; B, em 2", "divida os 6 quadros", "conte as faltas em 40 pedidos de cada"],
      rodar(foto) {
        for (const [a, linha, texto] of [[3, 1, "Metade para cada um. Parece justo: A falta sempre, e B quase nunca."], [4, 2, "4 e 2: cada um tem o que precisa. As faltas do A caem de 40 para 4."], [5, 2, "5 e 1: o A não melhora mais, e agora é o B que falta sempre."]]) {
          const f = [emVolta(4, a), emVolta(2, 6 - a)];
          foto(linha, texto, [{ nome: "Quadros", itens: [item(a, "para A", f[0] === 40 ? "marcado" : "pronto"), item(6 - a, "para B", f[1] === 40 ? "marcado" : "pronto")] }], [conta("Faltas de A", f[0]), conta("Faltas de B", f[1]), conta("Total", f[0] + f[1])]);
        }
      },
    },
  });
})();
