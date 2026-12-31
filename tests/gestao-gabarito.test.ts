/* gestao-gabarito.test.ts — as respostas de Gestão de Projetos refeitas a partir do enunciado e das tabelas do resumo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const DISCIPLINA = "gestao-de-projetos";
const confere = (capitulo: string, casos: Caso[]) => conferir(DISCIPLINA, capitulo, casos);
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;
const enunciado = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).enunciado;
const resumo = (capitulo: string) =>
  fs
    .readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8")
    .replaceAll("\r", "");
const tabela = (capitulo: string, cabeca: string) => {
  const linhas = resumo(capitulo).replace(/\*/g, "").split("\n");
  const inicio = linhas.findIndex((l) => l.startsWith(`| ${cabeca} |`));
  expect(inicio, cabeca).toBeGreaterThan(0);
  const fim = linhas.findIndex((l, i) => i > inicio && !l.startsWith("|"));
  const celulas = (l: string) =>
    l
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim());
  return { cabeca: celulas(linhas[inicio]!), linhas: linhas.slice(inicio + 2, fim).map(celulas) };
};

const PARTIR = "partir-o-trabalho-ate-caber-na-mao";
const CAMINHO = "o-caminho-que-manda-no-prazo";
const GENTE = "gente-nao-se-divide-por-dois";
const HOJE = "o-plano-e-o-dia-de-hoje";

/* A rede da feira, lida da tabela do capítulo 3. */
interface Tarefa {
  id: string;
  dias: number;
  antes: string[];
  escrito: number[];
}
const tarefas = (): Tarefa[] =>
  tabela(CAMINHO, "Tarefa | Dias | Espera por").linhas.map(([nome, dias, antes, ...resto]) => ({
    id: nome![0]!,
    dias: Number(dias),
    antes: antes === "nada" ? [] : antes!.split(" e "),
    escrito: resto.map(Number),
  }));
function rede(lista: Tarefa[], naoAntes: Record<string, number> = {}) {
  const cedo: Record<string, number> = {};
  const tarde: Record<string, number> = {};
  const dias = Object.fromEntries(lista.map((t) => [t.id, t.dias]));
  for (const t of lista) cedo[t.id] = Math.max(naoAntes[t.id] ?? 0, ...t.antes.map((p) => cedo[p]! + dias[p]!));
  const fim = Math.max(...lista.map((t) => cedo[t.id]! + t.dias));
  const depois = (id: string) => lista.filter((t) => t.antes.includes(id)).map((t) => t.id);
  for (const t of [...lista].reverse()) tarde[t.id] = Math.min(fim, ...depois(t.id).map((s) => tarde[s]!)) - t.dias;
  const total = (id: string) => tarde[id]! - cedo[id]!;
  const livre = (id: string) => Math.min(fim, ...depois(id).map((s) => cedo[s]!)) - cedo[id]! - dias[id]!;
  return { cedo, tarde, fim, total, livre, critico: lista.filter((t) => total(t.id) === 0).map((t) => t.id) };
}
const mais = (atraso: Record<string, number>) => tarefas().map((t) => ({ ...t, dias: t.dias + (atraso[t.id] ?? 0) }));
const caminhos = (lista: Tarefa[], id = "G"): string[][] => {
  const { antes } = lista.find((t) => t.id === id)!;
  return antes.length ? antes.flatMap((p) => caminhos(lista, p).map((c) => [...c, id])) : [[id]];
};
/* Uma linha de valores por tarefa: "| Pessoas | 1 | 1 | …", com A, B, C… no cabeçalho. */
const porTarefa = (capitulo: string, linha: string) => {
  const t = tabela(capitulo, "Tarefa | A | B | C | D | E | F | G");
  const valores = t.linhas.find((l) => l[0] === linha)!;
  return Object.fromEntries(t.cabeca.slice(1).map((id, i) => [id, Number(valores[i + 1])]));
};
const gentePorDia = (naoAntes: Record<string, number>) => {
  const pessoas = porTarefa(GENTE, "Pessoas");
  const { cedo, fim } = rede(tarefas(), naoAntes);
  return Array.from({ length: fim }, (_, dia) =>
    tarefas().reduce((s, t) => s + (cedo[t.id]! <= dia && dia < cedo[t.id]! + t.dias ? pessoas[t.id]! : 0), 0),
  );
};
/* O último de tantos dias úteis, contando o primeiro. */
function ultimoDia(inicio: string, dias: number, folgas: string[] = []) {
  const d = new Date(`${inicio}T12:00:00Z`);
  for (let n = 0; ; d.setUTCDate(d.getUTCDate() + 1)) {
    const util = d.getUTCDay() % 6 !== 0 && !folgas.includes(d.toISOString().slice(0, 10));
    if (util && ++n === dias) return d;
  }
}
const SEMANA = ["domingo", "segunda-feira", "terça-feira", "quarta-feira", "quinta-feira", "sexta-feira", "sábado"];

