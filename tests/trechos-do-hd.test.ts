/* trechos-do-hd.test.ts: os trechos acrescentados em 01/01/2027 a nove artigos do blog e ao guia "Ler uma vaga".
 *
 * As contas do texto são refeitas aqui, e as condições do autor ficam presas: os artigos dizem que o exemplo é
 * inventado, e os trechos não citam escola, universidade nem grupo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const RAIZ = path.resolve(__dirname, "..");
const ler = (f: string) => fs.readFileSync(path.join(RAIZ, "content", f), "utf8");
type Artigo = { id: string; bodyContinued: string[]; sources: { url: string }[] };
const artigos = (JSON.parse(ler("learn-tech/paginas/blog.json")) as { itens: Artigo[] }).itens;
const artigo = (id: string) => artigos.find((a) => a.id === id)!;
/** O trecho: do parágrafo que começa com `de`, `n` parágrafos. */
function trecho(id: string, de: string, n: number) {
  const c = artigo(id).bodyContinued;
  const i = c.findIndex((p) => p.startsWith(de));
  expect(i, `${id}: "${de}"`).toBeGreaterThanOrEqual(0);
  return c.slice(i, i + n).join("\n");
}
const TRECHOS: [string, string, number][] = [
  ["lgpd-seus-dados-ao-se-candidatar", "Um aviso de privacidade é longo", 3],
  ["processo-seletivo-como-se-preparar", "Três perguntas suas", 3],
  ["proposta-freelancer-escopo-prazo-preco", "As três reuniões também", 3],
  ["perfil-encontravel-linkedin", "Três trocas mostram", 3],
  ["levantamento-de-requisitos-site-institucional", "Um atalho para chegar", 5],
  ["bolsas-universidade-como-ler-edital", "Vaga de voluntário", 2],
  ["criatividade-e-geracao-de-ideias-para-devs", "Está só, com papel", 2],
  ["networking-pitch-60-segundos", "Para avaliar o custo", 2],
  ["deep-tech-do-laboratorio-ao-produto", "A edição de 2026", 2],
];
const numero = (s: string) => Number(s.replace(/\./g, "").replace(",", "."));

