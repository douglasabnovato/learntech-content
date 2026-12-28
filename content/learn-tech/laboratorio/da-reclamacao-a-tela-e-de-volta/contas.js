// A tela sem porta, os toques de cada entrada, o link que abre sozinho e a leitura do depois. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ANTES = { início: ["marcar", "minhas", "dados"], minhas: ["consulta", "início"], consulta: ["minhas", "remarcar"], marcar: ["início", "pronto"], remarcar: ["consulta", "pronto"], desmarcar: ["consulta", "remarcar", "pronto"], dados: ["início"], pronto: [] };
  const DEPOIS = { ...ANTES, consulta: ["minhas", "remarcar", "desmarcar"], pronto: ["início"] };
  // Distância, em toques, de cada tela a partir da entrada.
  const toques = (mapa, entrada) => {
    const d = { [entrada]: 0 };
    const fila = [entrada];
    while (fila.length) {
      const tela = fila.shift();
      for (const n of mapa[tela]) if (!(n in d)) (d[n] = d[tela] + 1), fila.push(n);
    }
    return d;
  };
  return motor({
    porta: {
      titulo: "A tela sem porta",
      codigo: ["começa na tela inicial", "segue todas as setas", "que tela ninguém alcança?", "que tela não tem saída?"],
      rodar(foto) {
        const ver = (linha, texto, mapa, ate, marcar = []) => {
          const d = toques(mapa, "início");
          foto(linha, texto, [{ nome: "As telas", itens: Object.keys(mapa).map((n) => item(n, d[n] <= ate ? `${d[n]} ${d[n] === 1 ? "toque" : "toques"}` : "não alcançada", marcar.includes(n) ? "marcado" : d[n] === ate ? "atual" : d[n] < ate ? "pronto" : "")) }], [conta("Alcançadas", `${Object.keys(mapa).filter((n) => d[n] <= ate).length} de 8`)]);
        };
        ver(0, "O mapa tem oito telas. A pessoa entra pela inicial.", ANTES, 0);
        ver(1, "Com um toque, três telas novas.", ANTES, 1);
        ver(1, "Com dois, mais duas.", ANTES, 2);
        ver(1, "Com três, só mais uma. Não há seta nova para seguir.", ANTES, 3);
        ver(2, "A tela de desmarcar existe, e ninguém chega nela. Quem a fez sabia o endereço.", ANTES, 4, ["desmarcar"]);
        ver(3, "E a tela final não leva a lugar nenhum. A pessoa fecha a página sem saber se acabou.", ANTES, 4, ["pronto"]);
        ver(1, "Duas setas novas: consulta para desmarcar, e pronto para o início. Todas alcançadas.", DEPOIS, 3);
      },
    },
    entradas: {
      titulo: "Quantos toques até o fim?",
      codigo: ["entra pela página inicial", "entra pela mensagem", "entra pelo papel, em “meus dados”"],
      rodar(foto) {
        const ver = (linha, texto, caminho, i) => foto(linha, texto, [{ nome: "O caminho", itens: caminho.map((n, j) => item(n, "", j === i ? "atual" : j < i ? "pronto" : "")) }], [conta("Toques", i)]);
        const A = ["início", "minhas", "consulta", "desmarcar", "pronto"];
        const B = ["consulta", "desmarcar", "pronto"];
        const C = ["dados", ...A];
        ver(0, "Pela página, a pessoa ainda precisa achar a consulta.", A, 0);
        ver(0, "Quatro toques até o fim.", A, 4);
        ver(1, "A mensagem já abre a consulta certa.", B, 0);
        ver(1, "Dois toques. A entrada valeu mais do que qualquer enfeite na página.", B, 2);
        ver(2, "O papel leva a “meus dados”. São cinco: pior do que não ter o código.", C, 5);
      },
    },
    previa: {
      titulo: "O link que abre sozinho",
      codigo: ["chega a mensagem, com o link", "o aplicativo abre o link para a prévia", "abrir desmarca", "abrir só mostra; o botão age"],
      rodar(foto) {
        const ver = (linha, texto, quem, vaga, estado) => foto(linha, texto, [{ nome: "Quem abriu o link", itens: quem.map((n) => item(n)) }, { nome: "A consulta de terça", itens: [item(vaga, "", estado)] }], [conta("A pessoa tocou no botão?", vaga === "desmarcada" && linha === 3 ? "sim" : "não")]);
        ver(0, "A mensagem sai dois dias antes, com o link da consulta.", [], "marcada", "");
        ver(1, "Alguns aplicativos abrem o link sozinhos, para mostrar um resumo da página.", ["o aplicativo"], "marcada", "atual");
        ver(2, "Se abrir já desmarca, a pessoa perde a vaga sem ter lido a mensagem.", ["o aplicativo"], "desmarcada", "marcado");
        ver(3, "Quando abrir só mostra a página, a prévia não faz mal a ninguém.", ["o aplicativo"], "marcada", "pronto");
        ver(3, "Ela abre, lê e toca no botão. Aí, sim, a vaga é liberada.", ["o aplicativo", "a pessoa"], "desmarcada", "pronto");
      },
    },
    depois: {
      titulo: "Deu certo?",
      codigo: ["mede antes", "escreve a meta", "mede depois", "o que o número não diz?"],
      rodar(foto) {
        const ver = (linha, texto, faltas, itens) => foto(linha, texto, [{ nome: "O que se sabe", itens: itens.map(([n, d, e]) => item(n, d, e)) }], [conta("Faltas em 200", faltas), conta("Taxa", `${(faltas * 100) / 200}%`)]);
        const [A, M, D] = [["antes", "40 faltas", ""], ["meta", "até 29", ""], ["depois", "26 faltas", "atual"]];
        ver(0, "Em 200 consultas, 40 faltas.", 40, [A]);
        ver(1, "A meta é ficar abaixo de 15%. Como 15% de 200 são 30, servem até 29.", 40, [A, M]);
        ver(2, "Dois meses depois, 26: abaixo do limite, por pouco. O resto da meta não foi medido.", 26, [A, M, D]);
        ver(3, "Foi a tela, a mensagem ou o fim das chuvas? Um antes e um depois não respondem.", 26, [A, M, D, ["por quê?", "não se sabe", "marcado"]]);
        ver(3, "Uma coisa é certa: 17 vagas foram para outra pessoa. Antes, eram duas.", 26, [A, M, ["vagas", "de 2 para 17", "pronto"]]);
      },
    },
  });
})();
