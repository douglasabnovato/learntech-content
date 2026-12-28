// Quatro argumentos sobre a chuva e o salão, testados contra as quatro situações possíveis. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const SITUACOES = [[true, true], [true, false], [false, true], [false, false]];
  const regra = (c, s) => !c || s;
  const cena = (titulo, frase, fim, outra, conclusao, textos) => ({
    titulo,
    codigo: ["se chover, a festa vai para o salão", frase, fim],
    rodar(foto) {
      let derrubou = false;
      SITUACOES.forEach(([c, s], i) => {
        const p = [regra(c, s), outra(c, s)], q = conclusao(c, s), cai = p.every(Boolean) && !q;
        const falha = p.indexOf(false);
        derrubou ||= cai;
        foto(falha < 0 ? 2 : falha, textos[i], [
          { nome: "A situação", itens: [item(c ? "choveu" : "não choveu", "", "atual"), item(s ? "foi no salão" : "foi na rua", "", "atual")] },
          { nome: "As frases, nesta situação", itens: [...p.map((ok, k) => item(k ? "2ª frase" : "1ª frase", ok ? "vale" : "✗ falha", ok ? "" : "marcado")), item("conclusão", q ? "vale" : "✗ falha", cai ? "marcado" : q && falha < 0 ? "pronto" : "")] },
        ], [conta("Esta situação derruba?", cai ? "sim" : "não"), conta("Argumento", derrubou ? "não vale" : i === 3 ? "válido" : "em teste")]);
      });
    },
  });
  return motor({
    condicao: cena("Choveu. E então?", "choveu", "logo, foi no salão", (c) => c, (c, s) => s, [
      "As duas frases valem, e a conclusão também. Esta situação não derruba.",
      "Choveu e a festa ficou na rua: a primeira frase falhou. Não serve para derrubar.",
      "Não choveu: a segunda frase falha. Não serve para derrubar.",
      "Não choveu, de novo. Nenhuma das quatro situações derruba: o argumento é válido.",
    ]),
    resultado: cena("Não foi no salão", "a festa não foi no salão", "logo, não choveu", (c, s) => !s, (c) => !c, [
      "A festa foi no salão: a segunda frase falha. Não serve para derrubar.",
      "Choveu e a festa ficou na rua: a primeira frase falhou. Não serve para derrubar.",
      "A festa foi no salão: a segunda frase falha outra vez.",
      "As duas frases valem, e a conclusão também. Nenhuma situação derruba: é válido.",
    ]),
    salao: cena("Foi no salão. Choveu?", "a festa foi no salão", "logo, choveu", (c, s) => s, (c) => c, [
      "Tudo vale. Um caso a favor não prova nada: continue procurando.",
      "A festa ficou na rua. A primeira frase falha, e a segunda também.",
      "As duas frases valem, e não choveu! O som pode ter queimado. O argumento caiu.",
      "A segunda frase falha. Já não importa: uma situação bastou para derrubar.",
    ]),
    seco: cena("Não choveu. E então?", "não choveu", "logo, não foi no salão", (c) => !c, (c, s) => !s, [
      "Choveu: a segunda frase falha. Não serve para derrubar.",
      "Choveu, e a festa ficou na rua. As duas frases falham.",
      "Não choveu, a regra foi cumprida, e a festa foi no salão. O argumento caiu.",
      "Aqui tudo vale. Não salva o argumento: a situação anterior já o derrubou.",
    ]),
  });
})();
