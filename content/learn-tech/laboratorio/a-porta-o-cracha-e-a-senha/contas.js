// Três perguntas, papéis e espera crescente. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PAPEIS = { recepção: ["ver a agenda", "mudar a agenda", "ver o cliente"], veterinária: ["ver a agenda", "ver o cliente", "ver a ficha", "mudar a ficha"], financeiro: ["ver o cliente", "ver o caixa", "mudar o caixa"] };
  const pedido = (titulo, pessoa, papeis, acao, abertura, fim) => ({
    titulo,
    codigo: ["quem é, e que papéis tem?", "algum papel deixa fazer isto?", "sim: pode", "na dúvida: não pode"],
    rodar(foto) {
      const ver = (l, t, vistos, r = "…", ultimo = "") => foto(l, t, [{ nome: "Os papéis", itens: papeis.length ? papeis.map((p, i) => item(p, i < vistos.length ? (vistos[i] ? "deixa" : PAPEIS[p] ? "não deixa" : "não existe") : "", i === vistos.length - 1 ? ultimo || "atual" : "")) : [item("nenhum", "", l === 3 ? "marcado" : "atual")] }, { nome: "O que o papel deixa", itens: vistos.length && PAPEIS[papeis[vistos.length - 1]] ? PAPEIS[papeis[vistos.length - 1]].map((a) => item(a, "", a === acao ? "pronto" : "")) : [] }], [conta("Pedido", acao), conta("Resposta", r)]);
      ver(0, abertura, []);
      const vistos = [];
      for (const p of papeis) {
        const deixa = Boolean(PAPEIS[p]?.includes(acao)); vistos.push(deixa);
        ver(1, !PAPEIS[p] ? `O papel ${p} não existe na lista. Não deixa nada.` : `O papel ${p} ${deixa ? "deixa" : "não deixa"} ${acao}.`, vistos);
        if (deixa) { ver(2, fim, vistos, "pode", "pronto"); return; }
      }
      ver(3, fim, vistos, "não pode", "marcado");
    },
  });
  const espera = (f) => (f < 3 ? 0 : Math.min(2 ** (f - 3), 900));
  return motor({
    tecnico: {
      titulo: "O técnico na porta",
      codigo: ["quem você diz que é?", "como você prova?", "o que você pode?"],
      rodar(foto) {
        const P = [["identificar", "diz: da internet"], ["provar", "uniforme"], ["autorizar", "não chegou aqui"]];
        const ver = (l, t, k, e, d, r = "…") => foto(l, t, [{ nome: "As três perguntas", itens: P.map(([n], i) => item(n, d[i] || "", i === k ? e : i < k ? "pronto" : "")) }], [conta("A porta", r)]);
        ver(0, "Um homem de uniforme diz que é da internet. Por enquanto, só disse.", 0, "atual", [P[0][1]]);
        ver(1, "Uniforme e pressa não provam nada. Téo pede o crachá e liga para a empresa, no número que já tinha.", 1, "atual", [P[0][1], "ligou"]);
        ver(1, "A empresa não mandou ninguém. Sem prova, a porta fica fechada.", 1, "marcado", [P[0][1], "não provou"], "fechada");
        ver(2, "Se a prova valesse, faltaria a terceira: ele poderia ir ao corredor, e não à sala dos remédios.", 2, "atual", [P[0][1], "se provasse", "só o corredor"], "fechada");
      },
    },
    teo: pedido("Téo muda a ficha?", "teo", ["recepção"], "mudar a ficha", "Téo tem um papel só: recepção. Ele pede para mudar a ficha.", "Nenhum papel dele deixa. Se roubarem a conta de Téo, a ficha continua protegida."),
    nair: pedido("Nair muda o caixa?", "nair", ["veterinária", "financeiro"], "mudar o caixa", "Nair tem dois papéis. Ela pede para mudar o caixa.", "Um papel que deixe já basta."),
    bia: pedido("Um papel com erro", "bia", ["recpção"], "ver a agenda", "Bia é nova. Digitaram o papel dela errado: recpção.", "É o erro seguro: ela reclama, e se conserta. O contrário ninguém avisaria."),
    espera: {
      titulo: "Esperar cada vez mais",
      codigo: ["até 2 falhas: sem espera", "da 3ª em diante: dobre a espera", "o teto é 900 segundos"],
      rodar(foto) {
        const F = [1, 2, 3, 4, 5, 8, 12, 20], T = ["Errou uma vez. Tenta de novo, na hora.", "Duas falhas ainda são distração.", "Na 3ª falha, espera 1 segundo.", "Na 4ª, o dobro: 2 segundos.", "Na 5ª, 4 segundos. A pessoa quase não nota.", "Na 8ª, 32 segundos.", "Na 12ª, 512 segundos: mais de 8 minutos.", "Na 20ª, o teto: 900 segundos, ou 15 minutos. Mil palpites levariam uns dez dias."];
        F.forEach((f, k) => foto(f < 3 ? 0 : espera(f) === 900 ? 2 : 1, T[k], [{ nome: "As falhas na mesma conta", itens: F.slice(0, k + 1).map((x, i) => item(`${x}ª`, `${espera(x)} s`, i === k ? "atual" : "")) }], [conta("Espera agora", `${espera(f)} s`)]));
      },
    },
    muitas: {
      titulo: "Uma senha, muitas contas",
      codigo: ["conte as falhas de cada conta", "conte também o total", "muitas ao mesmo tempo: avise"],
      rodar(foto) {
        const Q = ["teo", "nair", "bia", "caixa", "agenda"];
        const ver = (l, t, n, aviso) => foto(l, t, [{ nome: "Falhas por conta, no mesmo minuto", itens: Q.map((q, i) => item(q, i < n ? "1 falha" : "", i === n - 1 && l < 2 ? "atual" : i < n && l === 2 ? "marcado" : "")) }], [conta("Espera por conta", "0 s"), conta("Total de falhas", n), conta("Aviso", aviso)]);
        ver(0, "Alguém tenta a mesma senha comum na conta de Téo. Uma falha: sem espera.", 1, "não");
        ver(0, "Agora, na de Nair. Também é a primeira falha dela.", 2, "não");
        ver(1, "Cinco contas, uma falha em cada. Conta por conta, nada chama a atenção.", 5, "não");
        ver(2, "O total mostra: cinco contas falharam no mesmo minuto. Alguém precisa olhar.", 5, "sim");
      },
    },
  });
})();
