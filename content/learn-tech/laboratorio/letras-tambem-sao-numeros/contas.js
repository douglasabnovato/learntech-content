// Do número da letra aos bytes, as três contagens de um nome e a ordem do texto. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const hexa = (b) => b.toString(16).toUpperCase().padStart(2, "0");
  // Quantos bytes o UTF-8 usa, pelo número da letra.
  const quantos = (c) => ((n) => (n < 128 ? 1 : n < 2048 ? 2 : n < 65536 ? 3 : 4))(c.codePointAt(0));

  const montar = (titulo, letra, comecos, fim) => ({
    titulo,
    codigo: ["acha o número do caractere", "quantos bytes ele pede?", "completa com zeros à esquerda", "corta para caber nos lugares", "põe o começo de cada byte", "escreve em hexadecimal"],
    rodar(foto) {
      const n = letra.codePointAt(0);
      const casas = comecos.map((c) => 8 - c.length);
      const lugares = casas.reduce((s, c) => s + c, 0);
      const cheio = n.toString(2).padStart(lugares, "0");
      let i = 0;
      const partes = casas.map((c) => cheio.slice(i, (i += c)));
      const bytes = partes.map((p, k) => comecos[k] + p);
      const saida = [conta("Caractere", letra), conta("Número dele", n.toLocaleString("pt-BR"))];
      const pos = (l, estado) => l.map((x) => item(x, "", estado));
      foto(0, `No Unicode, o ${letra} é o número ${n.toLocaleString("pt-BR")}.`, [{ nome: "Em binário", itens: pos([n.toString(2)], "atual") }], saida);
      foto(1, `${n.toLocaleString("pt-BR")} passa de ${comecos.length === 2 ? 127 : "2.047"}: pede ${comecos.length} bytes. Tirando os começos, sobram ${lugares} lugares.`, [{ nome: "Começos fixos", itens: pos(comecos, "atual") }, { nome: "Em binário", itens: pos([n.toString(2)], "") }], saida);
      foto(2, `O número tem ${n.toString(2).length} bits. Com zeros à esquerda, enche os ${lugares} lugares.`, [{ nome: "Completo", itens: pos([cheio], "atual") }], saida);
      foto(3, `Corta em ${casas.slice(0, -1).join(", ")} e ${casas.at(-1)}: é o que cabe em cada byte.`, [{ nome: "Cortado", itens: pos(partes, "atual") }], saida);
      foto(4, "Cada pedaço ganha o seu começo. É ele que diz quantos bytes vêm juntos.", [{ nome: "Bytes", itens: partes.map((p, k) => item(bytes[k], `${comecos[k]} + ${p}`, "atual")) }], saida);
      foto(5, fim, [{ nome: "Bytes", itens: bytes.map((b) => item(hexa(parseInt(b, 2)), b, "atual")) }], saida);
    },
  });

  return motor({
    til: montar("O ã em dois bytes", "ã", ["110", "10"], "O ã ocupa dois bytes: C3 A3. Num endereço de página, ele aparece como %C3%A3."),
    euro: montar("O € em três bytes", "€", ["1110", "10", "10"], "O € ocupa três bytes: E2 82 AC. A receita é a mesma, com um pedaço a mais."),
    tamanho: {
      titulo: "Quantos lugares ocupa?",
      codigo: ["para cada pedaço do nome:", "  conta os caracteres", "  conta as unidades de 16 bits", "  conta os bytes em UTF-8", "diz qual das três usou"],
      rodar(foto) {
        const PARTES = [
          ["Le", "Duas letras comuns: 2 em qualquer conta."],
          ["õ", "O õ é um caractere só, e pede dois bytes."],
          ["es da Vila ", "Letras comuns e espaços: 1 em cada conta, por letra."],
          ["🦁", "O leão é um caractere. O JavaScript conta 2 unidades, e são 4 bytes."],
        ];
        const soma = { c: 0, u: 0, b: 0 };
        const vistos = [];
        const ver = (linha, texto) =>
          foto(linha, texto, [{ nome: "Pedaços já contados", itens: vistos.map((p, i) => item(p.trim(), "", i === vistos.length - 1 && linha < 4 ? "atual" : "")) }], [conta("Caracteres", soma.c), conta("Unidades do JavaScript", soma.u), conta("Bytes em UTF-8", soma.b)]);
        ver(0, "O nome é “Leões da Vila 🦁”. Tente adivinhar: quantos lugares ele ocupa?");
        for (const [p, texto] of PARTES) {
          vistos.push(p);
          soma.c += [...p].length;
          soma.u += p.length;
          soma.b += [...p].reduce((s, c) => s + quantos(c), 0);
          ver(3, texto);
        }
        ver(4, "15, 16 ou 19: nenhuma está errada. Ao escrever “no máximo 20”, diga 20 o quê.");
      },
    },
    ordem: {
      titulo: "O 10 antes do 2",
      codigo: ["compara o primeiro caractere", "  empatou? compara o seguinte", "  diferente? o menor vem antes", "como número, compara o valor"],
      rodar(foto) {
        const fileira = (l, estado) => ({ nome: "Na ordem", itens: l.map((x, i) => item(x, "", i < estado ? "pronto" : "")) });
        const ver = (linha, texto, l, prontos, a, b) => foto(linha, texto, [fileira(l, prontos)], a ? [conta(`Número do caractere ${a}`, a.charCodeAt(0)), conta(`Número do caractere ${b}`, b.charCodeAt(0))] : [conta("Comparação", linha === 3 ? "pelo valor" : "pelos caracteres")]);
        ver(0, "As camisas 10, 9 e 2 foram guardadas como texto. Em que ordem elas saem?", ["10", "9", "2"], 0);
        ver(2, "Compara “10” com “2”: o caractere 1 é o número 49, e o 2 é o 50. O “10” vem antes.", ["10", "2", "9"], 1, "1", "2");
        ver(2, "Compara “2” com “9”: 50 contra 57. O “2” vem antes.", ["10", "2", "9"], 3, "2", "9");
        ver(3, "Como números, 2 é menor que 9, e 9 é menor que 10. O que se ordena não se guarda como texto.", ["2", "9", "10"], 3);
      },
    },
  });
})();
