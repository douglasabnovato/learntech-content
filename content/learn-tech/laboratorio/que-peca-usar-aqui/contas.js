// A pergunta que escolhe a peça, o ano de nascimento, a opção já marcada e o corte. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  // Os limites, 6 e 15, são escolha nossa.
  const peca = ({ resposta, opcoes = 0, conhecida = false }) => {
    if (resposta === "liga-desliga") return "chave";
    if (resposta === "data") return conhecida ? "três campos" : "calendário";
    if (resposta === "várias") return "caixas de marcar";
    if (opcoes <= 6) return "botões de rádio";
    if (conhecida) return "campo com sugestões";
    return opcoes > 15 ? "grupos, com busca" : "lista que abre";
  };
  return motor({
    escolher: {
      titulo: "A pergunta escolhe",
      codigo: ["quantas respostas cabem?", "é uma data?", "são quantas opções?", "a pessoa já conhece a resposta?"],
      rodar(foto) {
        const vistas = [];
        const ver = (linha, texto, nome, detalhe, dados) => {
          vistas.push([nome, peca(dados)]);
          foto(linha, texto, [{ nome: "A pergunta", itens: [item(nome, detalhe, "atual")] }, { nome: "A peça de cada uma", itens: vistas.map(([n, p]) => item(p, n, "pronto")) }], [conta("Peças diferentes", new Set(vistas.map(([, p]) => p)).size)]);
        };
        ver(2, "Três opções e uma resposta: deixe todas à vista.", "com quem?", "3 opções", { resposta: "uma", opcoes: 3 });
        ver(0, "Podem ser várias, e “nenhuma destas” também conta. O rádio só aceitaria uma.", "condições", "8 opções", { resposta: "várias", opcoes: 8 });
        ver(3, "São 42 bairros, e a pessoa sabe o nome do dela. Deixe digitar o começo.", "bairro", "42 opções", { resposta: "uma", opcoes: 42, conhecida: true });
        ver(3, "São 12 unidades, e ela não sabe os nomes oficiais. Precisa ver para escolher.", "unidade", "12 opções", { resposta: "uma", opcoes: 12 });
        ver(1, "O nascimento ela sabe de cor. Calendário serve para descobrir um dia.", "nascimento", "uma data", { resposta: "data", conhecida: true });
      },
    },
    ano: {
      titulo: "Nascida em 1950",
      codigo: ["abre a lista, que começa em 2027", "rola 8 linhas por vez", "digita quatro números"],
      rodar(foto) {
        const ver = (linha, texto, anos, gestos, estado = "") => foto(linha, texto, [{ nome: "À vista", itens: anos.map((a) => item(String(a), "", a === 1950 ? estado : "")) }], [conta("Gestos até aqui", gestos)]);
        const janela = (n) => Array.from({ length: 8 }, (_, i) => 2027 - n * 8 - i);
        ver(0, "A lista abre em 2027. O ano que ela procura está 77 linhas abaixo.", janela(0), 1);
        ver(1, "Quatro rolagens depois, ainda falta mais da metade.", janela(4), 5);
        const n = Math.floor((2027 - 1950) / 8);
        ver(1, `Depois de ${n} rolagens, o ano aparece. Falta acertar a linha.`, janela(n), 1 + n, "marcado");
        ver(1, "Com o toque na linha, foram 11 gestos. Se passar do ponto, são mais.", janela(n), 2 + n, "pronto");
        ver(2, "Num campo de digitar, são cinco toques: um para entrar e quatro números. Em 1950 ou em 2020.", [1950], 5, "pronto");
      },
    },
    antes: {
      titulo: "Já veio marcado",
      codigo: ["a resposta vem marcada", "a pessoa segue sem ver", "nada marcado: ela precisa responder", "“não sei” também é resposta"],
      rodar(foto) {
        const ver = (linha, texto, opcoes, ficha, estado) => foto(linha, texto, [{ nome: "Tem alergia a remédio?", itens: opcoes.map(([n, m]) => item(n, m ? "marcado" : "vazio", m ? "atual" : "")) }, { nome: "Na ficha", itens: ficha ? [item(ficha, "", estado)] : [] }], [conta("A pessoa respondeu?", linha === 2 ? "ainda não" : linha === 3 ? "sim" : "não")]);
        ver(0, "O “não” já vem marcado, para poupar um toque.", [["sim", false], ["não", true]], "", "");
        ver(1, "Ela passou direto. A ficha diz que não há alergia, e ninguém perguntou.", [["sim", false], ["não", true]], "sem alergia", "marcado");
        ver(2, "Sem nada marcado, a tela pede a resposta antes de seguir.", [["sim", false], ["não", false]], "", "");
        ver(3, "Ela não tem certeza. Com “não sei”, a ficha conta a verdade, e o médico pergunta.", [["sim", false], ["não", false], ["não sei", true]], "a confirmar", "pronto");
      },
    },
    cortar: {
      titulo: "A peça que não existe",
      codigo: ["alguém usa esta resposta?", "já sabemos?", "precisa ser agora?", "o que sobra é o formulário"],
      rodar(foto) {
        const GRUPOS = [["ninguém usa", 4], ["sai do CEP", 2], ["fica para o dia", 3], ["precisa", 5]];
        const ver = (linha, texto, cortes) => foto(linha, texto, [{ nome: "As 14 perguntas", itens: GRUPOS.map(([n, q], i) => item(n, `${q} perguntas`, i < cortes ? "marcado" : linha === 3 ? "pronto" : "")) }], [conta("Perguntas na tela", 14 - GRUPOS.slice(0, cortes).reduce((s, [, q]) => s + q, 0))]);
        ver(0, "O cadastro tem 14 perguntas. Antes de escolher a peça, pergunte quem lê cada resposta.", 0);
        ver(0, "Quatro não são lidas por ninguém. Saem.", 1);
        ver(1, "Cidade e estado saem do CEP. Mais duas.", 2);
        ver(2, "Três podem ser feitas no dia da consulta.", 3);
        ver(3, "Sobraram cinco. Agora, sim, vale escolher a peça de cada uma.", 3);
      },
    },
  });
})();
