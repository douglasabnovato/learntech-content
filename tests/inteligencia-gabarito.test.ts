/* inteligencia-gabarito.test.ts — as tabelas e as respostas de Inteligência Computacional refeitas com os programas das páginas. */
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros } from "./gabaritos";

const DISCIPLINA = "inteligencia-computacional";
const CAPITULOS = [
  "quarenta-e-tres-bilhoes-de-caminhos",
  "o-guloso-e-quando-ele-paga-caro",
  "um-pouco-de-sorte-de-proposito",
  "preso-no-morro-errado",
  "sacudir-sem-estragar",
  "esfriar-lembrar-e-seguir-o-rastro",
  "ganhou-mesmo",
  "quem-vai-primeiro-na-maquina",
] as const;
const [CONTAR, GULOSO, SORTE, MORRO, SACUDIR, ESFRIAR, GANHOU, MAQUINA] = CAPITULOS;
const resumo = (capitulo: string) =>
  fs
    .readFileSync(path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${DISCIPLINA}/${capitulo}/resumo.md`), "utf8")
    .replaceAll("\r", "");
const resposta = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).resposta;
const enunciado = (capitulo: string, n: number) => exercicio(DISCIPLINA, capitulo, n).enunciado;
const numero = (texto: string) => numeros(texto)[0]!;
/* A tabela que tem este começo de cabeçalho, sem o cabeçalho. */
function tabela(capitulo: string, comeco: string) {
  const texto = resumo(capitulo);
  expect(texto.split(`\n${comeco}`), comeco).toHaveLength(2);
  const linhas = /(?:^\|.*\n)+/m
    .exec(texto.slice(texto.indexOf(`\n${comeco}`) + 1))![0]
    .trim()
    .split("\n");
  return linhas.slice(2).map((l) =>
    l
      .replace(/\*\*/g, "")
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim()),
  );
}

/* Roda os programas de uma ou mais páginas e guarda o que elas mostram na tela. */
function rodar(capitulos: readonly string[], nomes: string[]) {
  const codigo = capitulos.map((c) => [...resumo(c).matchAll(/^```js\n([\s\S]*?)^```/gm)].map((m) => m[1]).join("\n")).join("\n");
  const tela: string[] = [];
  const mostrar = (x: unknown) => (typeof x === "object" ? JSON.stringify(x) : String(x));
  const feito = vm.runInNewContext(`${codigo}\n;({ ${nomes.join(", ")} })`, {
    console: { log: (...x: unknown[]) => tela.push(x.map(mostrar).join(" ")) },
  });
  const prometido = [...codigo.matchAll(/console\.log\(.*\); \/\/ (.*)/g)].map((m) => m[1]!);
  return { feito, tela, prometido };
}
type Rota = number[];
type Mapa = number[][];
type Sorteio = () => number;
interface Programas {
  sorteador: (semente: number) => Sorteio;
  mapa: (n: number, semente: number) => Mapa;
  tamanho: (r: Rota, d: Mapa) => number;
  melhorRota: (d: Mapa) => number;
  troco: (moedas: number[], valor: number) => number[];
  maisPerto: (d: Mapa) => Rota;
  construir: (d: Mapa, folga: number, s: Sorteio) => Rota;
  descer: (r: Rota, d: Mapa) => Rota;
  sacudir: (r: Rota, s: Sorteio) => Rota;
  ils: (d: Mapa, vezes: number, s: Sorteio) => Rota;
  tempera: (d: Mapa, passos: number, s: Sorteio) => Rota;
}
const NOMES = ["sorteador", "mapa", "tamanho", "melhorRota", "troco", "maisPerto", "construir", "descer", "sacudir", "ils", "tempera"];
const paginas = rodar(CAPITULOS.slice(0, 6), NOMES);
const { sorteador, mapa, tamanho, melhorRota, troco, maisPerto, construir, descer, sacudir, ils, tempera } = paginas.feito as Programas;
const { acaso } = rodar([GANHOU], ["acaso"]).feito as {
  acaso: (a: number, b: number) => number;
};

const d15 = mapa(15, 4);
const melhor15 = melhorRota(d15);
const guloso15 = maisPerto(d15);
const um = (n: number) => br(n, 1, 1);
const ate = (n: number) => Array.from({ length: n }, (_, i) => i + 1);
const chega = (n: number, melhor: number) => n < melhor + 1e-6;
const media = (l: number[]) => l.reduce((a, b) => a + b, 0) / l.length;
const rotas = (n: number) => ate(n - 1).reduce((a, b) => a * b, 1) / 2;

/* As outras trocas de rota do capítulo 4, com o 0 sempre na frente. */
const TROCAS: Record<string, (r: Rota) => Rota[]> = {
  inverter: (r) =>
    ate(r.length - 2).flatMap((i) =>
      r.slice(i + 1).map((_, k) => [...r.slice(0, i), ...r.slice(i, i + k + 2).reverse(), ...r.slice(i + k + 2)]),
    ),
  mudar: (r) =>
    ate(r.length - 1).flatMap((i) => {
      const t = r.filter((_, k) => k !== i);
      return ate(t.length).flatMap((j) => (j === i ? [] : [[...t.slice(0, j), r[i]!, ...t.slice(j)]]));
    }),
  permutar: (r) => ate(r.length - 2).flatMap((i) => r.slice(i + 1).map((y) => r.map((z) => (z === r[i] ? y : z === y ? r[i]! : z)))),
  trecho: (r) =>
    [1, 2, 3].flatMap((q) =>
      ate(r.length - q).flatMap((i) => {
        const s = r.slice(i, i + q);
        const t = [...r.slice(0, i), ...r.slice(i + q)];
        const por = (j: number, x: Rota) => [...t.slice(0, j), ...x, ...t.slice(j)];
        return ate(t.length).flatMap((j) => [...(j === i ? [] : [por(j, s)]), ...(q > 1 ? [por(j, [...s].reverse())] : [])]);
      }),
    ),
  tres: (r) => {
    const todas: Rota[] = [];
    for (let i = 1; i < r.length; i++)
      for (let j = i + 1; j <= r.length; j++)
        for (let k = j + 1; k <= r.length; k++) {
          const [b, c] = [r.slice(i, j), r.slice(j, k)];
          const [vb, vc] = [[...b].reverse(), [...c].reverse()];
          for (const meio of [
            [vb, c],
            [b, vc],
            [vb, vc],
            [c, b],
            [vc, b],
            [c, vb],
            [vc, vb],
          ])
            todas.push([...r.slice(0, i), ...meio.flat(), ...r.slice(k)]);
        }
    return todas;
  },
};
/* Vai ao melhor vizinho. Com vários tipos, volta ao primeiro a cada melhora, que é o VND. */
function consertar(rota: Rota, d: Mapa, tipos: string[]): Rota {
  let r = rota;
  for (let k = 0; k < tipos.length;) {
    let melhor = r;
    let t = tamanho(r, d) - 1e-9;
    for (const v of TROCAS[tipos[k]!]!(r)) {
      const x = tamanho(v, d);
      if (x < t) [melhor, t] = [v, x];
    }
    k = melhor === r ? k + 1 : 0;
    r = melhor;
  }
  return r;
}

describe("Inteligência Computacional: programas e tabelas", () => {
  it("cada programa mostra o que a página diz", () => {
    const limpo = (t: string) => t.replace(/[\s"]/g, "");
    for (const { tela, prometido } of [paginas, rodar([GANHOU], ["acaso"]), rodar([MAQUINA], ["notas"])])
      expect(tela.map(limpo)).toEqual(prometido.map(limpo));
    expect(paginas.tela).toHaveLength(8);
  });

  it("capítulo 1: quantas rotas, e o programa concorda com testar todas", () => {
    const linhas = tabela(CONTAR, "| Pontos | Rotas |");
    expect(linhas.map(([, r]) => r)).toEqual(linhas.map(([n]) => br(rotas(Number(n)))));
    expect(br(rotas(15) / 1e9, 0)).toBe(String(numero(linhas[2]![2]!)));
    expect(br(rotas(20) / 1e9 / 86400 / 365, 1)).toBe(br(numero(linhas[3]![2]!)));
    const d = mapa(7, 1);
    const todas = (r: Rota): number =>
      r.length === 7 ? tamanho(r, d) : Math.min(...ate(6).flatMap((i) => (r.includes(i) ? [] : [todas([...r, i])])));
    expect(melhorRota(d)).toBeCloseTo(todas([0]), 6);
  });

  it("capítulo 2: troco, rua, carga, cabo e os cinco mapas", () => {
    const texto = resumo(GULOSO);
    for (let v = 5; v <= 200; v += 5) {
      const minimo = [0];
      for (let x = 5; x <= v; x += 5) minimo[x] = 1 + Math.min(...[5, 10, 25, 50].filter((m) => m <= x).map((m) => minimo[x - m]!));
      expect(troco([5, 10, 25, 50], v)).toHaveLength(minimo[v]!);
    }
    const anda = (casas: number[]) => casas.reduce((s, c, i) => s + Math.abs(c - (casas[i - 1] ?? 0)), 0);
    expect(texto).toContain(`1, −2, 5, −10: anda 1 + 3 + 7 + 15 = **${anda([1, -2, 5, -10])}**`);
    expect(texto).toContain(`1, 5, −2, −10: anda **${anda([1, 5, -2, -10])}**`);
    const carga = tabela(GULOSO, "| Cliente | Horas |").map((l) => l.slice(1).map(numero));
    for (const [h, v, porHora] of carga) expect(porHora).toBe(v! / h!);
    expect(carga[1]![0]! + carga[2]![0]!).toBeLessThanOrEqual(10);
    expect(texto).toContain(`**${carga[0]![1]}**. B e C juntos dariam **${carga[1]![1]! + carga[2]![1]!}**`);
    const c = Object.fromEntries(tabela(GULOSO, "| Trecho | Custo |").map(([t, v]) => [t!, numero(v!)]));
    expect(c["A–X"]! + c["B–X"]!).toBeGreaterThan(c["A–B"]!);
    expect(texto).toContain(`**${c["A–B"]! + c["A–C"]!}**`);
    expect(texto).toContain(`2 + 2,5 + 2,5 = **${c["A–X"]! + c["B–X"]! + c["C–X"]!}**`);
    const acima = [4, 1, 2, 3, 5].map((s) =>
      Math.round(100 * (tamanho(maisPerto(mapa(15, s)), mapa(15, s)) / melhorRota(mapa(15, s)) - 1)),
    );
    expect(texto).toContain(`São **${acima[0]}%** a mais`);
    expect(texto).toContain(`Nos mapas 1, 2, 3 e 5, os números são ${acima[1]}%, ${acima[2]}%, ${acima[3]}% e ${acima[4]}%`);
  });

  it("capítulo 3: mil rotas de cada folga, e trezentas consertadas", () => {
    for (const [folga, ...resto] of tabela(SORTE, "| Folga | Média |")) {
      const s = sorteador(9);
      const v = Array.from({ length: 1000 }, () => tamanho(construir(d15, numero(folga!), s), d15));
      expect(resto, folga).toEqual([media(v), Math.min(...v), Math.max(...v)].map(um));
    }
    const chegaram = (d: Mapa, folga: number) => {
      const s = sorteador(9);
      const melhor = melhorRota(d);
      return ate(300).filter(() => chega(tamanho(descer(construir(d, folga, s), d), d), melhor)).length;
    };
    const linhas = tabela(SORTE, "| Folga | Chegaram |");
    expect(linhas).toHaveLength(5);
    for (const [folga, n] of linhas) expect(String(chegaram(d15, numero(folga!))), folga).toBe(n);
    const [a, b, c, e, f] = [0, 0.1, 0.2, 0.4, 1].map((x) => chegaram(mapa(15, 5), x));
    expect(resumo(SORTE)).toContain(`${a}, ${b}, ${c}, ${e} e ${f}: ali`);
  });

  it("capítulo 4: morros, trocas, cem mapas e depósitos", () => {
    const h = /^altura +([\d ]+)$/m.exec(resumo(MORRO))![1]!.trim().split(/ +/).map(Number);
    const [baixo, alto] = tabela(MORRO, "| Quem começa em |");
    for (const [quem, fim] of [baixo!, alto!]) for (const i of quem!.match(/\d/g)!) expect(h[subir(h, Number(i))]).toBe(numero(fim!));
    for (const [nome, , quantos, para] of tabela(MORRO, "| Troca | O que faz |")) {
      const tipo = nome!.split(" ")[0]!;
      expect([br(TROCAS[tipo]!(guloso15).length), um(tamanho(consertar(guloso15, d15, [tipo]), d15))], nome).toEqual([quantos, para]);
    }
    const TIPO: Record<string, string> = {
      "2-opt": "inverter",
      "Or-opt": "trecho",
      "3-opt": "tres",
    };
    for (const [nome, , quantos, para] of tabela(MORRO, "| Nome | O que faz |"))
      expect([br(TROCAS[TIPO[nome!]!]!(guloso15).length), um(tamanho(consertar(guloso15, d15, [TIPO[nome!]!]), d15))], nome).toEqual([
        quantos,
        para,
      ]);
    const mapas = ate(100).map((s) => mapa(10, s));
    const melhores = mapas.map(melhorRota);
    for (const [nome, vezes] of tabela(MORRO, "| Nome | Vezes em 100 |")) {
      const tipos = TIPO[nome!] ? [TIPO[nome!]!] : [];
      expect(String(mapas.filter((d, i) => chega(tamanho(consertar(maisPerto(d), d, tipos), d), melhores[i]!)).length), nome).toBe(vezes);
    }
    const levar = Object.fromEntries(tabela(MORRO, "| Lugar \\ bairro |").map(([l, ...v]) => [l!, v.map(Number)]));
    const custo = (abertos: string[]) =>
      abertos.length * 15 + levar["N"]!.reduce((s, _, b) => s + Math.min(...abertos.map((l) => levar[l]![b]!)), 0);
    for (const [, passos, termina, total] of tabela(MORRO, "| Método | Passos |")) {
      expect(custo(termina!.split(", "))).toBe(Number(total));
      expect(passos).toContain(`(${total})`);
    }
    expect([["N"], ["L"], ["N", "S", "O"], ["N", "S"]].map(custo)).toEqual([68, 68, 66, 56]);
    // fechar o O empata com fechar o L e, no passo seguinte, chega ao melhor
    expect(
      [
        ["N", "S", "L"],
        ["L", "S"],
      ].map(custo),
    ).toEqual([66, 52]);
    const conjuntos = ate(15).map((b) => Object.keys(levar).filter((_, i) => b & (1 << i)));
    expect(Math.min(...conjuntos.map(custo))).toBe(52);
    expect(resposta(MORRO, 2)).toContain(`**${custo(["S", "L", "O"])}**`);
  });

  it("capítulo 5: VND, ILS e VNS", () => {
    const vns = (vezes: number, s: Sorteio) => {
      const tipos = ["inverter", "mudar", "permutar"];
      let melhor = consertar(guloso15, d15, tipos);
      for (let i = 1, forca = 1; i < vezes; i++) {
        let r = melhor;
        for (let k = 0; k < forca; k++) r = sacudir(r, s);
        r = consertar(r, d15, tipos);
        const ganhou = tamanho(r, d15) < tamanho(melhor, d15) - 1e-9;
        forca = ganhou ? 1 : (forca % 3) + 1;
        if (ganhou) melhor = r;
      }
      return melhor;
    };
    const vezes = (f: (s: Sorteio) => Rota) => ate(20).filter((x) => chega(tamanho(f(sorteador(x)), d15), melhor15)).length;
    const linhas = Object.fromEntries(tabela(SACUDIR, "| Método | Resultado |").map(([m, r]) => [m!.split(",")[0]!, r!]));
    expect(linhas["guloso"]).toBe(um(tamanho(guloso15, d15)));
    expect(linhas["só inverter"]).toBe(um(tamanho(descer(guloso15, d15), d15)));
    expect(linhas["VND"]).toBe(um(tamanho(consertar(guloso15, d15, ["inverter", "mudar", "permutar"]), d15)));
    expect(linhas["ILS"]).toContain(`em ${vezes((s) => ils(d15, 20, s))} de 20`);
    expect(linhas["VNS"]).toContain(`em ${vezes((s) => vns(20, s))} de 20`);
    expect(um(melhor15)).toBe("373,5");
  });

  it("capítulo 6: chances, têmpera, tabu e formigas", () => {
    for (const [piora, calor, chance] of tabela(ESFRIAR, "| Piora | Calor |")) {
      const c = 100 * Math.exp(-Number(piora) / Number(calor));
      expect(chance).toBe(`${br(c, c < 1 ? 1 : 0)}%`);
    }
    const linhas = tabela(ESFRIAR, "| Método | Resultado |");
    expect(linhas[0]![1]).toContain(
      `em ${ate(20).filter((s) => chega(tamanho(tempera(d15, 20000, sorteador(s)), d15), melhor15)).length} de 20`,
    );
    let r = guloso15;
    let menor = Infinity;
    const proibidas = [r.join()];
    for (let i = 0; i < 100; i++) {
      r = TROCAS["inverter"]!(r)
        .filter((v) => !proibidas.includes(v.join()))
        .reduce((a, b) => (tamanho(b, d15) < tamanho(a, d15) ? b : a));
      proibidas.push(r.join());
      if (proibidas.length > 20) proibidas.shift();
      menor = Math.min(menor, tamanho(r, d15));
    }
    expect(menor).toBeCloseTo(melhor15, 6);
    const formigas = (d: Mapa, s: Sorteio) => {
      const cheiro = d.map((l) => l.map(() => 1));
      let melhor = Infinity;
      for (let k = 0; k < 30; k++) {
        const voltas = ate(10).map(() => {
          const rota = [0];
          while (rota.length < d.length) {
            const de = rota.at(-1)!;
            const livres = d.map((_, i) => i).filter((i) => !rota.includes(i));
            const peso = livres.map((i) => cheiro[de]![i]! * (1 / Math.max(d[de]![i]!, 1e-9)) ** 3);
            let x = s() * peso.reduce((a, b) => a + b);
            let i = 0;
            while (i < livres.length - 1 && (x -= peso[i]!) > 0) i++;
            rota.push(livres[i]!);
          }
          return rota;
        });
        for (const l of cheiro) l.forEach((c, j) => (l[j] = c / 2));
        for (const v of voltas) {
          const t = tamanho(v, d);
          melhor = Math.min(melhor, t);
          v.forEach((x, i) => {
            const y = v[(i + 1) % v.length]!;
            cheiro[x]![y]! += 100 / t;
            cheiro[y]![x]! += 100 / t;
          });
        }
      }
      return melhor;
    };
    const vinte = (d: Mapa) => ate(20).map((s) => formigas(d, sorteador(s)));
    const nossas = vinte(d15);
    expect(linhas[2]![1]).toBe(
      `em ${nossas.filter((t) => chega(t, melhor15)).length} de 20; em média, ${um(100 * (media(nossas) / melhor15 - 1))}% acima`,
    );
    const [a, b, c] = [1, 3, 5].map((x) => {
      const d = mapa(15, x);
      const melhor = melhorRota(d);
      return vinte(d).filter((t) => chega(t, melhor)).length;
    });
    expect(resumo(ESFRIAR)).toContain(`nos mapas 1, 3 e 5, elas acertaram ${a}, ${b} e ${c} de 20`);
  });

  it("capítulo 7: os dois placares, os três mapas e a chance do acaso", () => {
    const placar = (a: number[], b: number[]) => {
      const ganha = (x: number[], y: number[]) => x.filter((v, i) => v < y[i]! - 1e-6).length;
      return [ganha(a, b), ganha(b, a), a.length - ganha(a, b) - ganha(b, a)];
    };
    /* Cada conserto examina todas as inversões, uma vez por passo e mais uma para saber que parou. */
    const passos = (de: Rota, d: Mapa) => {
      let n = 0;
      let r = de;
      for (; ; n++) {
        const v = umPasso(r, d);
        if (v === r) return { r, n };
        r = v;
      }
    };
    const umPasso = (r: Rota, d: Mapa) => {
      let [maior, melhor] = [1e-9, [0, 0]];
      for (let i = 1; i < r.length - 1; i++)
        for (let j = i + 1; j < r.length; j++) {
          const [a, b, c, e] = [r[i - 1]!, r[i]!, r[j]!, r[(j + 1) % r.length]!];
          const ganho = d[a]![b]! + d[c]![e]! - d[a]![c]! - d[b]![e]!;
          if (ganho > maior) [maior, melhor] = [ganho, [i, j]];
        }
      const [i, j] = melhor as [number, number];
      return i ? [...r.slice(0, i), ...r.slice(i, j + 1).reverse(), ...r.slice(j + 1)] : r;
    };
    const roda = (metodo: "GRASP" | "ILS", d: Mapa, semente: number, para: (vezes: number, gasto: number) => boolean) => {
      const s = sorteador(semente);
      let [melhor, vezes, gasto] = [null as Rota | null, 0, 0];
      while (!para(vezes, gasto)) {
        const de = metodo === "GRASP" ? construir(d, 0.2, s) : melhor ? sacudir(melhor, s) : maisPerto(d);
        const { r, n } = passos(de, d);
        gasto += (n + 1) * TODAS_40;
        vezes++;
        if (!melhor || tamanho(r, d) < tamanho(melhor, d)) melhor = r;
      }
      return { t: tamanho(melhor!, d), vezes };
    };
    const TODAS_40 = (39 * 38) / 2;
    const trinta = (metodo: "GRASP" | "ILS", d: Mapa, para: (v: number, g: number) => boolean) =>
      ate(30).map((s) => roda(metodo, d, s, para));
    const mapas = [1, 2, 3].map((s) => mapa(40, s));
    const vezes = (["GRASP", "ILS"] as const).map((m) => trinta(m, mapas[1]!, (v) => v >= 30).map((x) => x.t));
    const gasto = mapas.map((d) => (["GRASP", "ILS"] as const).map((m) => trinta(m, d, (_, g) => g >= 300000)));
    const tempos = gasto.map((g) => g.map((l) => l.map((x) => x.t)));
    for (const [titulo, [a, b], empates] of [
      ["| Com 30 consertos \\ método |", vezes, "E 8 empates"],
      ["| Com 300 mil rotas \\ método |", tempos[1]!, "E 10 empates"],
    ] as [string, number[][], string][]) {
      const [ga, gb, e] = placar(a!, b!);
      expect(tabela(GANHOU, titulo).map((l) => l.slice(1))).toEqual([
        [um(media(a!)), um(media(b!))],
        [String(ga), String(gb)],
      ]);
      expect(empates).toBe(`E ${e} empates`);
      expect(resumo(GANHOU)).toContain(empates);
    }
    const [g, i] = gasto[1]!.map((l) => Math.round(media(l.map((x) => x.vezes))));
    expect(resumo(GANHOU)).toContain(`O GRASP faz uns ${g} consertos, e o ILS, uns ${i}`);
    expect(tabela(GANHOU, "| Mapa | GRASP venceu |").map((l) => l.slice(1).map(Number))).toEqual(tempos.map(([a, b]) => placar(a!, b!)));
    for (const [jogo, chance] of tabela(GANHOU, "| Placar |")) {
      const c = 100 * acaso(...(jogo!.split(" a ").map(Number) as [number, number]));
      expect(chance).toBe(`${br(c, c < 1 ? 2 : 0)}%`);
    }
    expect([acaso(15, 5) < 0.05 / 3, acaso(24, 5) < 0.05 / 3]).toEqual([false, true]);
  });
});

interface Tarefa {
  nome: string;
  dura: number;
  prazo: number;
  peso: number;
}
type Notas = Record<"soma" | "pior" | "atrasados" | "multa", number>;
function* ordens<T>(v: T[]): Generator<T[]> {
  if (!v.length) yield [];
  for (let i = 0; i < v.length; i++) for (const r of ordens([...v.slice(0, i), ...v.slice(i + 1)])) yield [v[i]!, ...r];
}
/* Sobe ao vizinho mais alto até não haver nenhum. */
function subir(h: number[], i: number): number {
  const v = [i - 1, i + 1].filter((j) => (h[j] ?? -1) > h[i]!).sort((a, b) => h[b]! - h[a]!);
  return v.length ? subir(h, v[0]!) : i;
}
const { notas, menosAtrasados } = rodar([MAQUINA], ["notas", "menosAtrasados"]).feito as {
  notas: (o: Tarefa[]) => Notas;
  menosAtrasados: (t: Tarefa[]) => Tarefa[];
};
/* Cada trabalho vai para a máquina que fica livre primeiro. */
function distribuir(t: number[], maquinas: number) {
  const fim = Array<number>(maquinas).fill(0);
  for (const x of t) fim[fim.indexOf(Math.min(...fim))]! += x;
  return Math.max(...fim);
}
function melhorDivisao(t: number[], maquinas: number): number {
  let menor = Infinity;
  for (let k = 0; k < maquinas ** t.length; k++) {
    const fim = Array<number>(maquinas).fill(0);
    t.forEach((x, i) => (fim[Math.floor(k / maquinas ** i) % maquinas]! += x));
    menor = Math.min(menor, Math.max(...fim));
  }
  return menor;
}
const maiores = (t: number[]) => [...t].sort((a, b) => b - a);
type Trabalhos = Record<string, [number, number]>;
function acabaEm(t: Trabalhos, ordem: string[]) {
  let [a, b] = [0, 0];
  for (const n of ordem) {
    a += t[n]![0];
    b = Math.max(a, b) + t[n]![1];
  }
  return b;
}
const johnson = (t: Trabalhos) => {
  const nomes = Object.keys(t);
  const frente = nomes.filter((n) => t[n]![0] <= t[n]![1]).sort((x, y) => t[x]![0] - t[y]![0]);
  const atras = nomes.filter((n) => t[n]![0] > t[n]![1]).sort((x, y) => t[y]![1] - t[x]![1]);
  return [...frente, ...atras];
};

describe("Inteligência Computacional: a fila da máquina", () => {
  const encomendas: Tarefa[] = tabela(MAQUINA, "| Encomenda | Demora |").map(([nome, a, b, c]) => ({
    nome: nome!,
    dura: Number(a),
    prazo: Number(b),
    peso: Number(c),
  }));
  const por = (f: (t: Tarefa) => number) => [...encomendas].sort((a, b) => f(a) - f(b));
  const nomes = (o: Tarefa[]) => o.map((t) => t.nome).join(", ");

  it("cinco ordens, quatro notas, e quais são as melhores", () => {
    const linhas = tabela(MAQUINA, "| Regra | Ordem |");
    for (const [, ordem, ...n] of linhas) {
      const r = notas(ordem!.split(", ").map((x) => encomendas.find((t) => t.nome === x)!));
      expect([r.soma, r.pior, r.atrasados, r.multa], ordem).toEqual(n.map(Number));
    }
    expect(linhas.slice(0, 4).map((l) => l[1])).toEqual(
      [por((t) => t.dura), por((t) => t.prazo), por((t) => -t.peso / t.dura), menosAtrasados(encomendas)].map(nomes),
    );
    const todas = [...ordens(encomendas)].map(notas);
    const menor = (k: keyof Notas) => Math.min(...todas.map((n) => n[k]));
    expect([menor("soma"), menor("pior"), menor("atrasados"), menor("multa")]).toEqual(
      [linhas[0]![2], linhas[1]![3], linhas[3]![4], linhas[4]![5]].map(Number),
    );
  });

  it("trocar seguidos prende uma vez, e mudar de lugar acha 198 de 200", () => {
    const seguidos = (o: Tarefa[]) => ate(o.length - 1).map((i) => [...o.slice(0, i - 1), o[i]!, o[i - 1]!, ...o.slice(i + 1)]);
    const mudar = (o: Tarefa[]) =>
      o.flatMap((t, i) => {
        const resto = o.filter((x) => x !== t);
        return o.flatMap((_, j) => (j === i ? [] : [[...resto.slice(0, j), t, ...resto.slice(j)]]));
      });
    const multa = (o: Tarefa[]) => notas(o).multa;
    const busca = (inicio: Tarefa[], vizinhas: (o: Tarefa[]) => Tarefa[][]): number => {
      const v = vizinhas(inicio).reduce((a, b) => (multa(b) < multa(a) ? b : a), inicio);
      return v === inicio ? multa(v) : busca(v, vizinhas);
    };
    const saidas = [por((t) => t.dura), por((t) => t.prazo)];
    expect(tabela(MAQUINA, "| Troca | Saindo do mais curto |").map((l) => l.slice(1).map(Number))).toEqual(
      [seguidos, mudar].map((f) => saidas.map((o) => busca(o, f))),
    );
    const achou = [0, 0, 0];
    for (let semente = 1; semente <= 200; semente++) {
      const s = sorteador(semente);
      const t = ate(7).map((i) => {
        const dura = 1 + Math.floor(s() * 9);
        return {
          nome: String(i),
          dura,
          prazo: dura + Math.floor(s() * 28),
          peso: 1 + Math.floor(s() * 5),
        };
      });
      const inicio = [...t].sort((a, b) => a.prazo - b.prazo);
      const melhor = menorMulta(t);
      [multa(inicio), busca(inicio, seguidos), busca(inicio, mudar)].forEach((x, i) => (achou[i]! += Number(x === melhor)));
    }
    expect(tabela(MAQUINA, "| Método | Achou a melhor em |").map((l) => Number(l[1]))).toEqual(achou);
  });
  /* A menor multa por conjunto de tarefas já feitas, sem percorrer as 5.040 ordens. */
  function menorMulta(t: Tarefa[]) {
    const m = [0];
    for (let b = 1; b < 2 ** t.length; b++) {
      const feitas = t.filter((_, i) => b & (1 << i));
      const hora = feitas.reduce((s, x) => s + x.dura, 0);
      m[b] = Math.min(...feitas.map((x) => m[b - (1 << t.indexOf(x))]! + Math.max(0, hora - x.prazo) * x.peso));
    }
    return m.at(-1)!;
  }

  it("duas impressoras e a regra de Johnson", () => {
    const texto = resumo(MAQUINA);
    const t = [2, 3, 4, 2, 3, 6];
    expect(texto).toContain("trabalhos de 2, 3, 4, 2, 3 e 6 horas");
    expect(texto).toContain(`**${distribuir(t, 2)}** horas`);
    expect(texto).toContain(`Dá **${distribuir(maiores(t), 2)}**`);
    expect(texto).toContain(`A melhor divisão: **${melhorDivisao(t, 2)}**`);
    const trabalhos: Trabalhos = Object.fromEntries(
      tabela(MAQUINA, "| Trabalho | Imprimir |").map(([n, a, b]) => [n!, [Number(a), Number(b)]]),
    );
    const letras = Object.keys(trabalhos);
    const { trabalhos: doPrograma, encomendas: daLista } = rodar([MAQUINA], ["trabalhos", "encomendas"]).feito;
    expect(JSON.stringify(doPrograma)).toBe(JSON.stringify(trabalhos));
    expect(JSON.stringify(daLista)).toBe(JSON.stringify(encomendas));
    expect(texto).toContain(`acaba em **${acabaEm(trabalhos, letras)}** horas`);
    expect(texto).toContain(`${johnson(trabalhos).join(", ")} acaba em **${acabaEm(trabalhos, johnson(trabalhos))}**`);
    expect(acabaEm(trabalhos, johnson(trabalhos))).toBe(Math.min(...[...ordens(letras)].map((o) => acabaEm(trabalhos, o))));
  });
});

describe("Inteligência Computacional: exercícios", () => {
  it("capítulos 1 e 2", () => {
    conferir(DISCIPLINA, CONTAR, [
      [1, ([n]) => [`= **${br(rotas(n!))}**`]],
      [2, ([a, b]) => [`**${rotas(b!) / rotas(a!)}** vezes`]],
      [3, ([n]) => [`4! = **${2 * rotas(n!)}**`]],
      [4, ([, alunos, grupos]) => [`Regra: ${alunos! / grupos!} em cada`]],
      [8, ([n]) => [`são ${br(rotas(n!))} rotas`]],
    ]);
    conferir(DISCIPLINA, GULOSO, [
      [
        1,
        ([a, b, c, valor]) => {
          const g = troco([a!, b!, c!], valor!);
          return [`Guloso: ${g.join(", ")} (**${g.length}**)`, "Melhor: 5, 5 (**2**)"];
        },
      ],
      [
        2,
        () => {
          const anda = (o: number[]) => o.reduce((s, c, i) => s + Math.abs(c - (o[i - 1] ?? 0)), 0);
          const todas = [...ordens([2, -3, 4])].map(anda);
          return [`2, 4, −3, anda 2 + 2 + 7 = **${anda([2, 4, -3])}**`, `= **${Math.min(...todas)}**`];
        },
      ],
      [3, () => [`**${Math.max(25 + 24, 24 + 24)}**`]],
      [
        4,
        (v) => {
          const x = v.at(-1)!;
          expect(x).toBe(3.5);
          return [`= **${br(x + 2.5 + 2.5)}**`, "Direto, **8**", "Não."];
        },
      ],
      [7, ([a, b]) => [`**${um(100 * (a! / b! - 1))}%**`]],
    ]);
    expect(enunciado(GULOSO, 2)).toContain("2, −3 e 4");
  });

  it("capítulos 3 e 4", () => {
    const limite = ([a, b, c, d, folga]: number[]) => a! + folga! * (Math.max(b!, c!, d!) - a!);
    conferir(DISCIPLINA, SORTE, [
      [
        1,
        (v) => [
          `20 = ${limite(v)}`,
          `Entram **${v
            .slice(0, 4)
            .filter((x) => x <= limite(v))
            .join(", ")
            .replace(/, (\d+)$/, " e $1")}**`,
        ],
      ],
      [
        2,
        (v) => [
          `20 = ${limite(v)}`,
          `Só entra o **${v
            .slice(0, 4)
            .filter((x) => x <= limite(v))
            .join()}**`,
        ],
      ],
      [4, ([p, n]) => [`= **${br(100 * (1 - (1 - p! / 100) ** n!), 0)}%**`, `cerca de ${br(100 * (1 - p! / 100) ** n!, 0)}%`]],
      [
        5,
        ([p, alvo]) => {
          let n = 1;
          while ((1 - p! / 100) ** n >= 1 - alvo! / 100) n++;
          return [`**${n}**`];
        },
      ],
      [6, () => ["61 ÷ 300 = cerca de **20%**"]],
    ]);
    expect(tabela(SORTE, "| Folga | Chegaram |")[2]).toEqual(["0,2", "61"]);
    const h = /`([\d ]+)`/.exec(enunciado(MORRO, 1))![1]!.split(" ").map(Number);
    expect(resposta(MORRO, 1)).toContain(`Para em **${h[subir(h, 0)]}**`);
    expect(resposta(MORRO, 1)).toContain(`O pico é ${Math.max(...h)}`);
    const r = [0, 1, 2, 3, 4];
    const virada = [0, ...r.slice(1, 4).reverse(), 4];
    expect(resposta(MORRO, 3)).toContain(`\`${virada.join(" ")}\``);
    const [saem, entram] = trocadas(r, virada);
    expect(resposta(MORRO, 4)).toBe(`Saíram ${saem}. Entraram ${entram}.`);
    conferir(DISCIPLINA, MORRO, [[6, ([n]) => [`= **${TROCAS["inverter"]!(Array.from({ length: n! }, (_, i) => i)).length}**`]]]);
  });
  /* As ligações que saem e as que entram, sem contar a volta ao começo. */
  function trocadas(antes: Rota, depois: Rota) {
    const pares = (r: Rota) => r.slice(1).map((x, i) => [r[i]!, x] as [number, number]);
    const chave = ([a, b]: [number, number]) => [a, b].sort().join();
    const so = (a: Rota, b: Rota) =>
      pares(a)
        .filter((p) => !pares(b).map(chave).includes(chave(p)))
        .map((p) => p.join("–"))
        .join(", ")
        .replace(/, ([^,]+)$/, " e $1");
    return [so(antes, depois), so(depois, antes)];
  }

  it("capítulos 5, 6 e 7", () => {
    const r = [0, 1, 2, 3, 4, 5];
    const s = [0, 3, 4, 1, 2, 5];
    expect([...r.slice(0, 1), ...r.slice(3, 5), ...r.slice(1, 3), ...r.slice(5)]).toEqual(s);
    expect(resposta(SACUDIR, 3)).toContain(`Fica \`${s.join(" ")}\``);
    const [saem, entram] = trocadas(r, s);
    expect(resposta(SACUDIR, 4)).toContain(`Saíram ${saem}. Entraram ${entram}. São três.`);
    conferir(DISCIPLINA, ESFRIAR, [
      [1, () => [`**${br(100 * Math.exp(-1), 0)}%**`]],
      [2, ([p]) => [`**${um(p! / Math.LN2)}**`]],
      [3, ([a, b]) => [`**${um(Math.sqrt(a! * b!))}**`, `E não ${br((a! + b!) / 2, 0)}`]],
    ]);
    conferir(DISCIPLINA, GANHOU, [
      [
        1,
        (v) => {
          const l = v.slice(1).sort((a, b) => a - b);
          return [`Média **${media(l)}**`, `Mediana **${l[2]}**`];
        },
      ],
      [3, ([a, b]) => [`= **${br(100 * acaso(a!, b!))}%**`]],
      [
        4,
        ([p]) => {
          let n = 1;
          while (acaso(n, 0) >= p! / 100) n++;
          return [`n = **${n}**`];
        },
      ],
      [7, ([n, p]) => [`= **${br(100 * (1 - (1 - p! / 100) ** n!), 0)}%**`]],
    ]);
  });

  it("capítulo 8", () => {
    const tarefas = [
      { dura: 2, prazo: 3 },
      { dura: 4, prazo: 5 },
      { dura: 1, prazo: 6 },
    ].map((t) => ({ ...t, nome: String(t.dura), peso: 1 }));
    for (const n of [1, 2]) expect(numeros(enunciado(MAQUINA, n)).slice(0, 6)).toEqual([2, 4, 1, 3, 5, 6]);
    const todas = [...ordens(tarefas)];
    const melhor = (k: keyof Notas) => todas.reduce((a, b) => (notas(b)[k] < notas(a)[k] ? b : a));
    const curta = melhor("soma");
    expect(resposta(MAQUINA, 1)).toBe(`${curta.map((t) => t.nome).join(", ")}. Terminam em 1, 3 e 7: soma **${notas(curta).soma}**.`);
    const prazo = notas(tarefas);
    expect(prazo.pior).toBe(notas(melhor("pior")).pior);
    expect(resposta(MAQUINA, 2)).toContain(`O pior é **${prazo.pior}**. Na ordem do exercício 1, era ${notas(curta).pior}.`);
    conferir(DISCIPLINA, MAQUINA, [
      [
        3,
        ([m, ...t]) => [
          `Dão **${distribuir(maiores(t), m!)}**. O melhor é **${melhorDivisao(t, m!)}**`,
          `ou ${br(100 * (distribuir(maiores(t), m!) / melhorDivisao(t, m!) - 1), 0)}% a mais`,
        ],
      ],
      [
        4,
        (v) => {
          const m = v.pop()!;
          return [`**${Math.max(...v, v.reduce((a, b) => a + b, 0) / m)}**`];
        },
      ],
      [
        5,
        (v) => {
          const [, a, b, c, d, e, f] = v;
          const t: Trabalhos = { A: [a!, b!], B: [c!, d!], C: [e!, f!] };
          return [`**${johnson(t).join(", ")}** acaba em ${acabaEm(t, johnson(t))}; A, B, C, em ${acabaEm(t, ["A", "B", "C"])}`];
        },
      ],
    ]);
  });
});
