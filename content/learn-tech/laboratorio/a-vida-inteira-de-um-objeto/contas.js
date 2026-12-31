// Seguir as setas, testar todas as combinações, dar ordem às condições e tratar o que não está no desenho. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PRIMEIRA = [["livre", "alugar", "alugada"], ["alugada", "devolver", "em revisão"], ["alugada", "devolver", "aposentada"], ["reservada", "alugar", "alugada"], ["em revisão", "consertar", "livre"]];
  const CORRIGIDA = [["livre", "alugar", "alugada"], ["alugada", "devolver", "livre", "sem defeito"], ["alugada", "devolver", "em revisão", "com defeito"], ["em revisão", "consertar", "livre"], ["em revisão", "condenar", "aposentada"]];
  const COMBINACOES = [[true, true], [true, false], [false, true], [false, false]];
  const nome = ([d, m]) => `${d ? "com" : "sem"} defeito`.concat(m ? ", muito usada" : ", pouco usada");
  return motor({
    alcance: {
      titulo: "Aonde se chega?",
      codigo: ["marque o primeiro estado", "siga cada seta e marque o destino", "sobrou algum sem marca?"],
      rodar(foto) {
        const estados = ["livre", "alugada", "em revisão", "aposentada", "reservada"];
        const passo = (m) => [...new Set([...m, ...PRIMEIRA.filter(([de]) => m.includes(de)).map(([, , para]) => para)])];
        const ver = (linha, texto, m, antes = m, fim = false) => foto(linha, texto, [{ nome: "Estados da primeira versão", itens: estados.map((e) => item(e, m.includes(e) ? "chega" : fim ? "nunca chega" : "…", m.includes(e) ? (antes.includes(e) ? "pronto" : "atual") : fim ? "marcado" : "")) }], [conta("Marcados", m.length)]);
        const a = ["livre"];
        const b = passo(a);
        const c = passo(b);
        ver(0, "Comece em livre. Algum dos cinco estados vai ficar sem marca?", a, []);
        ver(1, "De livre, alugar leva a alugada.", b, a);
        ver(1, "De alugada, devolver leva a em revisão ou a aposentada.", c, b);
        ver(1, "De em revisão, consertar volta a livre. Nenhuma marca nova.", passo(c), c);
        ver(2, "Reservada ficou de fora: desenharam a saída e esqueceram a entrada.", c, c, true);
      },
    },
    combinacoes: {
      titulo: "Quatro combinações",
      codigo: ["com defeito: em revisão", "muito usada: aposentada", "conte as setas que servem"],
      rodar(foto) {
        const servem = ([defeito, usada]) => [defeito && "em revisão", usada && "aposentada"].filter(Boolean);
        const n = COMBINACOES.map((c) => servem(c).length);
        const ver = (linha, texto, ate) => foto(linha, texto, [{ nome: "Ao devolver", itens: COMBINACOES.map((c, i) => item(nome(c), i < ate ? `${n[i]} ${n[i] === 1 ? "seta" : "setas"}` : "…", i >= ate ? "" : n[i] === 1 ? "pronto" : "marcado")) }], [conta("Ambíguas", n.slice(0, ate).filter((x) => x > 1).length), conta("Buracos", n.slice(0, ate).filter((x) => x === 0).length)]);
        ver(0, "Duas condições de sim ou não dão quatro casos. Qual deles não tem para onde ir?", 0);
        ver(2, "Com defeito e muito usada: servem as duas setas. É ambíguo.", 1);
        ver(2, "Só com defeito: uma seta. Só muito usada: uma seta. Estes estão certos.", 3);
        ver(2, "Sem defeito e pouco usada: nenhuma. É o caso mais comum, e ela fica alugada.", 4);
      },
    },
    ordem: {
      titulo: "Senão, senão",
      codigo: ["com defeito? em revisão", "senão, muito usada? aposentada", "senão, livre"],
      rodar(foto) {
        const vai = ([defeito, usada]) => (defeito ? 0 : usada ? 1 : 2);
        const DESTINO = ["em revisão", "aposentada", "livre"];
        const ver = (linha, texto, ate, agora = -1) => foto(linha, texto, [{ nome: "Ao devolver", itens: COMBINACOES.map((c, i) => item(nome(c), i < ate ? DESTINO[vai(c)] : "…", i === agora ? "atual" : i < ate ? "pronto" : "")) }], [conta("Casos com um destino só", ate)]);
        ver(undefined, "As mesmas condições, agora em ordem. Para onde vai a que tem os dois problemas?", 0);
        ver(0, "A primeira pergunta ganha: em revisão. Alguém escolheu isso, e está escrito.", 1, 0);
        ver(0, "Só com defeito: em revisão também.", 2, 1);
        ver(1, "Só muito usada: passa pela primeira pergunta e para na segunda.", 3, 2);
        ver(2, "Nem uma nem outra: livre. O último senão tapa o buraco.", 4, 3);
      },
    },
    recusa: {
      titulo: "O que não está no desenho",
      codigo: ["há seta para este par?", "sim: mude de estado", "não: recuse, com aviso"],
      rodar(foto) {
        const estados = [...new Set(CORRIGIDA.flatMap(([de, , para]) => [de, para]))];
        const pares = new Set(CORRIGIDA.map(([de, ev]) => `${de} ${ev}`)).size;
        const casas = estados.length * new Set(CORRIGIDA.map(([, ev]) => ev)).size;
        const anda = (de, ev, condicao) => CORRIGIDA.find((s) => s[0] === de && s[1] === ev && (!s[3] || s[3] === condicao))?.[2];
        let agora = "livre";
        let recusas = 0;
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Estado da B1", itens: estados.map((e) => item(e, "", e === agora ? "atual" : "")) }], [conta("Recusas", recusas), conta("Pares com seta", `${pares} de ${casas}`)]);
        const pede = (ev, texto, condicao) => { const para = anda(agora, ev, condicao); if (para) agora = para; else recusas++; ver(para ? 1 : 2, texto); };
        ver(0, "A B1 está livre, na versão corrigida. De 16 pares, só 4 têm seta. E os outros 12?");
        pede("alugar", "Alugar: há seta. Ela passa a alugada.");
        pede("devolver", "Devolver com defeito: vai para a revisão.", "com defeito");
        pede("alugar", "Alguém tenta alugar assim mesmo. Não há seta: recuse e diga por quê.");
        pede("consertar", "Consertar: volta a livre. A recusa não estragou nada.");
      },
    },
  });
})();
