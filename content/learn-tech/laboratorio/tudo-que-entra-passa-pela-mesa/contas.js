// Quatro perguntas por campo, a lista de proibidos, o número torto, a conferência que demora e o arquivo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const dizer = (n) => (Number.isNaN(n) ? "não é número" : n);
  return motor({
    mesa: {
      titulo: "Quatro recados na mesa",
      codigo: ["é texto?", "tem de 1 a 280 letras?", "tem forma de texto comum?", "faz sentido?"],
      rodar(foto) {
        const FEITOS = [];
        const ver = (linha, texto, de, recado, dia, resposta, estado) => {
          if (de) FEITOS.push([de, resposta, estado]);
          foto(linha, texto, [
            { nome: "Na mesa agora", itens: de ? [item("nome", de), item("recado", recado), item("dia", dia)] : [] },
            { nome: "Já decididos", itens: FEITOS.map(([d, r, e]) => item(d, r, e)) },
          ], []);
        };
        ver(0, "Quatro pedidos chegam ao site da rádio. Quais merecem ir ao ar?");
        ver(1, "O recado da Bia só tem espaços. Sem eles, sobram zero letras: recusado, com o motivo.", "Bia", "só espaços", "31/12", "recusado", "marcado");
        ver(1, "O do Téo tem 40 mil letras. O limite corta aqui, antes das conferências demoradas.", "Téo", "40 mil letras", "31/12", "recusado", "marcado");
        ver(3, "O da Ana é para 31 de fevereiro. O texto tem forma de data, e o dia não existe.", "Ana", "parabéns, mãe", "31/02", "recusado", "marcado");
        ver(3, "O do Seu D'Ávila tem apóstrofo e um <3. É texto legítimo: passa nas quatro.", "D'Ávila", "um abraço <3", "31/12", "aceito", "pronto");
      },
    },
    proibidos: {
      titulo: "Proibir ou aceitar?",
      codigo: ["lista de proibidos: aspas, <, script", "lista do que serve: 1 a 280 letras"],
      rodar(foto) {
        const ver = (linha, texto, recado, proibidos, aceitos, erro = -1) => foto(linha, texto, [
          { nome: "O recado", itens: recado ? [item(recado)] : [] },
          { nome: "As duas listas", itens: [item("de proibidos", proibidos, erro === 0 ? "marcado" : ""), item("do que serve", aceitos, aceitos === "?" ? "" : "pronto")] },
        ], []);
        ver(0, "Duas listas olham os mesmos recados. Uma diz o que é proibido, e a outra, o que serve.", "", "?", "?");
        ver(0, "A primeira barra um pedido inocente, por causa de uma palavra.", "o script da peça", "barra", "?", 0);
        ver(1, "A segunda não se importa com a palavra: é texto e cabe no tamanho.", "o script da peça", "barra", "aceita", 0);
        ver(0, "E a primeira deixa passar o que ninguém lembrou de proibir: dez mil letras iguais.", "aaaaaa…", "deixa passar", "?", 0);
        ver(1, "A segunda recusa, porque não cabe. O <b> de um recado se resolve na saída, e não aqui.", "aaaaaa…", "deixa passar", "recusa", 0);
      },
    },
    numero: {
      titulo: "Parece número",
      codigo: ["lê o texto com Number()", "lê com parseInt()", "confere a forma: só algarismos"],
      rodar(foto) {
        const feitos = [];
        const ver = (linha, texto, t) => {
          if (t !== undefined) feitos.unshift(t);
          foto(linha, texto, (feitos.length ? [feitos[0]] : []).map((x) => ({ nome: `O texto que chegou: “${x}”`, itens: [item("Number", dizer(Number(x)), linha === 0 ? "atual" : ""), item("parseInt", dizer(parseInt(x, 10)), linha === 1 ? "atual" : ""), item("a forma", /^[0-9]{1,4}$/.test(x) ? "aceita" : "recusa", linha === 2 ? "atual" : "")] })), []);
        };
        ver(2, "O campo pede uma quantidade. O texto “12” vira doze nos dois jeitos de ler, e tem a forma certa.", "12");
        ver(0, "O campo vazio vira zero com Number. Ninguém escreveu zero.", "");
        ver(0, "“1e3” vira mil: é a escrita curta de 1 seguido de três zeros.", "1e3");
        ver(1, "“12abc” vira doze com parseInt, que lê até onde dá e ignora o resto.", "12abc");
        ver(2, "Confira a forma do texto antes, e só então converta. Dos quatro, só o “12” passa.", "12abc");
      },
    },
    dobra: {
      titulo: "A conferência que trava",
      codigo: ["corta o texto em grupos", "não combinou: tenta outro corte", "esgotou os cortes: desiste"],
      rodar(foto) {
        const tentativas = (n) => 2 ** n - 1;
        const feitos = [];
        const ver = (linha, texto, n) => {
          if (n) feitos.push(n);
          foto(linha, texto, [{ nome: "Letras no texto e tentativas até desistir", itens: feitos.map((x) => item(`${x} letras`, tentativas(x).toLocaleString("pt-BR"), x === n ? "atual" : "")) }], []);
        };
        ver(0, "Uma expressão com repetição dentro de repetição lê um texto que quase combina. Quantas vezes ela tenta?");
        ver(2, "Com 5 letras, 31 tentativas. Ninguém percebe.", 5);
        ver(2, "Com 10, mil e poucas. Cada letra a mais dobra o trabalho.", 10);
        ver(2, "Com 20, mais de um milhão.", 20);
        ver(2, "Com 40, mais de um trilhão: o servidor para. Por isso o limite de tamanho vem antes da expressão.", 40);
      },
    },
    arquivo: {
      titulo: "O arquivo também entra",
      codigo: ["olha o tamanho", "olha os primeiros bytes", "dá um nome novo", "guarda fora da pasta do site"],
      rodar(foto) {
        const ver = (linha, texto, nome, bytes, fim, estado = "") => foto(linha, texto, [
          { nome: "O que chegou", itens: [item("nome", nome), item("começa com", bytes, linha === 1 ? "atual" : "")] },
          { nome: "O que fazemos", itens: [item("destino", fim, estado)] },
        ], []);
        ver(0, "Chega um arquivo chamado vinheta.mp3, de tamanho aceito. O nome é só um texto que alguém escreveu.", "vinheta.mp3", "?", "?");
        ver(1, "Os primeiros bytes são ID3, a marca de muitos MP3. Combina com a lista curta de tipos aceitos.", "vinheta.mp3", "ID3", "?");
        ver(2, "Ele ganha um nome escolhido pelo site. O nome original não vira caminho.", "vinheta.mp3", "ID3", "a7f3.mp3", "atual");
        ver(1, "Outro arquivo, com o mesmo nome, começa como uma página: “<htm”. Recusado.", "vinheta.mp3", "<htm", "recusado", "marcado");
        ver(3, "Os bytes ajudam e não provam. Por isso há mais uma camada: guardar onde o site não publica.", "vinheta.mp3", "ID3", "pasta fechada", "pronto");
      },
    },
  });
})();
