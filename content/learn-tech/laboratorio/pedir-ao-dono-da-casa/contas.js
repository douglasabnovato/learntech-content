// Quantas passagens pela porta, o que a cópia muda e como encerrar. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const milhar = (n) => n.toLocaleString("pt-BR");
  return motor({
    porta: {
      titulo: "Gravar 1 MB",
      codigo: ["escolha o tamanho do pedaço", "conte os pedidos ao núcleo", "junte antes de pedir"],
      rodar(foto) {
        const MB = 2 ** 20;
        const vistos = [];
        const ver = (linha, texto, nome, pedaco) => {
          vistos.push([nome, Math.ceil(MB / pedaco)]);
          foto(linha, texto, [{ nome: "Pedidos ao núcleo", itens: vistos.map(([n, p], i) => item(milhar(p), n, i === vistos.length - 1 ? "atual" : "")) }], [conta("Bytes gravados", milhar(MB)), conta("Passagens pela porta", milhar(vistos.at(-1)[1]))]);
        };
        ver(0, "Um byte por pedido. O programa bate na porta mais de um milhão de vezes.", "de 1 byte", 1);
        ver(1, "Em pedaços de 100 bytes, já cai cem vezes. O dado é o mesmo.", "de 100 bytes", 100);
        ver(1, "Em pedaços de 4 KB, são 256 pedidos.", "de 4 KB", 4096);
        ver(2, "Em pedaços de 64 KB, bastam 16. É isso que o buffer das linguagens faz por você.", "de 64 KB", 65536);
      },
    },
    copia: {
      titulo: "A cópia não fala com o original",
      codigo: ["x = 1; faça uma cópia do processo", "na cópia, x = 2", "a cópia acaba com o número 3", "o original lê o número"],
      rodar(foto) {
        const pai = { x: 1 };
        let filho = null;
        const ver = (linha, texto, saiu = "…") => foto(linha, texto, [{ nome: "Original", itens: [item(pai.x, "x", linha === 3 ? "atual" : "")] }, { nome: "Cópia", itens: filho ? [item(filho.x, "x", linha === 1 ? "atual" : linha === 2 ? "nada" : "")] : [] }], [conta("Processos", filho && linha < 2 ? 2 : 1), conta("Número de saída", saiu)]);
        ver(0, "Um processo só, com x valendo 1.");
        filho = { ...pai };
        ver(0, "Nasceu a cópia, com a memória igual. Páginas iguais nem são copiadas ainda.");
        filho.x = 2;
        ver(1, "A cópia muda o x dela. Só agora aquela página se separa.");
        ver(2, "A cópia acaba e deixa um número: 3.", 3);
        filho = null;
        ver(3, "O original continua com 1. Da cópia, ele só soube o número de saída.", 3);
      },
    },
    encerrar: {
      titulo: "Pedir ou forçar?",
      codigo: ["o arquivo está pela metade", "peça para terminar", "ou force"],
      rodar(foto) {
        const ver = (linha, texto, itens, salvo, avisado) => foto(linha, texto, [{ nome: "O que ele tinha aberto", itens }], [conta("Trabalho salvo?", salvo), conta("O programa soube?", avisado)]);
        ver(0, "O programa tem um texto por salvar e uma tranca na mão.", [item("texto", "por salvar"), item("tranca", "presa")], "ainda não", "não");
        ver(1, "Com o pedido (kill), ele salva, solta a tranca e sai. Pode levar uns segundos.", [item("texto", "salvo", "pronto"), item("tranca", "solta", "pronto")], "sim", "sim");
        ver(2, "Agora, à força (kill -9). Ele some no ato: o texto se perde, e a tranca pode ficar presa.", [item("texto", "perdido", "marcado"), item("tranca", "presa", "marcado")], "não", "não");
      },
    },
  });
})();
