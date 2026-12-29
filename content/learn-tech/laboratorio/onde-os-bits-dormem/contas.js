// A Flash que só apaga em blocos, a DRAM que esquece e a conta dos chips. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const bin = (n) => n.toString(2).padStart(8, "0");
  const LIMPA = 0b11111111;
  const NOVA = 0b11110000;
  return motor({
    porcima: {
      titulo: "Gravar por cima",
      codigo: ["gravar só troca 1 por 0", "para voltar a 1, apague", "apagar leva o bloco inteiro"],
      rodar(foto) {
        let paginas = Array(4).fill(LIMPA);
        let limpezas = 0;
        const gravar = (i, v) => (paginas = paginas.map((p, k) => (k === i ? p & v : p)));
        const ver = (linha, texto, quais, e = "atual") => foto(linha, texto, [{ nome: "O bloco", itens: paginas.map((p, i) => item(bin(p), `página ${i}`, quais.includes(i) ? e : "")) }], [conta("Página 0", bin(paginas[0])), conta("Limpezas", limpezas)]);
        ver(0, "Um bloco apagado: quatro páginas, com tudo em 1.", []);
        gravar(1, 0b10101010);
        ver(0, "A página 1 guarda um dado.", [1]);
        gravar(0, NOVA);
        ver(0, "Na página 0, gravamos 11110000.", [0]);
        gravar(0, 0b10100000);
        ver(0, "Por cima, 10100000. Deu certo: só havia trocas de 1 para 0.", [0]);
        gravar(0, NOVA);
        ver(1, "De novo 11110000. Não voltou! Gravar não sabe fazer 1.", [0], "marcado");
        paginas = paginas.map(() => LIMPA);
        limpezas++;
        ver(2, "Só apagando. E a página 1 foi junto.", [0, 1], "marcado");
        gravar(0, NOVA);
        ver(0, "Agora 11110000 entra. Custou uma limpeza e o dado da página 1.", [0]);
      },
    },
    outrolugar: {
      titulo: "Gravar em outro lugar",
      codigo: ["escreva a versão nova numa página livre", "anote onde ela ficou", "limpe as velhas mais tarde"],
      rodar(foto) {
        const paginas = ["A", "livre", "livre", "livre"];
        let atual = 0;
        const ver = (linha, texto, sumiu = false) => foto(linha, texto, [{ nome: "As páginas", itens: paginas.map((p, i) => item(p, `pág. ${i}${p === "livre" ? "" : i === atual && !sumiu ? ": vale" : ": velha"}`, p === "livre" ? "" : i === atual && !sumiu ? "atual" : "marcado")) }], [conta("O arquivo está na página", sumiu ? "nenhuma" : atual), conta("Versões ainda legíveis", paginas.filter((p) => p !== "livre").length)]);
        ver(0, "O arquivo A está na página 0.");
        paginas[1] = "A2";
        atual = 1;
        ver(1, "Mudou uma letra. A versão nova vai para a página 1, e a velha fica onde estava.");
        paginas[2] = "A3";
        atual = 2;
        ver(1, "Mais uma mudança: página 2. Nenhuma limpeza até aqui.");
        ver(2, "Você apaga o arquivo. Ninguém aponta para ele, mas as três versões continuam lá.", true);
      },
    },
    esquece: {
      titulo: "A memória que esquece",
      codigo: ["a carga dura 64 milésimos", "ler recomeça o prazo", "passou do prazo? não há garantia"],
      rodar(foto) {
        const PRAZO = 64;
        const quando = { "linha A": 0, "linha B": 0 };
        const perdeu = new Set();
        const ver = (linha, texto, agora, lida) => {
          for (const [nome, t] of Object.entries(quando)) if (agora - t > PRAZO) perdeu.add(nome);
          if (lida) quando[lida] = agora;
          foto(linha, texto, [{ nome: "As linhas", itens: Object.keys(quando).map((nome) => item(nome, perdeu.has(nome) ? "sem garantia" : `faltam ${PRAZO - (agora - quando[nome])}`, perdeu.has(nome) ? "marcado" : nome === lida ? "atual" : "")) }], [conta("Tempo", `${agora} ms`), conta("Dados garantidos", `${2 - perdeu.size} de 2`)]);
        };
        ver(0, "As duas linhas acabam de ser gravadas.", 0);
        ver(0, "50 milésimos depois, a carga vazou um pouco.", 50);
        ver(1, "A linha A é lida, e o que se leu volta para ela. O prazo recomeça.", 50, "linha A");
        ver(2, "Aos 70, ninguém leu a B. Passou do prazo: o dado pode ter sumido, com tudo ligado.", 70);
      },
    },
    chips: {
      titulo: "Juntar chips",
      codigo: ["quantos chips dão a largura?", "quantos grupos dão a altura?", "multiplique", "quantos fios escolhem o grupo?"],
      rodar(foto) {
        const [lugares, largura, chipLugares, chipLargura] = [4, 16, 1, 8];
        const porGrupo = largura / chipLargura;
        const grupos = lugares / chipLugares;
        const ver = (linha, texto, n, aceso, dados) => foto(linha, texto, [{ nome: "Os grupos", itens: Array.from({ length: n }, (_, i) => item(`${porGrupo} chips`, `grupo ${i}`, i === aceso ? "atual" : "")) }], dados);
        ver(0, "O pedido é 4 M × 16, e cada chip é 1 M × 8. Dois lado a lado dão 16 bits.", 1, 0, [conta("Chips por grupo", porGrupo)]);
        ver(1, "Cada grupo tem 1 M de lugares. Para 4 M, quatro grupos.", grupos, -1, [conta("Chips por grupo", porGrupo), conta("Grupos", grupos)]);
        ver(2, "Dois por grupo, quatro grupos: oito chips.", grupos, -1, [conta("Chips", porGrupo * grupos), conta("Grupos", grupos)]);
        ver(3, "Dois fios a mais no endereço escolhem o grupo. Só ele fala; os outros ficam soltos.", grupos, 2, [conta("Chips", porGrupo * grupos), conta("Fios a mais", Math.log2(grupos))]);
      },
    },
  });
})();
