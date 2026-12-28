// Três noites de cópia, com e sem conferência, e a regra do dia 22 com a terça. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const noites = (titulo, confere, codigo, falas) => ({
    titulo, codigo,
    rodar(foto) {
      const NOITES = [["segunda", 12], ["terça", 0], ["quarta", 12]], disse = [];
      let copia = "nenhuma", tem = 0, k = 0;
      const ver = (linha) => foto(linha, falas[k++], [{ nome: "O que o script disse", itens: disse.map(([n, d, ruim]) => item(n, d, ruim ? "marcado" : "pronto")) }], [conta("Cópia guardada", copia), conta("Arquivos nela", tem)]);
      ver(0);
      for (const [noite, arquivos] of NOITES.slice(0, 2)) {
        if (confere && !arquivos) disse.push([noite, "ERRO: vazia", true]);
        else { copia = `de ${noite}`; tem = arquivos; disse.push([noite, "pronta", false]); }
        ver(confere && !arquivos ? 2 : confere ? 3 : 1);
      }
      ver(2);
    },
  });
  return motor({
    mente: noites("A cópia que mente", false, ["guarde por cima da anterior", "diga: pronta", "de manhã, alguém precisa dela"], ["Toda noite, um script copia a pasta dos documentos por cima da cópia anterior.", "Segunda: 12 arquivos copiados.", "Terça: a pasta estava vazia, por engano. Ele copiou o vazio e disse “pronta”.", "Quarta de manhã, alguém pede a ata. A cópia boa foi trocada por uma vazia."]),
    confere: noites("A cópia que confere", true, ["copie com um nome provisório", "abra a cópia e conte", "zero: avise e não troque nada", "certo: troque a de ontem"], ["Agora a cópia nova nasce com outro nome e é aberta antes de valer.", "Segunda: 12 arquivos. Conferiu e trocou.", "Terça: zero arquivos. O script avisou e não trocou.", "Quarta de manhã, a cópia de segunda ainda está lá, com 12 arquivos."]),
    regra: {
      titulo: "Dia 22 e terça",
      codigo: ["o dia do mês é 22?", "o dia da semana é terça?", "bateu um dos dois: roda", "nenhum bateu: não roda"],
      rodar(foto) {
        const DIAS = [19, 20, 22, 23, 26], vistos = [], nomes = ["dom", "seg", "ter", "qua", "qui", "sex", "sáb"];
        const roda = (d) => d === 22 || new Date(Date.UTC(2027, 0, d)).getUTCDay() === 2;
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Janeiro de 2027", itens: DIAS.map((d) => item(`${d}, ${nomes[new Date(Date.UTC(2027, 0, d)).getUTCDay()]}`, vistos.includes(d) ? (roda(d) ? "roda" : "não roda") : "", vistos.at(-1) === d ? "atual" : vistos.includes(d) && roda(d) ? "pronto" : "")) }], [conta("Vezes que rodou", vistos.filter(roda).length)]);
        ver(0, "A regra “15 8 22 * 2” parece dizer: terça-feira, dia 22.");
        for (const [d, linha, t] of [[19, 1, "Dia 19 é terça. Não é dia 22, mas roda."], [20, 3, "Dia 20 é quarta. Nenhum dos dois campos bate."], [22, 0, "Dia 22 é sexta, e roda também."], [23, 3, "Dia 23: não roda."], [26, 2, "Dia 26 é terça: roda. Com os dois campos preenchidos, basta um."]]) { vistos.push(d); ver(linha, t); }
      },
    },
  });
})();
