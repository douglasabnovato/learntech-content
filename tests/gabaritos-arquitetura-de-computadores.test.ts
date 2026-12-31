/* gabaritos-arquitetura-de-computadores.test.ts — as respostas de Arquitetura de Computadores, refeitas a partir do enunciado.
   A regra encurtada das portas fica em exercicios-das-disciplinas.test.ts. */
import { describe, expect, it } from "vitest";
import { br, conferir, programa, type Caso } from "./gabaritos";

const AR = "arquitetura-de-computadores";
const confere = (capitulo: string, casos: Caso[]) => conferir(AR, capitulo, casos);
const ate = (n: number, de = 0) => Array.from({ length: n - de }, (_, i) => de + i);
const bits = (n: number, tamanho: number) => n.toString(2).padStart(tamanho, "0");
const casos2 = [0, 1].flatMap((a) => [0, 1].map((b) => [a, b] as const));

describe("Os gabaritos de Arquitetura de Computadores", () => {
  it("contar em outras bases", () => {
    confere("contar-com-dois-dedos", [
      [1, ([polegar, anelar]) => [`**${polegar! + anelar!}**`, `\`${(polegar! + anelar!).toString(2)}\``]],
      [2, ([n, base]) => [`**\`${n!.toString(base)}\`** em base ${base}`, `volta dá ${parseInt(n!.toString(base), base)}`]],
      [3, ([escrito]) => [`**em qualquer base de ${Math.max(...[...String(escrito)].map(Number)) + 1} para cima**`]],
      [4, ([tamanho]) => [`**${tamanho! / Math.log2(16)} algarismos**`]],
      [
        5,
        ([algarismos, base]) => {
          const maior = base! ** algarismos! - 1;
          return [
            `**${maior.toString(base)}**, que vale **${maior}**`,
            `O seguinte é o ${(maior + 1).toString(base)} de base ${base}, que vale ${maior + 1}`,
          ];
        },
      ],
      [
        6,
        ([a, b, base]) => {
          const total = parseInt(String(a), base) + parseInt(String(b), base);
          return [`**\`${total.toString(base)}\`** em base ${base}, que vale ${total}`];
        },
      ],
      [
        7,
        ([min, seg, menosMin, menosSeg]) => {
          const falta = min! * 60 + seg! - (menosMin! * 60 + menosSeg!);
          return [`**${Math.floor(falta / 60)}:${String(falta % 60).padStart(2, "0")}**`];
        },
      ],
      [
        8,
        (_, enunciado) => {
          const [de, tira] = [...enunciado.matchAll(/`([0-9A-F]+)`/g)].map((m) => parseInt(m[1]!, 16));
          return [`**\`${(de! - tira!).toString(16).toUpperCase()}\`**`];
        },
      ],
    ]);
  });

  it("bytes de texto, de foto e de rede", () => {
    const bytes = (texto: string) => [...new TextEncoder().encode(texto)];
    confere("letras-tambem-sao-numeros", [
      [1, (_, enunciado) => [`**${bytes(enunciado.match(/"(.*?)"/)![1]!).length} bytes**`]],
      [
        2,
        ([numero]) => {
          const emUtf8 = bytes(String.fromCodePoint(numero!)).map((b) => b.toString(16).toUpperCase());
          return [`**\`${emUtf8.join(" ")}\`**`];
        },
      ],
      [4, ([sete, um]) => [`**\`'${String(sete) + String(um)}'\`**`, `dá ${sete! + um!}.`]],
      [6, ([quilos, outros]) => [`**${br(quilos! * 1000 * 8)} bits**`, `**${br(outros! * 8)} bits**`]],
      [7, ([largura, altura, cada]) => [`**${(largura! * altura! * cada!) / 1e6} MB**`]],
      [8, ([rede, arquivo]) => [`**${arquivo! / (rede! / 8)} segundos**, e não ${arquivo! / rede!}.`]],
      [
        9,
        () => {
          const aMais = (2 ** 40 / 1e12 - 1) * 100;
          return [aMais > 0 ? "**TiB** é maior" : "**TB** é maior", `quase ${Math.ceil(aMais)}%`];
        },
      ],
    ]);
  });

  it("muitas mãos: tempo, força e fila", () => {
    const { tempo } = programa(AR, "muitas-maos-no-mesmo-servico", ["tempo"]) as { tempo: (pessoas: number) => number };
    confere("muitas-maos-no-mesmo-servico", [
      [1, ([assa]) => ["**não**", `Em ${assa} minutos saem quatro bolos`]],
      [
        4,
        () => {
          // No capítulo, juntar custa 2 minutos por pessoa; aqui, meio.
          const comMeio = (p: number) => tempo(p) - 2 * p + 0.5 * p;
          const melhor = ate(200, 1).reduce((a, b) => (comMeio(b) < comMeio(a) ? b : a));
          return [`**${melhor} pessoas**, com uns ${Math.round(comMeio(melhor))} minutos`];
        },
      ],
      [
        5,
        ([nucleos, antes, depois]) => {
          const vezes = antes! / depois!;
          return [`**${vezes} vezes mais rápido**`, `${{ 0.5: "metade" }[vezes / nucleos!]} da força dos ${nucleos} núcleos`];
        },
      ],
      [6, ([instrucoes, etapas]) => [`**${etapas! + instrucoes! - 1} batidas**, contra ${etapas! * instrucoes!}`]],
      [
        7,
        ([pessoas, ...tarefas]) => {
          const ocupada = Array<number>(pessoas!).fill(0);
          for (const t of tarefas) ocupada[ocupada.indexOf(Math.min(...ocupada))]! += t;
          return [`**${Math.max(...ocupada)} minutos**`, `A tarefa de ${tarefas.at(-1)} ficou para o fim`];
        },
      ],
    ]);
  });

  it("fios, fotos, somadores e instruções", () => {
    confere("o-que-ha-dentro-da-caixa", [
      [7, ([casas]) => [`**${ate(64).find((fios) => 2 ** fios >= casas!)} fios**`, `dá ${br(casas!)}`]],
      [8, ([cartao, ocupado, foto, , mil]) => [`**${br(((cartao! - ocupado!) * mil!) / foto!)} fotos**`]],
    ]);
    confere("portas-que-somam", [
      [
        4,
        () => {
          const separam = casos2.flatMap(([a, b]) => [0, 1].filter((c) => (a || (b && c)) !== ((a || b) && c)));
          return [separam.length ? "**não são iguais**" : "**são iguais**"];
        },
      ],
      [
        5,
        (acende) => {
          const apaga = ate(10).filter((n) => !acende.includes(n));
          return [`**${apaga.slice(0, -1).join(", ")} e ${apaga.at(-1)}**`];
        },
      ],
      [6, () => [`**${2 ** 3} linhas**, de 000 até ${bits(2 ** 3 - 1, 3)}`]],
      [7, ([colunas, portas]) => [`**${colunas} somadores e ${colunas! * portas!} portas**`]],
    ]);
    confere("poucas-instrucoes-ou-muitas", [
      [
        4,
        (_, enunciado) => {
          const somas = enunciado.match(/`a = a \+ \d+`/g)!.length;
          return [`**2 idas** com o registrador e **${2 * somas} sem** ele`]; // guardando: traz uma vez e leva uma vez
        },
      ],
      [
        5,
        ([junto, fixo, cada]) => {
          const ganha = ate(100, 1).find((n) => fixo! + cada! * n < junto! * n)!;
          return [`**${ganha} cestas seguidas**, com ${fixo! + cada! * ganha} batidas contra ${junto! * ganha}`];
        },
      ],
      [
        6,
        ([etapas]) => {
          const porBatida = (n: number) => n / (etapas! + n - 1);
          return [`**${br(porBatida(1e6), 2)} instrução por batida**`];
        },
      ],
      [9, (_, enunciado) => [`**\`"cpu": ["${enunciado.match(/`(\w+)`/)![1]}"]\`**`]],
    ]);
  });

  it("portas, máscaras e luzes", () => {
    const naoE = (a: number, b: number) => (a && b ? 0 : 1);
    const portas: Record<string, (a: number, b: number) => number> = {
      E: (a, b) => a & b,
      OU: (a, b) => a | b,
      XOR: (a, b) => a ^ b,
      "NÃO E": naoE,
      "NÃO OU": (a, b) => (a | b ? 0 : 1),
    };
    const qual = (pedido: (a: number, b: number) => boolean) =>
      Object.keys(portas).find((nome) => casos2.every(([a, b]) => Boolean(portas[nome]!(a, b)) === pedido(a, b)));
    confere("sim-nao-e-ou", [
      [1, () => [`a porta **${qual((cracha, digital) => cracha === 1 && digital === 1)}**`]],
      [2, () => [`a porta **${qual((um, outro) => um === 0 || outro === 0)}**`]],
      [3, () => [`a porta **${qual((jogo, treino) => jogo === 0 && treino === 0)}**`]],
      [
        5,
        (_, enunciado) => {
          const [a, b] = [...enunciado.matchAll(/`([01]+)`/g)].map((m) => parseInt(m[1]!, 2));
          return [`**\`${bits(a! & b!, 4)}\`**`, `XOR dá **\`${bits(a! ^ b!, 4)}\`**`];
        },
      ],
      [
        6,
        () => {
          const mascara = 0xff >> 4;
          expect(ate(256).every((byte) => (byte & mascara) === byte % 16)).toBe(true);
          return [`**\`${bits(mascara, 8)}\`**`, `\`${mascara.toString(16).toUpperCase().padStart(2, "0")}\``];
        },
      ],
      [
        7,
        ([numero]) => {
          const mascaras = programa(AR, "sim-nao-e-ou", ["TEMPO", "FALTA", "BOLA_A", "EXTRA"]);
          const nomes = { EXTRA: "prorrogação", BOLA_A: "bola do A", FALTA: "falta", TEMPO: "tempo" };
          const acesas = Object.entries(nomes)
            .filter(([luz]) => numero! & mascaras[luz])
            .map(([, nome]) => nome);
          expect(acesas).not.toContain("falta");
          return [`**${acesas.slice(0, -1).join(", ")} e ${acesas.at(-1)}** estão acesos`, "A falta está apagada"];
        },
      ],
      [
        9,
        () => {
          // Cada circuito conta as portas que usa, e dá o certo nos quatro casos.
          const conta = (circuito: (porta: typeof naoE, a: number, b: number) => number, certo: string) => {
            let usadas = 0;
            const porta = (a: number, b: number) => (usadas++, naoE(a, b));
            expect(casos2.every(([a, b]) => circuito(porta, a, b) === portas[certo]!(a, b))).toBe(true);
            return usadas / casos2.length;
          };
          const ou = conta((p, a, b) => p(p(a, a), p(b, b)), "OU");
          const xor = conta((p, a, b) => {
            const juntos = p(a, b);
            return p(p(a, juntos), p(b, juntos));
          }, "XOR");
          return [`**${ou} para o OU e ${xor} para o XOR**`];
        },
      ],
    ]);
  });
});
