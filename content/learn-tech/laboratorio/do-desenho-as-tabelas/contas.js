// As ferramentas do bairro: tentar quebrar as regras, escolher a chave e os três caminhos da especialização. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;

  return motor({
    quebrar: {
      titulo: "Tente quebrar o banco",
      codigo: ["o morador existe?", "o exemplar existe?", "voltou não é antes de saiu?", "ao apagar: alguém aponta para ele?", "nada quebrou: grava"],
      rodar(foto) {
        const moradores = ["Ana", "Beto"];
        const exemplares = ["furadeira 1", "furadeira 2", "serrote 1"];
        const gravados = [];
        let recusas = 0;
        const ver = (linha, texto, tentativa, gravou) => foto(linha, texto, [{ nome: "Moradores", itens: moradores.map((m) => item(m)) }, { nome: "Exemplares", itens: exemplares.map((e) => item(e)) }, { nome: "Tentativa", itens: tentativa ? [item(tentativa, gravou ? "aceita" : "recusada", "marcado")] : [] }, { nome: "Empréstimos gravados", itens: gravados.map((g, i) => item(g, "", gravou && i === gravados.length - 1 ? "atual" : "pronto")) }], [conta("Gravados", gravados.length), conta("Recusados", recusas)]);
        const tentar = (quem, qual, saiu, voltou, porque) => {
          const nome = `${quem}, ${qual}, ${saiu} a ${voltou || "…"}`;
          const falha = !moradores.includes(quem) ? 0 : !exemplares.includes(qual) ? 1 : voltou && voltou < saiu ? 2 : 4;
          if (falha === 4) gravados.push(nome); else recusas++;
          ver(falha, porque, nome, falha === 4);
        };
        ver(0, "Uma tabela vazia, dois moradores e três exemplares. Antes de cada clique, diga: o banco aceita ou recusa?");
        tentar("Ana", "furadeira 1", "02/05", "04/05", "Aceita. Ana existe, a furadeira 1 existe, e a volta é depois da saída.");
        tentar("Beto", "furadeira 1", "09/05", "", "Aceita. A volta vazia quer dizer que ela ainda está com o Beto.");
        tentar("Ana", "serrote 9", "10/05", "", "Recusa. O serrote existe, mas o número 9 não. A chave estrangeira olha os dois juntos.");
        tentar("Caio", "serrote 1", "10/05", "", "Recusa. Caio não está em moradores, e o empréstimo ficaria sem dono.");
        tentar("Ana", "serrote 1", "10/05", "08/05", "Recusa. Ninguém devolve antes de levar: quem barra é o CHECK.");
        recusas++;
        ver(3, "Recusa também. Apagar a Ana deixaria um empréstimo apontando para ninguém.", "apagar Ana", false);
      },
    },
    chave: {
      titulo: "Escolher a chave é regra",
      codigo: ["PRIMARY KEY (dia, sala)", "UNIQUE (dia, pessoa)", "nenhuma repetição: grava"],
      rodar(foto) {
        const aulas = [];
        let recusas = 0;
        const ver = (linha, texto, tentativa, gravou) => foto(linha, texto, [{ nome: "Tentativa", itens: tentativa ? [item(tentativa, gravou ? "aceita" : "recusada", "marcado")] : [] }, { nome: "Aulas gravadas", itens: aulas.map((a, i) => item(`${a.dia}, ${a.sala}`, a.quem, gravou && i === aulas.length - 1 ? "atual" : "pronto")) }], [conta("Gravadas", aulas.length), conta("Recusadas", recusas)]);
        const tentar = (dia, sala, quem, texto) => {
          const falha = aulas.some((a) => a.dia === dia && a.sala === sala) ? 0 : aulas.some((a) => a.dia === dia && a.quem === quem) ? 1 : 2;
          if (falha === 2) aulas.push({ dia, sala, quem }); else recusas++;
          ver(falha, texto, `${dia}, ${sala}, ${quem}`, falha === 2);
        };
        ver(0, "Duas regras: uma sala tem uma aula por dia, e uma pessoa ensina uma aula por dia.");
        tentar("06/06", "sala 1", "Ana", "Aceita. É a primeira aula.");
        tentar("06/06", "sala 1", "Beto", "Recusa. O par dia 6 e sala 1 já existe: é a chave primária que protege a sala.");
        tentar("06/06", "sala 2", "Ana", "Recusa. A sala 2 está livre, mas a Ana já ensina no dia 6. Aqui quem barra é o UNIQUE.");
        tentar("06/06", "sala 2", "Beto", "Aceita. Outra sala e outra pessoa, no mesmo dia.");
        tentar("13/06", "sala 1", "Ana", "Aceita. Mudou o dia, e nenhum dos dois pares se repete.");
      },
    },
    caminhos: {
      titulo: "Três caminhos, 3 peças",
      codigo: ["uma tabela só, com voltagem", "a geral mais a das elétricas", "só as especializadas"],
      rodar(foto) {
        const PECAS = [["furadeira", 127], ["serrote", 0], ["martelo", 0]];
        const volts = (v) => (v ? `${v} volts` : "vazio");
        const eletricas = PECAS.filter(([, v]) => v);
        const manuais = PECAS.filter(([, v]) => !v);
        const ver = (linha, texto, tabelas, vazias, alvo) => foto(linha, texto, tabelas, [conta("Tabelas", tabelas.filter((t) => t.itens.length).length), conta("Células vazias", vazias), conta("O empréstimo aponta para", alvo)]);
        const nada = { nome: "Segunda tabela: não há", itens: [] };
        ver(0, "Uma tabela só. É simples, mas o serrote e o martelo carregam uma voltagem vazia.", [{ nome: "Tabela ferramenta", itens: PECAS.map(([n, v]) => item(n, volts(v), v ? "" : "marcado")) }, nada], manuais.length, "ferramenta");
        ver(1, "A geral e a das elétricas, com a mesma chave. Nada vazio, e o preço é uma junção a mais.", [{ nome: "Tabela ferramenta", itens: PECAS.map(([n]) => item(n)) }, { nome: "Tabela ferramenta_eletrica", itens: eletricas.map(([n, v]) => item(n, volts(v), "marcado")) }], 0, "ferramenta");
        ver(2, "Só as especializadas. Nada vazio, mas o empréstimo não sabe para qual das duas apontar.", [{ nome: "Tabela eletrica", itens: eletricas.map(([n, v]) => item(n, volts(v), "marcado")) }, { nome: "Tabela manual", itens: manuais.map(([n]) => item(n, "", "marcado")) }], 0, "eletrica ou manual?");
      },
    },
  });
})();
