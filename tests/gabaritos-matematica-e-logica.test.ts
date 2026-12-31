/* gabaritos-matematica-e-logica.test.ts — as respostas de Matemática e Lógica, refeitas a partir do enunciado, contando caso a caso quando dá. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, programa, type Caso } from "./gabaritos";

const ML = "matematica-e-logica";
const confere = (capitulo: string, casos: Caso[]) => conferir(ML, capitulo, casos);
const ate = (n: number, de = 1) => Array.from({ length: n - de + 1 }, (_, i) => de + i);
const soma = (lista: number[]) => lista.reduce((a, b) => a + b, 0);
/* Quantas ordens tem uma fila de n: conta uma a uma. */
const filas = (n: number): number => (n <= 1 ? 1 : soma(ate(n).map(() => filas(n - 1))));
/* Quantas equipes de p saem de n: conta as listas em ordem crescente. */
const equipes = (n: number, p: number, de = 1): number =>
  p === 0 ? 1 : soma(ate(n, de).map((escolhida) => equipes(n, p - 1, escolhida + 1)));
/* Preços e medidas de centavo em centavo. */
const passos = (de: number, fim: number) => ate(fim * 100, de * 100).map((c) => c / 100);

/* Todas as situações de n frases simples, cada uma verdadeira ou falsa. */
const situacoes = (n: number) => ate(2 ** n, 1).map((i) => ate(n).map((k) => Boolean((i - 1) & (2 ** (k - 1)))));
const se = (a: boolean, b: boolean) => !a || b;
/* Válido: em toda situação em que as premissas valem, a conclusão também vale. */
const valido = (n: number, premissas: (v: boolean[]) => boolean, conclusao: (v: boolean[]) => boolean) =>
  situacoes(n).every((v) => se(premissas(v), conclusao(v)));

