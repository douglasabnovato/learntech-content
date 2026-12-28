// As inscrições do festival: achar a contradição, separar e juntar de volta, e o corte pelo título. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PLANILHA = [
    { pessoa: "p1", email: "ana@…", oficina: "o1", titulo: "Violão", local: "Casa Azul", endereco: "Rua A, 10" },
    { pessoa: "p1", email: "ana@…", oficina: "o2", titulo: "Canto", local: "Praça", endereco: "Rua B, 2" },
    { pessoa: "p2", email: "beto@…", oficina: "o1", titulo: "Violão", local: "Casa Azul", endereco: "Rua A, 10" },
    { pessoa: "p3", email: "caio@…", oficina: "o3", titulo: "Dança", local: "Casa Azul", endereco: "Rua A, 11" },
  ];
  const distintos = (lista) => [...new Set(lista)];

  return motor({
    contradiz: {
      titulo: "A planilha se contradiz",
      codigo: ["para cada linha da planilha:", "  anota o endereço do local", "  o local já tem outro: contradiz"],
      rodar(foto) {
        const achados = {};
        const ver = (linha, texto, i = -1) => foto(linha, texto, [{ nome: "Linhas da planilha", itens: PLANILHA.map((r, k) => item(r.local, r.endereco, k === i ? "marcado" : "")) }, { nome: "Endereços de cada local", itens: Object.entries(achados).map(([l, e]) => item(l, e.join(" e "), e.length > 1 ? "atual" : "pronto")) }], [conta("Locais com mais de um endereço", Object.values(achados).filter((e) => e.length > 1).length)]);
        ver(0, "Cada local deveria ter um endereço só. Os dados concordam?");
        PLANILHA.forEach((r, i) => {
          const tinha = achados[r.local] || [];
          const novo = !tinha.includes(r.endereco);
          achados[r.local] = novo ? [...tinha, r.endereco] : tinha;
          ver(novo && tinha.length ? 2 : 1, novo ? (tinha.length ? `${r.local} com ${r.endereco}, mas antes era ${tinha[0]}. A planilha se contradiz!` : `${r.local}, ${r.endereco}: primeira vez que este local aparece.`) : `${r.local}, ${r.endereco}: igual ao que já estava anotado.`, i);
        });
        ver(0, "O banco acha a contradição, mas não sabe qual é o certo. É preciso perguntar: é o número 10.");
      },
    },
    separar: {
      titulo: "Separar e juntar de volta",
      codigo: ["pessoa → e-mail", "local → endereço", "oficina → título, local", "(pessoa, oficina) → inscrição", "junta de volta pelas chaves"],
      rodar(foto) {
        const certa = PLANILHA.map((r) => (r.local === "Casa Azul" ? { ...r, endereco: "Rua A, 10" } : r));
        const tabelas = [["Pessoas", []], ["Locais", []], ["Oficinas", []], ["Inscrições", []]];
        const vezes = () => (tabelas[1][1].length ? tabelas[1][1].filter(([n]) => n === "Casa Azul").length : certa.filter((r) => r.local === "Casa Azul").length);
        const ver = (linha, texto, nova = -1, volta = []) => foto(linha, texto, [...tabelas.map(([nome, itens], k) => ({ nome, itens: itens.map(([n, d]) => item(n, d, k === nova ? "atual" : "pronto")) })), { nome: "Junção", itens: volta.map((n) => item(n, "", "atual")) }], [conta("Endereço da Casa Azul", `${vezes()} ${vezes() === 1 ? "vez" : "vezes"}`)]);
        const unicos = (f) => distintos(certa.map((r) => f(r).join("|"))).map((x) => x.split("|"));
        ver(0, "Já com o endereço certo, a Casa Azul aparece em 3 das 4 linhas da planilha. Cada seta vira uma tabela.");
        tabelas[0][1] = unicos((r) => [r.pessoa, r.email]); ver(0, "Sabendo a pessoa, sei o e-mail. São 3 pessoas, e o e-mail da Ana fica uma vez só.", 0);
        tabelas[1][1] = unicos((r) => [r.local, r.endereco]); ver(1, "Sabendo o local, sei o endereço. Agora a Casa Azul muda de endereço em uma linha.", 1);
        tabelas[2][1] = unicos((r) => [r.oficina, `${r.titulo}, ${r.local}`]); ver(2, "Sabendo a oficina, sei o título e o local. São 3 oficinas.", 2);
        tabelas[3][1] = unicos((r) => [`${r.pessoa}, ${r.oficina}`, ""]); ver(3, "Sobra a inscrição: quem está em qual oficina. São 4, como as linhas da planilha.", 3);
        const volta = tabelas[3][1].map(([c]) => { const [p, o] = c.split(", "); const [titulo, local] = tabelas[2][1].find(([n]) => n === o)[1].split(", "); return `${p}, ${titulo}, ${tabelas[1][1].find(([n]) => n === local)[1]}`; });
        ver(4, `Junta de volta: ${volta.length} linhas, como na planilha já corrigida. Nada se perdeu e nada foi inventado.`, -1, volta);
      },
    },
    titulo: {
      titulo: "Separar pelo título",
      codigo: ["corta em (oficina, título)", "corta em (título, local)", "junta pelo título", "  o par não existia: linha falsa"],
      rodar(foto) {
        const OFICINAS = [["o1", "Violão", "Casa Azul"], ["o4", "Violão", "Praça"]];
        const a = OFICINAS.map(([o, t]) => [o, t]);
        const b = OFICINAS.map(([, t, l]) => [t, l]);
        const volta = [];
        const ver = (linha, texto, i = -1, j = -1) => foto(linha, texto, [{ nome: "Oficina e título", itens: a.map(([o, t], k) => item(o, t, k === i ? "marcado" : "")) }, { nome: "Título e local", itens: b.map(([t, l], k) => item(t, l, k === j ? "marcado" : "")) }, { nome: "Junção pelo título", itens: volta.map((v, k) => item(`${v.o}, ${v.l}`, v.certa ? "certa" : "falsa", i >= 0 && k === volta.length - 1 ? "atual" : "pronto")) }], [conta("Oficinas de verdade", OFICINAS.length), conta("Linhas na junção", volta.length)]);
        ver(0, "Chegou uma segunda oficina de violão: a o1 é na Casa Azul, e a o4, na Praça. Alguém cortou a tabela pelo título.");
        a.forEach(([o, t], i) => b.forEach(([t2, l], j) => {
          if (t !== t2) return;
          const certa = OFICINAS.some((x) => x[0] === o && x[2] === l);
          volta.push({ o, l, certa });
          ver(certa ? 2 : 3, certa ? `${o} com ${l}: o título bate, e a linha é verdadeira.` : `${o} com ${l}: o título também bate, mas essa oficina não existe!`, i, j);
        }));
        ver(3, `Eram ${OFICINAS.length} oficinas, e voltaram ${volta.length}. O título não é chave: separe sempre pela chave.`);
      },
    },
  });
})();
