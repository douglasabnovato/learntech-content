/* gabaritos-teoria-dos-numeros.test.ts — as respostas de Teoria dos Números refeitas a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const TN = "teoria-dos-numeros";
const PASTA = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${TN}`);
const confere = (capitulo: string, casos: Caso[]) => conferir(TN, capitulo, casos);
const doEnunciado = (capitulo: string, n: number) => numeros(exercicio(TN, capitulo, n).enunciado);
const mdc = (a: number, b: number): number => (b === 0 ? Math.abs(a) : mdc(b, a % b));
const mmc = (a: number, b: number) => (a * b) / mdc(a, b);
const resto = (a: number, m: number) => ((a % m) + m) % m;
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const potencia = (base: number, expoente: number, m: number) => Number(BigInt(base) ** BigInt(expoente) % BigInt(m));
const inverso = (a: number, m: number) => ate(m).find((x) => resto(a * x, m) === 1);
const fi = (n: number) => ate(n, 1).filter((x) => mdc(x, n) === 1).length;
const divisores = (n: number) => ate(n, 1).filter((d) => n % d === 0);
const primo = (n: number) => n > 1 && ate(n - 2, 2).every((d) => n % d !== 0);
function fatores(n: number) {
  const lista: number[] = [];
  for (let d = 2; n > 1; d++) for (; n % d === 0; n /= d) lista.push(d);
  return lista;
}
const e = (l: (number | string)[]) => `${l.slice(0, -1).join(", ")} e ${l.at(-1)}`;
const POR_EXTENSO = ["nenhuma", "uma", "duas", "três", "quatro"];
/* 2¹⁰⁰ vira [2, 100]; um número sem expoente fica com 1. */
const EXPOENTES = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const potencias = (texto: string) =>
  [...texto.matchAll(/(\d+)([⁰¹²³⁴-⁹]*)/g)].map(
    (m) => [Number(m[1]), m[2] ? Number([...m[2]].map((c) => EXPOENTES.indexOf(c)).join("")) : 1] as const,
  );
/* "o resto de 2¹⁰⁰ por 7": a potência é a que tem expoente, e o módulo vem logo depois. */
function potenciaEModulo(enunciado: string) {
  const termos = potencias(enunciado);
  const qual = termos.findIndex(([, y]) => y > 1);
  const [b, x] = termos[qual]!;
  return { b, x, m: termos[qual + 1]![0] };
}
const produto = (texto: string) => potencias(texto).reduce((p, [b, x]) => p * b ** x, 1);
/* As congruências do enunciado, como "5x ≡ 2 (mod 12)", e os números que cumprem todas, módulo o mmc. */
function resolver(enunciado: string) {
  const sistema = [...enunciado.matchAll(/(\d*)x(²?) ≡ (\d+) \(mod (\d+)\)/g)].map((m) => ({
    a: Number(m[1] || 1),
    grau: m[2] ? 2 : 1,
    b: Number(m[3]),
    m: Number(m[4]),
  }));
  const modulo = sistema.map((c) => c.m).reduce(mmc);
  return { modulo, x: ate(modulo).filter((x) => sistema.every((c) => resto(c.a * x ** c.grau - c.b, c.m) === 0)) };
}