describe("Os gabaritos de Matemática e Lógica", () => {
  it("contar sem listar, contado caso a caso", () => {
    const letras = ate(26);
    const pares = letras.flatMap((a) => letras.map((b) => [a, b] as const));
    const todos = pares.length * 100;
    confere("contar-sem-listar", [
      [
        1,
        () => {
          const sem = pares.filter(([a, b]) => a !== b).length * 100;
          return [`**${br(sem)} códigos, ${br(todos - sem)} a menos que antes**`];
        },
      ],
      [
        2,
        ([proibido]) => {
          const numeros = ate(99, 0).filter((n) => Math.floor(n / 10) !== proibido).length;
          expect(pares.length * numeros).toBeGreaterThan(50_000);
          return [`**${br(pares.length * numeros)} códigos, e ainda dá**`, "mais que as 50 mil fichas"];
        },
      ],
      [3, ([barracas]) => [`**${filas(barracas! - 1)} ordens`, `seriam ${filas(barracas!)}.`]],
      [
        4,
        ([times]) => {
          const jogos = equipes(times!, 2);
          return [`**${jogos} jogos, metade de ${2 * jogos}**`, `seriam os ${2 * jogos}.`];
        },
      ],
      [
        5,
        ([a, b, p]) => {
          const [deA, deB] = [equipes(a!, p!), equipes(b!, p!)];
          return [`**${deA * deB} equipes, porque ${deA} × ${deB} = ${deA * deB}**`];
        },
      ],
      [6, ([salgados, doces]) => [`**${{ 7: "sete" }[salgados! + doces!]} escolhas`, `dariam ${salgados! * doces!}.`]],
      [
        7,
        ([juntas]) => {
          const semTres = 12 * (juntas! - 1);
          return [`**${semTres + 1} pessoas, uma a mais que ${semTres}**`];
        },
      ],
      [
        8,
        ([, opcoes, vogais]) => {
          expect(opcoes).toBe(letras.length);
          return [`**${pares.filter(([a, b]) => a <= vogais! || b <= vogais!).length} pares`];
        },
      ],
    ]);
  });

  it("ler um gráfico: lucro, raízes e intervalos", () => {
    const { lucro } = programa(ML, "ler-um-grafico", ["lucro"]) as { lucro: (p: number) => number };
    const precos = passos(1, 11);
    const melhor = (f: (p: number) => number) => precos.reduce((m, p) => (f(p) > f(m) + 1e-9 ? p : m));
    confere("ler-um-grafico", [
      [
        1,
        ([preco]) => {
          expect(lucro(preco!)).toBeLessThan(lucro(melhor(lucro)));
          return [`**R$ ${br(lucro(preco!), 2, 2)}, um pouco abaixo do máximo**`];
        },
      ],
      [
        2,
        ([meta]) => {
          const passam = precos.filter((p) => lucro(p) > meta! + 1e-9);
          const [de, fim] = [br(passam[0]! - 0.01, 2), br(passam.at(-1)! + 0.01, 2)];
          return [`**entre ${de} e ${fim}, sem as pontas: (${de}, ${fim})**`, `igual a ${meta}`];
        },
      ],
      [
        3,
        ([custo]) => {
          const novo = (p: number) => (p - custo!) * (100 - 10 * p);
          const p = melhor(novo);
          return [`**R$ ${p}, com lucro de R$ ${br(novo(p))}**`, `custo subiu ${custo! - 2}`, { 1: "só 1." }[p - melhor(lucro)]!];
        },
      ],
      [4, ([alta, zero]) => [`**em ${alta}, nenhuma; em ${zero}, infinitas raízes**`]],
      [5, ([hora, pessoas]) => [`**o valor máximo é ${pessoas}, às ${hora}h**`]],
      [
        6,
        ([, pico, noite, maior]) => {
          expect(maior!).toBeGreaterThan(pico!);
          return [`**é um máximo local; o global foi às ${noite}h**`];
        },
      ],
      [
        7,
        ([a, b, c, d]) => {
          expect(b).toBe(c);
          return [`**o ${b} aparece duas vezes: use [${a}, ${b}) e [${c}, ${d})**`];
        },
      ],
      [
        8,
        ([centro, raio]) => {
          const servem = passos(0, 30).filter((x) => Math.abs(x - centro!) < raio! - 1e-9);
          const [de, fim] = [br(servem[0]! - 0.01, 2), br(servem.at(-1)! + 0.01, 2)];
          return [`**os que estão entre ${de} e ${fim}: (${de}, ${fim})**`];
        },
      ],
    ]);
  });

  it("situações, provas e somas", () => {
    confere("o-argumento-se-sustenta", [
      [
        9,
        ([poucas, muitas]) => {
          expect(2 ** muitas!).toBeGreaterThan(1e9);
          expect(2 ** muitas!).toBeLessThan(1.1e9);
          return [`**${2 ** poucas!} com ${{ 5: "cinco" }[poucas!]} frases; mais de um bilhão com ${muitas}**`];
        },
      ],
    ]);
    confere("por-que-e-sempre-assim", [
      [
        1,
        () => {
          for (const a of ate(20, -20)) for (const b of ate(20, -20)) expect(Math.abs((2 * a * b) % 2)).toBe(0);
          return ["**é 2 vezes um inteiro: par**"];
        },
      ],
      [
        2,
        () => {
          const primo = (n: number) => ate(n - 1, 2).every((d) => n % d !== 0);
          const falha = ate(99, 3).find((n) => n % 2 === 1 && !primo(n))!;
          return [`**falsa: o ${falha} é ímpar e não é primo**`, { 3: "Três acertos seguidos" }[(falha - 3) / 2]!];
        },
      ],
      [4, (v) => [`**a soma dá ${br(soma(ate(v.at(-1)!)))}, sem somar um a um**`, `vale para ${v.at(-1)}`]],
      [
        5,
        () => {
          const impares = (n: number) => ate(n).map((i) => 2 * i - 1);
          for (const n of ate(50)) expect(soma(impares(n))).toBe(n * n);
          return [`Com 4 ímpares: ${impares(4).join(" + ")} = ${soma(impares(4))}.`];
        },
      ],
      [
        6,
        ([um, dois]) => {
          const termos = [um!, dois!];
          while (termos.length < 30) termos.push(3 * termos.at(-1)! - 2 * termos.at(-2)!);
          const base = dois! / um!;
          expect(termos).toEqual(ate(30).map((n) => base ** n));
          return [`**o termo n é ${base}ⁿ, sempre**`];
        },
      ],
    ]);
  });

  it("listas, turnos e subconjuntos", () => {
    const resumo = fs.readFileSync(
      path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${ML}/quem-esta-em-cada-lista/resumo.md`),
      "utf8",
    );
    const [m, t, n, mt, mn, tn, mtn] = resumo
      .match(/^\|(?: \d+ \|){7}/m)![0]
      .match(/\d+/g)!
      .map(Number);
    const doisTurnos = [mt!, mn!, tn!].map((par) => par - mtn!);
    // Os sete pedaços do desenho, somados, têm de dar a união.
    const sos = [m! - mt! - mn! + mtn!, t! - mt! - tn! + mtn!, n! - mn! - tn! + mtn!];
    expect(soma(sos) + soma(doisTurnos) + mtn!).toBe(m! + t! + n! - mt! - mn! - tn! + mtn!);
    confere("quem-esta-em-cada-lista", [
      [1, () => [`**${sos[0]} pessoas vêm só de manhã**`]],
      [
        2,
        () => {
          expect(soma(doisTurnos)).toBe(sos[0]);
          return [`**${soma(doisTurnos)} pessoas vêm em dois turnos**`];
        },
      ],
      [3, ([a, b]) => [`**entre ${Math.max(a!, b!)} e ${a! + b!} nomes, com as pontas**`]],
      [
        7,
        (_, enunciado) => {
          const grupo = enunciado.match(/\{(.*?)\}/)![1]!.split(", ");
          const grupos = grupo.reduce<string[][]>((feitos, nome) => [...feitos, ...feitos.map((g) => [...g, nome])], [[]]);
          return [`**${{ 8: "oito" }[grupos.length]} subconjuntos`, `dobraria para ${2 * grupos.length}.`];
        },
      ],
    ]);
  });

  it("todos, algum, exatamente um e o grupo vazio", () => {
    confere("todos-algum-nenhum", [
      [
        4,
        (v) => {
          const [mais, limite] = v.slice(-2);
          return [
            `**{${v
              .slice(0, -2)
              .filter((x) => x + mais! > limite!)
              .join(", ")}}, o que`,
          ];
        },
      ],
      [
        6,
        () => {
          const abertos = (caixas: boolean[]) => caixas.filter((aberto) => aberto).length;
          expect([[false], [true, false], [true, true]].map((c) => abertos(c) === 1)).toEqual([false, true, false]);
          return ["**conte com `filter` e compare com 1**"];
        },
      ],
      [
        9,
        () => {
          const pagamentos: { conferido: boolean }[] = [];
          expect(pagamentos.every((p) => p.conferido)).toBe(true);
          return ["**não é mentira, mas engana quem lê**", `“${pagamentos.length} pagamentos hoje”`];
        },
      ],
    ]);
  });

  it("uma entrada, uma saída: a volta, o domínio e o relógio", () => {
    confere("uma-entrada-uma-saida", [
      [
        3,
        () => {
          const temVolta = (entradas: number[]) => new Set(entradas.map((x) => x * x)).size === entradas.length;
          expect([temVolta(ate(9, -9)), temVolta(ate(9, 0))]).toEqual([false, true]);
          return ["**nos reais, não; a partir de 0, tem**"];
        },
      ],
      [
        4,
        ([vezes, mais, teste]) => {
          for (const x of ate(20, -20)) expect((vezes! * x + mais! - mais!) / vezes!).toBe(x);
          return [`**g(x) = (x − ${mais}) ÷ ${vezes}, e ${teste} voltou**`];
        },
      ],
      [
        6,
        ([cima, fora]) => {
          const proibidos = ate(50, -50).filter((x) => !Number.isFinite(cima! / (x - fora!)));
          return [`**todos os reais, menos o número ${proibidos.join(", ")}**`];
        },
      ],
      [
        8,
        ([agora, horas, dia]) => {
          const [hora, viradas] = [(agora! + horas!) % dia!, Math.floor((agora! + horas!) / dia!)];
          return [`**${{ 2: "duas" }[hora]} da manhã, ${{ 5: "cinco" }[viradas]} viradas de dia depois**`, `a cada ${dia} horas`];
        },
      ],
    ]);
  });

  it("o argumento se sustenta? cada um testado em todas as situações", () => {
    const vale = (sim: boolean) => (sim ? "**vale" : "**não vale");
    confere("o-argumento-se-sustenta", [
      [
        1,
        () => [
          vale(
            valido(
              2,
              ([socio, meia]) => se(socio!, meia!) && meia!,
              ([socio]) => socio!,
            ),
          ),
          "afirma o resultado",
        ],
      ],
      [
        2,
        () => [
          vale(
            valido(
              2,
              ([socio, meia]) => se(socio!, meia!) && !meia!,
              ([socio]) => !socio!,
            ),
          ),
          "nega o resultado",
        ],
      ],
      [
        3,
        () => {
          const regras = ([treina, melhora, chamada]: boolean[]) => se(treina!, melhora!) && se(melhora!, chamada!) && treina!;
          expect(valido(3, regras, (v) => v[2]!)).toBe(true);
          return ["**Lia é chamada"];
        },
      ],
      [
        4,
        () => {
          expect(
            valido(
              2,
              ([mesa, geladeira]) => (mesa! || geladeira!) && !mesa!,
              (v) => v[1]!,
            ),
          ).toBe(true);
          return ["**está na geladeira"];
        },
      ],
      [
        5,
        () => [
          vale(
            valido(
              2,
              ([falha, erro]) => se(falha!, erro!) && !falha!,
              ([, erro]) => !erro!,
            ),
          ),
          "nega a condição",
        ],
      ],
      [
        6,
        () => {
          const garantida = valido(
            2,
            ([paga, perde]) => se(!paga!, perde!) && paga!,
            ([, perde]) => !perde!,
          );
          return [garantida ? "**pela lógica, está garantida" : "**pela lógica, não está garantida"];
        },
      ],
      [7, () => ["**nunca"]],
      [
        8,
        () => {
          // Peixe, pardal e voa como grupos: se todo peixe voa e o pardal é peixe, o pardal voa.
          expect(
            valido(
              2,
              ([peixe, voa]) => se(peixe!, voa!) && peixe!,
              ([, voa]) => voa!,
            ),
          ).toBe(true);
          return ["**é válido", "premissas falsas"];
        },
      ],
    ]);
  });

  it("negar todos, algum e o grupo vazio", () => {
    // Todos os grupos de até 4 pessoas em que cada uma tem, ou não, a marca.
    const grupos = ate(4).flatMap(situacoes);
    const iguais = (f: (g: boolean[]) => boolean, h: (g: boolean[]) => boolean) => grupos.every((g) => f(g) === h(g));
    const todos = (g: boolean[]) => g.every(Boolean);
    const algumNao = (g: boolean[]) => g.some((x) => !x);
    const ninguem = (g: boolean[]) => !g.some(Boolean);
    expect(iguais((g) => !todos(g), algumNao)).toBe(true);
    expect(iguais((g) => !todos(g), ninguem)).toBe(false);
    expect(iguais((g) => !algumNao(g), todos)).toBe(true);
    // "Todos vieram e alguém trouxe": cada pessoa tem duas marcas.
    const bolo = situacoes(4).map((v) => [v.slice(0, 2), v.slice(2)] as const);
    expect(bolo.every(([veio, trouxe]) => !(todos(veio) && trouxe.some(Boolean)) === (algumNao(veio) || ninguem(trouxe)))).toBe(true);
    const vazio: boolean[] = [];
    confere("todos-algum-nenhum", [
      [1, () => ["**alguma barraca não tem extintor**"]],
      [2, () => ["**toda criança tem"]],
      [3, () => ["**alguém não veio, ou ninguém trouxe bolo**"]],
      [5, () => [`**devolve \`${vazio.some(Boolean)}\``, `devolve \`${vazio.every(Boolean)}\`.`]],
      [7, () => ["**a primeira é verdadeira, e a segunda, falsa**"]],
      [8, () => ["**não", "“algum não pagou”"]],
    ]);
  });
});
