// As arrumações de uma gramática, com os textos conferidos a cada etapa. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ler = (l) => Object.fromEntries(l.map((x) => { const [n, r] = x.split(" → "); return [n, r.split(" | ").map((y) => (y === "ε" ? [] : y.split(" ")))]; }));
  // Todos os textos de até `max` letras que a gramática gera.
  function textos(l, max) {
    const g = ler(l);
    const t = Object.fromEntries(Object.keys(g).map((n) => [n, new Set()]));
    for (let mudou = true; mudou;) {
      mudou = false;
      for (const n in g)
        for (const r of g[n]) {
          let f = [""];
          for (const s of r) f = f.flatMap((a) => (s in g ? [...t[s]] : [s]).map((b) => a + b)).filter((x) => x.length <= max);
          for (const x of f) if (!t[n].has(x)) { t[n].add(x); mudou = true; }
        }
    }
    return t[Object.keys(g)[0]].size;
  }
  const INICIO = ["S → A S B | C", "A → a", "B → b | ε", "C → D | c", "D → d D", "E → e"];
  const LIMPA = ["S → A S B | C", "A → a", "B → b | ε", "C → c"];
  const SEM = ["S → A S B | A S | C", "A → a", "B → b", "C → c"];
  const DIRETA = ["S → A S B | A S | c", "A → a", "B → b"];
  const CHOMSKY = ["S → A X | A S | c", "A → a", "B → b", "X → S B"];
  const GREIBACH = ["S → a S B | a S | c", "B → b"];
  const regras = (l, novas = [], ruins = []) => [{ nome: "Regras", itens: l.map((x) => item(x, "", ruins.includes(x[0]) ? "marcado" : novas.includes(x[0]) ? "atual" : "")) }];
  const ver = (foto) => (linha, texto, l, novas, ruins, sabe = true) => foto(linha, texto, regras(l, novas, ruins), [conta("Textos de até 7 letras", sabe ? textos(l, 7) : "…")]);
  return motor({
    limpar: {
      titulo: "Inúteis e vazias",
      codigo: ["gera algum texto?", "alguém chega nele?", "pode sumir? escreva com e sem"],
      rodar(foto) {
        const v = ver(foto);
        v(undefined, "Seis nomes. Quais nunca aparecem num texto pronto?", INICIO, [], [], false);
        v(0, "O D só vira mais D: nunca acaba.", INICIO, [], ["D"]);
        v(1, "O E acaba, mas ninguém chega nele.", INICIO, [], ["D", "E"]);
        v(1, "Sem os dois, os textos são os mesmos.", LIMPA, ["C"], []);
        v(2, "O B pode sumir. O S ganha a versão sem ele, e a regra vazia sai.", SEM, ["S", "B"], []);
      },
    },
    formas: {
      titulo: "Chomsky e Greibach",
      codigo: ["só repassa? copie", "duas partes ou uma letra", "uma letra na frente"],
      rodar(foto) {
        const v = ver(foto);
        v(undefined, "A regra S → C só repassa. O que fazer com ela?", SEM, [], ["C"]);
        v(0, "Copie para o S o que o C faz. O C ficou inútil e saiu.", DIRETA, ["S"], []);
        v(1, "A S B tem três partes. X fica com as duas últimas: é Chomsky.", CHOMSKY, ["S", "X"], []);
        v(2, "Ou, da anterior, troque o A pela letra dele: é Greibach.", GREIBACH, ["S"], []);
      },
    },
    esquerda: {
      titulo: "A recursão à esquerda",
      codigo: ["A → A x | y", "vira A → y R", "e R → x R | ε"],
      rodar(foto) {
        const antes = ["E → E + n | n"];
        const depois = ["E → n R", "R → + n R | ε"];
        const v = ver(foto);
        v(0, "E começa chamando E. Uma função assim nunca para. Que textos ela gera?", antes, [], ["E"], false);
        v(0, "Um n, e depois quantos + n se quiser. Até 7 letras, são quatro textos.", antes, ["E"], []);
        v(1, "Então comece pelo n, e deixe o resto para um nome novo.", depois, ["E"], []);
        v(2, "R põe mais um + n, ou some. Os textos são os mesmos.", depois, ["R"], []);
      },
    },
    ordem: {
      titulo: "Quantas regras nascem",
      codigo: ["cada um que some dobra as versões", "tire a que ficou vazia", "em pares, no máximo três"],
      rodar(foto) {
        const partes = (n) => 2 ** n - 1;
        const ver = (linha, texto, n, sabe = true) => foto(linha, texto, [{ nome: `Uma regra com ${n} nomes que podem sumir`, itens: [item("inteira", sabe ? `${partes(n).toLocaleString("pt-BR")} regras` : "?", sabe ? "atual" : ""), item("em pares", sabe ? `até ${3 * (n - 1)} regras` : "?", sabe ? "pronto" : "")] }], [conta("Nomes", n)]);
        ver(undefined, "S → A B C, e os três podem sumir. Quantas regras o S passa a ter?", 3, false);
        ver(0, "Cada um está ou não está: 8 versões. Menos a vazia, 7.", 3);
        ver(0, "Com dez nomes, mais de mil.", 10);
        ver(2, "Quebre em pares antes: cada par vira três, no máximo.", 10);
      },
    },
  });
})();
