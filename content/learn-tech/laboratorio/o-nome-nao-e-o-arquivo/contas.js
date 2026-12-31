// Um disco de faz de conta: pasta, nós e blocos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const novo = () => ({ pasta: {}, nos: {}, livre: Array(6).fill(true), dados: Array(6).fill("") });
  function gravar(d, nome, texto) {
    const partes = texto.match(/[\s\S]{1,4}/g);
    const lugares = d.livre.flatMap((l, i) => (l ? [i] : [])).slice(0, partes.length);
    partes.forEach((p, i) => {
      d.livre[lugares[i]] = false;
      d.dados[lugares[i]] = p;
    });
    const n = 2 + Object.keys(d.nos).length;
    d.nos[n] = { nomes: 1, blocos: lugares };
    d.pasta[nome] = n;
  }
  function apagar(d, nome) {
    const n = d.pasta[nome];
    delete d.pasta[nome];
    if (--d.nos[n].nomes === 0) {
      for (const b of d.nos[n].blocos) d.livre[b] = true;
      delete d.nos[n];
    }
  }
  const fileiras = (d, mudou = "") => [
    { nome: "Pasta: nome e número do nó", itens: Object.entries(d.pasta).map(([n, no]) => item(n, `nó ${no}`, mudou === n ? "atual" : "")) },
    { nome: "Nós", itens: Object.entries(d.nos).map(([n, no]) => item(`nó ${n}`, `${no.nomes} nome${no.nomes === 1 ? "" : "s"}, bloco${no.blocos.length === 1 ? "" : "s"} ${no.blocos.join(" e ")}`)) },
    { nome: "Blocos do disco", itens: d.dados.map((t, i) => item(t ? `"${t}"` : "…", `${i}, ${d.livre[i] ? "livre" : "em uso"}`, d.livre[i] ? "nada" : "")) },
  ];
  return motor({
    nomes: {
      titulo: "Criar, dar outro nome, apagar",
      codigo: ["grave bom dia em a.txt", "dê também o nome c.txt", "apague a.txt", "apague c.txt"],
      rodar(foto) {
        const d = novo();
        const ver = (linha, texto, mudou) => foto(linha, texto, fileiras(d, mudou), [conta("Blocos em uso", d.livre.filter((l) => !l).length), conta("Dá para ler pelo nome?", Object.keys(d.pasta).length ? "sim" : "não")]);
        ver(0, "Um disco vazio, com blocos de 4 letras.", "");
        gravar(d, "a.txt", "bom dia");
        ver(0, "Dois blocos, um nó que diz onde eles estão, e um nome na pasta.", "a.txt");
        d.pasta["c.txt"] = d.pasta["a.txt"];
        d.nos[2].nomes++;
        ver(1, "O segundo nome aponta para o mesmo nó. Nenhum bloco novo.", "c.txt");
        apagar(d, "a.txt");
        ver(2, "Saiu um nome. O nó ainda tem outro, e o conteúdo fica.", "");
        apagar(d, "c.txt");
        ver(3, "Saiu o último. Os blocos estão livres, e o texto continua lá, para quem souber ler.", "");
        gravar(d, "z.txt", "oi");
        ver(3, "Só um arquivo novo apaga de verdade, e só onde ele cai: sobrou o \"dia\".", "z.txt");
      },
    },
    luz: {
      titulo: "A luz acabou no meio",
      codigo: ["marque os blocos", "crie o nó", "ponha o nome na pasta", "com o diário: anote tudo antes"],
      rodar(foto) {
        const ver = (linha, texto, feitos, sobra) => foto(linha, texto, [{ nome: "O que já foi feito", itens: ["blocos", "nó", "nome"].map((x, i) => item(x, feitos.includes(i) ? "gravado" : "faltou", feitos.includes(i) ? "pronto" : "marcado")) }], [conta("O que sobrou", sobra)]);
        ver(0, "Parou depois dos blocos: estão ocupados, e não são de ninguém. Espaço perdido.", [0], "espaço sem dono");
        ver(1, "Parou depois do nó: o arquivo existe, e ninguém consegue chamá-lo.", [0, 1], "arquivo sem nome");
        ver(3, "Com o diário, as três mudanças são anotadas antes. Parou na anotação? Ignora-se.", [], "tudo como antes");
        ver(3, "Parou depois da anotação completa? Na volta, refaz-se tudo o que está nela.", [0, 1, 2], "arquivo inteiro");
      },
    },
    porcima: {
      titulo: "Gravar por cima, ou ao lado?",
      codigo: ["por cima: o velho some primeiro", "ao lado: grave config.novo", "leve ao disco", "troque o nome, de uma vez"],
      rodar(foto) {
        const ver = (linha, texto, itens, seCair) => foto(linha, texto, [{ nome: "No disco", itens }], [conta("Se a luz cair agora", seCair)]);
        ver(0, "Por cima, no meio da gravação: metade do novo, e o velho já se foi.", [item("config", "pela metade", "marcado")], "perde os dois");
        ver(1, "Ao lado: o velho fica inteiro enquanto o novo é escrito.", [item("config", "velho, inteiro"), item("config.novo", "pela metade", "atual")], "fica o velho");
        ver(2, "Peça para levar ao disco. Sem isso, o novo pode estar só na memória.", [item("config", "velho, inteiro"), item("config.novo", "inteiro", "atual")], "fica o velho");
        ver(3, "Trocar o nome é uma operação só. Quem lê vê o velho ou o novo, nunca um pedaço.", [item("config", "novo, inteiro", "pronto")], "velho ou novo, inteiro");
      },
    },
  });
})();
