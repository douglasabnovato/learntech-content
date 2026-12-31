// Projeto ou rotina, os três lados que se puxam, riscos em ordem e as conversas de um grupo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR");
  return motor({
    qual: {
      titulo: "É projeto?",
      codigo: ["tem começo e fim?", "entrega algo que ainda não existe daquele jeito?", "sim nas duas: projeto"],
      rodar(foto) {
        const L = [["montar a feira", true], ["varrer o pátio todo sábado", false], ["trocar o sistema da loja", true], ["atender no caixa", false]];
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Quatro trabalhos", itens: L.map(([n, p], i) => item(n, i < ate ? (p ? "projeto" : "operação") : "?", i === ate - 1 ? "atual" : "")) }], [conta("Projetos", ate ? L.slice(0, ate).filter(([, p]) => p).length : "…")]);
        ver(undefined, "Quatro trabalhos. Quais deles são projeto?", 0);
        ver(2, "Montar a feira pela primeira vez: tem fim, e ela ainda não existe.", 1);
        ver(0, "Varrer todo sábado não acaba nunca. É operação: ela se melhora.", 2);
        ver(2, "Trocar o sistema acaba no dia em que o novo entra.", 3);
        ver(0, "O caixa abre todo dia. Operação de novo.", 4);
      },
    },
    lados: {
      titulo: "Puxe um lado",
      codigo: ["mudou um lado: qual outro cede?", "ninguém cede: a qualidade cede"],
      rodar(foto) {
        const mesa = 4;
        const ver = (linha, texto, [mesas, dias, gente], muda = [], cabe = "…") => foto(linha, texto, [{ nome: "Os três lados", itens: [item("escopo", `${mesas} mesas`, muda.includes(0) ? "atual" : ""), item("tempo", `${dias} dias`, muda.includes(1) ? "atual" : ""), item("custo", `${gente} pessoas`, muda.includes(2) ? "atual" : "")] }, { nome: "Por baixo", itens: [item("qualidade", cabe === "…" ? "?" : cabe ? "inteira" : "cede, calada", cabe === "…" ? "" : cabe ? "pronto" : "marcado")] }], [conta("Mesas que dá para preparar", dias * gente * mesa)]);
        const da = ([mesas, dias, gente]) => mesas <= dias * gente * mesa;
        const plano = [24, 2, 3];
        const pedido = [36, 2, 3];
        ver(undefined, "Uma pessoa prepara 4 mesas por dia. Três pessoas em 2 dias dão conta de 24?", plano);
        ver(undefined, "Dão, e sem sobra. Os três lados combinam.", plano, [], da(plano));
        ver(0, "Agora pedem 36 mesas, na mesma data e com a mesma gente. O que cede?", pedido, [0]);
        ver(1, "Se ninguém mexe em nada, faltam 12 mesas, ou elas saem mal feitas.", pedido, [0], da(pedido));
        ver(0, "Com 3 dias em vez de 2, cabe.", [36, 3, 3], [1], da([36, 3, 3]));
        ver(0, "A data é fixa? Então, 5 pessoas em 2 dias. O custo cedeu.", [36, 2, 5], [2], da([36, 2, 5]));
      },
    },
    riscos: {
      titulo: "Que risco vem primeiro?",
      codigo: ["peso = chance × estrago", "ordene pelo peso", "aja no primeiro e refaça a conta"],
      rodar(foto) {
        const R = [["chuva no dia", 30, 1000], ["erro no cartaz", 10, 400], ["escola desiste", 5, 3000]];
        const peso = ([, c, e]) => (c * e) / 100;
        const ver = (linha, texto, lista, sabe = true, atual = -1) => foto(linha, texto, [{ nome: "Riscos, em reais", itens: lista.map((r, i) => item(r[0], sabe ? `${r[1]}% de ${br(r[2])}: ${br(peso(r))}` : `${r[1]}% de ${br(r[2])}`, i === atual ? "atual" : "")) }], [conta("Soma dos pesos", sabe ? `R$ ${br(lista.reduce((s, r) => s + peso(r), 0))}` : "…")]);
        const ordem = [...R].sort((a, b) => peso(b) - peso(a));
        const toldo = R.map((r) => (r[0].startsWith("chuva") ? [r[0], r[1], 200] : r)).sort((a, b) => peso(b) - peso(a));
        ver(undefined, "A escola desistir é o maior estrago. É por ela que se começa?", R, false);
        ver(0, "Chance vezes estrago: 300, 40 e 150 reais.", R);
        ver(1, "Em ordem, a chuva vem primeiro. A soma dá ideia da reserva: 490.", ordem, true, 0);
        ver(2, "Com um toldo emprestado, a chuva estraga só 200. Agora, a escola é a primeira.", toldo, true, 0);
      },
    },
    conversas: {
      titulo: "Quantas conversas?",
      codigo: ["conversas = pessoas × (pessoas − 1) ÷ 2"],
      rodar(foto) {
        const G = [2, 5, 10, 20];
        const pares = (n) => (n * (n - 1)) / 2;
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Tamanho do grupo", itens: G.map((n, i) => item(`${n} pessoas`, i < ate ? `${pares(n)}` : "?", i === ate - 1 ? "atual" : "")) }], [conta("Conversas possíveis", ate ? pares(G[ate - 1]) : "…")]);
        ver(undefined, "Duas pessoas têm uma conversa possível. E dez vezes mais gente, quantas terá?", 0);
        ver(0, "Duas: 2 × 1 ÷ 2 = 1.", 1);
        ver(0, "Cinco: 10.", 2);
        ver(0, "Dez: 45. O dobro de gente, mais de quatro vezes as conversas.", 3);
        ver(0, "Vinte: 190. Por isso existe um lugar só para os avisos.", 4);
      },
    },
  });
})();
