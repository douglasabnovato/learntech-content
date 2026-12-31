/* gabaritos-engenharia-de-software.test.ts — as respostas com conta de Engenharia de Software refeitas a partir do enunciado e dos dados do capítulo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, numeros, type Caso } from "./gabaritos";

const DISCIPLINA = "engenharia-de-software";
const confere = (capitulo: string, casos: Caso[]) => conferir(DISCIPLINA, capitulo, casos);
const resumo = (capitulo: string) =>
  fs.readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8");
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
/* As células de uma linha de tabela, sem o nome dela. */
const linha = (texto: string, nome: string) => texto.match(new RegExp(`^\\| ${nome} \\| (.+) \\|$`, "m"))![1]!.split(" | ");

describe("Os gabaritos de Engenharia de Software", () => {
  it("partes, pontos, defeitos e prazos", () => {
    const FORMA = "a-forma-do-predio-inteiro";
    confere(FORMA, [[3, (_, texto) => [`= ${br(100 * (Number(texto.match(/(\d+)%/)![1]) / 100) ** 3)}%`]]]);
    const TAMANHO = "de-que-tamanho-e-um-programa";
    const pontos = soma(
      [
        ...resumo(TAMANHO).matchAll(
          /^\| [^|]+ \| (?:dados daqui|dados de fora|entrada|saída|consulta) \| (?:baixa|média|alta) \| (\d+) \|$/gm,
        ),
      ].map((m) => Number(m[1])),
    );
    const alto = Number(linha(resumo(TAMANHO), "saída").at(-1));
    confere(TAMANHO, [
      [1, () => [`Um relatório alto vale ${alto}: ${pontos} + ${alto} = **${pontos + alto}** pontos`]],
      [
        4,
        ([a, horasA, b, horasB]) => {
          expect(horasB! / b!).toBeLessThan(horasA! / a!);
          return [`A gastou ${horasA! / a!} por ponto, e B, **${horasB! / b!}**`];
        },
      ],
    ]);
    confere("dois-leitores-valem-uma-conta", [
      [
        1,
        ([a, b, comuns]) => {
          const [total, vistos] = [(a! * b!) / comuns!, a! + b! - comuns!];
          return [`${a} × ${b} ÷ ${comuns} = **${total}**. Diferentes: ${vistos}. Faltam **${total - vistos}**`];
        },
      ],
      [2, ([a, b]) => [`(${a} + 1) × (${b} + 1) ÷ (0 + 1) − 1 = **${(a! + 1) * (b! + 1) - 1}**`]],
      [3, (_, texto) => [`A conta diz ${(7 * 7) / Number(texto.match(/mesmos (\d)/)![1])}, e faltam 0`]],
    ]);
    const PRAZO = "treze-dias-e-meio";
    const tarefas = Object.fromEntries(
      ["cadastro", "emprestimo", "aviso", "testar", "abrir"].map((t) => {
        const [bom, provavel, ruim, espera] = linha(resumo(PRAZO), t);
        return [t, { casos: [bom, provavel, ruim].map((c) => numeros(c!)[0]!), espera: espera === "nada" ? [] : espera!.split(", ") }];
      }),
    );
    /* O caminho mais longo até o fim de uma tarefa, pelos casos prováveis. */
    const caminho = (t: string): string[] => {
      const dura = (l: string[]) => soma(l.map((x) => tarefas[x]!.casos[1]!));
      const antes = tarefas[t]!.espera.map(caminho).sort((a, b) => dura(b) - dura(a))[0] ?? [];
      return [...antes, t];
    };
    const somar = (caso: number) => {
      const l = caminho("abrir").map((t) => tarefas[t]!.casos[caso]!);
      return `${l.join(" + ")} = **${soma(l)}**`;
    };
    confere(PRAZO, [
      [1, () => [somar(2)]],
      [2, () => [somar(0)]],
      [3, (_, texto) => [`= **${br(100 * (Number(texto.match(/(\d+)%/)![1]) / 100) ** 3, 0)}%**`]],
    ]);
  });

  it("multas, testes e rastro", () => {
    const TESTES = "todos-os-testes-passaram-e-dai";
    const codigo = resumo(TESTES).match(/```js\n(\(dias, socio\) => \{[\s\S]*?\n\})\n```/)![1]!;
    const rodar = (texto: string) => new Function(`return ${texto}`)() as (dias: number, socio: boolean) => number;
    const multa = rodar(codigo);
    const trocas = [...resumo(TESTES).matchAll(/^\| `([^`]+)` → `([^`]+)` \| (.+) \|$/gm)].map(
      (m) => [m[1]!, m[2]!, m[3]!.includes("sim")] as const,
    );
    const percebem = (testes: [number, boolean][]) =>
      trocas.filter(([de, para]) => testes.some(([d, s]) => rodar(codigo.replace(de, para))(d, s) !== multa(d, s)));
    const tres: [number, boolean][] = [
      [0, false],
      [5, false],
      [20, true],
    ];
    expect(percebem(tres)).toEqual(trocas.filter((t) => t[2])); // a tabela do resumo
    confere(TESTES, [
      [1, ([a, b]) => [`= **${multa(a!, true)}**. O outro paga ${b} × 2 = **${multa(b!, false)}**`]],
      [
        2,
        (_, texto) => {
          const testes = [...texto.matchAll(/(\d+) dias? → (\d+)/g)].map((m) => [Number(m[1]), Number(m[2])] as const);
          testes.forEach(([d, r]) => expect(multa(d, false)).toBe(r));
          const pegas = percebem(testes.map(([d]) => [d, false]));
          expect([trocas.length - pegas.length, pegas.length]).toEqual([4, 1]);
          return [`Quatro: só \`${pegas[0]![0]}\` → \`${pegas[0]![1]}\` é notada`];
        },
      ],
      [3, ([de, para]) => [`Teste ${de! - 1}, ${de}, ${para} e ${para! + 1} letras`]],
      [4, (_, texto) => [multa(-Number(texto.match(/−(\d)/)![1]), false) === 0 ? "Zero" : "outra"]],
      [5, () => [`2⁴ = **${2 ** 4}** combinações`]],
    ]);
    /* A página não mostra o código antigo: estas duas funções foram escritas aqui, pelas regras que o capítulo conta: a nova é igual para todos; a antiga dá ao tipo 3 um dia a mais de folga e nenhum teto. */
    const nova = (d: number, t: number) => (d <= 2 ? 0 : Math.min(2 * d, 20) / (t === 2 ? 2 : 1));
    const antiga = (d: number, t: number) => (t === 3 ? (d <= 3 ? 0 : 2 * d) : nova(d, t));
    const MEXER = "mexer-no-que-ninguem-quer-tocar";
    const casos = ate(31).flatMap((d) => [1, 2, 3].map((t) => [d, t] as const));
    const diferentes = casos.filter(([d, t]) => antiga(d, t) !== nova(d, t));
    expect(resumo(MEXER)).toContain(`São ${casos.length} casos.`);
    expect(resumo(MEXER)).toContain(`Diferentes: **${diferentes.length}**`);
    for (const d of [3, 15]) expect(linha(resumo(MEXER), String(d)).map(Number)).toEqual([antiga(d, 3), nova(d, 3)]);
    confere(MEXER, [
      [1, (v) => [`São ${2 * v.at(-1)!}, limitados a 20, pela metade: **${antiga(v.at(-1)!, v[0]!)}**`]],
      [
        2,
        () => {
          const longe = diferentes.filter(([d]) => d > 3).map(([d]) => d);
          expect([diferentes.length - longe.length, longe.length]).toEqual([1, 20]);
          return [`Uma em ${diferentes[0]![0]} dias, pela folga. Vinte de ${longe[0]} a ${longe.at(-1)} dias`];
        },
      ],
      [
        3,
        ([limite]) => {
          const perto = diferentes.filter(([d]) => d <= limite!);
          expect(perto).toHaveLength(1);
          return [`Apareceria **uma** só, a dos ${perto[0]![0]} dias`];
        },
      ],
    ]);
    const RASTRO = "se-eu-mudar-isto-o-que-quebra";
    confere(RASTRO, [
      [
        1,
        (_, texto) => {
          const arquivo = texto.match(/`(\S+)`/)![0];
          const pedidos = [...resumo(RASTRO).matchAll(/^\| (R\d) [^|]+\| ([^|]+) \|/gm)].filter((m) => m[2]!.includes(arquivo));
          return [`${pedidos.map((m) => m[1]).join(" e ")}.`];
        },
      ],
    ]);
  });
});
