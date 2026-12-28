// A escola de música: o vazio na comparação, a alteração com rede e a coluna obrigatória. Sem tela.
globalThis.Contas = (() => {
  const { motor, item, conta } = Passos;
  const MATRICULAS = [["Ana, violão", "ativa"], ["Ana, canto", "trancada"], ["Beto, violão", "ativa"], ["Caio, canto", null]];
  const diferente = (s) => (s === null ? null : s !== "ativa");
  const diz = (r) => (r === null ? "não sei" : r ? "sim" : "não");

  const vazio = (titulo, comVazio, fim) => ({
    titulo,
    codigo: ["para cada matrícula:", "  é diferente de “ativa”?", ...(comVazio ? ["  ou está vazia?"] : []), "  só o “sim” entra"],
    rodar(foto) {
      const vistas = [];
      const ver = (linha, texto, i = -1) =>
        foto(linha, texto, [
          { nome: "Matrículas", itens: MATRICULAS.map(([n, s], k) => item(n, s ?? "vazio", k === i ? "marcado" : "")) },
          { nome: "O que o banco responde", itens: vistas.map((v, k) => item(v.diz, v.nome, k === i ? "atual" : "pronto")) },
        ], [conta("Linhas na resposta", vistas.filter((v) => v.diz === "sim").length)]);
      ver(0, comVazio ? "Agora a pergunta tem duas partes: diferente de “ativa”, ou vazia." : "Quem não está com a matrícula ativa? Conte na lista antes de avançar.");
      MATRICULAS.forEach(([nome, s], i) => {
        const [a, b] = [diferente(s), comVazio && s === null];
        const r = b ? true : a;
        vistas.push({ nome, diz: diz(r) });
        ver(b ? 2 : 1, s === null ? (b ? `${nome}: a primeira parte dá “não sei”, mas a segunda dá “sim”. A linha entra.` : `${nome}: “vazio é diferente de ativa?” O banco responde “não sei”, e a linha não entra.`) : `${nome}: está ${s}. A resposta é ${diz(r)}, e a linha ${r ? "" : "não "}entra.`, i);
      });
      ver(comVazio ? 3 : 2, fim);
    },
  });

  const CURSOS = [["Violão", 12000], ["Canto", 9000], ["Piano", 20000]];
  const reais = (c) => `${c / 100} reais`;

  return motor({
    semVazio: vazio("Diferente de “ativa”", false, "Só uma linha. O Caio também não está ativo, e sumiu sem erro nenhum."),
    comVazio: vazio("Diferente, ou vazia", true, "Duas linhas, com o Caio. Sempre que a coluna aceita vazio, pergunte por ele também."),
    rede: {
      titulo: "O UPDATE com rede",
      codigo: ["SELECT com o WHERE: conta", "BEGIN", "UPDATE: conta de novo", "bateu? COMMIT", "não bateu? ROLLBACK"],
      rodar(foto) {
        let gravado = CURSOS.map(([n, m]) => [n, m]);
        let copia = gravado;
        let [esperadas, mudadas] = ["-", "-"];
        const ver = (linha, texto, dentro) => foto(linha, texto, [
          { nome: "O que os outros veem", itens: gravado.map(([n, m]) => item(n, reais(m))) },
          { nome: "Dentro da transação", itens: dentro ? copia.map(([n, m], i) => item(n, reais(m), m !== gravado[i][1] ? "atual" : "")) : [] },
        ], [conta("Linhas esperadas", esperadas), conta("Linhas alteradas", mudadas)]);
        const alterar = (serve, novo) => { mudadas = copia.filter(([n]) => serve(n)).length; copia = copia.map(([n, m]) => [n, serve(n) ? novo(m) : m]); };
        const violao = (n) => n === "Violão";
        const mais10 = (m) => (m * 110) / 100;
        esperadas = CURSOS.filter(([n]) => violao(n)).length;
        ver(0, `“Reajuste o violão em 10%.” Primeiro, o SELECT: a condição acha ${esperadas} linha.`, false);
        ver(1, "Abre a transação. Daqui em diante, dá para voltar atrás.", true);
        alterar(() => true, mais10);
        ver(2, `Alguém esqueceu o WHERE: ${mudadas} linhas alteradas, e eram para ser ${esperadas}. Os três cursos subiram.`, true);
        copia = gravado; mudadas = "-";
        ver(4, "Os números não batem: ROLLBACK. Tudo volta, e ninguém de fora viu o erro.", false);
        ver(1, "De novo, com calma: abre outra transação.", true);
        alterar(violao, mais10);
        ver(2, `Agora com o WHERE: ${mudadas} linha alterada, como no SELECT. O violão vai a ${reais(copia[0][1])}.`, true);
        gravado = copia;
        ver(3, "Bateu: COMMIT. Só agora os outros veem o preço novo.", false);
      },
    },
    coluna: {
      titulo: "A coluna obrigatória",
      codigo: ["cria já exigindo: falha", "cria aceitando vazio", "preenche", "conta os vazios", "zero vazios: exige"],
      rodar(foto) {
        const NOMES = CURSOS.map(([n]) => n);
        let nivel = null;
        const vazios = () => (nivel ? nivel.filter((x) => !x).length : 0);
        const ver = (linha, texto, novos = []) => foto(linha, texto, [{ nome: "Tabela curso", itens: NOMES.map((n, i) => item(n, nivel ? nivel[i] || "vazio" : "sem nível", novos.includes(i) ? "atual" : "")) }], [conta("Coluna nível", nivel ? "existe" : "não existe"), conta("Níveis vazios", nivel ? vazios() : "-")]);
        ver(0, "“Todo curso precisa ter um nível.” A tabela já tem três cursos. Dá para criar a coluna obrigatória?");
        ver(0, "O banco recusa: que nível teriam os cursos que já existem?");
        nivel = ["", "", ""]; ver(1, "Cria aceitando vazio. Os três cursos ficam sem nível por enquanto.", [0, 1, 2]);
        nivel = ["iniciante", "iniciante", ""]; ver(2, "Preenche violão e canto: iniciante.", [0, 1]);
        ver(3, `Conta os vazios: ainda falta ${vazios()}. Exigir agora daria erro.`);
        nivel = ["iniciante", "iniciante", "avançado"]; ver(2, "Preenche o piano: avançado. Um valor padrão teria escrito iniciante aqui, sem aviso.", [2]);
        ver(3, `Conta de novo: ${vazios()} vazios.`);
        ver(4, "Agora, sim, dá para exigir. Quem cadastrar um curso sem nível recebe erro.");
      },
    },
  });
})();