describe("Os gabaritos de Teoria dos Números", () => {
  it("toda igualdade e toda congruência escrita como código está certa", () => {
    const valor = (conta: string): bigint => {
      expect(conta).toMatch(/^[\d\s*+()^-]+$/); // só números e sinais, que viram inteiros grandes
      return new Function(`return ${conta.replace(/\d+/g, "$&n").replaceAll("^", "**")}`)() as bigint;
    };
    let quantas = 0;
    for (const capitulo of fs.readdirSync(PASTA))
      for (const arquivo of ["resumo", "exercicios"]) {
        const texto = fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8");
        for (const [tudo, a, b] of texto.matchAll(/`([\d\s*+()^-]+)` = `([\d\s*+()^-]+)`/g)) {
          quantas++;
          expect(valor(a!), `${capitulo}: ${tudo}`).toBe(valor(b!));
        }
        for (const [tudo, a, b, m] of texto.matchAll(/`([\d\s*+()^-]+) ≡ ([\d\s*+()^-]+) \(mod (\d+)\)`/g)) {
          quantas++;
          expect((valor(a!) - valor(b!)) % BigInt(m!), `${capitulo}: ${tudo}`).toBe(0n);
        }
      }
    expect(quantas).toBeGreaterThan(40);
  });

  it("restos, mdc e indução", () => {
    const quociente = ([a, m]: number[], sinal: number): [number, number] => [Math.floor((sinal * a!) / m!), resto(sinal * a!, m!)];
    confere("o-que-sobra", [
      [
        1,
        (v) => {
          const [q, r] = quociente(v, 1);
          return [`\`${v[0]}\` = \`${v[1]} * ${q} + ${r}\``, `${q} e **${r}**`];
        },
      ],
      [
        2,
        (v, enunciado) => {
          expect(enunciado).toContain(`−${v[0]}`);
          const [q, r] = quociente(v, -1);
          return [`\`-${v[0]}\` = \`${v[1]} * (${q}) + ${r}\``, `${br(q)} e **${r}**`];
        },
      ],
      [
        6,
        ([oito]) => {
          const restos = new Set(ate(100).map((k) => (2 * k + 1) ** 2 % oito!));
          return [`sempre **${[...restos].join(" ou ")}**`];
        },
      ],
      [7, ([agora, depois]) => [`**${(agora! + depois!) % 24} horas**`]],
      [
        8,
        () => {
          const serve = ate(201, -100).filter((n) => n !== 1 && (n + 3) % (n - 1) === 0);
          const naturais = serve.filter((n) => n > 1);
          const outros = serve.filter((n) => n < 1).reverse();
          return [`**${naturais.join(", ")}**, e também ${e(outros.map((n) => br(n)))}`];
        },
      ],
    ]);
    const divisoes = (a: number, b: number): number => (b === 0 ? 0 : 1 + divisoes(b, a % b));
    confere("a-maior-medida-comum", [
      [1, ([a, b]) => [`O mdc de ${a} e ${b} é ${mdc(a!, b!)}.`]],
      [2, ([a, b]) => [`= \`${mdc(a!, b!)}\``]],
      [3, ([a, b]) => [`${a} × ${b} ÷ ${mdc(a!, b!)} = **${mmc(a!, b!)}**`]],
      [
        4,
        () => {
          const todos = new Set(ate(200, 1).map((n) => mdc(n, n + 1)));
          return [`É **${[...todos].join(" ou ")}**`];
        },
      ],
      [5, ([a, b]) => [`É **${mdc(a!, b!)}**`]],
      [
        7,
        () => {
          const { resposta } = exercicio(TN, "a-maior-medida-comum", 7);
          const [, a, b] = resposta.match(/`(\d+) \* \d+ - (\d+) \* \d+`/)!.map(Number);
          return [`Some ${b! / mdc(a!, b!)} a x e tire ${a! / mdc(a!, b!)} de y`, `= \`${mdc(a!, b!)}\``];
        },
      ],
      [
        8,
        () => {
          const pares = ate(88, 2).flatMap((b) => ate(89 - b, b + 1).map((a) => ({ a, b, passos: divisoes(a, b) })));
          const pior = pares.reduce((x, y) => (y.passos > x.passos ? y : x));
          return [`${pior.a} e ${pior.b} levam ${pior.passos} divisões`];
        },
      ],
    ]);
    const fatorial = (n: number): number => (n < 2 ? 1 : n * fatorial(n - 1));
    confere("dominos", [
      [
        3,
        () => [
          `De **${
            ate(20)
              .filter((n) => fatorial(n) <= 2 ** n)
              .at(-1)! + 1
          }**`,
        ],
      ],
      [
        5,
        () => {
          for (const n of ate(12, 1)) expect(ate(n).flatMap((a) => ate(n - a - 1, a + 1))).toHaveLength((n * (n - 1)) / 2);
          return ["**n(n − 1)/2**"];
        },
      ],
      [
        6,
        ([a, b]) => {
          const ultimo = ate(a! * b!)
            .filter((n) => !paga(n, a!, b!))
            .at(-1)!;
          return [`De **${ultimo + 1}**`, `O ${ultimo} não dá`];
        },
      ],
    ]);
  });

  /* Dá para pagar n com valores a e b? */
  const paga = (n: number, a: number, b: number) => ate(Math.floor(n / a) + 1).some((x) => (n - a * x) % b === 0);

  it("bases, primos e fatores", () => {
    confere("o-mesmo-numero-outras-roupas", [
      [1, ([n, base]) => [`**${n!.toString(base)}**`]],
      [2, (_, enunciado) => [`= \`${parseInt(enunciado.match(/número (\w+)/)![1]!, 16)}\``]],
      [
        3,
        (_, enunciado) => {
          const [, inicio, multiplo] = enunciado.match(/número ([\d.]+)\? é múltiplo de (\d+)/)!;
          const serve = ate(10).filter((d) => Number(inicio!.replace(".", "") + d) % Number(multiplo) === 0);
          return [`**${serve.join(" ou ")}**`];
        },
      ],
      [4, ([n, nove]) => [`**${n! % nove!}**`]],
      [6, ([a, b, outro]) => [mmc(a!, b!) % outro! === 0 ? "É." : `o **${mmc(a!, b!)}** é múltiplo dos dois`]],
      [
        7,
        () => {
          const bases = ate(33, 4).filter((b) => parseInt("23", b) === 2 * parseInt("11", b));
          return [`em **${bases.length ? bases.join(", ") : "nenhuma"}**`];
        },
      ],
      [
        8,
        () => {
          const diferencas = ate(900, 100).flatMap((n) => {
            const [c, d, u] = [Math.trunc(n / 100), Math.trunc(n / 10) % 10, n % 10];
            return [n - (100 * d! + 10 * c! + u!), n - (100 * c! + 10 * u! + d!)];
          });
          return [`De **${diferencas.reduce(mdc)}**`];
        },
      ],
    ]);
    confere("os-tijolos", [
      [1, ([n]) => [`\`${n}\` = \`${fatores(n!).join(" * ")}\``]],
      [
        2,
        ([n]) => {
          const raiz = Math.floor(Math.sqrt(n!));
          return [primo(n!) ? "Sim" : "Não.", `entre ${raiz} e ${raiz + 1}`, `\`${n}\` = \`${fatores(n!).join(" * ")}\``];
        },
      ],
      [3, ([n]) => [`**${divisores(n!).length}**`]],
      [
        4,
        () => [
          `: ${ate(30, 1)
            .filter((n) => divisores(n).length === 3)
            .join(", ")}…`,
        ],
      ],
      [
        5,
        ([dez]) => {
          const inicio = ate(1000, 2).find((n) => ate(dez!, n).every((x) => !primo(x)))!;
          return [`**${inicio} a ${inicio + dez! - 1}**`];
        },
      ],
      [
        6,
        (_, enunciado) => {
          const [a, b] = enunciado
            .replace(/^.*mmc de /, "")
            .split(" e ")
            .map(produto);
          return [`= **${mdc(a!, b!)}**`, `= **${mmc(a!, b!)}**`];
        },
      ],
      [
        7,
        (_, enunciado) => {
          const [[base, x]] = potencias(enunciado) as [readonly [number, number]];
          const menor = base ** divisores(x)[1]! - 1;
          return [`\`${base}^${x} - 1\` = \`${menor} * ${(base ** x - 1) / menor}\``];
        },
      ],
    ]);
  });

  it("congruências, Fermat e Euler", () => {
    confere("a-conta-do-relogio", [
      [1, ([a, b, m]) => [`\`${a} * ${b} ≡ ${(a! * b!) % m!} (mod ${m})\``]],
      [
        2,
        (_, enunciado) => {
          const { b, x, m } = potenciaEModulo(enunciado);
          return [`\`${b}^${x} ≡ ${potencia(b, x, m)} (mod ${m})\``];
        },
      ],
      [
        3,
        (_, enunciado) => {
          const { b, x, m } = potenciaEModulo(enunciado);
          return [`\`${b}^${x} ≡ ${potencia(b, x, m)} (mod ${m})\``];
        },
      ],
      [
        4,
        (v) => {
          const m = v.at(-1)!;
          const restos = v.slice(0, -1).map((x) => x % m);
          const falta = ate(m).filter((r) => !restos.includes(r));
          return [`Restos ${restos.join(", ")}: **${falta.length ? "não" : "sim"}**. Falta o ${falta.join(" e o ")}.`];
        },
      ],
      [5, () => [ate(101, -50).every((n) => (BigInt(n) ** 5n - BigInt(n)) % 5n === 0n) ? "provam **todos** os n" : "falha"]],
      [
        6,
        (_, enunciado) => {
          expect(resolver(enunciado).x).toEqual([]);
          return [`Não: os quadrados são ${[...new Set(ate(4).map((x) => (x * x) % 4))].join(" ou ")}.`];
        },
      ],
      [
        7,
        ([, a], enunciado) => {
          expect(a).toBeUndefined();
          const [n, m] = [numeros(enunciado)[0]!, "₀₁₂₃₄₅₆₇₈₉".indexOf(enunciado.match(/Z([₀-₉])/)![1]!)];
          return [`É o **${inverso(n, m)}**`, `\`${n} * ${inverso(n, m)} ≡ 1 (mod ${m})\``];
        },
      ],
      [8, ([a, , m]) => [`O mdc de ${a} e ${m} é ${mdc(a!, m!)}`, `**a ≡ b (mod ${m! / mdc(a!, m!)})**`]],
    ]);
    confere("potencias-que-voltam", [
      [
        1,
        (_, enunciado) => {
          const { b, x, m } = potenciaEModulo(enunciado);
          return [`${x} = ${Math.trunc(x / (m - 1))} × ${m - 1} + ${x % (m - 1)}`, `\`${b}^${x} ≡ ${potencia(b, x, m)} (mod ${m})\``];
        },
      ],
      [
        2,
        (_, enunciado) => {
          const { b, x, m } = potenciaEModulo(enunciado);
          const [[n]] = potencias(enunciado) as [readonly [number, number]];
          return [`= **${fi(n)}**`, `\`${b}^${x} ≡ ${potencia(b, x, m)} (mod ${m})\``];
        },
      ],
      [3, ([n, , a, b]) => [`${fi(a!)} × ${fi(b!)} = **${fi(n!)}**`]],
      [4, ([a, m]) => [`\`${a}^${m! - 2} ≡ ${inverso(a!, m!)} (mod ${m})\``]],
      [5, ([n, m]) => [`**${ate(n!, 1).reduce((p, x) => (p * x) % m!, 1)}**`]],
      [
        6,
        (_, enunciado) => {
          const { b, x, m } = potenciaEModulo(enunciado);
          return [`Não: ${b ** x} deixa **${potencia(b, x, m)}**. O mdc de ${b} e ${m} é ${mdc(b, m)}`];
        },
      ],
      [
        7,
        () => {
          for (const [p, q] of [
            [2, 3],
            [5, 11],
            [13, 19],
          ])
            expect(fi(p! * q!)).toBe((p! - 1) * (q! - 1));
          return ["**(p − 1)(q − 1)**"];
        },
      ],
      [
        8,
        (_, enunciado) => {
          const m = numeros(enunciado)[0]!;
          const x = potencias(enunciado.replace("n", "1"))[0]![1];
          for (const n of ate(m)) expect((BigInt(n) ** BigInt(x) - BigInt(n)) % BigInt(m)).toBe(0n);
          return [`${m} = ${fatores(m).join(" × ")}`];
        },
      ],
    ]);
  });

  it("sistemas, trocos e o cadeado", () => {
    confere("tres-pistas-um-numero", [
      [1, (_, enunciado) => [`x ≡ **${resolver(enunciado).x.join(" ou ")}**`]],
      [2, (_, enunciado) => [resolver(enunciado).x.length ? "tem" : "**Nenhuma**"]],
      [
        3,
        (_, enunciado) => {
          const { x } = resolver(enunciado);
          return [`**${POR_EXTENSO[x.length]}**, ${e(x)}.`];
        },
      ],
      [
        4,
        (_, enunciado) => {
          const { x, modulo } = resolver(enunciado);
          return [`o **${x.join(" ou ")}** serve. Módulo ${modulo}.`];
        },
      ],
      [
        5,
        (_, enunciado) => {
          const { x, modulo } = resolver(enunciado);
          return [`**${x.join(" ou ")} (mod ${modulo})**`];
        },
      ],
      [6, (_, enunciado) => [resolver(enunciado).x.length ? "tem" : "**nenhuma**"]],
      [
        7,
        ([a, a2, , b, b2]) => {
          const juntas = ate(100).filter((d) => d >= Math.max(a!, b!) && (d - a!) % (a2! - a!) === 0 && (d - b!) % (b2! - b!) === 0);
          return [`**${juntas[0]} (mod ${juntas[1]! - juntas[0]!})**, ou seja, ${juntas.slice(0, 3).join(", ")}…`];
        },
      ],
      [
        8,
        (_, enunciado) => {
          const { x } = resolver(enunciado);
          return [`**${POR_EXTENSO[x.length]}**, ${e(x)}.`];
        },
      ],
    ]);
    confere("troco-exato", [
      [
        1,
        ([a, b, total]) => {
          const d = mdc(a!, b!);
          return [total! % d === 0 ? "**Tem**" : `**Não tem**: o mdc de ${a} e ${b} é ${d}, que não divide ${total}`];
        },
      ],
      [
        2,
        ([a, b, total]) => {
          const [x, y] = exercicio(TN, "troco-exato", 2)
            .resposta.match(/\*\*\((\d+), −(\d+)\)/)!
            .slice(1)
            .map((n, i) => (i ? -n : Number(n))) as [number, number];
          expect(a! * x + b! * y).toBe(total);
          return [`**(${br(x)}, ${br(y)})**`];
        },
      ],
      [
        3,
        ([a, b, total]) => {
          for (const t of ate(21, -10)) expect(a! * (3 + 5 * t) + b! * (-4 - 7 * t)).toBe(total);
          return [`Some ${b} em x e tire ${a} de y`, `**x = 3 + ${b}t, y = −4 − ${a}t**`];
        },
      ],
      [
        4,
        ([total, a, b]) => {
          const modos = ate(total! / a! + 1).flatMap((x) => ((total! - a! * x) % b! === 0 ? [`(${x}, ${(total! - a! * x) / b!})`] : []));
          for (const modo of modos) expect(exercicio(TN, "troco-exato", 4).resposta).toContain(modo);
          return [`**${POR_EXTENSO[modos.length]!.replace(/^./, (c) => c.toUpperCase())}.**`];
        },
      ],
      [
        6,
        ([a, b]) => [
          `= **${ate(a! * b!)
            .filter((n) => !paga(n, a!, b!))
            .at(-1)}**`,
        ],
      ],
      [7, ([a, b]) => [mdc(a!, b!) > 1 ? `só múltiplos de ${mdc(a!, b!)} se pagam. Os outros, **infinitos**` : "há"]],
      [
        8,
        ([aranha, besouro, pernas]) => {
          const pares = ate(20).flatMap((x) => {
            const y = (pernas! - aranha! * x) / besouro!;
            return Number.isInteger(y) && y >= 0 ? [`**(${x}, ${y})**`] : [];
          });
          return [pares.join(" ou ")];
        },
      ],
    ]);
    const CADEADO = "um-cadeado-aberto-na-praca";
    const chave = () => {
      const [p, q] = doEnunciado(CADEADO, 1);
      const [expoente] = doEnunciado(CADEADO, 2).slice(-1);
      return { n: p! * q!, f: fi(p! * q!), publica: expoente!, privada: inverso(expoente!, fi(p! * q!))! };
    };
    confere(CADEADO, [
      [1, () => [`= **${chave().n}**, e φ = 4 × 10 = **${chave().f}**`]],
      [2, () => [`É **${chave().privada}**`, `\`${chave().publica} * ${chave().privada} ≡ 1 (mod ${chave().f})\``]],
      [
        3,
        ([mensagem]) => {
          const { n, publica, privada } = chave();
          const cifrada = potencia(mensagem!, publica, n);
          return [
            `\`${mensagem}^${publica} ≡ ${cifrada} (mod ${n})\``,
            `\`${cifrada}^${privada} ≡ ${potencia(cifrada, privada, n)} (mod ${n})\``,
          ];
        },
      ],
      [4, ([f, x]) => [mdc(f!, x!) === 1 ? "Sim" : `Não: ${x} divide ${f}`]],
      [5, ([mensagem, n]) => [`\`${mensagem} ≡ ${mensagem! % n!} (mod ${n})\`: volta **${mensagem! % n!}**`]],
      [
        6,
        ([n, f]) => {
          const [p, q] = fatores(n!);
          expect((p! - 1) * (q! - 1)).toBe(f);
          return [`Soma ${n! + 1 - f!}, produto ${n}: **${p} e ${q}**`];
        },
      ],
      [7, ([mensagem]) => [`\`${mensagem}^865 ≡ ${potencia(mensagem!, 865, 247)} (mod 247)\``]],
    ]);
  });
});
