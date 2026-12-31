// O calor que aceita pioras, o vale atravessado com uma lista, o esfriamento e o cheiro em dois caminhos. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const br = (n, casas = 1) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas });
  const chance = (piora, calor) => { const c = 100 * Math.exp(-piora / calor); return c < 0.05 ? "quase 0%" : `${br(c, c < 1 ? 1 : 0)}%`; };
  return motor({
    calor: {
      titulo: "Aceitar piorar?",
      codigo: ["melhorou? aceite", "piorou? sorteie", "chance = e^(−piora ÷ calor)"],
      rodar(foto) {
        const P = [5, 20];
        const C = [30, 10, 1];
        const ver = (linha, texto, n) => foto(linha, texto, C.map((c, i) => ({ nome: `Calor ${c}`, itens: P.map((p) => item(`piora ${p}`, i < n ? chance(p, c) : "?", i === n - 1 ? "atual" : "")) })));
        ver(undefined, "A troca deixa a rota 5 ou 20 maior. Com que chance ela é aceita?", 0);
        ver(1, "Muito quente: até a piora grande passa em metade das vezes.", 1);
        ver(2, "Morno: a pequena passa, e a grande, poucas vezes.", 2);
        ver(2, "Frio: quase nada passa. Virou busca local.", 3);
      },
    },
    tabu: {
      titulo: "Atravessar o vale",
      codigo: ["vá ao melhor vizinho", "mesmo que ele piore", "quem está na lista não pode"],
      rodar(foto) {
        const H = [1, 3, 5, 4, 2, 6, 9, 7];
        const visto = [0];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Alturas", itens: H.map((h, i) => item(h, i === visto.at(-1) ? "aqui" : visto.includes(i) ? "na lista" : "", i === visto.at(-1) ? (h === 9 ? "pronto" : "atual") : visto.includes(i) ? "marcado" : "")) }], [conta("A melhor até aqui", Math.max(...visto.map((i) => H[i])))]);
        ver(undefined, "São as alturas do capítulo 4. A busca parou no 5. E com uma lista do que já foi visto?");
        const T = { 1: "Sobe para 3.", 2: "Sobe para 5. A busca local pararia aqui.", 3: "Todos pioram. O melhor é o 4, porque o 3 está na lista.", 4: "Desce mais: voltar ao 5 não pode.", 5: "Do outro lado do vale, sobe para 6.", 6: "Chegou ao 9. Sem a lista, teria voltado ao 5." };
        while (H[visto.at(-1)] !== 9) { const i = visto.at(-1); const v = [i - 1, i + 1].filter((j) => j in H && !visto.includes(j)).reduce((a, b) => (H[b] > H[a] ? b : a)); visto.push(v); ver(H[v] > H[i] ? 0 : v === 3 ? 1 : 2, T[v]); }
      },
    },
    esfriar: {
      titulo: "De 30 até 0,1",
      codigo: ["comece quente", "multiplique: menor a cada vez", "termine frio"],
      rodar(foto) {
        const calor = (k) => 30 * (0.1 / 30) ** (k / 4);
        const ver = (linha, texto, n) => foto(linha, texto, [{ nome: "Calor em cada parte do caminho", itens: ["começo", "um quarto", "metade", "três quartos", "fim"].map((m, k) => item(m, k < n ? br(calor(k), calor(k) < 1 ? 2 : 1) : "?", k === n - 1 ? "atual" : "")) }], [conta("Aceita uma piora de 5 em", n ? chance(5, calor(n - 1)) : "…")]);
        ver(undefined, "O calor vai de 30 a 0,1, sempre multiplicando. Quanto é na metade?", 0);
        ver(0, "No começo, quase tudo passa. É hora de passear.", 1);
        ver(1, "Com um quarto do caminho, já caiu para 7,2.", 2);
        ver(1, "Na metade, 1,7. E não 15.", 3);
        ver(1, "Agora só passam pioras bem pequenas.", 4);
        ver(2, "No fim, é uma busca local.", 5);
      },
    },
    cheiro: {
      titulo: "Dois caminhos",
      codigo: ["olhe o cheiro e a distância", "deixe cheiro: mais, no curto", "metade do antigo evapora"],
      rodar(foto) {
        const T = [10, 20];
        let cheiro = [1, 1];
        const parte = () => { const q = cheiro.map((c, i) => c / T[i]); return q.map((x) => x / (q[0] + q[1])); };
        const ver = (linha, texto, sabe = true) => foto(linha, texto, [{ nome: "De cada 100 formigas", itens: ["curto, 10", "longo, 20"].map((n, i) => item(n, sabe ? `${br(100 * parte()[i], 0)} vão` : "?", sabe && i === 0 ? "atual" : "")) }, { nome: "Cheiro", itens: ["curto", "longo"].map((n, i) => item(n, br(cheiro[i], 2))) }]);
        const rodada = () => { const p = parte(); cheiro = cheiro.map((c, i) => c / 2 + (10 * p[i]) / T[i]); };
        ver(undefined, "Dois caminhos até a comida, com o mesmo cheiro. Por onde elas vão?", false);
        ver(0, "No começo, só a distância pesa: duas em cada três vão pelo curto.");
        rodada();
        ver(1, "O curto recebeu mais formigas, e cada uma deixou mais cheiro nele.");
        rodada();
        ver(2, "O cheiro antigo do longo evapora, e pouca gente o renova.");
        rodada();
        ver(2, "Quase todas repetem o curto. Se ele fosse o ruim, seria um problema.");
      },
    },
  });
})();
