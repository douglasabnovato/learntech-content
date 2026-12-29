// Três decisões de quem lê em outra língua: parar ou seguir, que palavra guardar e se o livro serve. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const EN = { lang: "en" };
  return motor({
    seguir: {
      titulo: "Sigo, marco ou volto?",
      codigo: ["a frase faz sentido? siga", "a palavra voltou? marque", "perdeu a história? volte"],
      rodar(foto) {
        const P = [["lantern", "siga"], ["foggy", "siga"], ["lantern", "marque"], ["latch", "volte"]];
        const ver = (l, x, i, n, a, b) => foto(l, x, [{ nome: "Palavras novas, na ordem da história", itens: P.map(([p, d], k) => item(p, k < n ? d : "…", k === i ? "atual" : k < n ? (d === "siga" ? "pronto" : "marcado") : "", EN)) }], [conta("Seguiu sem parar", a), conta("Foi ao dicionário", b)]);
        ver(0, "Uma história nossa, contada em português, com três palavras novas em inglês. Uma delas volta.", -1, 0, 0, 0);
        ver(0, "“Ana acendeu a lantern e saiu no escuro.” Parar ou seguir?", 0, 0, 0, 0);
        ver(0, "Siga: é algo que dá luz, e a história continua clara.", 0, 1, 1, 0);
        ver(0, "“A rua estava foggy, e ela mal via o portão.” Parar ou seguir?", 1, 1, 1, 0);
        ver(0, "Siga: é algo que atrapalha a vista. (Era neblina.)", 1, 2, 2, 0);
        ver(1, "“No portão, a lantern apagou.” A palavra voltou. E agora?", 2, 2, 2, 0);
        ver(1, "Marque a lápis e siga: palavra que volta merece atenção depois.", 2, 3, 3, 0);
        ver(2, "“Ela puxou a latch, e só então entendeu o barulho.” Que barulho era? Aqui, você perdeu a história.", 3, 3, 3, 0);
        ver(2, "Volte um parágrafo. Se não resolver, procure só esta: latch é o trinco. Era ele que batia.", 3, 4, 3, 1);
        ver(undefined, "Quatro encontros com palavras novas, e só um foi parar no dicionário.", -1, 4, 3, 1);
      },
    },
    guardar: {
      titulo: "Que palavra guardar?",
      codigo: ["quantas vezes apareceu?", "sem ela, dá para entender?", "guarde com a frase"],
      rodar(foto) {
        const P = [["bridge", 3, "guardar"], ["owl", 1, "deixar"], ["spell", 1, "guardar"]];
        const ver = (l, x, i, n) => { const v = P.slice(0, n); foto(l, x, [{ nome: "Palavras novas de um conto", itens: P.map(([p, q, d], k) => item(p, k < n ? `${q} ${q === 1 ? "vez" : "vezes"}, ${d}` : `${q} ${q === 1 ? "vez" : "vezes"}`, k === i ? "atual" : k < n ? (d === "guardar" ? "pronto" : "marcado") : "", EN)) }], [conta("Guardar", v.filter((y) => y[2] === "guardar").length), conta("Deixar passar", v.filter((y) => y[2] === "deixar").length)]); };
        ver(0, "Um conto inventado, com três palavras novas. Qual merece cartão só por ter voltado?", -1, 0);
        ver(0, "bridge, ponte, apareceu três vezes. Quem volta merece cartão.", 0, 1);
        ver(1, "owl só apareceu uma vez, pousada num galho, e a história seguiu. Vale um cartão?", 1, 1);
        ver(1, "Deixe passar. owl é coruja, e o conto se entende sem ela.", 1, 2);
        ver(1, "spell também veio uma vez. Mas é a resposta: por que o rei dormiu cem dias?", 2, 2);
        ver(1, "Por causa de um feitiço, spell. Sem essa palavra, o conto não se entende.", 2, 3);
        ver(2, "Em cada cartão, escreva a frase inteira em que a palavra estava.", -1, 3);
        ver(undefined, "De três palavras novas, duas viraram cartão. A outra, se for importante, volta.", -1, 3);
      },
    },
    serve: {
      titulo: "Este livro serve?",
      codigo: ["conte as palavras da página", "tire as novas e divida", "compare com 98%"],
      rodar(foto) {
        const T = 300, L = [["livro A", 18], ["livro B", 9], ["livro C", 3]], pc = (n) => `${(100 * (T - n)) / T}%`;
        const ver = (l, x, i, n, marca = () => "") => foto(l, x, [{ nome: `Uma página de cada, com ${T} palavras`, itens: L.map(([p, v], k) => item(p, `${v} novas`, k === i ? "atual" : marca(k))) }], [conta("Conhece, em A, B e C", L.map(([, v], k) => (k < n ? pc(v) : "…")).join(", "))]);
        const conta1 = (k) => { const [p, v] = L[k]; return `${p[0].toUpperCase() + p.slice(1)}: ${T} − ${v} = ${T - v}. ${T - v} ÷ ${T} = ${pc(v)}.`; };
        ver(0, "Três livros inventados. Qual deles dá para ler corrido, sem parar a toda hora?", -1, 0);
        ver(1, conta1(0), 0, 1);
        ver(1, conta1(1), 1, 2);
        ver(1, conta1(2), 2, 3);
        ver(2, "Só o C passa dos 98%. O A é para estudar, com dicionário. E o B?", -1, 3, (k) => (k === 2 ? "pronto" : k === 0 ? "marcado" : ""));
        ver(undefined, "O B está perto. Alguns leitores conseguem com 95%: leia uma página e veja se a história corre.", -1, 3, (k) => (k === 2 ? "pronto" : k === 0 ? "marcado" : ""));
      },
    },
  });
})();
