// A biblioteca de ferramentas: a conversa vira peças, três pares criam uma aula, e onde mora a data. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;

  const AULAS = [["Ana", "furadeira", "sala 1"], ["Ana", "serrote", "sala 2"], ["Beto", "furadeira", "sala 2"]];
  const pares = (i, j) => [...new Set(AULAS.map((a) => `${a[i]} + ${a[j]}`))];

  return motor({
    conversa: {
      titulo: "A conversa vira peças",
      codigo: ["substantivo: guardo vários dados?", "verbo: quem se liga a quem?", "detalhe: de quem é o dado?", "número: existe sem o outro?", "“algumas são”: mudam os dados?"],
      rodar(foto) {
        const pecas = [];
        const ver = (linha, fala, texto, nova) => {
          if (nova) pecas.push(nova);
          foto(linha, texto, [{ nome: "Na conversa", itens: [item(`“${fala}”`, "", "marcado")] }, { nome: "No desenho", itens: pecas.map(([n, d], i) => item(n, d, nova && i === pecas.length - 1 ? "atual" : "pronto")) }], [conta("Peças no desenho", pecas.length)]);
        };
        ver(0, "moradores", "Vamos guardar mais de um dado sobre o morador? Pense antes de avançar.");
        ver(0, "moradores", "Sim: código, nome e telefone. Morador é uma entidade.", ["Morador", "entidade"]);
        ver(0, "ferramentas", "A ferramenta também tem código e nome. Aqui ela é o modelo: “furadeira”.", ["Ferramenta", "entidade"]);
        ver(3, "três iguais, numeradas", "O número 3 quer dizer algo sem a furadeira?");
        ver(3, "três iguais, numeradas", "Não. Exemplar é entidade fraca: a chave é a ferramenta mais o número.", ["Exemplar", "entidade fraca"]);
        ver(1, "emprestamos", "Quem se liga a quem: o morador à ferramenta, ou ao exemplar?");
        ver(1, "emprestamos", "Ao exemplar. Quem sai pela porta é a furadeira 1, e não a ideia de furadeira.", ["empresta", "relacionamento"]);
        ver(2, "o dia em que saiu", "De quem é esse dia: do morador, do exemplar ou do empréstimo?");
        ver(2, "o dia em que saiu", "Do empréstimo. O mesmo exemplar sai muitas vezes, cada vez num dia.", ["saiu, voltou", "dados da ligação"]);
        ver(4, "as elétricas", "As elétricas têm um dado que as outras não têm?");
        ver(4, "as elétricas", "Têm: a voltagem. Elétrica é uma especialização de Ferramenta.", ["Elétrica", "especialização"]);
      },
    },
    pares: {
      titulo: "Três pares criam uma aula",
      codigo: ["guarda só os pares, dois a dois", "para cada combinação possível:", "  os três pares existem?", "  sim: parece uma aula"],
      rodar(foto) {
        const [pf, fs, ps] = [pares(0, 1), pares(1, 2), pares(0, 2)];
        const vistas = [];
        const ver = (linha, texto, usados = []) => {
          const fileira = (nome, lista) => ({ nome, itens: lista.map((p) => item(p, "", usados.includes(p) ? "marcado" : "")) });
          foto(linha, texto, [{ nome: "Aulas que os pares deixam montar", itens: vistas.map((v, i) => item(v.nome, v.houve ? "houve" : "não houve", i === vistas.length - 1 && usados.length ? "atual" : "pronto")) }, fileira("Quem ensina o quê", pf), fileira("O quê, em que sala", fs), fileira("Quem usa que sala", ps)], [conta("Aulas de verdade", AULAS.length), conta("Aulas montadas", vistas.length)]);
        };
        ver(0, "Houve três aulas: Ana, furadeira, sala 1; Ana, serrote, sala 2; Beto, furadeira, sala 2. Guardamos só os pares.");
        for (const p of ["Ana", "Beto"]) for (const f of ["furadeira", "serrote"]) for (const s of ["sala 1", "sala 2"]) {
          const tres = [`${p} + ${f}`, `${f} + ${s}`, `${p} + ${s}`];
          if (!(pf.includes(tres[0]) && fs.includes(tres[1]) && ps.includes(tres[2]))) continue;
          const houve = AULAS.some((a) => a[0] === p && a[1] === f && a[2] === s);
          vistas.push({ nome: `${p}, ${f}, ${s}`, houve });
          ver(3, `${p}, ${f} e ${s}: os três pares existem. ${houve ? "Esta aula houve mesmo." : "Mas esta aula nunca houve!"}`, tres);
        }
        // O fecho resume a cena: nenhuma linha do método está rodando.
        ver(undefined, `Eram ${AULAS.length} aulas, e os pares montam ${vistas.length}. “Ensina” liga três coisas de uma vez, e fica numa tabela só.`);
      },
    },
    data: {
      titulo: "Onde mora o dia?",
      codigo: ["saiu: anota quem e quando", "voltou: anota o dia", "pergunta: quem estava com ela?"],
      rodar(foto) {
        const CAMPOS = ["quem", "saiu", "voltou"];
        const historia = [];
        let noExemplar = null;
        const linha3 = (r) => `${r.quem}: ${r.saiu} a ${r.voltou || "…"}`;
        const ver = (linha, texto, mudou) => foto(linha, texto, [{ nome: "Se o dia fica no exemplar", itens: CAMPOS.map((c) => item((noExemplar && noExemplar[c]) || "vazio", c, mudou ? "atual" : "")) }, { nome: "Se o dia fica no empréstimo", itens: historia.map((r, i) => item(linha3(r), "", mudou && i === historia.length - 1 ? "atual" : "pronto")) }], [conta("Saídas guardadas no exemplar", noExemplar ? 1 : 0), conta("Saídas guardadas no empréstimo", historia.length)]);
        const sai = (quem, saiu) => { noExemplar = { quem, saiu, voltou: "" }; historia.push({ quem, saiu, voltou: "" }); };
        const volta = (dia) => { noExemplar.voltou = dia; historia.at(-1).voltou = dia; };
        ver(0, "A furadeira 1 ainda não saiu. Vamos anotar o mesmo caso de dois jeitos.", false);
        sai("Ana", "02/05"); ver(0, "Ana leva a furadeira no dia 2. Os dois jeitos guardam.", true);
        volta("04/05"); ver(1, "Ana devolve no dia 4. Ainda não há diferença.", true);
        sai("Beto", "09/05"); ver(0, "Beto leva no dia 9. No exemplar só cabe um: a saída da Ana foi apagada.", true);
        const achou = historia.find((r) => r.saiu <= "03/05" && (!r.voltou || r.voltou >= "03/05"));
        ver(2, `Quem estava com ela no dia 3? O empréstimo responde: ${achou.quem}. O exemplar já não sabe.`, false);
      },
    },
  });
})();
