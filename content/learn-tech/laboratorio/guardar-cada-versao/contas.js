// Consertar a versão em uso, achar a mudança ruim, o número da versão e o resumo do arquivo. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const proxima = (versao, mudanca) => {
    const [maior, menor, correcao] = versao.split(".").map(Number);
    if (mudanca === "quebra") return `${maior + 1}.0.0`;
    return mudanca === "novidade" ? `${maior}.${menor + 1}.0` : `${maior}.${menor}.${correcao + 1}`;
  };
  const soma = (t) => [...t].reduce((s, letra) => s + letra.codePointAt(0), 0);
  const resumo = (t) => [...t].reduce((r, letra) => (r * 31 + letra.codePointAt(0)) % 1000003, 7);
  return motor({
    conserto: {
      titulo: "Consertar sem parar",
      codigo: ["a versão que está em uso", "o que está sendo feito", "conserta a que está em uso", "leva o conserto para a outra"],
      rodar(foto) {
        const ver = (linha, texto, balcao, main) => foto(linha, texto, [{ nome: "No balcão", itens: balcao.map(([n, d, e]) => item(n, d, e)) }, { nome: "Em construção", itens: main.map(([n, d, e]) => item(n, d, e)) }], [conta("Erro no balcão", balcao[0][2] === "marcado" ? "sim" : "não")]);
        const RUIM = ["guarda", "dia 9", "marcado"];
        const BOA = ["guarda", "dia 8", "pronto"];
        ver(0, "A versão 1.0.0 está em uso, e cobra a partir do dia 9. O certo é o dia 8.", [RUIM], []);
        ver(1, "A 2 já começou: tem o mesmo erro e um aviso pela metade. Entregá-la agora seria pior.", [RUIM], [RUIM, ["aviso", "pela metade", ""]]);
        ver(2, "O conserto sai da versão em uso. A 1.0.1 leva só ele, sem o aviso.", [BOA], [RUIM, ["aviso", "pela metade", ""]]);
        ver(3, "O mesmo conserto vai para a que está em construção. Esquecer disso traria o erro de volta.", [BOA], [BOA, ["aviso", "pela metade", ""]]);
      },
    },
    metade: {
      titulo: "Qual mudança quebrou?",
      codigo: ["sobra: da primeira suspeita à última", "testa a do meio", "boa: a culpada vem depois", "ruim: é ela, ou veio antes", "sobrou uma: achou"],
      rodar(foto) {
        const CULPADA = 11;
        let [de, ate, testes] = [1, 16, 0];
        const ver = (linha, texto, meio, estado = "") => foto(linha, texto, [{ nome: "Mudanças suspeitas", itens: Array.from({ length: ate - de + 1 }, (_, i) => item(String(de + i), "", de + i === meio ? estado : de === ate ? "marcado" : "")) }], [conta("Suspeitas", ate - de + 1), conta("Testes", testes)]);
        ver(0, "A versão antiga funciona, a de hoje não. Há 16 mudanças entre as duas.");
        while (de < ate) {
          const meio = Math.floor((de + ate) / 2);
          testes += 1;
          if (meio >= CULPADA) {
            ate = meio;
            ver(3, `A ${meio} já falha. As que vieram depois dela saem da lista.`, meio, "marcado");
          } else {
            de = meio + 1;
            ver(2, `A ${meio} funciona. Ela e as anteriores saem da lista.`);
          }
        }
        ver(4, `Foi a ${de}, em ${testes} testes. Uma por uma, seriam até 15.`);
      },
    },
    numero: {
      titulo: "O número conta o quê?",
      codigo: ["conserto: sobe o último", "novidade: sobe o do meio", "quebra quem usa: sobe o primeiro"],
      rodar(foto) {
        const historia = ["1.8.3"];
        const ver = (linha, texto) => foto(linha, texto, [{ nome: "Versões publicadas", itens: historia.map((v, i) => item(v, "", i === historia.length - 1 ? "atual" : "")) }], [conta("Em uso", historia.at(-1))]);
        const sobe = (m) => historia.push(proxima(historia.at(-1), m));
        ver(0, "Está em uso a 1.8.3. Versão publicada não se mexe: toda mudança ganha outro número.");
        sobe("conserto");
        ver(0, "Um conserto na conta da guarda: sobe só o último número.");
        sobe("novidade");
        ver(1, "O aviso pelo celular é novidade. Sobe o do meio, e o último volta a zero.");
        sobe("novidade");
        ver(1, "Outra novidade. Depois da 1.9 vem a 1.10: são números, e não casas decimais.");
        sobe("quebra");
        ver(2, "Uma função que outros usavam saiu. O primeiro número avisa: olhe antes de atualizar.");
      },
    },
    resumo: {
      titulo: "O arquivo mudou?",
      codigo: ["soma o código das letras", "resumo que olha a posição", "igual: não remonta", "diferente: remonta"],
      rodar(foto) {
        const [A, B] = ["dia 18", "dia 81"];
        const ver = (linha, texto, f, nome, remonta) => foto(linha, texto, [{ nome: "Os dois textos", itens: [A, B].map((t) => item(t, f ? String(f(t)) : "", f ? (f(A) === f(B) ? "marcado" : "pronto") : "")) }], [conta("Conta", nome), conta("Remonta?", remonta)]);
        ver(0, "Alguém trocou 18 por 81. A ferramenta precisa perceber e montar de novo.", null, "nenhuma ainda", "não se sabe");
        ver(0, "Somando as letras, os dois dão 439. A troca de lugar não aparece.", soma, "soma", "falta comparar");
        ver(2, "Para a ferramenta, nada mudou. Ela entrega o programa antigo.", soma, "soma", "não");
        ver(1, "O segundo resumo também olha a posição de cada letra. Os números ficam diferentes.", resumo, "com posição", "falta comparar");
        ver(3, "Mudou: monta de novo. As ferramentas de verdade usam resumos bem mais fortes.", resumo, "com posição", "sim");
      },
    },
  });
})();
