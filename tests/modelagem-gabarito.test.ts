/* modelagem-gabarito.test.ts — as respostas de Modelagem de Sistemas refeitas a partir do enunciado e das tabelas do resumo. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const DISCIPLINA = "modelagem-de-sistemas";
const confere = (capitulo: string, casos: Caso[]) => conferir(DISCIPLINA, capitulo, casos);
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;
const enunciado = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).enunciado;
const resumo = (capitulo: string) =>
  fs
    .readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8")
    .replaceAll("\r", "");
/* As linhas de uma tabela do resumo, achada pelo cabeçalho. */
function tabela(capitulo: string, cabeca: string) {
  const linhas = resumo(capitulo).replace(/[*`]/g, "").split("\n");
  const inicio = linhas.indexOf(`| ${cabeca} |`);
  expect(inicio, cabeca).toBeGreaterThan(0);
  const fim = linhas.findIndex((l, i) => i > inicio && !l.startsWith("|"));
  return linhas.slice(inicio + 2, fim).map((l) =>
    l
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim()),
  );
}
const lista = (celula: string) => (celula === "nada" ? [] : celula.split(", "));
const unicos = (l: string[]) => [...new Set(l)];

/* Capítulo 2: o que entra, o que se cria e o que sai em cada caso de uso. */
const CONTAS: Record<string, string[]> = {
  horas: ["hora_saida", "hora_volta"],
  valor: ["horas", "preco_hora"],
  troco: ["entregue", "valor"],
};
function buracos(casos: { entra: string[]; cria: string[]; sai: string[] }[]) {
  const entra = casos.flatMap((c) => c.entra);
  const cria = casos.flatMap((c) => c.cria);
  const vemDe = (x: string): boolean => ["hora_saida", "hora_volta", ...entra].includes(x) || (CONTAS[x]?.every(vemDe) ?? false);
  const usa = (x: string): string[] => [x, ...(CONTAS[x] ?? []).flatMap(usa)];
  const usados = casos.flatMap((c) => c.sai).flatMap(usa);
  return [
    ...unicos(entra.filter((x) => x.startsWith("id_") && !cria.includes(x))),
    ...unicos(casos.flatMap((c) => c.sai).filter((x) => !vemDe(x))),
    ...unicos(entra.filter((x) => !x.startsWith("id_") && !usados.includes(x))),
  ];
}
const casosDeUso = () =>
  tabela("siga-o-dado", "Caso de uso | Entra | Cria | Sai").map(([nome, entra, cria, sai]) => ({
    nome,
    entra: lista(entra!),
    cria: lista(cria!),
    sai: lista(sai!),
  }));

/* Capítulo 3: a foto dos quatro aluguéis e as três regras. */
type Aluguel = { id: string; bicicleta: string; saida: number; volta: number };
const foto = (): Aluguel[] =>
  tabela("o-que-o-desenho-nao-diz", "Aluguel | Cliente | Bicicleta | Saída | Volta").map(([id, , bicicleta, saida, volta]) => ({
    id: id!,
    bicicleta: bicicleta!,
    saida: Number(saida),
    volta: volta === "não voltou" ? Infinity : Number(volta),
  }));
const cruza = (a: Aluguel, b: Aluguel) => a.bicicleta === b.bicicleta && a.volta > b.saida && b.volta > a.saida;
const pares = (f: Aluguel[]) => f.flatMap((a, i) => f.slice(i + 1).map((b) => [a, b] as const));
const nomes = (l: (readonly [Aluguel, Aluguel])[]) => l.map(([a, b]) => `${a.id} e ${b.id}`);
const quebras = (f: Aluguel[]) => ({
  abertos: nomes(pares(f).filter(([a, b]) => a.bicicleta === b.bicicleta && a.volta + b.volta === Infinity && a.volta === b.volta)),
  invertidos: f.filter((a) => a.volta <= a.saida).map((a) => a.id),
  cruzados: nomes(pares(f).filter(([a, b]) => cruza(a, b))),
});

/* Capítulo 7: anda com as fichas por todas as ordens possíveis. Decisão manda por um caminho; divisão, por todos; espera junta todas. */
type No = { tipo: "acao" | "decisao" | "encontro" | "divisao" | "espera" | "fim"; vai: string[] };
function andar(nos: Record<string, No>) {
  const chegam = (n: string) => Object.keys(nos).filter((o) => nos[o]!.vai.includes(n));
  const fila = [{ fichas: [">devolver"], feitas: [] as string[] }];
  const vistas = new Set<string>();
  const finais: { travou: boolean; pagou: number }[] = [];
  while (fila.length) {
    const { fichas, feitas } = fila.pop()!;
    const chave = JSON.stringify([[...fichas].sort(), [...feitas].sort()]);
    if (vistas.has(chave)) continue;
    vistas.add(chave);
    let andou = false;
    const anda = (tira: string[], poe: string[], feita?: string) => {
      const depois = [...fichas];
      for (const t of tira) depois.splice(depois.indexOf(t), 1);
      fila.push({ fichas: [...depois, ...poe], feitas: feita ? [...feitas, feita] : feitas });
      andou = true;
    };
    for (const [n, { tipo, vai }] of Object.entries(nos)) {
      const entradas = n === "devolver" ? [">devolver"] : chegam(n).map((o) => `${o}>${n}`);
      const saidas = vai.map((v) => `${n}>${v}`);
      if (tipo === "espera") {
        if (entradas.every((e) => fichas.includes(e))) anda(entradas, saidas);
      } else
        for (const e of entradas.filter((x) => fichas.includes(x)))
          if (tipo === "decisao") for (const s of saidas) anda([e], [s]);
          else anda([e], saidas, tipo === "acao" ? n : undefined);
    }
    if (!andou) finais.push({ travou: fichas.length > 0, pagou: feitas.filter((f) => f === "pagar").length });
  }
  const vezes = [...new Set(finais.map((f) => f.pagou))].sort((a, b) => b - a);
  return [vistas.size, finais.filter((f) => f.travou).length, vezes.join(" ou ")].map(String);
}
const no = (tipo: No["tipo"], ...vai: string[]): No => ({ tipo, vai });
const COMUM = {
  devolver: no("acao", "abre"),
  abre: no("divisao", "conferir", "calcular"),
  calcular: no("acao", "fecha"),
  pagar: no("acao", "fim"),
  fim: no("fim"),
};
const VERSOES: Record<string, No>[] = [
  {
    ...COMUM,
    conferir: no("acao", "defeito"),
    defeito: no("decisao", "revisar", "fecha"),
    revisar: no("acao", "acaba"),
    acaba: no("fim"),
    fecha: no("espera", "pagar"),
  },
  { ...COMUM, conferir: no("acao", "fecha"), fecha: no("encontro", "pagar") },
  {
    ...COMUM,
    conferir: no("acao", "defeito"),
    defeito: no("decisao", "revisar", "junta"),
    revisar: no("acao", "junta"),
    junta: no("encontro", "fecha"),
    fecha: no("espera", "pagar"),
  },
];

describe("os gabaritos de Modelagem de Sistemas", () => {
  it("siga o dado: as classes, os três buracos e as respostas que saem da tabela", () => {
    const S = "siga-o-dado";
    const casos = casosDeUso();
    const cria = casos.flatMap((c) => c.cria);
    const classes = [...resumo(S).matchAll(/precisa lembrar: \*\*(.+?)\*\*/g)][0]![1]!;
    expect(classes.toLowerCase().split(/, | e /)).toEqual(cria.map((x) => x.replace("id_", "")));
    expect(tabela(S, "Achado | O que é | A pergunta para a loja").map(([a]) => a)).toEqual(buracos(casos));

    const caso = (nome: string) => casos.find((c) => c.nome === nome)!;
    expect(resposta(S, 1).startsWith("Não.")).toBe(!caso("pagar").cria.length);
    expect(casos.some((c) => c.entra.includes("horas"))).toBe(false);
    expect(resposta(S, 2)).toMatch(new RegExp(`^Não entra: é calculada de ${CONTAS.horas!.map((c) => `\`${c}\``).join(" e ")}\\.`));
    const comTamanho = casos.map((c) => (c.nome === "ver histórico" ? { ...c, sai: [...c.sai, "tamanho"] } : c));
    const novo = buracos(comTamanho).filter((b) => !buracos(casos).includes(b));
    const dono = casos.find((c) => c.cria.includes("id_bicicleta"))!.nome;
    expect(resposta(S, 3)).toBe(`Falta pedir \`${novo.join()}\` no caso "${dono}".`);
    const comAviso = [...casos, { nome: "avisar atraso", entra: [], cria: [], sai: ["nome", "telefone"] }];
    const sumiu = buracos(casos).filter((b) => !buracos(comAviso).includes(b));
    expect(resposta(S, 4)).toContain(`O do \`${sumiu.join()}\`:`);
  });

  it("a foto absurda: que aluguéis quebram cada regra, e o menor conserto", () => {
    const S = "o-que-o-desenho-nao-diz";
    const q = quebras(foto());
    const regras = [...resumo(S).matchAll(/^\d\. .*\*\*quebrada\*\* \((.+?)\)[;.]$/gm)].map((m) => m[1]!);
    expect(regras).toHaveLength(3);
    expect([regras[0], regras[1]]).toEqual([q.abertos.join("; "), q.invertidos.join("; ")]);
    expect(regras[2]!.match(/L\d e L\d/g)).toEqual(q.cruzados);

    const [de, ate, outro] = numeros(enunciado(S, 3).replaceAll("L1", "")) as [number, number, number];
    const encosta = cruza({ id: "", bicicleta: "B1", saida: de, volta: ate }, { id: "", bicicleta: "B1", saida: outro, volta: Infinity });
    expect(resposta(S, 3)).toMatch(encosta ? /^Sim/ : new RegExp(`^Não.*a volta às ${ate} libera às ${outro}\\.`));
    confere(S, [[6, ([max]) => [`\`0..${max}\``]]]);

    const [, troca, bicicleta, volta, hora] = /(L\d) passa para uma bicicleta (B\d), e a volta de (L\d) vira (\d+)\./.exec(resposta(S, 7))!;
    const muda = (f: Aluguel[], id: string, novo: Partial<Aluguel>) => f.map((a) => (a.id === id ? { ...a, ...novo } : a));
    const um = muda(foto(), troca!, { bicicleta });
    const dois = muda(um, volta!, { volta: Number(hora) });
    expect(Object.values(quebras(um)).flat()).toHaveLength(1);
    expect(Object.values(quebras(dois)).flat()).toHaveLength(0);
    const [, so, onde] = /(L\d) continua aberto, sozinho em (B\d)/.exec(resposta(S, 7))!;
    const abertos = dois.filter((a) => a.volta === Infinity && a.bicicleta === onde).map((a) => a.id);
    expect(abertos).toEqual([so]);
  });

  it("tipo, papel ou estado: a palavra da resposta combina com o motivo", () => {
    const S = "e-ou-esta-sendo";
    for (const n of [1, 2]) expect(resposta(S, n)).toMatch(/^Papel: pode deixar de ser|^Tipo\..*nunca deixa de ser/);
    const vira = Object.fromEntries(
      tabela(S, "Frase do dono | Sempre? | Um só? | Vira").map(([, sempre, um, v]) => [`${sempre}, ${um}`, v!.split(" ")[0]]),
    );
    expect(vira).toEqual({ "sim, sim": "tipo", "não, não": "papéis", "não, sim": "estado", "tanto faz, tanto faz": "campo" });
    expect(resposta(S, 3)).toContain("dois estados do mesmo pedido");
  });

  it("os quatro defeitos da bicicleta, as combinações e as casas da tabela", () => {
    const S = "a-vida-inteira-de-um-objeto";
    const primeira = tabela(S, "De | Acontece | Condição | Para");
    const corrigida = tabela(S, "Estado | Acontece | Condição | Vai para");
    const chega = (setas: string[][]) => {
      const vistos = new Set(["livre"]);
      for (const x of vistos) for (const [de, , , para] of setas) if (de === x) vistos.add(para!);
      return vistos;
    };
    const estados = (setas: string[][]) => unicos(setas.flatMap((l) => [l[0]!, l[3]!]));
    const nunca = estados(primeira).filter((e) => !chega(primeira).has(e));
    expect(resumo(S)).toContain(`- **nunca chega:** \`${nunca.join()}\`.`);
    expect(estados(corrigida).filter((e) => !chega(corrigida).has(e))).toEqual([]);
    /* Da alugada, ao devolver: quantas setas servem em cada combinação de defeito e uso. */
    const servem = (setas: string[][], defeito: boolean, usada: boolean) =>
      setas.filter(([de, , c]) => de === "alugada" && { "com defeito": defeito, "sem defeito": !defeito, "muito usada": usada }[c!]).length;
    const todas = (setas: string[][]) => [true, false].flatMap((d) => [true, false].map((u) => servem(setas, d, u)));
    expect(todas(primeira)).toEqual([2, 1, 1, 0]);
    expect(todas(corrigida)).toEqual([1, 1, 1, 1]);

    const serve = (texto: string, valor: number) =>
      (/até (\d+)/.test(texto) && valor <= 100 ? 1 : 0) + (/acima de/.test(texto) ? +(valor > 100) : +(valor >= 100));
    for (const n of [2, 3]) {
      expect(numeros(enunciado(S, n))).toEqual([100, 100]);
      const setas = [99, 100, 101].map((v) => serve(enunciado(S, n), v));
      expect(resposta(S, n)).toMatch(setas.every((x) => x === 1) ? /^Não: o 100 está na primeira/ : /^É ambíguo no 100/);
    }
    confere(S, [
      [4, ([condicoes]) => [`São ${Array(condicoes).fill(2).join(" × ")} = **${2 ** condicoes!}** combinações`]],
      [
        5,
        ([quantos, acontecimentos]) => {
          expect([estados(corrigida).length, unicos(corrigida.map((l) => l[1]!)).length]).toEqual([quantos, acontecimentos]);
          const comSeta = unicos(corrigida.map((l) => `${l[0]} ${l[1]}`)).length;
          const casas = quantos! * acontecimentos!;
          const quais = unicos(corrigida.map((l) => l[1]!));
          return [
            `${casas}. Com seta, só **${comSeta}** pares: ${quais.slice(0, -1).join(", ")} e ${quais.at(-1)}.`,
            `As outras ${casas - comSeta} `,
          ];
        },
      ],
    ]);
  });

  it("quem faz a conta: mensagens, lugares e idas ao banco", () => {
    const S = "quem-faz-a-conta";
    const TELAS = 3;
    const desenhos = [...resumo(S).matchAll(/```text\n([\s\S]*?)```/g)].map((m) => {
      const setas = [...m[1]!.matchAll(/^(\w+) *-> *(\w+)/gm)].map(([, de, para]) => [de, para] as const);
      const daTela = setas.filter(([de]) => de === "Tela");
      const conhece = new Set(daTela.map(([, para]) => para)).size;
      const quemCalcula = /^(\w+) *: \(calcula\)$/m.exec(m[1]!)![1];
      return [daTela.length, conhece, quemCalcula === "Tela" ? TELAS : 1, setas.length];
    });
    expect(tabela(S, "\\ | A | B").map((l) => l.slice(1).map(Number))).toEqual([0, 1, 2, 3].map((i) => desenhos.map((d) => d[i])));
    const [a, b] = desenhos as [number[], number[]];
    expect(resposta(S, 1)).toMatch(new RegExp(`^${["", "Uma", "Duas", "Três"][a[1]!]}: `));
    const [lista50] = /cliente com (\d+) aluguéis/.exec(resumo(S))!.slice(1).map(Number);
    expect(resumo(S)).toContain(`São **${lista50! + 1}**.`);
    const [alugueis] = numeros(enunciado(S, 3)) as [number];
    confere(S, [
      [2, ([, telas]) => (expect(telas).toBe(TELAS), [`**${a[2]}** no A e **${b[2]}** no B`])],
      [3, ([n]) => [`${n} + 1 = **${n! + 1}** idas`]],
      [
        4,
        ([ms]) => [`${alugueis + 1} × ${ms} = ${br((alugueis + 1) * ms!)} milésimos: **${br(((alugueis + 1) * ms!) / 1000, 0)} segundo**`],
      ],
      [5, () => ["É 1 ida só."]],
    ]);
  });

  it("as fichas andam por todas as ordens, e os tempos do trecho paralelo", () => {
    const S = "a-barra-que-esperou-para-sempre";
    expect(tabela(S, "Versão | Situações visitadas | Finais travados | Vezes que se paga").map((l) => l.slice(1))).toEqual(
      VERSOES.map(andar),
    );
    const [conferirMin, calcularMin, pagarMin] = numeros(enunciado(S, 4)) as [number, number, number];
    const total = (conferindo: number, calculando: number) => Math.max(conferindo, calculando) + pagarMin;
    confere(S, [
      [1, ([caminhos]) => [`De **${caminhos}**`]],
      [3, ([caminhos]) => [`Roda **${caminhos}** vezes`]],
      [4, () => [`${conferirMin} + ${pagarMin} = **${total(conferirMin, calcularMin)} minutos**`]],
      [5, ([vezes]) => [`Não. Continua ${total(conferirMin, calcularMin / vezes!)}: quem manda é conferir, com ${conferirMin}.`]],
      [6, ([revisar]) => [`sim: ${total(conferirMin + revisar!, calcularMin)} minutos`]],
    ]);
  });

  it("quantos pares há entre os desenhos", () => {
    confere("quatro-desenhos-uma-mentira", [
      [6, ([, desenhos]) => [`${desenhos} × ${desenhos! - 1} ÷ 2 = **${(desenhos! * (desenhos! - 1)) / 2}** pares`]],
    ]);
  });
});
