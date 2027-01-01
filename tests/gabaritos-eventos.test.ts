/* gabaritos-eventos.test.ts — as contas dos exemplos na página do CodeXperience. */
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const paragrafos = (slug: string): string[] =>
  JSON.parse(readFileSync(`content/bootcamps/eventos/${slug}.json`, "utf8")).content.paragraphs;
const um = (slug: string, trecho: string) => {
  const achados = paragrafos(slug).filter((p) => p.includes(trecho));
  expect(achados).toHaveLength(1);
  return achados[0]!;
};
const numero = (t: string) => Number(t.replaceAll(".", ""));
const soma = (n: number[]) => n.reduce((a, b) => a + b, 0);

describe("contas dos exemplos nas páginas de evento", () => {
  it("as partes da abertura somam o tempo prometido", () => {
    const p = um("codexperience", "Uma abertura cabe em");
    const partes = [...p.matchAll(/\((\d+)(?: minuto)?\)/g)].map((x) => Number(x[1]));
    expect(partes).toHaveLength(8);
    expect(p).toContain(`cabe em ${soma(partes)} minutos`);
  });

  it("as cotas, a sobra e a falta", () => {
    const p = um("codexperience", "Patrocínio é uma troca");
    const m =
      /(\d+) cotas de (\d+) reais, (\d+) de (\d+) e (\d+) de (\d+) somam ([\d.]+) reais\. Se o evento custa ([\d.]+), sobram (\d+), cerca de (\d+)%/.exec(
        p,
      )!;
    const [a, va, b, vb, c, vc, total, custo, sobra, porCento] = m.slice(1).map(numero) as [
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
      number,
    ];
    expect(total).toBe(a * va + b * vb + c * vc);
    expect([sobra, porCento]).toEqual([total - custo, Math.round(((total - custo) / custo) * 100)]);
    expect(p).toContain(`se uma cota de ${vb} cair, faltam ${custo - (total - vb)}`);
  });

  it("nenhum parágrafo começa igual a outro: a página usa os 40 primeiros sinais como chave", () => {
    for (const slug of ["codexperience"]) {
      const chaves = paragrafos(slug).map((p) => p.slice(0, 40));
      expect(new Set(chaves).size).toBe(chaves.length);
    }
  });
});

/* Fim de gabaritos-eventos.test.ts */
