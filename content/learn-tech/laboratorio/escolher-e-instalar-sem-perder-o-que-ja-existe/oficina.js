// As cenas desta demonstração: conferir o que foi baixado e escolher pela data das correções.
globalThis.Oficina = Memoria((() => {
  // Um valor que aparece sem aspas.
  const cru = (texto) => ({ toString: () => texto });
  // O começo da soma de cada arquivo de mentira. A soma inteira tem 64 letras e números.
  const INTEIRO = "8c6058ac";
  const COM_DEFEITO = "051e0c67";
  const site = (m, soma) => m.criar("site", { "imagem.iso": cru(soma), anuncia: cru(soma) });
  const casa = (m) => m.criar("meu computador", { "imagem.iso": cru("falta"), "SOMAS.txt": cru("falta") });
  const conferir = ["baixe imagem.iso", "baixe SOMAS.txt, do site", "sha256sum -c SOMAS.txt"];

  return {
    chegou: {
      titulo: "O arquivo chegou inteiro",
      codigo: [...conferir, "grave no pendrive"],
      rodar(m, foto) {
        site(m, INTEIRO);
        const aqui = casa(m);
        aqui.campos["imagem.iso"] = cru(INTEIRO);
        foto(0, "O sistema vem num arquivo só. Ao lado dele está o começo da soma dos seus bytes.", { muda: ["2.imagem.iso"], olha: ["1.imagem.iso"] });
        aqui.campos["SOMAS.txt"] = cru(INTEIRO);
        foto(1, "O site publica a soma que o arquivo certo tem de dar.", { muda: ["2.SOMAS.txt"], olha: ["1.anuncia"] });
        m.tela.push("imagem.iso: OK");
        foto(2, "O comando refaz a soma e compara. Bateu: o arquivo é igual ao anunciado.", { olha: ["2.imagem.iso", "2.SOMAS.txt"] });
        foto(3, "Agora vale gravar. A gravação apaga o que havia no pendrive.", { olha: ["2.imagem.iso"] });
      },
    },
    defeito: {
      titulo: "Erro: um byte mudou no caminho",
      codigo: [...conferir, "# o certo", "baixe de novo, do site oficial"],
      rodar(m, foto) {
        site(m, INTEIRO);
        const aqui = casa(m);
        aqui.campos["imagem.iso"] = cru(COM_DEFEITO);
        foto(0, "O arquivo parece normal. Uma letra mudou, e a soma ficou toda diferente.", { muda: ["2.imagem.iso"], olha: ["1.imagem.iso"] });
        aqui.campos["SOMAS.txt"] = cru(INTEIRO);
        foto(1, "A soma anunciada vem do site.", { muda: ["2.SOMAS.txt"], olha: ["1.anuncia"] });
        m.tela.push("imagem.iso: FAILED");
        foto(2, "As duas somas não batem. Não grave este arquivo.", { errado: ["2.imagem.iso"], olha: ["2.SOMAS.txt"], falha: "o arquivo não é igual ao anunciado" });
        aqui.campos["imagem.iso"] = cru(INTEIRO);
        foto(4, "Baixe outra vez e confira de novo. Se não bater, desconfie da origem.", { muda: ["2.imagem.iso"], olha: ["2.SOMAS.txt"] });
      },
    },
    emCasa: {
      titulo: "Erro: fazer a soma em casa",
      codigo: ["sha256sum imagem.iso > SOMAS.txt", "sha256sum -c SOMAS.txt", "# o certo", "baixe SOMAS.txt, do site", "sha256sum -c SOMAS.txt"],
      rodar(m, foto) {
        site(m, INTEIRO);
        const aqui = casa(m);
        aqui.campos["imagem.iso"] = cru(COM_DEFEITO);
        aqui.campos["SOMAS.txt"] = cru(COM_DEFEITO);
        foto(0, "O arquivo chegou com defeito, e a soma foi feita com ele mesmo.", { muda: ["2.SOMAS.txt"], olha: ["2.imagem.iso"] });
        m.tela.push("imagem.iso: OK");
        foto(1, "Bate sempre: o arquivo foi comparado com ele mesmo.", { errado: ["2.SOMAS.txt"], olha: ["1.anuncia"], falha: "deu OK num arquivo com defeito" });
        aqui.campos["SOMAS.txt"] = cru(INTEIRO);
        foto(3, "A soma tem de vir de quem publicou o arquivo.", { muda: ["2.SOMAS.txt"], olha: ["1.anuncia"] });
        m.tela.push("imagem.iso: FAILED");
        foto(4, "Agora o defeito aparece.", { olha: ["2.imagem.iso", "2.SOMAS.txt"] });
      },
    },
    siteFalso: {
      titulo: "Erro: confiar na soma de um site falso",
      codigo: [...conferir, "# o certo", "digite o endereço oficial"],
      rodar(m, foto) {
        const falso = site(m, COM_DEFEITO);
        falso.classe = "site falso";
        const aqui = casa(m);
        aqui.campos["imagem.iso"] = cru(COM_DEFEITO);
        foto(0, "O link veio num e-mail e leva a uma cópia do site.", { muda: ["2.imagem.iso"], olha: ["1.imagem.iso"] });
        aqui.campos["SOMAS.txt"] = cru(COM_DEFEITO);
        foto(1, "A soma anunciada também foi feita por quem montou a cópia.", { muda: ["2.SOMAS.txt"], olha: ["1.anuncia"] });
        m.tela.push("imagem.iso: OK");
        foto(2, "O arquivo é igual ao anunciado. O falso é o anúncio.", { errado: ["1.anuncia"], olha: ["2.SOMAS.txt"], falha: "a soma bateu, e o arquivo não é o oficial" });
        foto(4, "A soma diz que o arquivo chegou inteiro. Quem garante o anúncio é a assinatura.", { olha: ["1.anuncia"] });
      },
    },
    correcoes: {
      titulo: "Erro: a versão comum no servidor",
      codigo: ["versão 26.10, comum", "9 meses de correções", "# o certo", "versão 26.04, LTS", "60 meses de correções"],
      rodar(m, foto) {
        const v = m.variaveis;
        v.versao = cru("26.10");
        v.saiu = cru("outubro de 2026");
        foto(0, "No Ubuntu, o número é a data: ano e mês.", { muda: ["versao", "saiu"] });
        v.meses = 9;
        v.fim = cru("julho de 2027");
        foto(1, "Em nove meses, as correções acabam. O servidor da escola fica no meio do ano sem elas.", { muda: ["meses"], errado: ["fim"], falha: "sistema sem correção é porta aberta" });
        v.versao = cru("26.04");
        v.saiu = cru("abril de 2026");
        foto(3, "A LTS sai a cada dois anos.", { muda: ["versao", "saiu"] });
        v.meses = 60;
        v.fim = cru("abril de 2031");
        foto(4, "São cinco anos de correções comuns. Dá tempo de planejar a troca.", { muda: ["meses", "fim"] });
      },
    },
  };
})());
