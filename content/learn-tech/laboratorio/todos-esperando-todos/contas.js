// Duas pessoas e duas coisas: o impasse, a mesma ordem, o prazo e o tudo ou nada. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const sala = (titulo, codigo, coisas, pessoas, acoes) => ({
    titulo,
    codigo,
    rodar(foto) {
      const dono = {}, espera = {};
      for (const [linha, texto, faz] of acoes) {
        if (faz) faz({
          pega: (p, ...cs) => { const falta = cs.filter((c) => dono[c]); if (falta.length) throw new Error(`${p} pegou ${falta}`); cs.forEach((c) => { dono[c] = p; }); delete espera[p]; },
          espera: (p, c) => { if (!dono[c]) throw new Error(`${c} está livre`); espera[p] = c; },
          solta: (p) => { Object.keys(dono).forEach((c) => { if (dono[c] === p) delete dono[c]; }); delete espera[p]; },
        });
        // Há impasse se, seguindo "espera por" e "está com", alguém volta a si mesmo.
        const volta = pessoas.some((p) => { let q = p; for (let i = 0; i < pessoas.length; i++) { q = dono[espera[q]]; if (!q) return false; if (q === p) return true; } return false; });
        foto(linha, texto, [
          { nome: "As coisas", itens: coisas.map((c) => item(c, dono[c] ? `com ${dono[c]}` : "livre", dono[c] ? "pronto" : "")) },
          { nome: "As pessoas", itens: pessoas.map((p) => item(p, espera[p] ? `espera: ${espera[p]}` : "andando", espera[p] ? "marcado" : "")) },
        ], [conta("Impasse", volta ? "sim" : "não")]);
      }
    },
  });
  const DUAS = ["chave", "projetor"], AB = ["Ana", "Beto"];
  return motor({
    impasse: sala("Cada um numa ordem", ["pegue a primeira coisa", "peça a segunda", "ocupada: espere sem soltar"], DUAS, AB, [
      [0, "Ana vai pegar a chave e depois o projetor. Beto, o projetor e depois a chave."],
      [0, "Ana pegou a chave.", (x) => x.pega("Ana", "chave")],
      [0, "Beto pegou o projetor.", (x) => x.pega("Beto", "projetor")],
      [2, "Ana quer o projetor. Está com Beto: ela espera, sem soltar a chave.", (x) => x.espera("Ana", "projetor")],
      [2, "Beto quer a chave. Está com Ana. O círculo fechou: vão esperar para sempre.", (x) => x.espera("Beto", "chave")],
    ]),
    ordem: sala("Os dois na mesma ordem", ["primeiro a chave", "depois o projetor", "use e devolva tudo"], DUAS, AB, [
      [0, "O combinado: a chave vem sempre antes do projetor."],
      [0, "Ana pegou a chave.", (x) => x.pega("Ana", "chave")],
      [0, "Beto quer a chave e espera. Ele ainda não segura nada.", (x) => x.espera("Beto", "chave")],
      [1, "O projetor está livre. Ana pega.", (x) => x.pega("Ana", "projetor")],
      [2, "Ana deu a palestra e devolveu os dois.", (x) => x.solta("Ana")],
      [0, "Beto pega a chave.", (x) => x.pega("Beto", "chave")],
      [1, "E o projetor. Não há ordem de chegada que trave estes dois.", (x) => x.pega("Beto", "projetor")],
    ]),
    prazo: sala("Esperou demais, devolve", ["pegue o que puder", "ocupada: espere um prazo", "venceu: solte tudo e tente depois", "conseguiu: use e devolva"], DUAS, AB, [
      [0, "As ordens continuam trocadas. O que muda é o prazo de Beto."],
      [0, "Cada um pegou a sua primeira coisa.", (x) => { x.pega("Ana", "chave"); x.pega("Beto", "projetor"); }],
      [1, "Os dois esperam, e o círculo se fechou.", (x) => { x.espera("Ana", "projetor"); x.espera("Beto", "chave"); }],
      [2, "O prazo de Beto venceu. Ele solta o projetor e vai tentar mais tarde.", (x) => x.solta("Beto")],
      [0, "Ana pega o projetor e anda.", (x) => x.pega("Ana", "projetor")],
      [3, "Ana devolve tudo. Beto pode tentar de novo.", (x) => x.solta("Ana")],
    ]),
    tudo: sala("Tudo ou nada", ["peça tudo de uma vez", "falta algo: não leve nada", "use e devolva tudo"], ["mesa", "extensão", "panela"], ["Milho", "Som"], [
      [0, "Festa junina. Milho quer mesa e panela. Som quer extensão e mesa."],
      [0, "Milho pede as duas. Estão livres.", (x) => x.pega("Milho", "mesa", "panela")],
      [1, "Som pede as duas. Falta a mesa: não leva nem a extensão, que continua livre.", (x) => x.espera("Som", "mesa")],
      [2, "Milho devolve.", (x) => x.solta("Milho")],
      [0, "Agora Som leva as duas. Ninguém segurou uma coisa esperando outra.", (x) => x.pega("Som", "extensão", "mesa")],
    ]),
  });
})();