describe("os gabaritos de Gestão de Projetos", () => {
  it("projeto tem fim: o peso do risco e as conversas", () => {
    const S = "projeto-tem-fim";
    const riscos = tabela(S, "Risco").linhas.map((l) => l.join(" | "));
    expect(riscos.length).toBeGreaterThan(2);
    const pesos = riscos.map((l) => {
      const [chance, estrago, peso] = numeros(l.replace(/R\$ ?/g, "")) as [number, number, number];
      expect(peso, l).toBe((chance * estrago) / 100);
      return peso;
    });
    expect(resumo(S)).toContain(`${pesos.join(" + ")} = ${pesos.reduce((a, b) => a + b)} reais`);
    confere(S, [
      [3, ([chance, estrago]) => [`${br(chance! / 100)} × ${br(estrago!)} = **${br((chance! * estrago!) / 100)}** reais`]],
      [5, ([n]) => [`${n} × ${n! - 1} ÷ 2 = **${(n! * (n! - 1)) / 2}** conversas`]],
    ]);
  });

  it("partir o trabalho: três pontos, quantidade e folga escondida", () => {
    confere(PARTIR, [
      [3, ([bom, provavel, ruim]) => [`(${bom} + 4 × ${provavel} + ${ruim}) ÷ 6 = **${br((bom! + 4 * provavel! + ruim!) / 6)}** dias`]],
      [4, ([salas, horas, dia]) => [`${salas} × ${horas} ÷ ${dia} = **${br((salas! * horas!) / dia!)}** dias`]],
      [7, ([donos, dias]) => [`${donos} × ${dias} = **${donos! * dias!}** dias`]],
    ]);
  });

  it("o caminho crítico: a tabela inteira, os caminhos, os cortes e o calendário", () => {
    const lista = tarefas();
    const r = rede(lista);
    expect(lista).toHaveLength(7);
    for (const { id, dias, escrito } of lista)
      expect(escrito, id).toEqual([r.cedo[id]!, r.cedo[id]! + dias, r.tarde[id]!, r.tarde[id]! + dias, r.total(id), r.livre(id)]);
    const soma = (c: string[], l = lista) => c.map((id) => l.find((t) => t.id === id)!.dias);
    const todos = caminhos(lista);
    expect(todos).toHaveLength(4);
    const texto = resumo(CAMINHO).replace(/\*/g, "");
    for (const c of todos) expect(texto).toContain(`${c.join(", ")}, com ${soma(c).join(" + ")} = ${soma(c).reduce((a, b) => a + b)}`);
    const divulgar = (dias: number) => rede(lista.map((t) => (t.id === "E" ? { ...t, dias } : t)));
    expect([5, 4, 3, 2].map((d) => divulgar(d).fim)).toEqual([13, 12, 11, 11]);
    expect(texto).toContain(`o prazo cai para ${divulgar(5).fim}.`);
    expect(texto).toContain(`em 4 dias, o prazo é ${divulgar(4).fim}; em 3, é ${divulgar(3).fim}`);
    const gantt = lista.map(
      ({ id, dias }) =>
        `${id} ${"#"
          .repeat(dias)
          .padStart(r.cedo[id]! + dias, ".")
          .padEnd(r.fim, ".")}`,
    );
    expect(texto).toContain(gantt.join("\n"));
    const data = (folgas: string[]) => ultimoDia("2027-01-04", r.fim, folgas).getUTCDate();
    expect(texto).toContain(`a sexta-feira, ${data([])} de janeiro`);
    expect(texto).toContain(`para segunda, ${data(["2027-01-15"])} de janeiro`);
  });

  it("os atrasos da feira, a espera e o dia da semana", () => {
    const base = rede(tarefas());
    const atraso = (muda: Record<string, number>) => rede(mais(muda)).fim - base.fim;
    const [f] = numeros(enunciado(CAMINHO, 1)) as [number];
    expect(atraso({ F: f })).toBe(0);
    expect(resposta(CAMINHO, 1)).toBe(`Não: F tem folga total de **${base.total("F")}** dias, e usou ${f}.`);
    const [d] = numeros(enunciado(CAMINHO, 2)) as [number];
    expect(resposta(CAMINHO, 2)).toContain(`A folga é ${base.total("D")}. A feira atrasa **${atraso({ D: d })}** dia,`);
    expect(rede(mais({ D: d })).critico).toContain("D");
    const [, folga, cada] = /folga total de (\d+) dias. Cada uma atrasou (\d+)/.exec(enunciado(CAMINHO, 4))!.map(Number) as number[];
    expect([base.total("C"), base.total("F")]).toEqual([folga, folga]);
    expect(resposta(CAMINHO, 4)).toContain(`${cada} + ${cada} − ${folga} = **${atraso({ C: cada!, F: cada! })}** dias de atraso`);
    expect(base.critico.includes("F")).toBe(false);
    expect(resposta(CAMINHO, 5)).toMatch(/^Não\. F \*\*não\*\* é crítica/);
    const [, comeca] = /começando numa (\S+?)\./.exec(enunciado(CAMINHO, 8))!;
    /* 3 de janeiro de 2027 é domingo: somando o dia da semana, chega-se ao começo. */
    const inicio = `2027-01-0${3 + SEMANA.indexOf(comeca!)}`;
    const [uteis] = numeros(enunciado(CAMINHO, 8)) as [number];
    const fim = ultimoDia(inicio, uteis);
    expect(resposta(CAMINHO, 8)).toContain(`Na **${SEMANA[fim.getUTCDay()]}**, daí a duas semanas`);
    expect(Math.ceil((fim.getTime() - Date.parse(inicio)) / 864e5)).toBeGreaterThan(7);
    confere(CAMINHO, [
      [3, ([, ...dias]) => [`**${Math.max(...dias)}** dias`]],
      [6, ([um, espera, outro]) => [`TI + ${espera}: ${um} + ${espera} + ${outro} = **${um! + espera! + outro!}** dias`]],
    ]);
  });

  it("gente por dia: antes, depois de mover C e com a ordem errada", () => {
    const [antes, depois] = [...resumo(GENTE).matchAll(/```text\n([\d ]+)\n```/g)].map((m) => m[1]!.split(" ").map(Number));
    expect(antes).toEqual(gentePorDia({}));
    expect(depois).toEqual(gentePorDia({ C: 5 }));
    expect(Math.max(...depois!)).toBe(3);
    expect(resumo(GENTE)).toContain(`são ${antes!.reduce((a, b) => a + b)} pessoas-dia nos dois`);
    expect(depois!.reduce((a, b) => a + b)).toBe(antes!.reduce((a, b) => a + b));
    const errada = { D: 8, F: 11 };
    expect(Math.max(...gentePorDia(errada))).toBeLessThanOrEqual(3);
    expect(resumo(GENTE)).toContain(`a feira acaba em **${rede(tarefas(), errada).fim}**`);
    expect(resumo(GENTE)).toContain(`e ficou com **${rede(tarefas(), { C: 5 }).total("C")}**`);
  });

  it("trabalho, duração, custo e as letras da tabela", () => {
    const [trabalho, porDia] = numeros(enunciado(GENTE, 1)).filter((n) => n > 2) as [number, number];
    confere(GENTE, [
      [1, () => [`${trabalho} ÷ ${porDia} = **${trabalho / porDia}** dias`]],
      [2, ([horas]) => [`${horas} ÷ (${porDia} × 0,5) = **${horas! / (porDia * 0.5)}** dias, o dobro`]],
      [3, ([horas, pessoas]) => [`${horas} × ${pessoas} = **${horas! * pessoas!}** horas`]],
      [4, ([horas, preco, material]) => [`${horas} × ${preco} + ${material} = **${br(horas! * preco! + material!)}** reais`]],
      [6, (folgas) => [`A que tem **${Math.max(...folgas.slice(-2))}** dias de folga.`]],
      [
        7,
        ([uteis, dia, horas]) => [`${horas} ÷ ${uteis} = **${br(horas! / uteis!)}** dias, e não ${horas} ÷ ${dia} = ${br(horas! / dia!)}`],
      ],
    ]);
    const letras = tabela(GENTE, "Pacote | Coordenação").linhas;
    expect(letras).toHaveLength(3);
    const quantas = (l: string[], x: string) => l.filter((c) => c === x).length;
    for (const l of letras) expect([quantas(l, "F") > 0, quantas(l, "A")], l[0]).toEqual([true, 1]);
    expect(
      quantas(
        letras.find((l) => l[0] === "expositores")!,
        "F",
      ),
    ).toBe(numeros(enunciado(GENTE, 5))[0]);
  });

  it("a feira no dia 7: planejado, feito, previsões e a data nova", () => {
    const valor = porTarefa(HOJE, "Orçado");
    const { cedo } = rede(tarefas(), { C: 5 });
    const total = Object.values(valor).reduce((a, b) => a + b);
    const DIA = 7;
    const planejado = tarefas().reduce((s, t) => s + valor[t.id]! * Math.min(1, Math.max(0, (DIA - cedo[t.id]!) / t.dias)), 0);
    const feito = valor.A! + valor.B! + valor.D!;
    const texto = resumo(HOJE);
    const gasto = numeros(/\*\*Foi gasto:\*\* ([\d.]+)\./.exec(texto)![1]!)[0]!;
    for (const trecho of [
      `= ${br(total)}.`,
      `× 2 ÷ 6 = ${br(planejado)}.`,
      `= ${br(feito)}.`,
      `${br(feito)} − ${br(planejado)} = −${br(planejado - feito)} `,
      `${br(feito)} − ${br(gasto)} = −${br(gasto - feito)} `,
      `${br(feito)} ÷ ${br(planejado)} = ${br(feito / planejado, 2)} `,
      `${br(feito)} ÷ ${br(gasto)} = ${br(feito / gasto, 2, 2)} `,
      `${br(total)} ÷ ${br(feito / gasto)} = ${br((total * gasto) / feito)} reais`,
      `${br(gasto)} + (${br(total)} − ${br(feito)}) = ${br(gasto + total - feito)}.`,
      `a feira acaba em **${rede(tarefas(), { C: DIA }).fim}**`,
    ])
      expect(texto).toContain(trecho);
    const emCinco = tarefas().map((t) => (t.id === "C" ? { ...t, dias: 5 } : t));
    expect(texto).toContain(`o fim volta a ${rede(emCinco, { C: DIA }).fim}.`);
    confere(HOJE, [
      [
        1,
        ([plano, fez, gastou]) => [
          `${fez} ÷ ${plano} = **${br(fez! / plano!)}**: atrasado`,
          `${fez} ÷ ${gastou} = **${br(fez! / gastou!)}**: no custo`,
        ],
      ],
      [2, ([orcado, rende]) => [`${br(orcado!)} ÷ ${br(rende!)} = **${br(orcado! / rende!)}**, abaixo`]],
      [3, ([pacotes, prontos]) => [`100 × ${prontos} ÷ ${pacotes} = **${(100 * prontos!) / pacotes!}%**`]],
      [
        7,
        ([gastou, todo, fez]) => (
          expect([gastou, todo, fez]).toEqual([gasto, total, feito]),
          [`${br(todo!)} − ${br(fez!)} = **${br(todo! - fez!)}** reais`]
        ),
      ],
    ]);
  });
});
