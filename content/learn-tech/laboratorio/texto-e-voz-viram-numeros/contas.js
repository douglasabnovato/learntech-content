// As letras que o separador perde, as três pastas, a dúvida, a ordem e o som medido devagar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const RECADOS = [
    ["o caminhão não passou na minha rua", "reclamação"], ["não passou de novo e o saco ficou na chuva", "reclamação"], ["o caminhão quebrou o meu portão", "reclamação"],
    ["que dia o caminhão passa na rua sete", "pergunta"], ["vocês recebem óleo de cozinha", "pergunta"], ["que horas a cooperativa abre", "pergunta"],
    ["tenho muito papelão para doar", "doação"], ["posso doar uma geladeira velha", "doação"], ["quero doar latas e papelão", "doação"],
  ];
  const PASTAS = ["reclamação", "pergunta", "doação"];
  const separar = (texto) => texto.toLowerCase().match(/\p{L}+/gu) ?? [];
  const daPasta = Object.fromEntries(PASTAS.map((p) => [p, RECADOS.filter((r) => r[1] === p).flatMap((r) => separar(r[0]))]));
  const todas = new Set(Object.values(daPasta).flat());
  const peso = (palavra, pasta) => Math.log((daPasta[pasta].filter((p) => p === palavra).length + 1) / (daPasta[pasta].length + todas.size));
  const notas = (palavras) => PASTAS.map((pasta) => Math.log(1 / 3) + palavras.filter((p) => todas.has(p)).reduce((s, p) => s + peso(p, pasta), 0));
  const virgula = (n, casas = 1) => (Object.is(n, -0) || Math.abs(n) < 1e-9 ? 0 : n).toFixed(casas).replace(".", ",").replace("-", "−");
  const distancia = (l) => [...l].sort((a, b) => b - a).slice(0, 2).reduce((a, b) => a - b);
  const fila = (l, casas) => PASTAS.map((p, i) => item(p, virgula(l[i], casas), distancia(l) > 1e-9 && l[i] === Math.max(...l) ? "pronto" : ""));
  const medir = (vibracoes) => Array.from({ length: 6 }, (_, i) => Math.sin((2 * Math.PI * vibracoes * i) / 10));
  return motor({
    letras: {
      titulo: "O que é uma letra?",
      codigo: ["passe para minúsculas", "corte com [a-z]", "corte com \\p{L}"],
      rodar(foto) {
        const T = "O caminhão NÃO passou!".toLowerCase();
        const ver = (linha, texto, l, ruins) => foto(linha, texto, [{ nome: "Pedaços", itens: l.map((p) => item(p, "", ruins(p))) }], [conta("Pedaços", l.length)]);
        ver(0, "Um recado de quatro palavras, já em minúsculas. O programa ainda não sabe onde cortar.", [T], () => "atual");
        ver(1, "Para [a-z], o “ã” não é letra. “Caminhão” e “não” se partem em dois.", T.match(/[a-z]+/g), (p) => (["o", "passou"].includes(p) ? "" : "marcado"));
        ver(2, "\\p{L} quer dizer qualquer letra. Agora são as quatro palavras.", separar(T), () => "pronto");
      },
    },
    pastas: {
      titulo: "Três pastas, uma nota",
      codigo: ["comece igual nas três pastas", "some a nota de cada palavra", "palavra nunca vista: ignore", "fique com a maior nota"],
      rodar(foto) {
        const P = separar("o caminhão não passou hoje");
        const TEXTOS = ["Antes da primeira palavra, as três pastas empatam: há três recados em cada uma.", "“O” aparece mais nas reclamações. Já pesa, embora diga pouco.", "“Caminhão” está em duas reclamações e numa pergunta. Em doação, nunca.", "“Não” só apareceu em reclamação, e a distância cresce.", "“Passou” também. As outras pastas perdem nota, mas não zeram, por causa do + 1.", "“Hoje” não está em nenhum recado do caderno. O programa pula, e nada muda.", "A maior nota é a menos negativa: reclamação."];
        TEXTOS.forEach((texto, n) => {
          const lidas = P.slice(0, n);
          const l = notas(lidas);
          foto(n === 0 ? 0 : n === 5 ? 2 : n === 6 ? 3 : 1, texto, [{ nome: "O recado", itens: P.map((p, i) => item(p, "", n < 6 && i === n - 1 ? (todas.has(p) ? "atual" : "marcado") : "")) }, { nome: "Nota de cada pasta", itens: fila(l) }], [conta("Distância até a segunda", virgula(distancia(l)))]);
        });
      },
    },
    duvida: {
      titulo: "A pasta “não sei”",
      codigo: ["calcule as três notas", "veja a distância entre as duas maiores", "menos de 1: mande para a Ivone"],
      rodar(foto) {
        const ver = (recado, linha, texto, manda, engana) => {
          const l = notas(separar(recado));
          foto(linha, texto, [{ nome: "O recado", itens: [item(recado, "", manda || engana ? "marcado" : "atual")] }, { nome: "Nota de cada pasta", itens: fila(l, 2) }], [conta("Distância até a segunda", virgula(distancia(l), 2)), conta("Quem decide", manda ? "Ivone" : "o programa")]);
        };
        ver("quero doar um sofá", 1, "“Quero” e “doar” bastam. A distância é grande, e o programa decide.", false);
        ver("que dia abre", 1, "As três palavras só aparecem em perguntas. Outra decisão fácil.", false);
        ver("adorei o trabalho de vocês", 2, "Um elogio! Sem pasta para ele, “pergunta” ganha por um fio. Melhor não confiar.", true);
        ver("oi", 2, "Nenhuma palavra conhecida: empate nas três. O limite de 1 é escolha nossa.", true);
        ver("adorei o caminhão novo", 1, "Outro elogio, e o limite não pega: “caminhão” puxa para reclamação. Leia também uma amostra.", false, true);
      },
    },
    ordem: {
      titulo: "Quem mordeu quem?",
      codigo: ["conte palavras soltas", "conte pares de palavras"],
      rodar(foto) {
        const solta = (t) => separar(t).sort();
        const pares = (t) => separar(t).slice(1).map((p, i) => `${separar(t)[i]} ${p}`);
        const ver = (linha, texto, frases, f) => {
          const [a, b] = frases.map(f);
          const iguais = [...a].sort().join() === [...b].sort().join();
          foto(linha, texto, frases.map((t, i) => ({ nome: `Frase ${i + 1}: ${t}`, itens: [a, b][i].map((p) => item(p, "", [b, a][i].includes(p) ? "marcado" : "pronto")) })), [conta("Para o programa, são", iguais ? "a mesma frase" : "frases diferentes")]);
        };
        const MORDIDA = ["o cachorro mordeu o carteiro", "o carteiro mordeu o cachorro"], CAMINHAO = ["quebrou, não passou", "passou, não quebrou"];
        ver(0, "Na sacola, a ordem se perde. As duas frases viram as mesmas cinco palavras.", MORDIDA, solta);
        ver(1, "Aos pares, uma peça de cada frase é só dela: quem vem antes de “mordeu”.", MORDIDA, pares);
        ver(0, "Outro caso, agora com “não”. Soltas, as três palavras são as mesmas.", CAMINHAO, solta);
        ver(1, "Aos pares, “não passou” e “não quebrou” viram peças diferentes.", CAMINHAO, pares);
      },
    },
    som: {
      titulo: "O som que não existia",
      codigo: ["meça 10 vezes por segundo", "guarde só os números", "compare com outra vibração"],
      rodar(foto) {
        const linhaDe = (v, ate, sinal = 1) => medir(v).slice(0, ate).map((x, i) => item(virgula(sinal * x, 2), `medida ${i + 1}`, i === ate - 1 ? "atual" : ""));
        const ver = (linha, texto, fileiras, n) => foto(linha, texto, fileiras, [conta("Medidas guardadas", n)]);
        ver(0, "O som vibra 7 vezes por segundo. O microfone mede 10 vezes por segundo.", [{ nome: "Som de 7 vibrações", itens: linhaDe(7, 1) }], 1);
        ver(0, "Entre uma medida e outra, o som sobe e desce, e ninguém anota.", [{ nome: "Som de 7 vibrações", itens: linhaDe(7, 3) }], 3);
        ver(1, "Do som, sobram estes seis números.", [{ nome: "Som de 7 vibrações", itens: linhaDe(7, 6).map((i) => ({ ...i, estado: "" })) }], 6);
        ver(2, "Um som de 3 vibrações dá os mesmos números, com o sinal trocado. Para o ouvido, tanto faz.", [{ nome: "Som de 7 vibrações", itens: linhaDe(7, 6).map((i) => ({ ...i, estado: "marcado" })) }, { nome: "Som de 3 vibrações", itens: linhaDe(3, 6).map((i) => ({ ...i, estado: "marcado" })) }], 6);
        ver(2, "Para guardar 7 vibrações, é preciso medir mais de 14 vezes por segundo.", [{ nome: "Vibrações que cabem, medindo 10 vezes", itens: [item("menos de 5", "a metade de 10", "pronto"), item("7", "vira um som de 3", "marcado")] }], 6);
      },
    },
  });
})();
