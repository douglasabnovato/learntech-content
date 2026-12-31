/* gabaritos-padroes-de-projeto-em-java.test.ts — Padrões de Projeto: as respostas saem dos programas em JavaScript do resumo e das contas do
   enunciado. O Java das páginas não é compilado aqui. */
import { describe, expect, it } from "vitest";
import { conferir, exercicio, programa, type Caso } from "./gabaritos";

const PADROES = "padroes-de-projeto-em-java";
const confere = (capitulo: string, casos: Caso[]) => conferir(PADROES, capitulo, casos);

describe("Os gabaritos de Padrões de Projeto em Java", () => {
  it("a porta da tela ao banco e os recados do atraso", () => {
    const { semEntrada, urso, semDizer } = programa(PADROES, "da-tela-ao-banco", [
      "semEntrada: registro[0]",
      "urso: porta({ metodo: 'POST', caminho: '/reservas', pessoa: 'Bia', dados: { brinquedo: 'urso' } })",
      "semDizer: porta({ metodo: 'POST', caminho: '/reservas', pessoa: 'Bia', dados: {} })",
    ]);
    confere("da-tela-ao-banco", [
      [1, () => [`os ${semEntrada.split(" ").at(-1)} sumiriam do registro`]],
      [2, () => [`**\`${urso.status}\`, com o texto “${urso.corpo.replace(/<\/?p>/g, "")}”**`]],
      [3, () => [`**volta \`${semDizer.status}\``, `“${semDizer.corpo.replace(/<\/?p>/g, "")}”`]],
    ]);

    const cap = "de-quem-e-esta-tarefa";
    const { ursoVence, pipaVence, dia14 } = programa(PADROES, cap, [
      "ursoVence: new Livro().emprestar('urso', 'Bia', 1).venceNoDia",
      "pipaVence: new Livro().emprestar('pipa', 'Rui', 5).venceNoDia",
      "dia14: livro.atrasados(14).map((e) => e.atraso(14)).join()",
    ]);
    confere(cap, [
      [
        1,
        ([, tolerancia, dia]) => {
          const recados = [ursoVence, pipaVence].filter((vence) => dia! - vence - tolerancia! > 0).length;
          return [`**um lugar só, e ${recados ? recados : "nenhum"} recado no dia ${dia}**`];
        },
      ],
      [
        2,
        ([dia, tolerancia, urso, pipa]) => {
          const alem = [urso!, pipa!].map((vence) => dia! - vence - tolerancia!);
          expect(alem.join()).toBe(dia14);
          return [`**dois recados: urso com ${alem[0]} dias, pipa com ${alem[1]}**`];
        },
      ],
    ]);
  });

  it("os embrulhos, a visita e a regra com ou", () => {
    const { dobro, primeira, segunda, pilha } = programa(PADROES, "embrulhar-sem-abrir", [
      "dobro: comPilha(comPilha(carrinho)).preco()",
      "primeira: porSemanas(comSacola(comPilha(carrinho)), 2).preco()",
      "segunda: comSacola(porSemanas(comPilha(carrinho), 2)).preco()",
      "pilha: comPilha(carrinho).preco()",
    ]);
    confere("embrulhar-sem-abrir", [
      [1, () => [`**R$ ${dobro}, e talvez`]],
      [2, () => [`**R$ ${primeira} na primeira e R$ ${segunda} na segunda**`]],
      [3, ([tira]) => [`**o carrinho com pilha cai de R$ ${pilha} para R$ ${Math.max(0, pilha - tira!)}**`]],
    ]);
    const { quantos, ficam } = programa(PADROES, "o-roteiro-e-a-visita", [
      "quantos: acervo.receber({ brinquedo: () => 1, caixa: (c) => c.partes.reduce((a, x) => a + x, 0) })",
      "ficam: lista.filter((b) => ate(3).vale(b) || temPilha.vale(b)).map((b) => b.nome).join(' e o ')",
    ]);
    confere("o-roteiro-e-a-visita", [
      [4, () => [`**no acervo do capítulo, a resposta é ${quantos}**`]],
      [8, ([anos]) => [`**\`ou(ate(${anos}), temPilha)\`: ficam o ${ficam}**`]],
    ]);
  });

  it("a ponte, os modelos guardados e a caixa dentro da caixa", () => {
    const modelos = (formas: number, cores: number) => new Set(Array.from({ length: 1200 }, (_, i) => `${i % formas}|${i % cores}`)).size;
    const { repete } = programa(PADROES, "separar-para-nao-multiplicar", [
      "repete: pecas.map((p, i) => i).filter((i) => i > 0 && pecas[i].modelo === pecas[0].modelo).slice(0, 2)",
    ]);
    confere("separar-para-nao-multiplicar", [
      [
        1,
        ([avisos, meios]) => {
          const [a, m] = [avisos! + 1, meios! + 1]; // entram um aviso e um meio
          return [`**a ponte ganha ${a + m - avisos! - meios!} peças; as juntas, ${a * m - avisos! * meios!} classes**`];
        },
      ],
      [5, () => [`**porque ${repete[0]} é múltiplo de 2 e de 3**`, `A peça ${repete[1]} também`]],
      [6, ([formas, cores]) => [`**não: apareceriam só ${modelos(formas!, cores!)} modelos**`, `possíveis são ${formas! * cores!}`]],
    ]);
    const conta = exercicio(PADROES, "um-balcao-na-frente", 6).enunciado.match(/`(.+)`/)![1]!;
    const { total } = programa(PADROES, "um-balcao-na-frente", [`total: ${conta}.contar()`]);
    confere("um-balcao-na-frente", [[6, ([pipa, bola]) => [`**são ${total} peças no total: ${pipa} + ${bola}**`]]]);
  });

  it("combinações, ligações e extras", () => {
    const pares = (n: number) => (n * (n - 1)) / 2;
    confere("um-de-cada-vez", [
      [1, ([campos]) => [`**são ${2 ** campos!} combinações`]],
      [8, ([pecas]) => [`**${pares(pecas!)} ligações diretas, ou ${pecas} com o mediador**`, `Com 10 peças, seriam ${pares(10)} ou 10.`]],
    ]);
    confere("um-nome-para-a-solucao", [
      [
        4,
        ([extras]) => [
          `**${2 ** extras!} classes por herança; ${extras! + 1} peças por composição**`,
          `levaria a ${2 ** (extras! + 1)} e ${extras! + 2}`,
        ],
      ],
    ]);
  });
});