describe("trechos acrescentados ao blog", () => {
  it.each(TRECHOS)("%s: tem o trecho, sem HC, travessão nem marcação", (id, de, n) => {
    const t = trecho(id, de, n);
    expect(t).not.toMatch(/HC-\d|—|\*\*|^#|\bUFJF\b|https?:/m);
  });

  it("as condições do autor: exemplo inventado, e nenhum nome de escola, universidade ou grupo", () => {
    const proposta = trecho(...TRECHOS[2]!).split("\n");
    expect(proposta[0]).toContain("exemplo inventado");
    expect(proposta[1]).toContain("exemplo inventado");
    expect(trecho(...TRECHOS[3]!)).toContain("exemplos inventados");
    for (const i of [4, 5, 7]) expect(trecho(...TRECHOS[i]!)).not.toMatch(/Instituto|Universidade|BNI|CodeXperience/);
    expect(trecho(...TRECHOS[0]!)).toContain("material de estudo, e não orientação jurídica");
  });

  it("aviso de privacidade: cada termo de busca vem entre aspas, e há o caminho do celular", () => {
    const t = trecho(...TRECHOS[0]!);
    for (const termo of ["Finalidade", "Compartilh", "Retenção", "automatizad", "Encarregado"]) expect(t).toContain(`"${termo}"`);
    expect(t).toContain("No celular");
  });

  it("proposta: as horas e o valor por hora fecham", () => {
    const t = trecho(...TRECHOS[2]!);
    const [, total, hora, horas, a, b] = t.match(
      /R\$ ([\d.]+) e a hora custa R\$ (\d+), então cabem (\d+) horas: (\d+) .+? e (\d+) para ajustes/,
    )!;
    expect(numero(total!) / Number(hora)).toBe(Number(horas));
    expect(Number(a) + Number(b)).toBe(Number(horas));
    const [, muitas, paga] = t.match(/chegar a (\d+) horas, .+? pagar R\$ (\d+) por hora/)!;
    expect(numero(total!) / Number(muitas)).toBe(Number(paga));
  });

  it("bolsa: 12 horas em 40 semanas", () => {
    const [, h, s, total] = trecho(...TRECHOS[5]!).match(/(\d+) horas por semana, durante (\d+) semanas, são (\d+) horas/)!;
    expect(Number(h) * Number(s)).toBe(Number(total));
  });

  it("criatividade: o roteiro soma os 20 minutos, e as notas somam o que o texto diz", () => {
    const [roteiro, exemplo] = trecho(...TRECHOS[6]!).split("\n") as [string, string];
    const minutos = ["primeiros (\\d+) minutos", "Nos (\\d+) seguintes", "Gaste (\\d+) minutos", "Em (\\d+) minutos", "Nos (\\d+) últimos"];
    expect(minutos.reduce((s, r) => s + Number(roteiro.match(new RegExp(r))![1]), 0)).toBe(20);
    const notas = [...exemplo.matchAll(/leva (\d)(?: de impacto)? e (\d)(?: de facilidade)?, e soma (\d)/g)].map((m) =>
      m.slice(1).map(Number),
    );
    expect(notas).toHaveLength(3);
    for (const [i, f, soma] of notas) expect(i! + f!).toBe(soma);
    expect(Math.max(...notas.map((n) => n[2]!))).toBe(notas[0]![2]);
  });

  it("networking: o custo do ano, o empate e as horas", () => {
    const t = trecho(...TRECHOS[7]!);
    const [, n, parcela, ano] = t.match(/(\d+) parcelas de R\$ (\d+) somam R\$ ([\d.]+)/)!;
    expect(Number(n) * Number(parcela)).toBe(numero(ano!));
    const [, lucro, projetos] = t.match(/deixa R\$ ([\d.]+) de lucro, são (\d+) projetos/)!;
    expect(numero(ano!) / numero(lucro!)).toBe(Number(projetos));
    const [, h, s, horas] = t.match(/(\d+) horas por semana, em (\d+) semanas, são (\d+) horas/)!;
    expect(Number(h) * Number(s)).toBe(Number(horas));
  });

  it("deep tech: o percentual e a diferença entre as edições, com a fonte aberta", () => {
    const t = trecho(...TRECHOS[8]!);
    const [, total, brasil, pct] = t.match(/mapeou ([\d.]+) deeptechs em 12 países, ([\d.]+) delas no Brasil \(([\d,]+)%\)/)!;
    expect(((100 * numero(brasil!)) / numero(total!)).toFixed(1)).toBe(pct!.replace(",", "."));
    const [, antes, depois, mais] = t.match(/De ([\d.]+) para ([\d.]+) são (\d+) empresas a mais/)!;
    expect(depois).toBe(total);
    expect(numero(depois!) - numero(antes!)).toBe(Number(mais));
    const a = artigo("deep-tech-do-laboratorio-ao-produto");
    expect(a.bodyContinued.join("\n")).toContain(`mapeou ${antes} deeptechs`);
    expect(a.sources.map((s) => s.url)).toContain("https://emergebrasil.in/radar-2026-lp/");
  });
});

describe("guia Ler uma vaga: 10 vagas e a semana", () => {
  const guia = ler("career/guias/ler-uma-vaga/guia.md");

  it("o que se estuda primeiro é o que passa da metade e ainda não tem prova", () => {
    const linhas = [...guia.matchAll(/^\| ([^|]+) \| (\d+)\u00a0de\u00a010 \| ([^|]+) \|$/gm)].map((m) => ({
      nome: m[1]!,
      n: Number(m[2]),
      prova: m[3]!.startsWith("sim"),
    }));
    expect(linhas).toHaveLength(4);
    expect(linhas.filter((l) => l.n > 5 && !l.prova).map((l) => l.nome)).toEqual(["testes"]);
    expect(guia).toContain("No exemplo, são os testes.");
  });

  it("a semana soma 100%, e as horas do exemplo saem da conta", () => {
    const partes = [...guia.matchAll(/^\| (\d+)% \| [^|]+ \| (\d+) horas \|$/gm)].map((m) => [Number(m[1]), Number(m[2])] as const);
    expect(partes.reduce((s, [p]) => s + p, 0)).toBe(100);
    for (const [p, h] of partes) expect((p / 100) * 10).toBe(h);
  });

  it("exercício 13: testes, com 6, 6 e 3 horas", () => {
    const ex = ler("career/guias/ler-uma-vaga/exercicios.md").split("## 13. ")[1]!;
    const horas = Number(ex.match(/tem (\d+) horas por semana/)![1]);
    expect([0.4 * horas, 0.4 * horas, 0.2 * horas]).toEqual([6, 6, 3]);
    expect(ex).toContain("testes, com 6 horas por semana. As outras 6 vão para pessoas e candidaturas, e 3 para");
  });
});

/* Fim de trechos-do-hd.test.ts */
