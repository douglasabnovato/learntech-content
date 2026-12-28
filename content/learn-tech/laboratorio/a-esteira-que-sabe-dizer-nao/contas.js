// A esteira que para, a chave esquecida, a exceção com data e o achado que ninguém conhece. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const ESTADO = { ok: "pronto", falhou: "marcado" };
  const entropia = (t) => {
    const vezes = {};
    for (const c of t) vezes[c] = (vezes[c] ?? 0) + 1;
    return Math.abs(Object.values(vezes).reduce((s, n) => s - (n / t.length) * Math.log2(n / t.length), 0));
  };
  return motor({
    esteira: {
      titulo: "Sexta, 18h50",
      codigo: ["procura chaves, testa, vê pacotes", "tudo verde? monta", "montou? publica"],
      rodar(foto) {
        const ver = (linha, texto, r) => foto(linha, texto, [{ nome: "A esteira", itens: ["chaves", "testes", "pacotes", "montar", "publicar"].map((n, i) => item(n, r[i] ?? "", ESTADO[r[i]] ?? "")) }], [conta("Foi ao ar?", r[4] === "ok" ? "sim" : "não")]);
        ver(0, "O Rui envia a correção de uma linha. Junto, sem querer, vai o arquivo com uma chave.", []);
        ver(0, "A conferência de chaves falha. Os testes e os pacotes passam.", ["falhou", "ok", "ok"]);
        ver(1, "Montar esperava as três. Não roda.", ["falhou", "ok", "ok", "não rodou"]);
        ver(2, "Publicar esperava montar. Não roda. “Não rodou” não é “passou”.", ["falhou", "ok", "ok", "não rodou", "não rodou"]);
        ver(2, "Primeiro, o Rui troca a chave, que já saiu do computador dele. Depois, sem o arquivo, a esteira anda até o fim.", ["ok", "ok", "ok", "ok", "ok"]);
      },
    },
    chave: {
      titulo: "Achar a chave",
      codigo: ["começa com um formato conhecido?", "mede a surpresa por letra", "passou de 3,8? é suspeita"],
      rodar(foto) {
        const TEXTOS = [["amarelo-girassol-claro", "uma cor"], ["rgs_aaaa1111bbbb2222", "começo rgs_"], ["q7Zp1Xw9Lk3Vt8Rb2Nd6", "um sorteio"]];
        const ver = (linha, texto, i, r = "?", estado = "") => foto(linha, texto, [{ nome: "O texto no código", itens: i < 0 ? [] : [item(TEXTOS[i][0], TEXTOS[i][1])] }, { nome: "A conferência", itens: i < 0 ? [] : [item("surpresa", entropia(TEXTOS[i][0]).toFixed(1).replace(".", ",")), item("resultado", r, estado)] }], []);
        ver(0, "Três textos num arquivo. Quais são chaves? (As chaves são inventadas.)", -1);
        ver(2, "Um nome de cor repete letras: a surpresa é baixa. Segue.", 0, "segue", "pronto");
        ver(0, "Esta tem pouca surpresa, e foi achada pelo começo, que é um formato combinado.", 1, "suspeita", "marcado");
        ver(2, "Esta não tem formato conhecido. A surpresa passou de 3,8: parece sorteio.", 2, "suspeita", "marcado");
        ver(1, "Chave curta, chave sem aspas e boa parte das que só usam 0 a 9 e a até f escapam. Use uma ferramenta pronta.", -1);
      },
    },
    excecao: {
      titulo: "A exceção com data",
      codigo: ["o defeito é grave?", "há exceção com data que vale?", "venceu? barra de novo"],
      rodar(foto) {
        const HOJE = "26/12/2026";
        const ver = (linha, texto, itens) => foto(linha, texto, [{ nome: `Defeitos achados, em ${HOJE}`, itens: itens.map(([n, d, e = ""]) => item(n, d, e)) }], [conta("A esteira", itens.some((i) => i[2] === "marcado") ? "para" : itens.length ? "segue" : "?")]);
        ver(0, "A esteira achou um defeito grave, e ainda não há conserto. Desligar a conferência?", [["F-3", "grave", "marcado"]]);
        ver(1, "Melhor uma exceção com nome, motivo e vencimento. A esteira segue, e todos sabem até quando.", [["F-3", "função sem uso, Rui, até 15/01", "pronto"]]);
        ver(2, "Outra exceção venceu em 1º de dezembro. O defeito volta a barrar sozinho, sem ninguém lembrar.", [["F-3", "função sem uso, Rui, até 15/01", "pronto"], ["F-4", "venceu em 01/12", "marcado"]]);
        ver(1, "Nesta, a data é “quando der”. Não é uma data: barra também.", [["F-3", "função sem uso, Rui, até 15/01", "pronto"], ["F-4", "venceu em 01/12", "marcado"], ["F-5", "“quando der”", "marcado"]]);
        ver(1, "Uma exceção sem data que valha é uma regra nova, que ninguém aprovou.", [["F-3", "função sem uso, Rui, até 15/01", "pronto"], ["F-4", "venceu em 01/12", "marcado"], ["F-5", "“quando der”", "marcado"]]);
      },
    },
    calado: {
      titulo: "O nível que ninguém viu",
      codigo: ["1ª conta: barra se for alta", "2ª conta: segue só se for baixa ou média"],
      rodar(foto) {
        const ver = (linha, texto, nivel, primeira, segunda) => foto(linha, texto, [{ nome: "O nível que chegou", itens: [item(nivel)] }, { nome: "As duas contas", itens: [item("1ª conta", primeira, primeira === "segue" && nivel === "crítica" ? "marcado" : ""), item("2ª conta", segunda, segunda === "barra" && nivel === "crítica" ? "pronto" : "")] }], []);
        ver(0, "Duas contas parecem dizer a mesma coisa. Com o nível “alta”, a primeira barra.", "alta", "barra", "?");
        ver(1, "A segunda também: alta não é baixa nem média.", "alta", "barra", "barra");
        ver(0, "A ferramenta foi atualizada e criou um nível novo, “crítica”. A primeira conta não o conhece: segue.", "crítica", "segue", "?");
        ver(1, "A segunda só deixa passar o que conhece. Barra.", "crítica", "segue", "barra");
        ver(1, "Falhar fechado, de novo: diga o que pode seguir, e o desconhecido para sozinho.", "crítica", "segue", "barra");
      },
    },
  });
})();
