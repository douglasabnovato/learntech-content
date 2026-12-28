// O modo que apaga, a energia que cai, a troca no fim e a vírgula do título. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const linhas = (lista, estado = "") => lista.map((l) => item(l, "", estado));
  const ANTIGO = ["Iracema, Beto", "Helena, Ana"];
  const NOVO = ["Helena, Ana", "Lucíola, Caio", "Senhora, Davi"];
  return motor({
    modos: {
      titulo: "O que cada modo faz",
      codigo: ["abre com 'w', grava um", "abre com 'w', grava dois", "abre com 'a', grava três", "abre com 'x'"],
      rodar(foto) {
        const ver = (linha, texto, dentro, novo = "") => foto(linha, texto, [{ nome: "Dentro de nota.txt", itens: dentro.map((d) => item(d, "", d === novo ? "atual" : "")) }], [conta("Linhas", dentro.length)]);
        ver(0, "O arquivo não existe. O modo 'w' cria e escreve.", ["um"], "um");
        ver(1, "O segundo 'w' esvazia o arquivo já ao abrir.", []);
        ver(1, "Depois escreve. O “um” não volta.", ["dois"], "dois");
        ver(2, "O modo 'a' acrescenta no fim e não mexe no resto.", ["dois", "três"], "três");
        ver(3, "O modo 'x' só cria. Como o arquivo já existe, dá erro, e nada se perde.", ["dois", "três"]);
      },
    },
    porcima: {
      titulo: "Por cima, e cai a energia",
      codigo: ["abre o caderno com 'w'", "escreve linha por linha", "fecha"],
      rodar(foto) {
        const ver = (linha, texto, caderno, estado = "") => foto(linha, texto, [{ nome: "caderno.csv", itens: linhas(caderno, estado) }], [conta("Linhas no caderno", caderno.length)]);
        ver(0, "O caderno tem dois empréstimos. A lista nova, na memória, tem três.", ANTIGO);
        ver(0, "Ao abrir com 'w', o antigo já foi apagado. E o novo ainda não está lá.", []);
        ver(1, "Entrou a primeira linha.", NOVO.slice(0, 1), "atual");
        ver(1, "A energia cai agora. Sobra, no máximo, um pedaço do novo, e o antigo não existe mais.", NOVO.slice(0, 1), "marcado");
      },
    },
    aolado: {
      titulo: "Ao lado, e cai a energia",
      codigo: ["abre caderno.csv.novo com 'w'", "escreve linha por linha", "flush e fsync: manda ao disco", "troca: o novo vira o caderno"],
      rodar(foto) {
        const ver = (linha, texto, caderno, novo, a = "", b = "") => foto(linha, texto, [{ nome: "caderno.csv", itens: linhas(caderno, a) }, { nome: "caderno.csv.novo", itens: linhas(novo, b) }], [conta("Linhas no caderno", caderno.length)]);
        ver(0, "Agora se grava num arquivo ao lado. O caderno nem foi tocado.", ANTIGO, []);
        ver(1, "Se a energia cair aqui, sobra, no máximo, um .novo incompleto. O caderno continua inteiro.", ANTIGO, NOVO.slice(0, 1), "pronto", "marcado");
        ver(1, "A próxima gravação começa o .novo do zero e escreve as três linhas.", ANTIGO, NOVO, "", "atual");
        ver(2, "Antes de trocar, peça que o texto chegue ao disco. Sem isso, a troca poderia valer e o conteúdo não.", ANTIGO, NOVO, "", "pronto");
        ver(3, "A troca é o último passo: o .novo toma o lugar do caderno.", NOVO, ["não existe mais"], "pronto");
      },
    },
    virgula: {
      titulo: "A vírgula do título",
      codigo: ["a linha do arquivo", "corta em toda vírgula", "o csv respeita as aspas"],
      rodar(foto) {
        const LINHA = '"Sagarana, 1ª parte",Ana,2026-05-02';
        const ver = (linha, texto, partes, estado) => foto(linha, texto, [{ nome: "A linha", itens: [item(LINHA, "", linha === 0 ? "atual" : "")] }, { nome: "As colunas", itens: partes.map((p, i) => item(p, `coluna ${i + 1}`, estado)) }], [conta("Colunas", partes.length || "?")]);
        ver(0, "O título tem uma vírgula. Por isso o csv pôs aspas em volta dele.", []);
        ver(1, "Cortando em toda vírgula, o título virou duas colunas. A Ana foi parar na terceira.", LINHA.split(","), "marcado");
        ver(2, "O leitor de csv sabe que a vírgula entre aspas é do título. São três colunas.", ["Sagarana, 1ª parte", "Ana", "2026-05-02"], "pronto");
      },
    },
  });
})();
