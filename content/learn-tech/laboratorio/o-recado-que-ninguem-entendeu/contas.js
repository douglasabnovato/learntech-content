// O recado que ganha peças, o pedido sem nome, o número sem unidade e o caminho com retorno. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // Cada interpretação cai quando o recado ganha a peça que a desmente.
  const LEITURAS = [["a Dona Célia não vem", 1], ["não haverá sessão", 9], ["é para eu escolher outro filme", 1], ["será nesta ou na outra quinta?", 2], ["é para eu avisar o público?", 3]];
  return motor({
    recado: {
      titulo: "O recado ganha peças",
      codigo: ["“quinta não vai dar, vejam aí”", "+ o quê", "+ quando", "+ quem faz", "+ como dar retorno"],
      rodar(foto) {
        const PECAS = [["não vai dar", "vago"], ["sem sessão: o salão está sem luz", "o quê"], ["nesta quinta, dia 12", "quando"], ["Renato avisa na página", "quem"], ["responda “feito”", "retorno"]];
        const TEXTOS = ["O recado original. Cinco pensamentos possíveis, e todos fazem sentido.", "Dizendo o que houve, duas leituras caem. Ninguém mais procura outro filme.", "A data acaba com a dúvida da quinta. “Amanhã” não resolveria para quem lê depois.", "Com o nome, o Renato sabe que é com ele. Os outros também sabem.", "Sobrou uma leitura só. E o “feito” vai mostrar que a tarefa ficou pronta."];
        TEXTOS.forEach((texto, n) => {
          const vivas = LEITURAS.filter(([, cai]) => cai > n);
          foto(n, texto, [{ nome: "O recado", itens: PECAS.slice(n ? 1 : 0, n + 1).map(([p, d], i, l) => item(p, d, n === 0 ? "marcado" : i === l.length - 1 ? "atual" : "")) }, { nome: "O que se pode entender", itens: vivas.map(([l]) => item(l, "", vivas.length === 1 ? "pronto" : "")) }], [conta("Leituras possíveis", vivas.length)]);
        });
      },
    },
    alguem: {
      titulo: "Alguém pode avisar?",
      codigo: ["“alguém pode avisar?”", "cada um espera o outro", "“Renato, você avisa até terça, às 20h?”", "“feito”"],
      rodar(foto) {
        const ver = (linha, texto, estados, feitas) => foto(linha, texto, [{ nome: "O grupo", itens: ["Renato", "Iara", "Beto"].map((n, i) => item(n, ...estados[i])) }], [conta("Avisos enviados", feitas)]);
        ver(0, "O pedido vai para todos. Leram os três.", [["leu", ""], ["leu", ""], ["leu", ""]], 0);
        ver(1, "Cada um tem um bom motivo para esperar. Neste exemplo, ninguém avisa.", [["“a Iara deve ver”", "marcado"], ["“o Beto está livre”", "marcado"], ["“isso é com o Renato”", "marcado"]], 0);
        ver(2, "Agora há um nome, um dia e uma hora. O Renato pode aceitar, ou dizer que não consegue.", [["é com ele", "atual"], ["leu", ""], ["leu", ""]], 0);
        ver(3, "Avisou, e contou que avisou. A Dona Célia não precisa perguntar de novo.", [["“feito”", "pronto"], ["leu", ""], ["leu", ""]], 1);
      },
    },
    unidade: {
      titulo: "O número chegou inteiro",
      codigo: ["envia: 8", "lê com a própria unidade", "envia: 8 pés", "confere: “2,4 metros?”"],
      rodar(foto) {
        const PE = 0.3048;
        const metros = (n) => `${n.toFixed(1).replace(".", ",")} m`;
        const ver = (linha, texto, a, b, falta) => foto(linha, texto, [{ nome: "Quem mandou", itens: [item(a[0], a[1], a[2] ?? "")] }, { nome: "Quem leu", itens: b ? [item(b[0], b[1], b[2] ?? "")] : [] }], [conta("Diferença na tela", falta)]);
        ver(0, "“A tela tem 8 de largura.” Quem escreveu mediu em pés, e não disse.", ["8", "pensou em pés", "atual"], null, "ninguém notou");
        ver(1, "Quem leu usa metros. Comprou um pano de 8 metros, para uma tela de 2,4.", ["8", `eram ${metros(8 * PE)}`], ["8 m", "de pano", "marcado"], metros(8 - 8 * PE));
        ver(2, "Com a unidade escrita, dá para converter: 8 vezes 0,3048.", ["8 pés", "a unidade foi junto", "atual"], [metros(8 * PE), "depois da conta"], metros(0));
        ver(3, "E a pergunta de volta fecha o caminho. Uma linha evita comprar mais que o triplo do pano.", ["8 pés", "“isso mesmo”", "pronto"], [metros(8 * PE), "“2,4 metros?”", "pronto"], metros(0));
      },
    },
    canal: {
      titulo: "Por onde mandar?",
      codigo: ["vão consultar depois?", "é urgente?", "é delicado?", "foi decidido na conversa?"],
      rodar(foto) {
        const CASOS = [["o endereço novo do salão", "mensagem em lugar fixo", "Todos vão procurar isso de novo. Precisa ficar guardado num lugar que se ache."], ["o público já está na porta", "ligação", "Não dá para esperar alguém abrir o grupo. Na ligação, você sabe se a pessoa ouviu."], ["o som do Beto não está bom", "conversa, a dois", "Por escrito, o tom se perde. No grupo, vira vergonha."], ["combinamos trocar o dia", "escrita, logo depois", "Falado, cada um se lembrará de um jeito. Uma linha escrita guarda o combinado."]];
        CASOS.forEach(([caso, canal, texto], n) => foto(n, texto, [{ nome: "O assunto", itens: [item(caso, "", "atual")] }, { nome: "O canal de cada um", itens: CASOS.slice(0, n + 1).map(([, c], i) => item(c, "", i === n ? "pronto" : "")) }], [conta("Assuntos resolvidos", n + 1)]));
      },
    },
  });
})();
