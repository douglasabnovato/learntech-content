// O programa que some, o texto que vira etiqueta, o switch que escorrega e a posição que sobra. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const e = (t) => t.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
  return motor({
    some: {
      titulo: "O programa some",
      codigo: ["o arquivo tem HTML e programa", "o servidor executa", "o navegador recebe só HTML", "aberto sem servidor"],
      rodar(foto) {
        const ver = (linha, texto, servidor, navegador, estado = "") => foto(linha, texto, [{ nome: "No servidor", itens: servidor ? [item(servidor, "", linha < 2 ? "atual" : "")] : [] }, { nome: "No navegador", itens: navegador ? [item(navegador, "", estado)] : [] }], [conta("Conta feita", linha === 1 || linha === 2 ? "sim" : "não")]);
        const fonte = "Hoje há <?= 2 + 1 ?> avisos.";
        ver(0, "No meio da frase há um pedaço de programa. O que vai chegar ao navegador?", fonte, "");
        ver(1, "O servidor faz a conta e põe o resultado no lugar do programa.", "Hoje há 3 avisos.", "");
        ver(2, "Quem visita recebe a frase pronta. Em “ver código-fonte”, não há programa nenhum.", fonte, "Hoje há 3 avisos.", "pronto");
        ver(3, "Aberto com dois cliques, não há servidor: ninguém faz a conta. Fica o código, ou um buraco no lugar do 3.", "", "Hoje há … avisos.", "marcado");
      },
    },
    trata: {
      titulo: "O texto vira etiqueta?",
      codigo: ["o aviso como foi digitado", "mostra direto", "passa pelo e() antes", "guarda já tratado"],
      rodar(foto) {
        const nome = "Caderno <b> azul";
        const ver = (linha, texto, html, visto, estado = "") => foto(linha, texto, [{ nome: "O que vai no HTML", itens: html ? [item(html)] : [] }, { nome: "O que a pessoa vê", itens: visto ? [item(visto, "", estado)] : [] }], [conta("Vezes que foi tratado", Math.max(0, linha - 1))]);
        ver(0, "Alguém digitou um aviso com sinais de menor e maior. É só um texto, por enquanto.", nome, "");
        ver(1, "Mostrado direto, o navegador obedece à etiqueta. No lugar do negrito, poderia vir um programa.", nome, "Caderno, e o resto em negrito", "marcado");
        ver(2, "O e() troca os sinais por códigos. O navegador mostra os sinais, e não obedece.", e(nome), nome, "pronto");
        ver(3, "Tratou antes de guardar e tratou de novo ao mostrar? Os códigos aparecem na tela.", e(e(nome)), e(nome), "marcado");
      },
    },
    escorrega: {
      titulo: "O switch que escorrega",
      codigo: ["case 'novo': echo 'Esperando o dono. ';", "case 'devolvido': echo 'Devolvido.'; break;", "match: escolhe um só"],
      rodar(foto) {
        const ver = (linha, texto, situacao, saiu, estado = "") => foto(linha, texto, [{ nome: "O que saiu", itens: saiu.map((s, i) => item(s, "", estado || (i === saiu.length - 1 ? "atual" : ""))) }], [conta("A situação", situacao)]);
        ver(0, "O aviso é novo. O primeiro caso combina, e sai a frase dele.", "novo", ["Esperando o dono."]);
        ver(1, "Falta o break no primeiro caso. O programa escorrega para o segundo, sem conferir nada.", "novo", ["Esperando o dono.", "Devolvido."], "marcado");
        ver(1, "Com um aviso devolvido, sai uma frase só. Quem testou só com ele não viu o defeito.", "devolvido", ["Devolvido."], "pronto");
        ver(2, "O match escolhe um caso e devolve um valor. Ele não escorrega.", "novo", ["Esperando o dono."], "pronto");
      },
    },
    posicao: {
      titulo: "A posição que sobra",
      codigo: ["$l = ['Praça', 'Padaria', 'Escola'];", "unset($l[1]);", "$l[] = 'Mercado';", "$l = array_values($l);"],
      rodar(foto) {
        const ver = (linha, texto, itens, nova = -1) => foto(linha, texto, [{ nome: "O vetor", itens: itens.map(([p, n]) => item(n, `posição ${p}`, p === nova ? "atual" : "")) }], [conta("Tamanho", itens.length), conta("Última posição", itens.at(-1)[0])]);
        ver(0, "Três lugares, nas posições 0, 1 e 2.", [[0, "Praça"], [1, "Padaria"], [2, "Escola"]]);
        ver(1, "O unset tira a Padaria e não renumera. Agora são dois itens, e a posição 1 não existe.", [[0, "Praça"], [2, "Escola"]]);
        ver(2, "O próximo entra depois da maior posição já usada: na 3, e não na 1.", [[0, "Praça"], [2, "Escola"], [3, "Mercado"]], 3);
        ver(3, "O array_values põe os números em ordem outra vez.", [[0, "Praça"], [1, "Escola"], [2, "Mercado"]]);
      },
    },
  });
})();
