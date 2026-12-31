// Validar uma descrição, achar a menor diferença, juntar estados e achar um beco. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const RUIM = { alfabeto: ["0", "1"], estados: ["a", "b"], inicial: "a", finais: ["c"], passos: { a: { 0: ["a", "b"], 1: ["a"] }, b: { 2: ["a"], 1: ["d"] } } };
  // Cada erro diz a casa em que está.
  function validar(a, apostas) {
    const erros = [];
    for (const f of a.finais) if (!a.estados.includes(f)) erros.push(["finais", "c não existe"]);
    for (const [de, s] of Object.entries(a.passos))
      for (const [l, d] of Object.entries(s)) {
        if (!a.alfabeto.includes(l)) erros.push([`${de} com ${l}`, "letra desconhecida"]);
        for (const p of d) if (!a.estados.includes(p)) erros.push([`${de} com ${l}`, `${p} não existe`]);
        if (!apostas && d.length > 1) erros.push([`${de} com ${l}`, `${d.length} destinos`]);
      }
    if (!apostas) for (const e of a.estados) for (const l of a.alfabeto) if (!a.passos[e][l]) erros.push([`${e} com ${l}`, "falta o destino"]);
    return erros;
  }
  const PRECO = { inicial: "início", finais: ["inteiro", "decimal"], passos: { início: { D: "inteiro", P: "erro" }, inteiro: { D: "inteiro", P: "ponto" }, ponto: { D: "decimal", P: "erro" }, decimal: { D: "decimal", P: "erro" }, erro: { D: "erro", P: "erro" } } };
  const FROUXA = { inicial: "i", finais: ["n", "p"], passos: { i: { D: "n", P: "e" }, n: { D: "n", P: "p" }, p: { D: "p", P: "e" }, e: { D: "e", P: "e" } } };
  const aceita = (m, t) => m.finais.includes([...t].reduce((e, c) => m.passos[e][c], m.inicial));
  const GORDA = { a: { 0: "b", 1: "c" }, b: { 0: "c", 1: "b" }, c: { 0: "b", 1: "a" }, z: { 0: "z", 1: "a" } };
  return motor({
    validar: {
      titulo: "Cinco erros",
      codigo: ["o nome citado existe?", "a letra está no alfabeto?", "um destino só em cada casa?", "falta alguma casa?"],
      rodar(foto) {
        const casas = [["finais", "c"], ["a com 0", "a ou b"], ["a com 1", "a"], ["b com 0", "–"], ["b com 1", "d"], ["b com 2", "a"]];
        const ver = (linha, texto, casa, vistos, apostas = false) => { const erros = validar(RUIM, apostas).filter(([c]) => vistos.includes(c)); foto(linha, texto, [{ nome: "Estados a e b; letras 0 e 1; começa em a", itens: casas.map(([n, v]) => { const e = erros.find(([c]) => c === n); return item(n, e ? `${v}: ${e[1]}` : v, e ? "marcado" : n === casa ? "atual" : ""); }) }], [conta("Erros", vistos.length ? erros.length : "…")]); };
        ver(undefined, "A máquina não pode apostar. Quantos erros há nesta descrição?", "", []);
        ver(0, "O final é c, e só existem a e b.", "finais", ["finais"]);
        ver(2, "O a, com 0, vai para dois lugares.", "a com 0", ["finais", "a com 0"]);
        ver(0, "O b, com 1, vai para d, que não existe.", "b com 1", ["finais", "a com 0", "b com 1"]);
        ver(1, "O b lê 2, que não está no alfabeto.", "b com 2", ["finais", "a com 0", "b com 1", "b com 2"]);
        ver(3, "E ninguém disse aonde o b vai com 0. São cinco.", "b com 0", casas.map(([n]) => n));
        ver(2, "Se a máquina pudesse apostar, dois deles seriam permitidos.", "", casas.map(([n]) => n), true);
      },
    },
    diferenca: {
      titulo: "A menor diferença",
      codigo: ["teste os textos do menor ao maior", "as duas respondem igual? siga", "discordaram: é a resposta"],
      rodar(foto) {
        const ORDEM = [["", "vazio"], ["D", "5"], ["P", "."], ["DD", "55"], ["DP", "5."]];
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Preço, e a versão frouxa", itens: ORDEM.map(([t, nome], i) => { const r = [aceita(PRECO, t), aceita(FROUXA, t)]; return item(nome, i < n ? r.map((x) => (x ? "sim" : "não")).join(" e ") : "?", i >= n ? "" : r[0] !== r[1] ? "marcado" : i === n - 1 ? "atual" : "pronto"); }) }], [conta("Textos comparados", n)]);
        ver(undefined, "Uma expressão nova vai trocar a do preço. Elas aceitam os mesmos textos?", 0);
        ver(1, "O vazio: as duas recusam.", 1);
        ver(1, "Um dígito: as duas aceitam. Só um ponto: as duas recusam.", 3);
        ver(1, "Dois dígitos: iguais outra vez.", 4);
        ver(2, "Dígito e ponto: uma recusa, a outra aceita. É um teste pronto.", 5);
      },
    },
    juntar: {
      titulo: "Menos estados",
      codigo: ["tire quem ninguém alcança", "separe finais e não finais", "no grupo, alguém se comporta diferente?", "não: junte"],
      rodar(foto) {
        const ver = (linha, texto, vivos, grupos, quantos) => foto(linha, texto, [{ nome: "Estados, com o que leem", itens: Object.entries(GORDA).filter(([e]) => vivos.includes(e)).map(([e, s]) => item(e + ("ac".includes(e) ? ", final" : ""), `0: ${s[0]}; 1: ${s[1]}`, grupos.includes(e) ? "atual" : e === "z" && linha === 0 ? "marcado" : "")) }], [conta("Estados", quantos)]);
        ver(undefined, "Zeros em quantidade par, com quatro estados. Quantos bastam?", "abcz", "", 4);
        ver(0, "Nenhuma seta chega ao z. Ele pode sair.", "abcz", "", 4);
        ver(1, "Restam os finais, a e c, e o b, que não é final.", "abc", "ac", 3);
        ver(2, "Com 0, os dois vão ao b. Com 1, os dois ficam entre os finais.", "abc", "ac", 3);
        foto(3, "Nada separa a de c. Viram um só, e a máquina faz o mesmo.", [{ nome: "Estados, com o que leem", itens: [item("a e c, final", "0: b; 1: a e c", "pronto"), item("b", "0: a e c; 1: b", "")] }], [conta("Estados", 2)]);
      },
    },
    beco: {
      titulo: "O beco",
      codigo: ["comece pelos finais", "quem tem seta para eles também chega", "quem sobrou não chega nunca"],
      rodar(foto) {
        const SETAS = [["novo", "pago"], ["pago", "enviado"], ["pago", "em análise"]];
        const L = { novo: [55, 30], pago: [160, 30], enviado: [265, 30], "em análise": [160, 110] };
        const nomes = Object.keys(L);
        const ver = (linha, texto, chegam, fim = false) => { const e = Object.fromEntries(nomes.map((n) => [n, chegam.includes(n) ? "pronto" : fim ? "marcado" : ""])); foto(linha, texto, [{ nome: "Chega ao fim?", itens: nomes.map((n) => item(n, chegam.includes(n) ? "chega" : fim ? "não chega" : "?", e[n])) }], [conta("Sem saída", fim ? nomes.length - chegam.length : "…")], Passos.mapa(L, SETAS, 150, e, () => "", () => "", true)); };
        ver(undefined, "O pedido acaba em enviado. De toda situação se chega lá?", []);
        ver(0, "Ande de trás para a frente. Enviado é o fim.", ["enviado"]);
        ver(1, "De pago se vai a enviado: chega.", ["enviado", "pago"]);
        ver(1, "De novo se vai a pago: também chega.", ["enviado", "pago", "novo"]);
        ver(2, "De em análise não sai seta. O pedido fica preso ali.", ["enviado", "pago", "novo"], true);
      },
    },
  });
})();
