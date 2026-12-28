// Juntar dois montes pelas frentes, com e sem cuidado no empate, e separar em volta do pivô. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const rotulo = (c) => (c.de ? `${c.de}, dia ${c.dia},` : `${c.dia}`);
  const ver1 = (c, estado = "") => (c.de ? item(c.de, `dia ${c.dia}`, estado) : item(c.dia, "", estado));

  const juntar = (titulo, codigo, a, b, direitaPassa, fim) => ({
    titulo,
    codigo,
    rodar(foto) {
      const esquerda = [...a];
      const direita = [...b];
      const saida = [];
      let comparou = 0;
      const ver = (linha, texto, frentes = "", nova = 0) =>
        foto(
          linha,
          texto,
          [
            { nome: "Monte da esquerda", itens: esquerda.map((c, i) => ver1(c, i ? "" : frentes)) },
            { nome: "Monte da direita", itens: direita.map((c, i) => ver1(c, i ? "" : frentes)) },
            { nome: "Saída", itens: saida.map((c, i) => ver1(c, i >= saida.length - nova ? "atual" : "pronto")) },
          ],
          [conta("Comparações", comparou)],
        );
      ver(0, "Cada monte já está em ordem. Só as duas frentes interessam.", "marcado");
      while (esquerda.length && direita.length) {
        comparou++;
        const [e, d] = [esquerda[0], direita[0]];
        const passa = direitaPassa(d, e);
        const empate = e.dia === d.dia;
        ver(1, `Nas frentes, ${rotulo(e)} e ${rotulo(d)}${e.de ? "" : ":"} ${empate ? "há empate" : passa ? "a da direita é menor" : "a da esquerda é menor"}.`.replace(", há", ": há").replace(", a da", ": a da"), "marcado");
        saida.push((passa ? direita : esquerda).shift());
        ver(passa ? 2 : 3, `Sai a da ${passa ? "direita" : "esquerda"}: ${rotulo(saida.at(-1)).replace(/,$/, "")}.`, "", 1);
      }
      const sobra = esquerda.length ? esquerda : direita;
      const n = sobra.length;
      saida.push(...sobra.splice(0));
      ver(4, `Um monte acabou. ${n === 1 ? "A caixa que sobrou desce" : `As ${n} que sobraram descem`} sem comparar. ${fim}`, "", n);
    },
  });
  const p = (de, dia) => ({ de, dia });
  const n = (...l) => l.map((dia) => ({ dia }));
  const CERTO = ["enquanto há caixa nos dois:", "  olha as duas frentes", "  direita menor? sai a direita", "  senão, sai a esquerda", "a sobra desce inteira"];

  return motor({
    juntar: juntar("Juntar dois montes", CERTO, n(5, 12, 40), n(18, 27, 33), (d, e) => d.dia < e.dia, "Foram 5 comparações para 6 caixas."),
    empate: juntar("O empate, com cuidado", CERTO, [p("Ana", 7), p("Beto", 20)], [p("Caio", 20), p("Dina", 25)], (d, e) => d.dia < e.dia, "O Beto, que chegou antes do Caio, saiu antes."),
    descuido: juntar("O empate, com descuido", ["enquanto há caixa nos dois:", "  olha as duas frentes", "  direita menor ou igual? sai ela", "  senão, sai a esquerda", "a sobra desce inteira"], [p("Ana", 7), p("Beto", 20)], [p("Caio", 20), p("Dina", 25)], (d, e) => d.dia <= e.dia, "O Caio passou à frente do Beto, que chegou antes."),
    separar: {
      titulo: "Separar pelo pivô",
      codigo: ["põe o pivô no fim", "para cada uma das outras:", "  é menor que o pivô?", "  se sim, vai para a fronteira", "o pivô vai para a fronteira"],
      rodar(foto) {
        const l = [40, 12, 33, 5, 27, 18];
        const fim = l.length - 1;
        let comparou = 0;
        let fronteira = 0;
        const ver = (linha, texto, estados = {}) =>
          foto(linha, texto, [{ nome: "O monte", itens: l.map((v, i) => item(v, i === fim && linha < 4 ? "pivô" : i < fronteira ? "menor" : " ", estados[i] ?? "")) }], [conta("Comparações", comparou), conta("Menores até aqui", fronteira)]);
        ver(0, "O pivô é o 18, que já está no fim. As outras cinco vão ser comparadas só com ele.", { [fim]: "marcado" });
        for (let i = 0; i < fim; i++) {
          comparou++;
          const menor = l[i] < l[fim];
          ver(2, `${l[i]} é menor que 18? ${menor ? "Sim." : "Não: fica onde está."}`, { [i]: "atual", [fim]: "marcado" });
          if (menor) {
            [l[i], l[fronteira]] = [l[fronteira], l[i]];
            fronteira++;
            ver(3, `O ${l[fronteira - 1]} vai para a posição ${fronteira - 1} e troca com o ${l[i]}. A fronteira anda uma casa.`, { [fronteira - 1]: "atual", [fim]: "marcado" });
          }
        }
        [l[fronteira], l[fim]] = [l[fim], l[fronteira]];
        ver(4, `O 18 vai para a posição ${fronteira}, e dali não sai mais: menores de um lado, maiores do outro.`, { [fronteira]: "atual" });
      },
    },
  });
})();
