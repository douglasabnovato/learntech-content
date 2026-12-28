// Os pacotes que a placa recusa, a luz que falta e as ondas. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const PACOTES = [
    { nome: "do intruso", versao: 9, assina: "intruso", bom: true },
    { nome: "velho", versao: 2, assina: "fábrica", bom: true },
    { nome: "com defeito", versao: 4, assina: "fábrica", bom: false },
    { nome: "corrigido", versao: 5, assina: "fábrica", bom: true },
    { nome: "mexido", versao: 6, assina: "não confere", bom: true },
  ];
  return motor({
    pacotes: {
      titulo: "Aceita ou recusa?",
      codigo: ["a assinatura é da fábrica?", "a versão é maior que a atual?", "grava no outro espaço", "liga; se falhar, volta"],
      rodar(foto) {
        const espacos = { A: "versão 3", B: "vazio" };
        let [ativo, atual, recusados] = ["A", 3, 0];
        const ver = (linha, texto, p, marca = "", espaco = "") => foto(linha, texto, [
          { nome: "O pacote que chegou", itens: p ? [item(p.nome, `versão ${p.versao}`, "atual"), item("assinatura", p.assina, marca)] : [] },
          { nome: "Os dois espaços da placa", itens: ["A", "B"].map((e) => item(`espaço ${e}`, `${espacos[e]}${e === ativo ? ", em uso" : ""}`, e === espaco ? "atual" : e === ativo ? "pronto" : "")) },
        ], [conta("Rodando", `versão ${atual}`), conta("Recusados", recusados)]);
        ver(0, "A placa está no alto do poste, com a versão 3. Vêm cinco pacotes. Quais ela aceita?", null);
        for (const p of PACOTES) {
          if (p.assina !== "fábrica") { recusados++; ver(0, p.assina === "intruso" ? "Quem assinou não foi a fábrica. Recusa, e nem olha a versão 9." : "Alguém trocou o programa depois de assinado. A conta não fecha: recusa.", p, "marcado"); continue; }
          ver(0, `Pacote ${p.nome}: a assinatura é da fábrica. Falta ver o resto.`, p);
          if (p.versao <= atual) { recusados++; ver(1, "Versão 2, e a placa já tem a 3. Recusa: a antiga pode trazer uma falha já corrigida.", p); continue; }
          const novo = ativo === "A" ? "B" : "A";
          espacos[novo] = `versão ${p.versao}`;
          ver(2, `A versão ${p.versao} é maior. Grava no espaço ${novo}, sem tocar no que está em uso.`, p, "", novo);
          if (!p.bom) { ver(3, "Ligou no espaço novo e falhou. Volta sozinha para a versão 3, que estava inteira.", p, "", ativo); continue; }
          ativo = novo; atual = p.versao;
          ver(3, `Ligou, e funcionou. Agora roda a versão ${p.versao}. O espaço ${ativo === "A" ? "B" : "A"} fica de reserva.`, p, "", ativo);
        }
        ver(3, "Cinco pacotes: três recusados, um que voltou atrás e um aceito. Ninguém subiu na escada.", null);
      },
    },
    luz: {
      titulo: "Faltou luz na gravação",
      codigo: ["começa a gravar a versão 4", "falta energia no meio", "a energia volta: liga pelo quê?"],
      rodar(foto) {
        const ver = (linha, texto, um, dois, viva, marca = "") => foto(linha, texto, [
          { nome: "Placa com um espaço só", itens: [item("espaço A", um, marca && marca !== "dois" ? marca : "")] },
          { nome: "Placa com dois espaços", itens: [item("espaço A", "versão 3", marca === "dois" ? "atual" : ""), item("espaço B", dois, marca && marca !== "dois" ? marca : "")] },
        ], [conta("Com um espaço", viva[0]), conta("Com dois espaços", viva[1])]);
        ver(0, "Duas placas na versão 3. Uma tem um espaço só, e a outra tem dois.", "versão 3", "vazio", ["ligada", "ligada"]);
        ver(0, "Chega a versão 4. A primeira grava por cima do que tem. A segunda grava ao lado.", "4, pela metade", "4, pela metade", ["gravando", "gravando"], "atual");
        ver(1, "Falta energia bem no meio da gravação.", "4, pela metade", "4, pela metade", ["sem energia", "sem energia"], "marcado");
        ver(2, "A energia volta. A primeira só tem um programa pela metade, e não liga mais.", "4, pela metade", "4, pela metade", ["não liga", "ligando"], "marcado");
        ver(2, "A segunda liga pelo espaço A, que ninguém tocou. Depois, tenta gravar de novo.", "4, pela metade", "4, pela metade", ["não liga", "roda a versão 3"], "dois");
      },
    },
    ondas: {
      titulo: "Poucas primeiro",
      codigo: ["manda a uma parte", "espera e olha", "deu ruim: para", "deu certo: onda maior"],
      rodar(foto) {
        const ONDAS = [4, 16, 60, 120];
        let [novas, defeito] = [0, 0];
        const ver = (linha, texto, onda, feitas, ruim = false) => foto(linha, texto, [
          { nome: "As ondas, em placas", itens: ONDAS.map((n, i) => item(`${n}`, i < feitas ? (ruim ? "com defeito" : "pronta") : "na espera", i === onda ? (ruim ? "marcado" : "atual") : i < feitas ? "pronto" : "")) },
        ], [conta("Receberam a nova", `${novas} de 200`), conta("Voltaram atrás", defeito)]);
        ver(0, "São 200 placas. Em vez de mandar para todas, quatro ondas: 2%, 10%, 40% e todas.", -1, 0);
        novas = 4; ver(0, "A versão 4 vai para 4 placas, em lugares diferentes. Uma delas fica no frio.", 0, 1);
        defeito = 1; ver(1, "De noite, a do frio travou e voltou sozinha para a versão 3. O defeito só aparece abaixo de zero.", 0, 1, true);
        ver(2, "Para tudo. São 4 placas para cuidar, e não 200. A versão 5 corrige.", 0, 1, true);
        novas = defeito = 0; ver(0, "Recomeça do zero, com a versão 5, e pelas mesmas 4 placas.", -1, 0);
        ONDAS.forEach((n, i) => { novas += n; ver(i ? 3 : 1, ["As 4 passaram bem a noite, a do frio também.", "Mais 16 placas, e um dia de espera.", "Mais 60. Já são 80 rodando sem queixa.", "As últimas 120. Agora são 200, e nenhuma voltou atrás."][i], i, i + 1); });
      },
    },
  });
})();
