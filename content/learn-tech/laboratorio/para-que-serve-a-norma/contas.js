// O parecer de cada cuidado, o certificado e a causa. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const C = [["cópia de segurança", true, "risco do disco", "volta testada", 20], ["saída de pessoas", true, "acesso esquecido", "lista assinada", 200], ["segunda prova", true, "e-mail invadido", "", 0], ["fazer programas", false, "a clínica não faz", "", 0], ["filmar a sala", false, "", "", 0]];
  const parecer = ([, usa, porque, prova, ha]) => (!porque ? "falta o motivo" : !usa ? "fora, com motivo" : !prova ? "falta a prova" : ha > 90 ? "prova velha" : "em dia");
  const T = ["A cópia tem motivo e prova: a volta foi testada há 20 dias.", "A lista de quem saiu foi assinada há 200 dias. O limite da clínica é 90.", "Todos dizem que usam a segunda prova. Ninguém tem o que mostrar.", "A clínica não faz programas. Ficar de fora é permitido, com o motivo escrito.", "Filmar a sala ficou de fora, e ninguém escreveu por quê."];
  const passo = (titulo, codigo, nome, P, textos, rotulo, valores) => ({ titulo, codigo, rodar(foto) { textos.forEach((t, k) => foto(Math.min(k, codigo.length - 1), t, [{ nome, itens: P.map(([n, d, ruim], i) => item(n, i <= k ? d : "", i === k ? (ruim ? "marcado" : "atual") : i < k ? (ruim ? "marcado" : "pronto") : "")) }], [conta(rotulo, valores[k])])); } });
  return motor({
    cinco: {
      titulo: "Cinco cuidados",
      codigo: ["sem motivo? falta o motivo", "não usa? fora, com motivo", "sem prova? falta a prova", "mais de 90 dias? prova velha", "senão, está em dia"],
      rodar(foto) {
        const linha = { "falta o motivo": 0, "fora, com motivo": 1, "falta a prova": 2, "prova velha": 3, "em dia": 4 }, bom = (p) => ["em dia", "fora, com motivo"].includes(p);
        C.forEach((c, k) => { const [, usa, porque, prova, ha] = c, p = parecer(c); foto(linha[p], T[k], [{ nome: "A declaração da clínica", itens: C.map((x, i) => item(x[0], i <= k ? parecer(x) : "", i === k ? "atual" : i < k ? (bom(parecer(x)) ? "pronto" : "marcado") : "")) }, { nome: "O papel deste cuidado", itens: [item("usa?", usa ? "sim" : "não"), item("motivo", porque || "nada escrito"), item("prova", prova ? `${prova}, há ${ha} dias` : "nenhuma")] }], [conta("Parecer", p), conta("A resolver", C.slice(0, k + 1).filter((x) => !bom(parecer(x))).length)]); });
      },
    },
    certificado: passo("O certificado serve?", ["o que está no escopo?", "qual é a edição?", "até quando vale?", "quem emitiu?"], "O papel do fornecedor", [["escopo", "filial de outra cidade", true], ["edição", "2022", false], ["validade", "em dia", false], ["emissor", "independente", false]], ["O serviço contratado é o desta cidade. O escopo é a filial de outra. Já há um problema.", "A edição é a de 2022, a atual.", "A validade está em dia.", "Quem emitiu é independente e confirma o papel. Mesmo assim, o papel não fala do serviço que você contrata."], "Serve?", ["…", "…", "…", "não, pelo escopo"]),
    causa: passo("A cópia falhou em maio", ["o que aconteceu?", "qual foi o conserto de hoje?", "qual é a causa?", "o que muda para não repetir?"], "A resposta", [["o fato", "a cópia falhou", false], ["o conserto", "rodou de novo", false], ["a causa", "disco cheio", false], ["a mudança", "aviso de espaço", false]], ["A cópia de maio não foi feita.", "Alguém rodou de novo, e funcionou. Se parar aqui, volta a falhar.", "Por que falhou? O disco encheu, e nada avisava. “Fulano esqueceu” quase nunca é a causa.", "Agora há um aviso antes de o disco encher. As quatro partes estão escritas."], "Pode voltar a falhar?", ["sim", "sim", "sim", "bem menos"]),
  });
})();
