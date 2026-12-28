// A frase montada em quatro partes, os quatro jeitos, o não que cabe numa linha e o retorno que ensina. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  return motor({
    montar: {
      titulo: "Quatro partes",
      codigo: ["o fato, que uma câmera filmaria", "o efeito", "a escuta", "o pedido, claro e possível"],
      rodar(foto) {
        const PARTES = [["nas três últimas quintas, você chegou às 19h10", "o fato"], ["a sessão atrasou, e duas famílias foram embora", "o efeito"], ["o que está acontecendo?", "a escuta"], ["preciso do som pronto às 18h45; como resolvemos?", "o pedido"]];
        const ver = (linha, texto, lista, errada) => foto(linha, texto, [{ nome: "O que a Dona Célia diz", itens: errada ? [item(errada, "um rótulo", "marcado")] : lista.map((k, i) => item(PARTES[k][0], PARTES[k][1], i === lista.length - 1 ? "atual" : "")) }], [conta("Partes prontas", `${lista.length} de 4`)]);
        ver(0, "“Você é irresponsável.” O Beto vai se defender, e o horário some da conversa.", [], "você é irresponsável");
        ver(0, "Uma câmera filmaria isto. Há dia e hora: dá para conferir, e até corrigir.", [0]);
        ver(1, "O efeito mostra por que importa. Sem ele, parece implicância.", [0, 1]);
        ver(2, "A pergunta vem antes da solução. Ele perdia o ônibus das 18h20, e o seguinte só passa às 18h50.", [0, 1, 2]);
        ver(3, "Só agora o pedido. Com o ônibus à vista, a Iara pode testar a caixa às 18h30.", [0, 1, 2, 3]);
      },
    },
    jeitos: {
      titulo: "Quatro jeitos",
      codigo: ["engolir", "explodir", "alfinetar", "dizer"],
      rodar(foto) {
        const JEITOS = [["“imagina, tudo bem”", "nada muda, e a mágoa junta"], ["“você nunca respeita ninguém!”", "vira briga"], ["“que bom que hoje você veio”", "todos entendem, nada se resolve"], ["“preciso do som pronto às 18h45”", "há o que combinar"]];
        const TEXTOS = ["Engolir parece gentil. Na quinta seguinte, o som atrasa de novo.", "Explodir alivia por um minuto. “Nunca” é fácil de desmentir, e a conversa vira essa.", "Alfinetar dá para negar depois: “eu estava brincando”. E o Beto não sabe o que fazer.", "Dizer custa uns minutos de desconforto. Em troca, ele sabe o que se espera."];
        TEXTOS.forEach((texto, n) => foto(n, texto, [{ nome: "O jeito", itens: JEITOS.slice(0, n + 1).map(([f, r], i) => item(f, r, i === 3 ? "pronto" : i === n ? "atual" : "marcado")) }], [conta("O Beto sabe o que mudar?", n === 3 ? "sim" : "não")]));
      },
    },
    nao: {
      titulo: "Um não que cabe na linha",
      codigo: ["reconhecer", "recusar", "outra saída, se houver", "talvez, por educação"],
      rodar(foto) {
        const ver = (linha, texto, itens, claro) => foto(linha, texto, [{ nome: "A resposta", itens: itens.map(([f, d, e = ""]) => item(f, d, e)) }], [conta("A pessoa já pode se organizar?", claro)]);
        ver(3, "“Talvez, vou ver…” Quem pediu fica esperando. O não vai chegar na véspera.", [["talvez, vou ver", "adiar", "marcado"]], "não");
        ver(0, "Reconhecer é mostrar que ouviu. Uma linha basta.", [["obrigada por lembrar de mim", "reconhecer", "atual"]], "ainda não");
        ver(1, "O não aparece inteiro, sem dez desculpas. Desculpa demais abre discussão.", [["obrigada por lembrar de mim", "reconhecer"], ["neste mês, não consigo", "recusar", "atual"]], "sim");
        ver(2, "Se houver outra saída de verdade, ofereça. Se não houver, pare na linha anterior.", [["obrigada por lembrar de mim", "reconhecer"], ["neste mês, não consigo", "recusar"], ["em abril, posso", "outra saída", "pronto"]], "sim");
      },
    },
    retorno: {
      titulo: "O retorno que ensina",
      codigo: ["sobre a pessoa", "sobre o que foi feito", "+ quando dá errado", "+ o que tentar"],
      rodar(foto) {
        const ver = (linha, texto, itens, sabe) => foto(linha, texto, [{ nome: "O comentário no código", itens: itens.map(([f, d, e = ""]) => item(f, d, e)) }], [conta("Dá para agir com isso?", sabe)]);
        ver(0, "“Isto está horrível.” Quem lê sabe que errou, e não sabe em quê.", [["isto está horrível", "um julgamento", "marcado"]], "não");
        ver(1, "Apontar a linha já ajuda. Mas ela funciona no teste de quem escreveu.", [["esta linha lê o primeiro item", "o que foi feito", "atual"]], "ainda não");
        ver(2, "Com a situação, dá para repetir o erro e ver com os próprios olhos.", [["esta linha lê o primeiro item", "o que foi feito"], ["quebra se a lista vier vazia", "quando dá errado", "atual"]], "quase");
        ver(3, "Uma pergunta no fim deixa espaço: talvez a lista nunca venha vazia ali.", [["esta linha lê o primeiro item", "o que foi feito"], ["quebra se a lista vier vazia", "quando dá errado"], ["pode tratar esse caso?", "o que tentar", "pronto"]], "sim");
      },
    },
  });
})();
