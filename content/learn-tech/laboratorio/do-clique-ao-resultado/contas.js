// O caminho da foto, a bancada cheia, a energia que cai e a conta do pen drive. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n) => n.toLocaleString("pt-BR");
  return motor({
    foto: {
      titulo: "Do toque à foto",
      codigo: ["a tela avisa onde foi o toque", "o sistema chama a galeria", "o armazenamento entrega o arquivo", "a memória recebe", "o processador refaz os pontos", "a tela mostra"],
      rodar(foto) {
        const G = ["tela", "sistema", "armazenamento", "memória", "processador"];
        const ver = (l, t, quem, m = "0 MB") => foto(l, t, [{ nome: "Quem trabalha agora", itens: G.map((x) => item(x, "", x === quem ? "atual" : "")) }], [conta("No armazenamento", "4 MB"), conta("Na memória", m)]);
        ver(0, "Você toca na foto. A tela não sabe o que é foto: só diz onde foi o dedo.", "tela");
        ver(1, "O sistema vê que ali está a galeria, passa o toque a ela e confere a permissão.", "sistema");
        ver(2, "O arquivo tem 4 MB. Ele está comprimido, para caber em menos lugar.", "armazenamento");
        ver(3, "Os 4 MB vão para a memória. O original continua guardado.", "memória", "4 MB");
        ver(4, "Hora de refazer os pontos: 4.000 × 3.000, com 3 bytes cada. Quanto dá?", "processador", "…");
        ver(4, `Dá ${br(4000 * 3000 * 3)} bytes: ${br((4000 * 3000 * 3) / 1e6)} MB só de pontos. Nove vezes o arquivo.`, "processador", "36 MB de pontos");
        ver(5, "A tela mostra. Do toque até aqui, cinco peças trabalharam.", "tela", "36 MB de pontos");
      },
    },
    trinta: {
      titulo: "Trinta fotos abertas",
      codigo: ["abra uma foto", "some 36 MB à memória", "ainda há foto? repita"],
      rodar(foto) {
        const ver = (l, t, n) => foto(l, t, [{ nome: "Fotos abertas", itens: [item(n, n === 1 ? "foto" : "fotos", n ? "atual" : "")] }], [conta("Arquivos", `${br(4 * n)} MB`), conta("Pontos na memória", `${br(36 * n)} MB`)]);
        ver(0, "Trinta arquivos de 4 MB somam 120 MB. E na memória, com as trinta abertas?", 0);
        ver(1, "Uma foto: 4 MB de arquivo, 36 MB de pontos.", 1);
        ver(1, "Dez fotos: a pasta parece leve, e a memória já leva 360 MB.", 10);
        ver(2, "Trinta: 1.080 MB, mais de 1 GB. O tamanho do arquivo não avisava.", 30);
      },
    },
    energia: {
      titulo: "A energia caiu",
      codigo: ["digite: vai para a memória", "salve: copia para o armazenamento", "sem energia: a memória apaga", "abra de novo: vem do armazenamento"],
      rodar(foto) {
        let mem = [], arm = [];
        const F = (l, vazia) => (l.length ? l.map((x) => item(x, "", vazia)) : []);
        const ver = (l, t, e = "atual", d = arm.length ? "pronto" : "") => foto(l, t, [{ nome: "Na memória (bancada)", itens: F(mem, e) }, { nome: "No armazenamento (despensa)", itens: F(arm, d) }], [conta("Frases salvas", arm.length)]);
        mem = ["frase 1"]; ver(0, "Você digita a primeira frase. Ela está só na bancada.");
        mem = ["frase 1", "frase 2"]; ver(0, "Mais uma. Nada foi salvo ainda.");
        arm = [...mem]; ver(1, "Salvou: as duas foram copiadas para a despensa.");
        mem = [...mem, "frase 3"]; ver(0, "Digita a terceira e não salva. A luz pisca. O que vai sobrar?");
        mem = []; ver(2, "Caiu. As três frases sumiram da bancada.");
        mem = [...arm]; ver(3, "Voltou a luz. O programa abre o que estava salvo: a frase 3 se perdeu.");
      },
    },
    lento: {
      titulo: "A bancada encheu",
      codigo: ["abra o programa", "cabe na memória livre? ponha lá", "não cabe? use o armazenamento, lento"],
      rodar(foto) {
        const T = 8, fila = [["sistema", 3], ["navegador", 3], ["vídeo", 1], ["jogo", 4]]; let usa = 0; const abertos = [];
        const ver = (l, t, i, fora = 0) => foto(l, t, [{ nome: "Programas abertos", itens: abertos.map(([x, g], k) => item(x, `${g} GB`, k === i ? (fora ? "marcado" : "atual") : "")) }], [conta("Memória pedida", `${usa} de ${T} GB`), conta("Não coube", `${fora} GB`)]);
        const diz = ["O sistema já ocupa 3 GB. São 8 no total.", "O navegador pede 3. Ainda cabe.", "O vídeo pede 1. Sobra 1 GB. O próximo pede 4: cabe?", "Não cabe: faltam 3 GB. Parte vai e volta da despensa, e tudo fica lento."];
        fila.forEach((p, k) => { abertos.push(p); usa += p[1]; ver(usa > T ? 2 : 1, diz[k], k, Math.max(0, usa - T)); });
        abertos.splice(1, 1); usa -= 3; ver(1, "Salvou e fechou o navegador. Coube tudo, sem trocar nenhuma peça.", -1);
      },
    },
    pendrive: {
      titulo: "O pen drive de 64 GB",
      codigo: ["comece com 64 bilhões de bytes", "divida por 1.024", "faça isso três vezes"],
      rodar(foto) {
        let v = 64e9;
        const casa = (n) => n.toLocaleString("pt-BR", { maximumFractionDigits: 1 });
        const U = ["bytes", "KiB", "MiB", "GiB"];
        const ver = (l, t, i) => foto(l, t, [{ nome: "A mesma quantidade, em outra unidade", itens: U.slice(0, i + 1).map((u, k) => item(casa(64e9 / 1024 ** k), u, k === i ? "atual" : "")) }], [conta("Na caixa", "64 GB"), conta("No computador", i === 3 ? casa(v) : "…")]);
        ver(0, "Na caixa, 64 GB. O computador mostra menos. Sumiu espaço?", 0);
        v /= 1024; ver(1, "A caixa conta de mil em mil. Alguns sistemas, de 1.024 em 1.024. A cada divisão, a unidade sobe: KiB, MiB, GiB.", 1);
        v /= 1024; ver(1, "Segunda divisão. O número encolhe porque a unidade cresce.", 2);
        v /= 1024; ver(2, "Aparece 59,6. Nada sumiu: é a mesma quantidade, medida com outra régua.", 3);
      },
    },
  });
})();
