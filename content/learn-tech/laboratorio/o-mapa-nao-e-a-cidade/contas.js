// O que cada desenho responde, e o que esquece: o mapa do metrô, cinco desenhos, três distâncias e sessenta classes. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    mapa: {
      titulo: "O que o mapa esquece",
      codigo: ["escreva a pergunta", "guarde só o que responde a ela", "a pergunta mudou? mude o mapa"],
      rodar(foto) {
        const metros = [1200, 900, 400, 2100];
        const br = (n) => n.toLocaleString("pt-BR");
        const perto = metros.indexOf(Math.min(...metros));
        const ver = (linha, texto, distancias, marca = -1, troca = "…", menor = "…") => foto(linha, texto, [{ nome: "Trechos, da sua estação em diante", itens: metros.map((m, i) => item(`trecho ${i + 1}`, `${distancias ? `${br(m)} m` : "igual"}${i === 2 ? ", e troca" : ""}`, i === marca ? "atual" : "")) }], [conta("Paradas até a troca", troca), conta("Trecho mais curto", menor)]);
        ver(0, "O mapa desenha todos os trechos iguais. Dá para saber onde trocar de linha?", false);
        ver(1, "Dá: é só contar. São 3 paradas. As distâncias não fazem falta.", false, -1, 3);
        ver(0, "Outra pergunta: que trecho vale a pena fazer a pé? O mesmo mapa responde?", false, -1, 3);
        ver(2, "Não: nele, todos são iguais. Falta o que ele esqueceu de propósito.", false, -1, 3, "não diz");
        ver(2, "Um mapa com as distâncias responde: o trecho 3, com 400 metros.", true, perto, 3, `trecho ${perto + 1}`);
      },
    },
    perguntas: {
      titulo: "Cinco desenhos",
      codigo: ["leia a pergunta", "ache a palavra que manda nela", "escolha um desenho"],
      rodar(foto) {
        const DESENHOS = [["casos de uso", "quem"], ["classes", "quantos"], ["estados", "situação"], ["sequência", "quem chama"], ["atividades", "ao mesmo tempo"]];
        const ver = (linha, texto, palavra) => { const certo = DESENHOS.find(([, p]) => p === palavra); foto(linha, texto, [{ nome: "Os desenhos", itens: DESENHOS.map((d) => item(d[0], d[1], d === certo ? "atual" : "")) }], [conta("Responde", certo ? certo[0] : "…")]); };
        ver(0, "Uma bicicleta em revisão pode ser alugada? Que desenho responde?");
        ver(2, "Em revisão é uma situação. Quem mostra é o desenho de estados.", "situação");
        ver(0, "Um cliente pode ter dois aluguéis abertos?");
        ver(2, "Dois é quantidade. Está nas classes, com uma regra ao lado, por causa do abertos.", "quantos");
        ver(0, "Conferir a bicicleta e calcular o valor podem andar juntos?");
        ver(2, "Juntos é ao mesmo tempo: desenho de atividades.", "ao mesmo tempo");
      },
    },
    distancias: {
      titulo: "A que distância?",
      codigo: ["de longe: o assunto", "no meio: o sistema", "de perto: o programa"],
      rodar(foto) {
        const N = ["de longe", "no meio", "de perto"];
        const D = ["cliente leva e devolve", "sabe calcular o valor", "coluna NOT NULL"];
        const ver = (linha, texto, ditas, leitor = "…") => foto(linha, texto, [{ nome: "Aluguel, a três distâncias", itens: N.map((n, i) => item(n, D[i], ditas.includes(i) ? "atual" : "")) }], [conta("Distâncias na conversa", ditas.length), conta("Para quem", leitor)]);
        ver(undefined, "A mesma palavra, Aluguel, a três distâncias. Qual delas o dono da loja usa?", []);
        ver(0, "A de longe. Para ele, não existe coluna.", [0], "dono da loja");
        ver(2, "Quem programa responde falando da coluna. São duas distâncias na mesma conversa.", [0, 2], "ninguém");
        ver(1, "Combinem uma. No meio, os dois entendem: o aluguel sabe calcular o valor.", [1], "os dois");
      },
    },
    paginas: {
      titulo: "Sessenta classes",
      codigo: ["pares possíveis = n × (n − 1) ÷ 2", "separe por assunto", "some os pares de cada página"],
      rodar(foto) {
        const pares = (n) => (n * (n - 1)) / 2;
        const ver = (linha, texto, paginas, sabe = true) => foto(linha, texto, [{ nome: "Classes em cada página", itens: paginas.map((n, i) => item(n, `página ${i + 1}`)) }], [conta("Pares para olhar", sabe ? paginas.reduce((s, n) => s + pares(n), 0).toLocaleString("pt-BR") : "…")]);
        ver(0, "São 60 classes numa página. Quantos pares podem ter uma linha entre eles?", [60], false);
        ver(0, "São 1.770. Ninguém confere isso com os olhos.", [60]);
        ver(1, "Separe em 6 páginas de 10. O total cai pela metade, ou mais?", Array(6).fill(10), false);
        ver(2, "Muito mais: 45 por página, 270 ao todo. E cada página tem um assunto.", Array(6).fill(10));
      },
    },
  });
})();
