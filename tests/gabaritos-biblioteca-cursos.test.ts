/* gabaritos-biblioteca-cursos.test.ts — refaz as contas e roda o código das leituras do tema "Cursos lidos".
   O R e o C# não rodam aqui: as contas são refeitas em JavaScript, com os dados lidos do próprio texto. */
import * as cripto from "node:crypto";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { DatabaseSync } from "node:sqlite";
import ts from "typescript";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/biblioteca");
const ler = (slug: string) => fs.readFileSync(path.join(PASTA, `${slug}.md`), "utf8").replace(/\r\n/g, "\n");
const blocos = (md: string, lingua: string) =>
  [...md.matchAll(new RegExp("^```" + lingua + "\\n([\\s\\S]*?)^```", "gm"))].map((m) => m[1]!);
const exercicio = (md: string, n: number) => {
  const m = new RegExp(`^### ${n}\\. [\\s\\S]*?^</details>`, "m").exec(md);
  expect(m, `exercício ${n}`).not.toBeNull();
  return m![0];
};

describe("R: do arquivo ao gráfico", () => {
  const md = ler("r-do-arquivo-ao-grafico");
  const linhas = blocos(md, "text")[0]!
    .trim()
    .split("\n")
    .slice(1)
    .map((l) => l.split(";") as [string, string]);
  const horas = linhas.map(([, h]) => (h === "três" ? 3 : Number(h)));
  const media = (v: number[]) => v.reduce((s, x) => s + x, 0) / v.length;
  /* O tipo 7, padrão do quantile() do R. */
  const quantil = (v: number[], p: number) => {
    const s = [...v].sort((a, b) => a - b);
    const i = (s.length - 1) * p;
    const k = Math.floor(i);
    return s[k]! + (i - k) * ((s[k + 1] ?? s[k]!) - s[k]!);
  };
  const br = (x: number, casas = 2) =>
    String(Number(x.toFixed(casas)))
      .replace(".", ",")
      .replace("-", "−");
  const us = (x: number, casas = 2) => String(Number(x.toFixed(casas)));

  it("o exemplo: a linha com texto, a média, a mediana, o desvio, os quartis e as turmas", () => {
    expect(linhas).toHaveLength(8);
    expect(linhas.findIndex(([, h]) => Number.isNaN(Number(h))) + 1).toBe(7);
    expect(md).toContain("mostra a linha 7: B, três");
    const dp = Math.sqrt(horas.reduce((s, x) => s + (x - media(horas)) ** 2, 0) / (horas.length - 1));
    expect(md).toContain(`mean(estudo$horas)      # ${us(media(horas))}\n`);
    expect(md).toContain(`median(estudo$horas)    # ${us(quantil(horas, 0.5))}\n`);
    expect(md).toContain(`sd(estudo$horas)        # ${us(dp)}\n`);
    expect(md).toContain(`# 25% = ${us(quantil(horas, 0.25))} e 75% = ${us(quantil(horas, 0.75))}\n`);
    const parte = (t: string) => us((linhas.filter(([x]) => x === t).length / linhas.length) * 100);
    expect(md).toContain(`# A ${parte("A")}, B ${parte("B")}, C ${parte("C")}\n`);
    expect(horas.filter((h) => h > media(horas))).toHaveLength(3);
  });

  it("os exercícios de conta", () => {
    const cinco = [1, 2, 3, 4, 40];
    expect(exercicio(md, 2)).toContain(`**${media(cinco)}**. Mediana: o valor do meio, **${quantil(cinco, 0.5)}**`);
    expect(cinco.filter((x) => x < media(cinco))).toHaveLength(4);
    expect(exercicio(md, 4)).toContain(`dá **${media([2, 4])}**`);

    const [q1, q3] = [quantil(horas, 0.25), quantil(horas, 0.75)];
    const folga = 1.5 * (q3 - q1);
    expect(exercicio(md, 5)).toContain(`= **${br(q3 + folga)}**`);
    expect(horas.filter((h) => h > q3 + folga)).toEqual([15]);
    /* As dobradiças do boxplot(): a mediana de cada metade. */
    const ordem = [...horas].sort((a, b) => a - b);
    const [d1, d3] = [quantil(ordem.slice(0, 4), 0.5), quantil(ordem.slice(4), 0.5)];
    expect(exercicio(md, 5)).toContain(`${br(d1)} e ${br(d3)}, e o limite dele é ${br(d3 + 1.5 * (d3 - d1))}`);
    expect(exercicio(md, 6)).toContain(`${br(q1)} − ${br(folga)} = **${br(q1 - folga)}**`);

    const sem = horas.filter((h) => h !== 15);
    expect(exercicio(md, 7)).toContain(`${sem.reduce((s, x) => s + x)} ÷ ${sem.length} = **${br(media(sem))}**`);
    expect(exercicio(md, 7)).toContain(`para **${br(quantil(sem, 0.5))}**`);

    const daTurma = (t: string) => media(horas.filter((_, i) => linhas[i]![0] === t));
    const medias = ["A", "B", "C"].map(daTurma);
    expect(exercicio(md, 8)).toContain(`# A ${us(medias[0]!)}, B ${us(medias[1]!)}, C ${us(medias[2]!)}\n`);
    expect(exercicio(md, 8)).toContain(`÷ 3 = ${br(media(medias))}, e não ${br(media(horas))}`);

    expect((95 - 85) / (90 - 85)).toBe(2);
    expect(exercicio(md, 9)).toContain(`**${br((5 / 90) * 100, 1)}%**`);
  });
});

describe("TypeScript no caixa de um sarau", () => {
  const md = ler("typescript-no-caixa-de-um-sarau");
  const todos = blocos(md, "ts").join("\n");
  /* Os códigos dos erros do TypeScript no modo strict. Os arquivos da linguagem são lidos uma vez só, e o console é
     declarado à mão: a biblioteca do navegador inteira levava o teste a quase 20 segundos. */
  const opcoes: ts.CompilerOptions = { strict: true, noEmit: true, target: ts.ScriptTarget.ES2022, lib: ["lib.es2022.d.ts"], types: [] };
  const host = ts.createCompilerHost(opcoes);
  const doDisco = host.getSourceFile;
  const lidos = new Map<string, ts.SourceFile | undefined>();
  let fonteAtual = "";
  host.getSourceFile = (nome, versao) => {
    if (nome === "caso.ts") return ts.createSourceFile(nome, fonteAtual, versao);
    if (!lidos.has(nome)) lidos.set(nome, doDisco(nome, versao));
    return lidos.get(nome);
  };
  const erros = (fonte: string) => {
    fonteAtual = `${fonte}\ndeclare const console: { log(x: unknown): void };`;
    const programa = ts.createProgram(["caso.ts"], opcoes, host);
    return ts.getPreEmitDiagnostics(programa, programa.getSourceFile("caso.ts")).map((d) => d.code);
  };
  const trocar = (de: string | RegExp, por: string) => {
    const novo = todos.replace(de, por);
    expect(novo, String(de)).not.toBe(todos);
    return novo;
  };
  const rodar = (fonte: string, devolve: string) =>
    new Function("console", `${ts.transpile(fonte, { target: ts.ScriptTarget.ES2022 })};return ${devolve};`);

  it("tudo compila no modo strict, e cada aviso prometido no texto aparece", { timeout: 60_000 }, () => {
    expect(erros(todos)).toEqual([]);
    expect(erros(trocar("const preco: any", "const preco: unknown")), "exercício 3").toEqual([18046]);
    expect(erros(trocar(/^ *case 'cartao'.*\n/m, "")), "exercício 6").toEqual([2366]);
    expect(erros(trocar("function registrar(p: Pagamento,", "function registrar(p: PagamentoNovo,")), "exercício 7").toEqual([2322]);
    expect(erros(`${todos}\nconst x: PedidoCerto = { pago: true };`), "exercício 10").toEqual([2322]);
    expect(erros(`${todos}\nconst y: Pedido = { pago: true };`), "exercício 10, o tipo frouxo").toEqual([]);
  });

  it("o código faz o que as respostas dizem", () => {
    const saidas: unknown[] = [];
    const semOTres = todos.replace("console.log(preco.toFixed(2));", "");
    const m = rodar(
      semOTres,
      "{ recibo, lerPreco, avisar, avisarCerto, primeiroCaro, primeiroCaroCerto, descrever, registrar, lerPrecoCerto }",
    )({ log: (x: unknown) => saidas.push(x) });
    const itens = [
      { nome: "café", centavos: 500 },
      { nome: "bolo", centavos: 800 },
    ];
    const pagar = (recebidoCentavos: number) => m.recibo({ itens, pagamento: { forma: "dinheiro", recebidoCentavos } });
    expect(exercicio(md, 1)).toContain(`\`${pagar(2000)}\``);
    expect(() => pagar(1000)).toThrow("Faltam 300 centavos");
    expect(exercicio(md, 1)).toContain("`Faltam 300 centavos`");
    expect(exercicio(md, 2)).toContain(`\`${0.1 + 0.2}\``);
    expect(() => rodar(todos, "0")({ log: () => {} })).toThrow(TypeError);
    expect([m.avisar(0), m.avisarCerto(0), m.avisarCerto()]).toEqual(["não informado", "0 no estoque", "não informado"]);
    expect(() => m.primeiroCaro([500, 800])).toThrow(TypeError);
    expect([m.primeiroCaroCerto([500, 800]), m.primeiroCaroCerto([500, 1200])]).toEqual(["nenhum", "1200"]);
    expect([m.descrever({ forma: "cartao", parcelas: 1 }), m.descrever({ forma: "cartao", parcelas: 3 })]).toEqual([
      "cartão à vista",
      "cartão em 3 vezes",
    ]);
    const diario: string[] = [];
    m.registrar({ forma: "pix", codigo: "x" }, diario);
    expect(diario).toEqual(["banco"]);
    expect(() => m.registrar({ forma: "cartao" }, diario)).toThrow("Forma desconhecida");
    expect(saidas, "exercício 8").toEqual(["51"]);
    expect(() => m.lerPreco({ centavos: "5" })).toThrow("Preço inválido");
    expect([m.lerPreco({ centavos: NaN }), m.lerPreco({ centavos: -1 }), m.lerPrecoCerto({ centavos: 5 })]).toEqual([NaN, -1, 5]);
    for (const centavos of [NaN, -1, 2.5]) expect(() => m.lerPrecoCerto({ centavos })).toThrow("Preço inválido");
  });
});

describe("TIC de 2008 para hoje", () => {
  const md = ler("tic-de-2008-para-hoje");
  const media = (29 * 10 + 100) / 30;

  it("a padaria: o resumo certo de um registro errado, e a mediana", () => {
    expect(md).toContain(`29 × 10 + 100 = ${29 * 10 + 100} e divide por 30: **${media} por dia**`);
    expect(md).toContain(`Sobram ${media - 10} por dia, ou ${(media - 10) * 30} no mês`);
    const dias = [...Array<number>(29).fill(10), 100].sort((a, b) => a - b);
    expect(exercicio(md, 9)).toContain(`o meio é **${(dias[14]! + dias[15]!) / 2}**`);
  });

  it("as senhas: combinações e tempo a 10 bilhões por segundo", () => {
    const segundos = (n: number) => n / 1e10;
    expect(6 ** 5).toBe(7776);
    expect(Math.round(26 ** 8 / 1e9)).toBe(209);
    expect(md).toContain(`cerca de 209 bilhões | ${Math.round(segundos(26 ** 8))} segundos |`);
    expect(Math.round(26 ** 10 / 1e12)).toBe(141);
    const min = Math.round(segundos(26 ** 10) / 60);
    expect(md).toContain(`cerca de 141 trilhões | ${Math.floor(min / 60)} horas e ${min % 60} minutos |`);
    expect((7776 ** 4 / 1e15).toFixed(1)).toBe("3.7");
    expect(md).toContain(`quatrilhões | ${(segundos(7776 ** 4) / 86400).toFixed(1).replace(".", ",")} dias |`);
    expect(Math.round(segundos(7776 ** 5) / 86400 / 365.25)).toBe(90);
    expect(exercicio(md, 8)).toContain(`26 × 26 × 26 = ${(26 ** 3).toLocaleString("pt-BR")}, e 26 × 26 = ${26 ** 2}`);
    expect(7776).toBeGreaterThan(26 ** 2);
    expect(7776).toBeLessThan(26 ** 3);
  });

  it("porcentagem e tempo de baixar", () => {
    expect(exercicio(md, 3)).toContain(`**${((0.5 / 4.5) * 100).toFixed(1).replace(".", ",")}%**`);
    expect(exercicio(md, 3)).toContain(`a queda é de ${(0.5 / 5) * 100}%`);
    const s = 700 * 8;
    expect(exercicio(md, 4)).toContain(`**${Math.floor(s / 3600)} hora e ${Math.floor((s % 3600) / 60)} minutos**`);
    expect(exercicio(md, 4)).toContain(`**${s / 100} segundos**`);
    const nuvem = (500 * 1000 * 8) / 10;
    expect(nuvem).toBe(400_000);
    expect(exercicio(md, 5)).toContain(`**${Math.floor(nuvem / 86400)} dias e ${Math.floor((nuvem % 86400) / 3600)} horas**`);
  });
});

describe("C#: o que compila e dá errado", () => {
  const md = ler("csharp-o-que-compila-e-da-errado");
  const sinal = (x: number) => String(x).replace("-", "−");

  it("as contas de inteiro, de byte e de texto", () => {
    expect(md).toContain(`"x + y = " + x + y);   // x + y = ${"" + 2 + 3}\n`);
    expect(md).toContain(`Console.WriteLine(7 / 2);   // ${Math.trunc(7 / 2)}\n`);
    expect(exercicio(md, 1)).toContain(`\`Total: ${"" + 5 + 3}\` e \`${5 + 3} itens\``);
    expect(exercicio(md, 2)).toContain(`**${sinal(Math.trunc(-7 / 2))}** e **${sinal(-7 % 2)}**`);
    expect(md).toContain(`byte b = 255; b++; Console.WriteLine(b); // ${Uint8Array.of(255 + 1)[0]}\n`);
    expect(exercicio(md, 6)).toContain(`**${Uint8Array.of(250 + 10)[0]}**`);
  });

  it("o resumo das notas, o limite e o começo em zero", () => {
    const notas = [...md.match(/Com `\{ ([^}]+) \}`/)![1]!.matchAll(/(\d+)m/g)].map((m) => Number(m[1]));
    expect(notas).toEqual([5, 8, 6, 9]);
    const media = notas.reduce((s, x) => s + x) / notas.length;
    expect(md).toContain(`Media ${media}, maior ${Math.max(...notas)}, acima de 6: ${notas.filter((n) => n > 6).length}\``);
    expect(exercicio(md, 8)).toContain(`passam **${notas.filter((n) => n >= 6).length}**`);
    expect(exercicio(md, 7)).toContain(`sai **${Math.max(0, -3, -8)}**`);
    expect(exercicio(md, 7)).toContain(`O certo é **${sinal(Math.max(-3, -8))}**`);
    expect(0.1 + 0.2 === 0.3).toBe(false);
  });
});

describe("Teste de mesa", () => {
  const md = ler("teste-de-mesa");
  const m = new Function(`${blocos(md, "js").join("\n")};return { notas, comDesconto, so50e20 };`)();
  const pagar = (precos: number[]) => {
    const total = precos.reduce((s, x) => s + x, 0);
    return total > 100 ? total * 0.9 : total;
  };
  const reais = (x: number) => x.toFixed(2).replace(".", ",").replace(",00", "");

  it("a loja: o exemplo, o limite e a regra consertada", () => {
    expect(md).toContain(`| 120 > 100? sim | | **${reais(pagar([40, 35, 45]))}** |`);
    expect(md).toContain(`| 100 | não | ${reais(pagar([100]))} |`);
    expect(md).toContain(`| 105 | sim | ${reais(pagar([105]))} |`);
    expect(exercicio(md, 1)).toContain(`**${reais(pagar([80, 50]))}**`);
    expect([111.11 * 0.9 < 100, 111.12 * 0.9 < 100]).toEqual([true, false]);
    expect(exercicio(md, 3)).toContain(`105 paga **${reais(m.comDesconto(105))}**, e 120 paga **${reais(m.comDesconto(120))}**`);
    for (let c = 1; c <= 30_000; c++) expect(m.comDesconto(c / 100) < m.comDesconto((c + 1) / 100)).toBe(true);
  });

  it("o caixa: as notas, os valores recusados e o que não dá com 50 e 20", () => {
    expect(m.notas(180)).toEqual({ 50: 3, 20: 1, 10: 1 });
    expect(m.notas(290)).toEqual({ 50: 5, 20: 2, 10: 0 });
    expect([m.notas(185), m.notas(-10)]).toEqual([null, null]);
    expect(m.notas(0)).toEqual({ 50: 0, 20: 0, 10: 0 });
    expect(m.so50e20(80)).toEqual({ 50: 0, 20: 4 });
    const dezenas = Array.from({ length: 200 }, (_, i) => (i + 1) * 10);
    expect(exercicio(md, 8)).toContain(`Só **${dezenas.filter((v) => !m.so50e20(v)).join(" e ")}**`);
  });
});

describe("Semana acadêmica e minicursos", () => {
  const md = ler("semana-academica-e-minicursos");
  const m = new Function(`${blocos(md, "js").join("\n")};return { distancia, parecidas, distanciaCerta };`)();
  const acervo = [...md.matchAll(/^\| ([a-z ]+) \| \*\*(\d+)\*\* \| (\d+) \| (\d+) \| (\d+) \|$/gm)].map((l) => ({
    nome: l[1]!,
    cores: { azul: Number(l[3]), amarelo: Number(l[4]), verde: Number(l[5]) },
    dita: Number(l[2]),
  }));
  const praia = { azul: 60, amarelo: 30, verde: 10 };
  const de = (nome: string) => acervo.find((f) => f.nome === nome)!.cores;

  it("as distâncias da tabela e a ordem da lista", () => {
    expect(md).toContain("60% de azul, 30% de amarelo e 10% de verde");
    expect(acervo).toHaveLength(4);
    for (const f of acervo) {
      expect(f.cores.azul + f.cores.amarelo + f.cores.verde, f.nome).toBe(100);
      expect(m.distancia(praia, f.cores), f.nome).toBe(f.dita);
    }
    expect(m.parecidas(praia, acervo).map((f: { nome: string }) => f.nome)).toEqual(["bandeira", "praia antiga", "campo", "mata"]);
  });

  it("os exercícios de conta", () => {
    expect(exercicio(md, 2)).toContain(`= **${m.distancia(de("campo"), de("mata"))}**`);
    const maior = m.distancia({ azul: 100, amarelo: 0, verde: 0 }, { azul: 0, amarelo: 0, verde: 100 });
    expect(exercicio(md, 3)).toContain(`**${maior}**`);
    expect(exercicio(md, 3)).toContain(`**${(1 - m.distancia(praia, de("praia antiga")) / maior) * 100}%**`);
    const pares = (n: number) => ((n * (n - 1)) / 2).toLocaleString("pt-BR");
    expect(exercicio(md, 7)).toContain(`**${pares(1000)}**. Com 2.000 fotos, são ${pares(2000)}`);
    expect(m.distancia(praia, { azul: 60, amarelo: 40 })).toBeNaN();
    expect(m.distanciaCerta(praia, { azul: 60, amarelo: 40 })).toBe(20);
  });
});

describe("React: o que guardar e o que calcular", () => {
  const md = ler("react-fichas-de-uma-festa");
  const js = blocos(md, "js");
  const regra = /export (function mudar[\s\S]*?\n})/.exec(blocos(md, "jsx")[1]!)![1]!;
  const mudar = new Function(`${regra};return mudar`)() as (f: number, a: string) => number;

  it("as fichas: o limite, a ação nova, o brinde e a lista", () => {
    expect([mudar(10, "mais"), mudar(0, "menos"), mudar(3, "mais"), mudar(3, "menos"), mudar(3, "x")]).toEqual([10, 0, 4, 2, 3]);
    expect(exercicio(md, 2)).toContain(`**R$ ${mudar(mudar(9, "mais"), "mais") * 4}**`);
    const comZerar = new Function(`${regra.replace("  return fichas;", `${js[0]}  return fichas;`)};return mudar`)();
    expect([comZerar(7, "zerar"), comZerar(7, "mais")]).toEqual([0, 8]);
    const brinde = new Function(`${js[1]};return totalComBrinde`)();
    expect(exercicio(md, 5)).toContain(`Com 4 fichas, R$ ${brinde(4)}. Com 5, também **R$ ${brinde(5)}**. Com 10, R$ ${brinde(10)}.`);
    const { comErro, certo } = new Function(`${js[2]}${js[3]};return { comErro, certo }`)();
    const lista = ["a"];
    expect(certo(lista, "b")).toEqual(["a", "b"]);
    expect(lista).toEqual(["a"]);
    expect(comErro(lista, "b")).toBe(lista);
  });

  it("a biblioteca: cada consulta devolve o que o texto diz", () => {
    const [cria, atrasados, tarde, porLeitor] = blocos(md, "sql") as [string, string, string, string];
    const db = new DatabaseSync(":memory:");
    db.exec(cria);
    const rodar = (sql: string) =>
      db
        .prepare(sql)
        .all()
        .map((l) => Object.values(l));
    expect(rodar(atrasados)).toEqual([["Ana", "O Barco", "2026-06-03"]]);
    expect(md).toContain("| Ana | O Barco | 2026-06-03 |");
    expect(rodar(atrasados.replace("2026-06-10", "2026-06-11")).map((l) => l[1])).toEqual(["O Barco", "O Trem"]);
    expect(rodar(atrasados.replace("IS NULL", "= NULL"))).toEqual([]);
    expect(rodar(tarde)).toEqual([["Beto", 15]]);
    expect(rodar(porLeitor)).toEqual([
      ["Ana", 2],
      ["Beto", 0],
      ["Cida", 1],
    ]);
    expect(rodar(porLeitor.replace("AND e.volta IS NULL", "WHERE e.volta IS NULL")).map((l) => l[0])).toEqual(["Ana", "Cida"]);
    db.close();
  });
});

describe("Prova prática: divisores e faixas", () => {
  const md = ler("prova-pratica-divisores-e-faixas");
  const m = new Function(`${blocos(md, "js").join("\n")};return { pares, primo, freteErrado, frete, somaDivisores, frase };`)();

  it("os azulejos: as formas, os primos e as voltas do laço", () => {
    const formas = m.pares(36).map((p: number[]) => p.join("×"));
    expect(md).toContain(`\`pares(36)\` dá ${formas.slice(0, -1).join(", ")} e ${formas.at(-1)}: **${m.frase(formas.length)}**`);
    expect(exercicio(md, 1)).toContain(`**${m.frase(m.pares(49).length)}**`);
    expect([1, 2, 9, 13, 51, 1_000_003].map(m.primo)).toEqual([false, true, false, true, false, true]);
    expect([Math.floor(Math.sqrt(1_000_003)), Math.floor(1_000_003 / 2)]).toEqual([1000, 500_001]);
    expect([m.somaDivisores(28), m.somaDivisores(36), m.pares(0), m.pares(2.5)]).toEqual([28, 55, [], []]);
    expect([m.frase(1), m.frase(0)]).toEqual(["1 forma", "0 formas"]);
  });

  it("o frete: a tabela dos sete testes, os buracos e o NaN", () => {
    const linhas = [...md.matchAll(/^\| ([−\d,]+|texto vazio) \| (\d+|`null`) \|$/gm)];
    expect(linhas).toHaveLength(7);
    for (const [, peso, dita] of linhas) {
      const kg = peso === "texto vazio" ? "" : Number(peso!.replace("−", "-").replace(",", "."));
      expect(m.frete(kg), peso).toBe(dita === "`null`" ? null : Number(dita));
    }
    expect([m.freteErrado(5.05), m.freteErrado(10.05)]).toEqual([undefined, undefined]);
    expect(m.frete(NaN)).toBeNull();
    const semTrava = new Function(`${/function frete\(kg\)[\s\S]*?\n}/.exec(md)![0].replace("!(kg > 0)", "kg <= 0")};return frete`)();
    expect(exercicio(md, 7)).toContain(`responderia ${semTrava(NaN)}`);
  });
});

describe("Dois financiamentos em JavaScript", () => {
  const md = ler("dois-financiamentos-em-javascript");
  const m = new Function(`${blocos(md, "js").join("\n")};return { Financiamento, Price, Sac, SoJuros, ComAviso, falta, iguais };`)();
  const reais = (x: number) => x.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const [price, sac] = [new m.Price(12_000, 0.01, 12), new m.Sac(12_000, 0.01, 12)];

  it("a tabela do exemplo", () => {
    const linha = (nome: string, a: number, b: number) => expect(md).toContain(`| ${nome} | ${reais(a)} | ${reais(b)} |`);
    linha("Primeira parcela", price.parcelas()[0], sac.parcelas()[0]);
    linha("Última parcela", price.parcelas()[11], sac.parcelas()[11]);
    linha("Total de juros", price.juros, sac.juros);
  });

  it("os exercícios", () => {
    expect(exercicio(md, 1)).toContain(`**${reais(sac.parcelas()[1])}**`);
    expect(exercicio(md, 2)).toContain(`No SAC, **${reais(m.falta(sac, 6))}**`);
    expect(exercicio(md, 2)).toContain(`Na Price, **${reais(m.falta(price, 6))}**`);
    const [p24, s24] = [new m.Price(12_000, 0.01, 24), new m.Sac(12_000, 0.01, 24)];
    expect(exercicio(md, 3)).toContain(`Price: **${reais(p24.juros)}**. SAC: **${reais(s24.juros)}**`);
    expect(exercicio(md, 3)).toContain(`era de ${reais(price.juros - sac.juros)}, passa para ${reais(p24.juros - s24.juros)}`);
    expect(exercicio(md, 4)).toContain(`**${reais((1.01 ** 12 - 1) * 100)}%**`);
    expect(exercicio(md, 5)).toContain(reais(new m.Price(12_000, 1, 12).parcelas()[0]));
    const [total, fixa] = [Math.round(price.total * 100), Math.round(price.parcelas()[0] * 100)];
    expect(exercicio(md, 6)).toContain(`é ${reais(total / 100)}, e 12 parcelas de ${reais(fixa / 100)} dão ${reais((fixa * 12) / 100)}`);
    expect(exercicio(md, 6)).toContain(`uma de **${reais((total - fixa * 11) / 100)}**`);
    expect(() => new m.Financiamento(12_000, 0.01, 12).total).toThrow("this.parcelas is not a function");
    expect(() => new m.ComAviso(12_000, 0.01, 12).total).toThrow("define as suas parcelas");
    const so = new m.SoJuros(12_000, 0.01, 12);
    expect([so.parcelas()[0], so.parcelas()[11]]).toEqual([120, 12_120]);
    expect(exercicio(md, 8)).toContain(`**${reais(so.juros)}**`);
    expect(sac.parcelas().filter((p: number) => p > 1080)).toEqual([1120, 1110, 1100, 1090]);
    expect(price.parcelas()[0]).toBeLessThan(1080);
    const [resto, umMes] = [m.falta(price, 12), new m.Price(12_000, 0.01, 1).parcelas()[0]];
    expect([resto === 0, umMes === 12_120]).toEqual([false, false]);
    expect([m.iguais(resto, 0), m.iguais(umMes, 12_120), m.iguais(1, 1.01)]).toEqual([true, true, false]);
    expect(exercicio(md, 10)).toContain(`algo como ${Math.abs(resto).toFixed(11).replace(".", ",")}, e não zero`);
    for (const Tipo of [m.Price, m.Sac]) {
      expect(new Tipo(1200, 0, 12).parcelas()).toEqual(Array(12).fill(100));
      expect(new Tipo(1200, 0.01, 1).parcelas()[0]).toBeCloseTo(1212, 8);
      expect(m.falta(new Tipo(12_000, 0.01, 12), 12)).toBeCloseTo(0, 6);
      expect(() => new Tipo(-1, 0.01, 12)).toThrow("Dados inválidos");
      expect(() => new Tipo(1200, 0.01, 1.5)).toThrow("Dados inválidos");
    }
  });
});

/* O C é compilado e rodado onde há gcc, como na CI. Rodou lá sem aviso em 01/01/2027:
   https://github.com/douglasabnovato/learntech-content/actions/runs/53093261891 . Desde então, um problema reprova. */
const TEM_GCC = spawnSync("gcc", ["--version"]).status === 0;

/** Compila e roda o programa. Devolve o problema, ou null se tudo saiu como esperado. */
function problemaNoC(programa: string, esperada: string): string | null {
  if (!TEM_GCC) return "não há gcc aqui";
  const pasta = fs.mkdtempSync(path.join(os.tmpdir(), "gabarito-c-"));
  const opcoes = { cwd: pasta, encoding: "utf8", timeout: 20_000 } as const;
  try {
    fs.writeFileSync(path.join(pasta, "p.c"), programa);
    const gcc = spawnSync("gcc", ["-Wall", "-Wextra", "-Werror", "-fsanitize=address", "-o", "p", "p.c"], opcoes);
    if (gcc.status !== 0 || gcc.stderr) return `não compilou: ${gcc.stderr || gcc.error}`;
    const saida = spawnSync(path.join(pasta, "p"), opcoes);
    if (saida.status !== 0) return `terminou com erro: ${saida.stderr || saida.error}`;
    return saida.stdout === esperada ? null : `saiu ${JSON.stringify(saida.stdout)}`;
  } finally {
    fs.rmSync(pasta, { recursive: true, force: true });
  }
}

describe("Imersão em C, sem professor", () => {
  const md = ler("imersao-em-c-sem-professor");
  const numero = (n: number, frase: RegExp) => frase.exec(exercicio(md, n))?.[1] ?? `sem o número do exercício ${n}`;
  /* O que o C tem de escrever, com os números que o texto promete no teste de mesa e nos exercícios 1, 4 e 9. */
  const esperada = [
    [
      /^\| total \|.* \*{0,2}(\d+)\*{0,2} \|$/m.exec(md)?.[1],
      numero(1, /\*\*(\d+)\.\*\*/),
      0,
      numero(4, /\*\*(\d+)\*\*: para/),
      numero(4, /passa a ser (\d+)\./),
    ].join(" "),
    numero(9, /dá \*\*(\d+)\*\*/),
    "oioioi",
    "[] 1",
    "",
  ].join("\n");

  it("os números dos exercícios são os que o C escreve", () => {
    expect(esperada).toBe("2 2 0 1 2\n8\noioioi\n[] 1\n");
  });
  const [contar, repetir, separa, uso, maior] = blocos(md, "c") as [string, string, string, string, string];

  it("as contas de bytes e a tabela do teste de mesa", () => {
    const bytes = (s: string, vezes: number) => s.length * vezes + 1;
    expect(md).toContain(`2 × 3 + 1 = **${bytes("oi", 3)}**`);
    expect(exercicio(md, 3)).toContain(`= **${bytes("programa", 4)}**`);
    expect(exercicio(md, 2)).toContain(`**${" oi  tu".split(" ").length}**`);
    const limite = 2 ** 32 - 1;
    expect(exercicio(md, 7)).toContain(`**${Math.floor((limite - 1) / 2).toLocaleString("pt-BR")}**`);
    let [dentro, total] = [0, 0];
    const passos = [..." oi  tu"].map((c) => {
      if (c === " ") dentro = 0;
      else if (!dentro) [dentro, total] = [1, total + 1];
      return [dentro, total];
    });
    expect(md).toContain(`| dentro | ${passos.map(([d]) => d).join(" | ")} |`);
    expect(md.replace(/\*\*/g, "")).toContain(`| total | ${passos.map(([, t]) => t).join(" | ")} |`);
  });

  it.runIf(TEM_GCC || process.env.CI)(
    "o C do texto compila sem aviso e devolve o que o texto diz",
    () => {
      const comSepara = contar.replace("contar_palavras", "contar_separando").replace("*s == ' '", "separa(*s)");
      const programa = `#include <stdint.h>
#include <stdio.h>
#include <stdlib.h>
${contar}${repetir}${separa}${comSepara}${maior}
int main(void)
{
    printf("%d %d %d %d %d\\n", contar_palavras(" oi  tu"), contar_palavras("a b "), contar_palavras(""), contar_palavras("oi\\ttu"), contar_separando("oi\\ttu"));
    printf("%d\\n", maior_palavra("eu programo em C"));
    ${uso}
    char *vazio = repetir("", 5);
    printf("[%s] %d\\n", vazio, repetir("oi", SIZE_MAX) == NULL);
    free(vazio);
    return (0);
}
`;
      const problema = problemaNoC(programa, esperada);
      expect(problema).toBeNull();
    },
    60_000,
  );
});

describe("Esperar sem travar", () => {
  const md = ler("esperar-sem-travar");
  const codigos = blocos(md, "js");
  const funcoes = codigos.filter((c) => !c.startsWith("console.log"));
  const nomes = [...funcoes.join("\n").matchAll(/^(?:async )?(?:function|const) (\w+)/gm)].map((n) => n[1]);
  const m = new Function(`${funcoes.join("\n")};return { ${nomes.join(", ")} };`)();
  const falha = () => Promise.reject(new Error("x"));

  beforeEach(() => void vi.useFakeTimers());
  afterEach(() => void vi.useRealTimers());

  /** Roda com o relógio de mentira. Devolve o resultado e quantos milissegundos passaram. */
  async function medir<T>(f: () => Promise<T>): Promise<[T, number]> {
    const inicio = Date.now();
    const fim = f().then((valor): [T, number] => [valor, Date.now() - inicio]);
    await vi.runAllTimersAsync();
    return fim;
  }

  it("em fila soma, e juntos vale o mais lento", async () => {
    expect(await medir(m.emFila)).toEqual([["horta", "clima"], 200]);
    expect(await medir(m.juntos)).toEqual([["horta", "clima"], 100]);
    expect(md).toContain("| em fila | **200** milissegundos |\n| juntos | **100** milissegundos |");
    const buscar = (ms: number) => m.esperar(ms, ms);
    expect(await medir(() => m.umaPorVez([100, 300, 200], buscar))).toEqual([[100, 300, 200], 600]);
    expect(await medir(() => m.todas([100, 300, 200], buscar))).toEqual([[100, 300, 200], 300]);
    expect(exercicio(md, 1)).toContain("a soma: **600**. Juntos, o mais lento: **300**");
    const cinco = [1, 2, 3, 4, 5];
    const cem = (id: number) => m.esperar(100, id);
    expect(await medir(() => m.umaPorVez(cinco, cem))).toEqual([cinco, 500]);
    expect(await medir(() => m.todas(cinco, cem))).toEqual([cinco, 100]);
    expect(await medir(() => m.comForEach(cinco, cem))).toEqual([[], 0]);
  });

  it("a falha de um, a dependência e a ordem das letras", async () => {
    const ok = (v: string) => () => Promise.resolve(v);
    expect(await m.pagina(ok("h"), falha)).toEqual({ horta: "h", clima: "indisponível" });
    expect(await m.pagina(ok("h"), ok("c"))).toEqual({ horta: "h", clima: "c" });
    expect((await m.pagina(falha, ok("c"))).erro).toContain("Não foi possível");
    await expect(Promise.all([ok("h")(), falha()])).rejects.toThrow("x");
    const clima = vi.fn(ok("sol"));
    expect(await m.hortaComClima(() => Promise.resolve({ cidade: "JF" }), clima)).toEqual({ cidade: "JF", clima: "sol" });
    expect(clima).toHaveBeenCalledWith("JF");
    expect(String(m.esperar(100, "horta"))).toBe("[object Promise]");
    const letras: string[] = [];
    new Function(
      "esperar",
      "console",
      codigos.find((c) => c.startsWith("console.log"))!,
    )(m.esperar, { log: (x: string) => letras.push(x) });
    await vi.runAllTimersAsync();
    expect(exercicio(md, 6)).toContain(`**${letras.join(", ")}**`);
  });

  it("a busca fora de ordem, com e sem falha", async () => {
    const buscar = (t: string) => m.esperar(t === "al" ? 60 : 10, t).then((v: string) => (v === "ruim" ? falha() : v));
    const [vistos, avisos]: string[][] = [[], []];
    const busca = m.criarBusca(buscar, (x: string) => vistos!.push(x));
    await medir(() => Promise.all([busca("al"), busca("alface")]));
    expect(vistos).toEqual(["alface"]);
    const segura = m.criarBuscaComAviso(
      buscar,
      (x: string) => vistos!.push(x),
      (x: string) => avisos!.push(x),
    );
    await medir(() => Promise.all([segura("al"), segura("ruim")]));
    await medir(() => Promise.all([segura("ruim"), segura("couve")]));
    expect([vistos, avisos]).toEqual([["alface", "couve"], ["A busca falhou. Tente de novo."]]);
  });

  it("o limite de tempo e as tentativas", async () => {
    const preso = expect(m.comLimite(new Promise(() => {}), 50)).rejects.toThrow("Demorou demais");
    await vi.runAllTimersAsync();
    await preso;
    expect((await medir(() => m.comLimite(m.esperar(10, "ok"), 50)))[0]).toBe("ok");
    expect(vi.getTimerCount()).toBe(0);
    const quaseSempre = vi.fn().mockRejectedValueOnce(new Error("1")).mockResolvedValue("ok");
    expect(await m.tentar(quaseSempre, 3)).toBe("ok");
    const nunca = vi.fn(falha);
    await expect(m.tentar(nunca, 3)).rejects.toThrow("x");
    expect([quaseSempre.mock.calls.length, nunca.mock.calls.length]).toEqual([2, 3]);
  });
});

describe("O prazo de um chamado", () => {
  const md = ler("o-prazo-de-um-chamado");
  const codigo = blocos(md, "js").join("\n");
  const devolve = "return { vencimento, semFeriado, minutosUteis, confere }";
  const m = new Function(`${codigo};${devolve};`)();
  const DIAS = ["domingo", "segunda", "terça", "quarta", "quinta", "sexta", "sábado"];
  /** "segunda, às 10h30", como o texto escreve. */
  const dito = (d: Date) => {
    const min = d.getUTCMinutes();
    return `${DIAS[d.getUTCDay()]}, às ${d.getUTCHours()}h${min ? String(min).padStart(2, "0") : ""}`;
  };
  const SEXTA = "2026-06-12T16:30Z";
  const vence = (...a: unknown[]) => dito(m.vencimento(...a));

  it("o exemplo e os prazos dos exercícios", () => {
    expect(md).toContain(`**${vence(SEXTA, 240)}**`);
    expect(m.vencimento(SEXTA, 240).toISOString()).toBe("2026-06-15T10:30:00.000Z");
    expect(exercicio(md, 2).toLowerCase()).toContain(`**${vence("2026-06-13T11:00Z", 60)}.**`);
    expect(vence("2026-06-15T08:00Z", 600)).toBe("segunda, às 18h");
    const comMenor = new Function(`${codigo.replace("minutos <= FECHA - agora", "minutos < FECHA - agora")};${devolve};`)();
    expect(exercicio(md, 3)).toContain(`o código responde ${dito(comMenor.vencimento("2026-06-15T08:00Z", 600))}`);
    expect(exercicio(md, 4)).toContain(`**${vence(SEXTA, 240, m.semFeriado)}**`);
    expect(exercicio(md, 5)).toContain(`**${dito(new Date(Date.parse(SEXTA) + 24 * 3_600_000))}**`);
    expect(exercicio(md, 5)).toContain(`**${vence(SEXTA, 24 * 60)}**`);
    expect(m.minutosUteis(SEXTA, "2026-06-12T17:30Z")).toBe(60);
    expect(exercicio(md, 6)).toContain(`**${vence("2026-06-15T14:00Z", 180)}**`);
    expect(exercicio(md, 8)).toContain(`**${vence("2026-06-12T16:30-03:00", 240)}**`);
  });

  it("o tempo gasto, e uma função conferindo a outra em 300 prazos", () => {
    const gasto = m.minutosUteis(SEXTA, "2026-06-15T09:00Z");
    expect(exercicio(md, 7)).toContain(`**${gasto} minutos**, ou ${String((gasto / 240) * 100).replace(".", ",")}%`);
    for (let i = 0; i < 300; i++) {
      const inicio = new Date(Date.UTC(2026, 5, 1 + (i % 14), (i * 7) % 24, (i * 13) % 60)).toISOString();
      const minutos = 1 + ((i * 37) % 1500);
      expect(m.confere(inicio, minutos), `${inicio} + ${minutos}`).toBe(true);
      const fim = m.vencimento(inicio, minutos);
      expect(fim.getUTCHours() * 60 + fim.getUTCMinutes()).toBeGreaterThan(8 * 60);
      expect(fim.getUTCHours() * 60 + fim.getUTCMinutes()).toBeLessThanOrEqual(18 * 60);
    }
  });

  it("dado ruim dá erro, e não um laço sem fim", () => {
    for (const [inicio, minutos] of [
      ["ontem", 60],
      [SEXTA, 0],
      [SEXTA, -5],
      [SEXTA, NaN],
      [SEXTA, Infinity],
    ])
      expect(() => m.vencimento(inicio, minutos)).toThrow("Dados inválidos");
  });
});

describe("Arquitetura e Organização de Computadores", () => {
  const md = ler("arquitetura-e-organizacao-de-computadores");
  const m = new Function(`${blocos(md, "js").join("\n")};return { tempoMedio, ganho, doisNiveis, ganhoComConversa };`)();
  const br = (x: number, casas = 2) => String(Number(x.toFixed(casas))).replace(".", ",");

  it("a espera pelos dados", () => {
    for (const [parte, conta] of [
      [0.95, "2 + 0,05 × 80"],
      [0.9, "2 + 0,10 × 80"],
    ] as const)
      expect(md).toContain(`| ${br(parte * 100)}% | ${conta} | **${br(m.tempoMedio(2, 80, parte))} ns** |`);
    expect(md).toContain(`**${Math.round((m.tempoMedio(2, 80, 0.9) / m.tempoMedio(2, 80, 0.95) - 1) * 100)}%** mais lenta`);
    expect(exercicio(md, 1)).toContain(`**${br(m.tempoMedio(2, 80, 0.99))} ns**`);
    expect(m.tempoMedio(2, 80, 0.99)).toBeLessThan(m.tempoMedio(2, 80, 0.95) / 2);
    expect(exercicio(md, 2)).toContain("**97,5%**");
    expect(m.tempoMedio(2, 80, 0.975)).toBeCloseTo(4, 9);
    expect(exercicio(md, 3)).toContain(`**${br(m.doisNiveis)} ns**`);
    for (const parte of [0.75, 0.95]) expect(exercicio(md, 4)).toContain(`**${br(m.tempoMedio(5, 200, parte))} ms**`);
    expect(exercicio(md, 5)).toContain(`**${br(m.tempoMedio(4, 80, 0.97))} ns**`);
  });

  it("mais núcleos: o ganho, o teto, o rendimento e o custo de combinar", () => {
    for (const n of [4, 16]) expect(md).toContain(`| ${n} | **${br(m.ganho(0.8, n))}** vezes |`);
    expect(md).toContain(`perto de **${br(m.ganho(0.8, Infinity))}** vezes`);
    expect([br(m.ganho(0.8, Infinity)), br(m.ganho(0.9, Infinity))]).toEqual(["5", "10"]);
    expect(exercicio(md, 6)).toContain(`**${br(m.ganho(0.5, 4))}** vez. O teto é 1 ÷ 0,5 = **${br(m.ganho(0.5, Infinity))}**`);
    for (const n of [4, 16]) expect(exercicio(md, 7)).toContain(`**${br((m.ganho(0.8, n) / n) * 100)}%**`);
    expect(m.ganho(0.8, 36)).toBeCloseTo(4.5, 9);
    expect(exercicio(md, 8)).toContain("**36** núcleos");
    expect(m.ganho(0.8, 1e6)).toBeLessThan(5);
    const com = (n: number) => m.ganhoComConversa(0.8, n, 0.01);
    expect(exercicio(md, 9)).toContain(`Com 4 núcleos, ${br(com(4))} vezes; com 8, **${br(com(8))}**; com 16, ${br(com(16))}`);
    const melhor = Array.from({ length: 64 }, (_, i) => i + 1).reduce((a, b) => (com(b) > com(a) ? b : a));
    expect(exercicio(md, 9)).toContain(`o melhor é ${melhor}.`);
  });

  it("os segundos do último exercício", () => {
    const leva = (fixa: number, nucleos: number) => br(60 * (fixa + 0.8 / nucleos));
    const ex = exercicio(md, 10);
    expect(ex).toContain(`= ${leva(0.2, 16)} segundos`);
    expect(ex).toContain(`**${leva(0.2, 32)}**`);
    expect(ex).toContain(`**${leva(0.1, 16)}**`);
    expect(ex).toContain(`4 núcleos dá ${leva(0.2, 4)} segundos, e cortar a parte fixa dá ${leva(0.1, 1)}`);
  });
});

describe("Arquitetura Limpa", () => {
  const md = ler("arquitetura-limpa");
  const nomes = "multa, criarDevolver, emprestimosNaMemoria, devolver, criarDevolverUmaVez, comRecibo, doBanco";
  const m = new Function(`${blocos(md, "js").join("\n")};return { ${nomes} };`)();
  const PRAZO = Date.UTC(2026, 5, 1);
  const pecas = (dia: number) => ({
    emprestimos: m.emprestimosNaMemoria([{ id: 1, prazo: PRAZO }]),
    hoje: () => Date.UTC(2026, 5, dia, 10),
  });

  it("a multa: o prazo, o teto e a virada", () => {
    expect([-2, 0, 1, 39, 40, 41, 100].map((d) => m.multa(d))).toEqual([0, 0, 50, 1950, 2000, 2000, 2000]);
    expect(exercicio(md, 1)).toContain("**40 dias**");
    expect(exercicio(md, 4)).toContain(`\`multa(4, 75, 3000)\` dá **${m.multa(4, 75, 3000)}**`);
  });

  it("devolver: o exemplo, o dia do prazo e o que não existe", async () => {
    expect(md).toContain(`responde \`{ multa: ${(await m.devolver(1)).multa} }\``);
    expect(await m.criarDevolver(pecas(1))(1)).toEqual({ multa: 0 });
    expect(await m.criarDevolver(pecas(2))(1)).toEqual({ multa: 50 });
    expect(await m.criarDevolver(pecas(2))(9)).toEqual({ erro: "não encontrado" });
  });

  it("o clique repetido cobra de novo, e a correção não", async () => {
    let dia = 4;
    const comRelogio = () => ({ ...pecas(4), hoje: () => Date.UTC(2026, 5, dia) });
    const [antes, depois] = [m.criarDevolver(comRelogio()), m.criarDevolverUmaVez(comRelogio())];
    expect([await antes(1), await depois(1)]).toEqual([{ multa: 150 }, { multa: 150 }]);
    dia = 6;
    expect([await antes(1), await depois(1)]).toEqual([{ multa: 250 }, { multa: 150 }]);
    expect(await depois(9)).toEqual({ erro: "não encontrado" });
  });

  it("o recibo por fora, e o prazo que vem como texto", async () => {
    const enviados: unknown[] = [];
    const enviar = async (...a: unknown[]) => void enviados.push(a);
    const falhar = () => Promise.reject(new Error("sem rede"));
    expect(await m.comRecibo(m.criarDevolver(pecas(4)), enviar)(1)).toEqual({ multa: 150, recibo: true });
    expect(await m.comRecibo(m.criarDevolver(pecas(4)), falhar)(1)).toEqual({ multa: 150, recibo: false });
    expect(await m.comRecibo(m.criarDevolver(pecas(1)), enviar)(1)).toEqual({ multa: 0 });
    expect(await m.comRecibo(m.criarDevolver(pecas(4)), enviar)(9)).toEqual({ erro: "não encontrado" });
    expect(enviados).toEqual([[1, 150]]);
    const linha = { id: 1, prazo: "2026-06-01" };
    const comLinha = (e: unknown) => m.criarDevolver({ ...pecas(4), emprestimos: m.emprestimosNaMemoria([e]) })(1);
    expect(await comLinha(linha)).toEqual({ multa: NaN });
    expect(await comLinha(m.doBanco(linha))).toEqual({ multa: 150 });
    expect(m.doBanco(undefined)).toBeUndefined();
  });
});

describe("Código Limpo", () => {
  const md = ler("codigo-limpo");
  const nomes = "calc, totalDoPedido, totalCorrigido, podeTrocar, noFormatoAntigo, combinam";
  const m = new Function(`${blocos(md, "js").join("\n")};return { ${nomes} };`)();
  const itens = (centavos: number, quantidade = 1) => [{ centavos, quantidade }];
  const mil = (n: number) => String(n).replace(/\B(?=(\d{3})+$)/g, ".");

  it("os totais dos exercícios", () => {
    const socio = { socio: true };
    expect(exercicio(md, 1)).toContain(`= **${mil(m.totalDoPedido(itens(3000, 2)))}** centavos`);
    expect(exercicio(md, 1)).toContain(`= **${mil(m.totalDoPedido(itens(3000, 2), socio))}**`);
    expect(exercicio(md, 2)).toContain(`**${mil(m.totalDoPedido([]))}**`);
    expect([m.calc([], false), m.totalCorrigido([]), m.totalCorrigido(itens(0))]).toEqual([1500, 0, 0]);
    expect(m.totalCorrigido(itens(3000, 2), socio)).toBe(6900);
    expect(exercicio(md, 3)).toContain(`o total dá ${mil(m.totalDoPedido(itens(20_000)))}`);
    expect(exercicio(md, 3)).toContain(`dá ${mil(m.totalDoPedido(itens(20_001)))}.`);
    expect(exercicio(md, 4)).toContain(`devolve ${String(m.calc([{ p: 1005, q: 1 }], true)).replace(".", ",")}`);
    expect(exercicio(md, 4)).toContain(`**${mil(m.totalDoPedido(itens(1005), socio))}**`);
    expect(exercicio(md, 5)).toContain(`o total é **${mil(m.totalDoPedido(itens(22_000), socio))}**`);
    expect(exercicio(md, 5)).toContain(`seriam ${mil(m.totalDoPedido(itens(22_000), socio) - 1500)}`);
    expect(m.totalDoPedido(itens(3000, 2), true), "o true solto é ignorado").toBe(7500);
    expect([7, 8].map(m.podeTrocar)).toEqual([true, false]);
  });

  it("a versão antiga e a nova combinam em 400 pedidos, com os casos estranhos", () => {
    for (let i = 0; i < 400; i++) {
      const pedido = Array.from({ length: i % 4 }, (_, k) => ({
        centavos: (i * 977 + k * 3571) % 15_000,
        quantidade: ((i + k) % 5) - 1,
      }));
      for (const socio of [true, false]) expect(m.combinam(pedido, socio), JSON.stringify(pedido)).toBe(true);
    }
  });
});

describe("Plano de aula de programação", () => {
  const md = ler("plano-de-aula-de-programacao");
  const m = new Function(`${blocos(md, "js").join("\n")};return { PARTES, relogio, horarios };`)() as {
    PARTES: [string, number][];
    relogio: (minutos: number) => string;
    horarios: (partes: [string, number][], inicio: number) => string[];
  };
  const soma = (n: number[]) => n.reduce((a, b) => a + b, 0);
  const porCento = (parte: number, todo: number) => `${Math.round((parte / todo) * 100)}%`;

  it("a tabela, o código e os horários contam a mesma aula", () => {
    const tabela = [...md.matchAll(/^\| ([^|]+) \| (\d+) \|/gm)].map(([, nome, min]) => [nome, Number(min)]);
    expect(tabela).toEqual(m.PARTES);
    const minutos = m.PARTES.map(([, min]) => min);
    expect(md).toContain(
      `São ${soma(minutos)} minutos, com ${minutos[2]! + minutos[3]!} de mão na massa: **${porCento(minutos[2]! + minutos[3]!, soma(minutos))}**`,
    );
    const quadro = m.horarios(m.PARTES, 19 * 60);
    expect(quadro).toEqual(["19h00 Ligar ao projeto", "19h10 Conceito", "19h25 Fazer junto", "19h50 Fazer sozinho", "20h20 Conferir"]);
    expect(md).toContain(`começa às **${quadro[3]!.split(" ")[0]}**, e a conferência, às **${quadro[4]!.split(" ")[0]}**`);
  });

  it("as contas dos exercícios", () => {
    expect(5 + 9 + 4).toBe(18);
    expect(exercicio(md, 2)).toContain(`4 de 18 são **${porCento(4, 18)}**`);
    const curta = /Uma saída: (\d+), (\d+), (\d+), (\d+) e (\d+)\./.exec(exercicio(md, 3))!.slice(1).map(Number);
    expect(soma(curta)).toBe(50);
    expect(exercicio(md, 3)).toContain(
      `São ${curta[2]! + curta[3]!} minutos de mão na massa em 50, ou **${porCento(curta[2]! + curta[3]!, 50)}**`,
    );
    const atraso = /(\d+) \+ (\d+) \+ (\d+) \+ (\d+) \+ (\d+) = \*\*(\d+)\*\*/.exec(exercicio(md, 4))!.slice(1).map(Number);
    const total = atraso.pop();
    expect([soma(atraso), total]).toEqual([70, 70]);
    const nova = m.horarios(
      m.PARTES.map(([nome], i) => [nome, atraso[i]!]),
      19 * 60 + 20,
    );
    expect(exercicio(md, 4)).toContain(`das **${nova[3]!.split(" ")[0]}** às ${nova[4]!.split(" ")[0]}`);
    const digita = (troca: number) =>
      [0, 1].map((quem) => Array.from({ length: 30 }, (_, i) => Math.floor(i / troca) % 2).filter((v) => v === quem).length);
    expect([digita(10), digita(15), digita(5)]).toEqual([
      [20, 10],
      [15, 15],
      [15, 15],
    ]);
    expect(exercicio(md, 6)).toContain("**20** minutos, e a outra, **10**");
    expect(exercicio(md, 7)).toContain(`12 de 18, ou **${porCento(12, 18)}**`);
    expect(Math.min(16 / 18, 17 / 18)).toBeGreaterThan(0.88);
  });
});

describe("Um programa longo para mudar de carreira", () => {
  const md = ler("programa-longo-para-mudar-de-carreira");
  type Troca = (t: string) => string;
  const codigo = blocos(md, "js").join("\n");
  const montar = (fonte: string) =>
    new Function(`${fonte};return { irSimples, voltarSimples, ir, voltar, testarVolta };`)() as {
      irSimples: Troca;
      voltarSimples: Troca;
      ir: Troca;
      voltar: Troca;
      testarVolta: (vezes: number) => string;
    };
  const m = montar(codigo);

  it("a versão simples perde o número, e a com aviso volta sempre", () => {
    expect([m.irSimples("casa"), m.voltarSimples("c4s4")]).toEqual(["c4s4", "casa"]);
    expect([m.irSimples("sala 4"), m.voltarSimples("s4l4 4")]).toEqual(["s4l4 4", "sala a"]);
    expect([m.ir("sala 4"), m.ir("~1")]).toEqual(["s~1l~1 4", "~01"]);
    expect([m.voltar("s~1l~1 4"), m.voltar("~01")]).toEqual(["sala 4", "~1"]);
    expect(md).toContain('vira `"s~1l~1 4"` e volta certo. E `"~1"` vira `"~01"`');
    expect(m.testarVolta(1000)).toBe("todos voltaram");
    const semProteger = codigo.replace("/[ae~]/g", "/[ae]/g");
    expect(semProteger).not.toBe(codigo);
    expect(montar(semProteger).testarVolta(1000)).toMatch(/^falhou com/);
  });

  it("os exercícios do código", () => {
    expect(exercicio(md, 2)).toContain(`"${m.irSimples("dia 3")}"\` e volta como **"${m.voltarSimples(m.irSimples("dia 3"))}"**`);
    expect(exercicio(md, 3)).toContain(`**\`"${m.ir("~a")}"\`.**`);
    expect(m.voltar(m.ir("~a"))).toBe("~a");
    const sequencia = "a".replaceAll("a", "~1").replaceAll("e", "~2").replaceAll("~", "~0");
    expect(exercicio(md, 4)).toContain(`**\`"${sequencia}"\`**. Na volta, sai \`"${m.voltar(sequencia)}"\``);
    for (const t of ["a", "~a~1e", "e~0"]) expect(t.replaceAll("~", "~0").replaceAll("a", "~1").replaceAll("e", "~2")).toBe(m.ir(t));
    expect(exercicio(md, 5)).toContain(`**\`"${m.voltar("~3")}"\`**`);
    expect(exercicio(md, 5)).toContain(`vira \`"${m.ir("~3")}"\``);
  });

  it("as contas de horas, datas e famílias", () => {
    const [, horas, semanas, ritmo, tem, falta, total] =
      /(\d+) horas em (\d+) semanas são (\d+) por semana\. Se você tem (\d+), faltam (\d+) por semana, e \*\*(\d+)\*\*/
        .exec(md)!
        .map(Number);
    expect([ritmo, falta, total]).toEqual([horas! / semanas!, ritmo! - tem!, (ritmo! - tem!) * semanas!]);
    const junho = [...md.matchAll(/^\| (\d+) de junho \|/gm)].map((x) => Number(x[1]));
    expect([junho.length, junho.at(-1)! - junho[0]!]).toEqual([4, 20]);
    expect(md).toContain("quatro aberturas em 20 dias");
    expect(exercicio(md, 1)).toContain(`São ${240 / 24} horas por semana`);
    expect(exercicio(md, 1)).toContain(`**${240 / 5}** semanas`);
    expect(exercicio(md, 10)).toContain(`**${String((90 - 60) / 80).replace(".", ",")} por dia**`);
  });
});

describe("Um catálogo em JSON", () => {
  const md = ler("catalogo-em-json");
  type Livro = { id: number; titulo?: string; autores: string[]; precoCentavos: unknown; promocaoCentavos?: unknown; categoria: string };
  const livros = JSON.parse(blocos(md, "json")[0]!) as Livro[];
  const m = new Function(`${blocos(md, "js").join("\n")};return { validar, reais, desconto, porCategoria, total };`)() as {
    validar: (l: Livro[]) => string[];
    reais: (c: number) => string;
    desconto: (l: Livro) => number;
    porCategoria: (l: Livro[]) => Record<string, string[]>;
    total: (i: { livro: Livro; quantos: number }[]) => number;
  };
  const [um, dois] = livros as [Livro, Livro];
  const reais = (c: number) => m.reais(c).replace(/\s/g, " ");

  it("o catálogo do texto passa, e o preço e o desconto são os que ele diz", () => {
    expect(m.validar(livros)).toEqual([]);
    expect(md).toContain(`o preço é **${reais(4500)}**, com **${m.desconto(um)}%** de desconto`);
    expect(m.desconto(dois)).toBe(0);
    expect(m.porCategoria(livros)).toEqual({ Aventura: ["O Barco de Papel"], Emoções: ["A Lua na Janela"] });
  });

  it("cada erro dos exercícios é achado", () => {
    expect(m.validar([{ ...um, promocaoCentavos: 5000 }])).toEqual(["id 1 com promoção inválida"]);
    const { promocaoCentavos: _fora, ...semCampo } = um;
    expect(m.validar([semCampo])).toEqual(["id 1 com promoção inválida"]);
    expect(m.validar([{ ...um, precoCentavos: "5000" }])).toEqual(["id 1 com preço inválido"]);
    expect(m.validar([{ ...um, autores: [] }])).toEqual(["id 1 sem autor"]);
    expect(
      m.validar([
        { ...um, id: 7 },
        { ...dois, id: 7, titulo: " " },
      ]),
    ).toEqual(["id 7 repetido", "id 7 sem título"]);
    expect(() => JSON.parse(blocos(md, "json")[0]!.replace(/\}\s*\]/, "},]"))).toThrow(SyntaxError);
    expect(Object.keys(m.porCategoria([um, { ...um, id: 3, categoria: "aventura" }]))).toEqual(["Aventura", "aventura"]);
  });

  it("as contas dos exercícios", () => {
    expect(exercicio(md, 1)).toContain(`Dá **${19.9 * 3}**`);
    expect(exercicio(md, 1)).toContain(`dá **${1990 * 3}**, que são ${reais(1990 * 3)}`);
    expect(exercicio(md, 2)).toContain(`**${m.desconto({ ...um, precoCentavos: 2990, promocaoCentavos: 1990 })}%**`);
    expect(exercicio(md, 5)).toContain(`**"${"5000" + "6000"}"**`);
    const barato = { ...um, precoCentavos: 10000, promocaoCentavos: 9990 };
    expect(m.validar([barato])).toEqual([]);
    expect(exercicio(md, 6)).toContain(`**${m.desconto(barato)}%**`);
    const soma = m.total([
      { livro: um, quantos: 2 },
      { livro: dois, quantos: 1 },
    ]);
    expect(exercicio(md, 9)).toContain(`= **${soma}**, ou ${reais(soma)}`);
  });
});

describe("HTML pelo significado", () => {
  const md = ler("html-pelo-significado");
  const trechos = blocos(md, "html");
  const VAZIAS = new Set(["meta", "img", "input", "br"]);

  it("toda etiqueta que abre fecha, na ordem, em todos os trechos", () => {
    expect(trechos).toHaveLength(4);
    for (const html of trechos) {
      const abertas: string[] = [];
      for (const [, fecha, nome] of html.matchAll(/<(\/?)([a-z][a-z0-9]*)\b[^>]*>/g)) {
        if (fecha) expect(abertas.pop()).toBe(nome);
        else if (!VAZIAS.has(nome!)) abertas.push(nome!);
      }
      expect(abertas).toEqual([]);
    }
  });

  it("os nomes ligam nos campos, e os títulos não pulam nível", () => {
    for (const html of trechos) {
      const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((x) => x[1]));
      for (const [, alvo] of html.matchAll(/\s(?:for|aria-labelledby)="([^"]+)"/g)) expect(ids).toContain(alvo);
      for (const [campo] of html.matchAll(/<(?:input|textarea)\b[^>]*>/g))
        expect(html).toContain(`for="${/\sid="([^"]+)"/.exec(campo)![1]}"`);
    }
    const niveis = [...trechos[0]!.matchAll(/<h([1-6])\b/g)].map((x) => Number(x[1]));
    expect(niveis).toEqual([1, 2, 2]);
    expect(trechos[0]).toMatch(/<img [^>]*alt="[^"]+" width="\d+" height="\d+">/);
  });

  it("a página de exemplo usa as etiquetas que a tabela ensina", () => {
    for (const t of ["main", "nav", "section", "h1", "h2", "ol", "ul", "a", "button", "figure", "figcaption"])
      expect(trechos[0]).toMatch(new RegExp(`<${t}\\b`));
    expect(trechos[0]).not.toMatch(/<(div|b|br)\b/);
  });
});

describe("Achei um arquivo .log estranho", () => {
  const md = ler("arquivo-de-log-estranho");
  const linhas = blocos(md, "text")[1]!.trim().split("\n");

  it("as contagens que os comandos do texto prometem", () => {
    expect(linhas).toHaveLength(9);
    expect(md).toContain(`linhas suspeitas: **${linhas.filter((l) => /error|fail/i.test(l)).length}**`);
    const erros = linhas.filter((l) => /\bERROR\b/.test(l));
    expect(md).toContain(`Agora são **${erros.length}**`);
    const por = (p: string) => erros.filter((l) => l.split(" ")[2] === p).length;
    expect(exercicio(md, 3)).toContain(`**${por("pedido=381")}** do \`pedido=381\` e **${por("pedido=390")}** do \`pedido=390\``);
    expect(linhas.filter((l) => l.includes("pedido=390"))).toHaveLength(3);
    expect(linhas.filter((l) => l.includes("aprovado")).map((l) => l.split(" ")[2])).toEqual(["pedido=381"]);
  });

  it("os tempos e o tamanho", () => {
    const hora = (l: string) =>
      l
        .slice(0, 8)
        .split(":")
        .reduce((a, b) => a * 60 + Number(b), 0);
    const duracao = (p: string) => {
      const t = linhas.filter((l) => l.includes(p)).map(hora);
      return t.at(-1)! - t[0]!;
    };
    expect(exercicio(md, 4)).toContain(`**${duracao("pedido=390")} segundos**`);
    expect(duracao("pedido=381")).toBe(5);
    expect(exercicio(md, 6)).toContain(`= **${(2 * 24 * 30).toLocaleString("pt-BR")} MB**`);
  });

  it("registrar só escreve o que está na lista, e não olha a mensagem", () => {
    const registrar = new Function(`${blocos(md, "js").join("\n")};return registrar;`)() as (
      n: string,
      m: string,
      d?: object,
      a?: Date,
    ) => string;
    const linha = registrar("ERROR", "falhou", { pedido: 390, senha: "x", usuario: { senha: "y" } }, new Date(0));
    expect(linha).toBe('{"quando":"1970-01-01T00:00:00.000Z","nivel":"ERROR","mensagem":"falhou","dados":{"pedido":390}}');
    expect(exercicio(md, 8)).toContain('"dados":{"pedido":390}');
    expect(registrar("INFO", "senha=x")).toContain("senha=x");
    expect(registrar("INFO", "duas\nlinhas")).not.toContain("\n");
  });
});

describe("App móvel: seis ideias", () => {
  const md = ler("app-movel-seis-ideias");
  const codigo = blocos(md, "js");
  const cofre = codigo.find((b) => b.includes("createCipheriv"))!;
  const importe = /^import \{ (.+) \} from 'node:crypto';\n/;
  const nomes = importe.exec(cofre)![1]!.split(", ");
  const { fechar, abrir } = new Function(
    "cripto",
    "console",
    `const { ${nomes.join(", ")} } = cripto;${cofre.replace(importe, "")};return { fechar, abrir };`,
  )(cripto, { log: () => undefined }) as { fechar: (t: string, c: Buffer) => string; abrir: (p: string, c: Buffer) => string };
  const chave = cripto.randomBytes(32);

  it("fecha, abre, não repete o pacote e denuncia a alteração", () => {
    const pacote = fechar("olá, sarau", chave);
    expect(abrir(pacote, chave)).toBe("olá, sarau");
    expect(fechar("olá, sarau", chave)).not.toBe(pacote);
    const [iv, marca, dados] = pacote.split(".") as [string, string, string];
    const outra = (s: string) => (s[0] === "A" ? "B" : "A") + s.slice(1);
    for (const p of [
      [outra(iv), marca, dados],
      [iv, outra(marca), dados],
      [iv, marca, outra(dados)],
    ])
      expect(() => abrir(p.join("."), chave)).toThrow();
    expect(() => abrir(pacote, cripto.randomBytes(32))).toThrow();
  });

  it("o Base64 do exercício 1 se abre sem chave", () => {
    const aberto = new Function("Buffer", `${blocos(exercicio(md, 1), "js")[0]};return aberto;`)(Buffer) as string;
    expect(exercicio(md, 1)).toContain(`**"${aberto}"**`);
  });

  it("o redutor cria outro objeto", () => {
    const contador = new Function(`${codigo.find((b) => b.includes("function contador"))};return contador;`)() as (
      e: { total: number } | undefined,
      a: object,
    ) => { total: number };
    const antes = { total: 5 };
    const depois = contador(antes, { type: "somar", valor: 3 });
    expect(exercicio(md, 6)).toContain(`total **${depois.total}**. O antigo continua com **${antes.total}**`);
    expect(depois).not.toBe(antes);
    expect(contador(antes, { type: "outra" })).toBe(antes);
    expect(contador(undefined, { type: "outra" })).toEqual({ total: 0 });
  });

  it("as contas do cronômetro e da foto", () => {
    expect(exercicio(md, 9)).toContain(`**${3 * 10}**`);
    const [grande, pequena] = [4000 * 3000, 400 * 300];
    expect(exercicio(md, 10)).toContain(`**${grande / pequena} vezes**`);
    expect(exercicio(md, 10)).toContain(`**${(grande * 4) / 1e6} MB**, e a pequena, ${String((pequena * 4) / 1e6).replace(".", ",")} MB`);
  });
});

describe("Automação de marketing para quem programa", () => {
  const md = ler("automacao-de-marketing");
  type Inscricao = { aula: number; enviadas: string[]; veio?: boolean; cancelou?: boolean; saiuDaLista?: boolean };
  type Linha = { codigo: string; nome: string; permitiu: string; permitiuEm?: string };
  const m = new Function(`${blocos(md, "js").join("\n")};return { proximaMensagem, importar, aula };`)() as {
    proximaMensagem: (p: Inscricao, agora: number) => string | null;
    importar: (
      base: Map<string, object>,
      linhas: Linha[],
      hoje: string,
    ) => { lidas: number; novas: number; atualizadas: number; recusadas: { linha: number; motivo: string }[] };
    aula: string;
  };
  /** De hora em hora, envia e anota; devolve [hora, mensagem]. */
  const rodar = (p: Inscricao, de: number, ate: number, parado: (h: number) => boolean = () => false) => {
    const saidas: [number, string][] = [];
    for (let h = de; h <= ate; h++) {
      if (parado(h)) continue;
      if (h === 102) p.veio ??= true;
      const nome = m.proximaMensagem(p, h);
      if (nome) {
        p.enviadas.push(nome);
        saidas.push([h, nome]);
      }
    }
    return saidas;
  };

  it("a jornada do texto, hora a hora", () => {
    const tabela = [...md.matchAll(/^\| (\d+) \| [^|]+ \| ([^|]+) \|$/gm)].map((x): [number, string] => [Number(x[1]), x[2]!]);
    expect(tabela).toHaveLength(5);
    expect(rodar({ aula: 100, enviadas: [] }, 10, 120)).toEqual(tabela.filter(([, nome]) => nome !== "nenhuma"));
    expect(rodar({ aula: 100, enviadas: [], veio: false }, 101, 120)).toEqual([[101, "outra data"]]);
  });

  it("cancelou, saiu da lista, inscrição tardia e servidor parado", () => {
    expect(m.proximaMensagem({ aula: 100, enviadas: ["confirmação"], cancelou: true }, 76)).toBeNull();
    expect(m.proximaMensagem({ aula: 100, enviadas: [], saiuDaLista: true }, 10)).toBeNull();
    expect(rodar({ aula: 100, enviadas: [] }, 98, 99)).toEqual([
      [98, "confirmação"],
      [99, "lembrete"],
    ]);
    expect(rodar({ aula: 100, enviadas: [] }, 10, 99, (h) => h >= 74 && h <= 79)).toEqual([
      [10, "confirmação"],
      [80, "lembrete"],
    ]);
    expect(exercicio(md, 6)).toContain("**Recebe na hora 80**");
    expect(exercicio(md, 5)).toContain(`\`${m.aula}\``);
  });

  it("a importação fecha a conta e não traz de volta quem saiu", () => {
    const linhas = [...exercicio(md, 7).matchAll(/^\|([^|]*)\|([^|]+)\| (sim|não) \|$/gm)].map((x) => ({
      codigo: x[1]!,
      nome: x[2]!,
      permitiu: x[3]!,
    }));
    const base = new Map<string, object>([["A2", { nome: "Beto", saiuDaLista: true }]]);
    const c = m.importar(base, linhas, "2027-01-01");
    expect(exercicio(md, 7)).toContain(
      `Lidas **${c.lidas}**, novas **${c.novas}** (A1 e A4), atualizadas **${c.atualizadas}** (A2 e a segunda linha do A1), recusadas **${c.recusadas.length}**`,
    );
    expect(c.novas + c.atualizadas + c.recusadas.length).toBe(c.lidas);
    expect(c.recusadas).toEqual([
      { linha: 3, motivo: "não permitiu" },
      { linha: 4, motivo: "sem código" },
    ]);
    /* Sem data na planilha nem na base, o campo fica vazio: o dia da importação não é o dia do aceite. */
    expect(base.get("A2")).toEqual({ nome: "Beto", saiuDaLista: true, importadoEm: "2027-01-01" });
    expect(base.get("A1")).toEqual({ nome: "Ana Reis", importadoEm: "2027-01-01" });
    m.importar(base, [{ codigo: "A1", nome: "Ana", permitiu: "não" }], "2027-01-02");
    expect(base.get("A1")).toEqual({ nome: "Ana Reis", importadoEm: "2027-01-01" });
    /* Entre a data da base e a da planilha, fica a mais nova; sem data na planilha, fica a da base. */
    const sim = { codigo: "A1", nome: "Ana", permitiu: "sim" };
    const passos: [string | undefined, string][] = [
      ["2026-11-20", "2026-11-20"],
      ["2027-01-15", "2027-01-15"],
      ["2025-03-10", "2027-01-15"],
      [undefined, "2027-01-15"],
    ];
    for (const [permitiuEm, fica] of passos) {
      m.importar(base, [{ ...sim, permitiuEm }], "2027-02-01");
      expect(base.get("A1")).toEqual({ nome: "Ana", permitiuEm: fica, importadoEm: "2027-01-01" });
    }
    /* O dia da primeira importação não muda, e uma data que não serve recusa a linha e não mexe na base. */
    const formato = "data fora do formato 2027-01-31";
    const casos: [string | undefined, string | null, string][] = [
      ["2027-01-15", null, "2027-01-15"],
      ["", null, "2027-01-15"],
      ["   ", null, "2027-01-15"],
      ["31/12/2020", formato, "2027-01-15"],
      ["2027-1-5", formato, "2027-01-15"],
      ["sim", formato, "2027-01-15"],
      ["2027-02-30", formato, "2027-01-15"],
      ["2027-13-01", formato, "2027-01-15"],
      ["2027-01-15T09:00", formato, "2027-01-15"],
      ["2027-02-02", "data no futuro", "2027-01-15"],
      ["2072-01-15", "data no futuro", "2027-01-15"],
      [" 2027-01-20 ", null, "2027-01-20"],
      ["2027-02-01", null, "2027-02-01"],
    ];
    for (const [permitiuEm, motivo, fica] of casos) {
      const r = m.importar(base, [{ ...sim, permitiuEm }], "2027-02-01");
      expect([permitiuEm, r.recusadas]).toEqual([permitiuEm, motivo ? [{ linha: 1, motivo }] : []]);
      expect(r.atualizadas).toBe(motivo ? 0 : 1);
      expect([permitiuEm, base.get("A1")]).toEqual([permitiuEm, { nome: "Ana", permitiuEm: fica, importadoEm: "2027-01-01" }]);
    }
    /* As duas vazias: o aceite fica sem data. E uma data ruim não cria contato novo. */
    m.importar(base, [{ codigo: "A5", nome: "Gil", permitiu: "sim", permitiuEm: "" }], "2027-01-05");
    m.importar(base, [{ codigo: "A5", nome: "Gil", permitiu: "sim" }], "2027-02-01");
    expect(base.get("A5")).toEqual({ nome: "Gil", importadoEm: "2027-01-05" });
    m.importar(base, [{ codigo: "A6", nome: "Lia", permitiu: "sim", permitiuEm: "31/12/2020" }], "2027-02-01");
    expect(base.has("A6")).toBe(false);
    /* Quem saiu continua fora, mesmo com um aceite novo na planilha. */
    m.importar(base, [{ codigo: "A2", nome: "Beto", permitiu: "sim", permitiuEm: "2027-01-20" }], "2027-02-01");
    expect(m.proximaMensagem({ aula: 100, enviadas: [], ...base.get("A2") }, 10)).toBeNull();
    expect(exercicio(md, 8)).toContain(`dá ${310 + 150 + 30}, e **${500 - 310 - 150 - 30}** linhas`);
    expect(exercicio(md, 10)).toContain(`**${(30 / 40) * 100}%** contra **${(24 / 40) * 100}%**`);
  });
});

describe("IA como mentora de projetos", () => {
  const md = ler("ia-como-mentora-de-projetos");

  it("a semana de 28 horas em 20", () => {
    const linhas = [...md.matchAll(/^\| [^|*]+ \| (\d+) h \| (\d+) h \|$/gm)].map((x) => [Number(x[1]), Number(x[2])] as const);
    expect(linhas).toHaveLength(3);
    const [antes, depois] = [0, 1].map((i) => linhas.reduce((s, l) => s + l[i]!, 0)) as [number, number];
    expect(md).toContain(`| **${antes} h** | **${depois} h** |`);
    expect(depois).toBe(20);
    expect(md).toContain(`**${Math.round((antes / 20 - 1) * 100)}% acima**`);
  });

  it("o tempo de organizar e as contas dos exercícios", () => {
    const [segunda, comeco, final, sexta] = [...md.matchAll(/^\| (?:Segunda|Todo dia[^|]*|Sexta) \| [^|]+ \| (\d+) \|$/gm)].map((x) =>
      Number(x[1]),
    ) as [number, number, number, number];
    const total = segunda + 5 * (comeco + final) + sexta;
    expect(md).toContain(`são **${total} minutos**`);
    expect(exercicio(md, 3)).toContain(`**${((total / 1200) * 100).toFixed(1).replace(".", ",")}%**`);
    expect(exercicio(md, 2)).toContain(`**${Math.round((21 / 15 - 1) * 100)}%** acima. Precisam sair **${21 - 15} horas**`);
    expect(exercicio(md, 5)).toContain(`Cabem ${3 * 5}, e sobram **${24 - 3 * 5}**`);
    expect(exercicio(md, 6)).toContain(`**${5 * (16 / 10)} horas**`);
    expect(exercicio(md, 10)).toContain(`**${(3 / 20) * 100}%**`);
  });
});

describe("A LGPD em um formulário", () => {
  const md = ler("lgpd-em-um-formulario");
  type Resposta = { ok: boolean; faltam?: string[]; guardar?: Record<string, string> };
  const m = new Function(`${blocos(md, "js").join("\n")};return { CAMPOS, receber, apagarEm };`)() as {
    CAMPOS: { nome: string; obrigatorio: boolean }[];
    receber: (e: Record<string, string>) => Resposta;
    apagarEm: (fim: string, dias?: number) => string;
  };
  const br = (iso: string) => iso.split("-").reverse().join("/");

  it("os dez princípios, na ordem do artigo 6º", () => {
    const nomes = [...md.matchAll(/^\| \d+\. ([^|]+) \|/gm)].map((x) => x[1]!.replaceAll("\u00ad", ""));
    expect(nomes).toEqual([
      "Finalidade",
      "Adequação",
      "Necessidade",
      "Livre acesso",
      "Qualidade dos dados",
      "Transparência",
      "Segurança",
      "Prevenção",
      "Não discriminação",
      "Responsabilização e prestação de contas",
    ]);
  });

  it("só guarda o que está na lista, e diz o que falta", () => {
    expect(m.CAMPOS).toHaveLength(3);
    expect(m.CAMPOS.filter((c) => c.obrigatorio)).toHaveLength(2);
    const pedido = (n: number) =>
      new Function(`return (${/Chegou `(\{.+?\})`/.exec(md.split(`### ${n}. `)[1]!)![1]})`)() as Record<string, string>;
    const tres = m.receber(pedido(3));
    expect(tres).toEqual({ ok: true, guardar: { nome: "Rita", email: "rita@example.com" } });
    expect(m.receber(pedido(4))).toEqual({ ok: false, faltam: ["nome"] });
    expect(exercicio(md, 4)).toContain("{ ok: false, faltam: ['nome'] }");
  });

  it("os prazos e a conta", () => {
    expect(md).toContain(`**${br(m.apagarEm("2027-03-10"))}**`);
    expect(exercicio(md, 5)).toContain(`**${br(m.apagarEm("2026-12-15"))}**`);
    expect(exercicio(md, 6)).toContain(`**${200 * 7 - 200 * 3}** dados a menos`);
  });
});

describe("Prova para curso técnico", () => {
  const md = ler("prova-para-curso-tecnico");

  it("o exercício 10 aceita as duas ordens que cabem no tempo", () => {
    const [faltam, cartao] = /Faltam (\d+) minutos, 8 questões e o cartão, que leva (\d+)/.exec(md)!.slice(1).map(Number) as [
      number,
      number,
    ];
    expect(exercicio(md, 10)).toContain(`usar os ${faltam - cartao} minutos que sobram`);
    expect(exercicio(md, 10)).toContain(`por **até ${faltam - cartao} minutos** e passar tudo nos ${cartao} finais`);
  });

  it("o relógio e a comparação das provas", () => {
    expect((40 * 5.5 + 20) / 60).toBe(4);
    const linhas = [...md.matchAll(/^\| (?:não sabia|não entendi|conta|pressa) \| (\d+) \| (\d+) \|$/gm)].map(
      (x) => [Number(x[1]), Number(x[2])] as const,
    );
    expect(linhas).toHaveLength(4);
    const [a, b] = [0, 1].map((i) => linhas.reduce((s, l) => s + l[i]!, 0)) as [number, number];
    expect(md).toContain(`| **${a}** | **${b}** |`);
    expect(md).toContain(`| **${40 - a}** | **${40 - b}** |`);
    expect(md).toContain(`de ${(100 * (40 - a)) / 40}% para ${(100 * (40 - b)) / 40}%`);
    expect(linhas[1]![1] + linhas[3]![1]).toBe(b / 2);
  });

  it("as contas das questões", () => {
    expect(exercicio(md, 1)).toContain(`**R$ ${200 * 0.8 * 1.2}**`);
    expect(exercicio(md, 2)).toContain(`**${String((3 * 50000) / 100000).replace(".", ",")} km**`);
    expect(exercicio(md, 3)).toContain(`**${4 * 7 - (6 + 8 + 5)}**`);
    expect(exercicio(md, 4)).toContain(`**${(4 * 6) / 3} horas**`);
    expect(exercicio(md, 5)).toContain(`**${(5 * 4) / (0.5 * 0.5)} placas**`);
    expect(exercicio(md, 9)).toContain(`**${((50 - 45) / 50) * 100}%**`);
  });
});

describe("Vídeo de inscrição em 90 segundos", () => {
  const md = ler("video-de-inscricao");
  const segundos = new Function(`${blocos(md, "js").join("\n")};return segundos;`)() as (t: string, ritmo?: number) => number;
  const partes = [...md.matchAll(/^> \*\*\d\.\*\* (.+)$/gm)].map((x) => x[1]!);
  const conta = partes.map((p) => p.trim().split(/\s+/).length);

  it("o roteiro da Lia cabe em cada parte e no total", () => {
    const tabela = [...md.matchAll(/^\| (\d+) a (\d+) s \| [^|]+ \| (\d+) \|$/gm)].map(
      (x) => [Number(x[1]), Number(x[2]), Number(x[3])] as const,
    );
    expect(tabela).toHaveLength(5);
    expect(tabela.map(([de]) => de)).toEqual([0, ...tabela.slice(0, -1).map(([, ate]) => ate)]);
    expect(tabela.at(-1)![1]).toBe(90);
    tabela.forEach(([de, ate, cabem], i) => {
      expect(cabem).toBe(Math.floor(((ate - de) * 130) / 60));
      expect(conta[i]!).toBeLessThanOrEqual(cabem);
    });
    const total = conta.reduce((a, b) => a + b, 0);
    expect(md).toContain(`São **${total} palavras**, ou ${segundos(partes.join(" "))} segundos`);
    expect(exercicio(md, 5)).toContain(`São ${conta.slice(0, 4).join(", ")} e ${conta[4]} palavras`);
    expect(segundos("  ")).toBe(0);
  });

  it("as contas dos exercícios", () => {
    expect(exercicio(md, 1)).toContain(
      `**${segundos("a ".repeat(240))} segundos**. Cabem ${(130 * 90) / 60}: precisam sair **${240 - 195} palavras**`,
    );
    expect(exercicio(md, 2)).toContain(`**${(65 / 26) * 60} palavras por minuto**. Em 90 segundos, **${(65 / 26) * 90}**`);
    expect(exercicio(md, 7)).toContain(`**${String((3 * 5 * 90) / 60).replace(".", ",")} minutos**`);
    expect(exercicio(md, 8)).toContain(`**${(8 * 90) / 8} MB**`);
    expect(exercicio(md, 8)).toContain(`**${((50 * 8) / 90).toFixed(1).replace(".", ",")} megabits por segundo**`);
  });
});

describe("Palestra: saia com uma decisão", () => {
  const md = ler("palestra-com-uma-decisao");

  it("as contas do texto e dos exercícios", () => {
    expect(md).toContain(`4 de 200: **${(100 * 4) / 200}%**`);
    expect(exercicio(md, 2)).toContain(`**${(100 * 6) / 150}%**. Não quer dizer que os outros ${100 - (100 * 6) / 150}%`);
    const renda = [2, 2, 2, 2, 32];
    expect(exercicio(md, 3)).toContain(`**${renda.reduce((a, b) => a + b, 0) / 5} mil**`);
    expect(exercicio(md, 3)).toContain(`**${renda[2]} mil**`);
    expect(exercicio(md, 5)).toContain(`**R$ ${12 * 150 - 1500}** a mais, ou **${(100 * 300) / 1500}%**`);
    expect(exercicio(md, 7)).toContain(`**${(100 * (26 - 20)) / 20}%**`);
    expect(exercicio(md, 8)).toContain(`**${Math.round((100 * 20) / 180)}%**`);
  });
});

describe("A LGPD em um formulário: o que a revisão de segurança pediu", () => {
  const md = ler("lgpd-em-um-formulario");

  it("diz todos os lugares onde o dado fica, e o aviso não promete mais do que dá para cumprir", () => {
    const secao = md.split("## Onde os dados se espalham")[1]!.split("\n## ")[0]!;
    expect(secao.match(/^- /gm)).toHaveLength(5);
    for (const lugar of ["ferramenta do formulário", "lixeira", "histórico de versões", "recebeu uma cópia", "**A cópia de segurança**"])
      expect(secao, lugar).toContain(lugar);
    const aviso = /^> \[Quem organiza\].+$/m.exec(md)![0];
    expect(aviso).toContain("a cópia de segurança vence em até [prazo]");
    expect(aviso).not.toContain("Apagamos tudo");
  });

  it("os artigos citados estão em O que foi lido", () => {
    const lido = /^\*\*O que foi lido\.\*\*.+$/m.exec(md)![0];
    const citados = [...md.replace(lido, "").matchAll(/artigo (\d+)/g)].map((x) => x[1]!);
    expect([...new Set(citados)].sort()).toEqual(["14", "19", "48", "7", "9"]);
    for (const n of citados) expect(lido).toMatch(new RegExp(`\\b${n}(º|\\b)`));
    expect(exercicio(md, 7)).toContain("incidente de segurança");
    expect(exercicio(md, 9)).toContain("até **15 dias**");
  });
});

describe("O que a revisão técnica pediu", () => {
  it("o registro não deixa passar uma senha dentro de um nome permitido", () => {
    const codigo = blocos(ler("arquivo-de-log-estranho"), "js").find((b) => b.includes("function registrar"))!;
    const registrar = new Function(`${codigo};return registrar;`)() as (n: string, m: string, d?: object) => string;
    expect(JSON.parse(registrar("ERROR", "x", { pedido: { senha: "x" } })).dados).toEqual({});
    expect(JSON.parse(registrar("ERROR", "x", { pedido: 390, senha: "x" })).dados).toEqual({ pedido: 390 });
  });

  it("o exercício 8 do chamado diz a hora nos dois fusos", () => {
    const utc = new Date("2026-06-15T12:00Z");
    const brasilia = new Date(utc.getTime() - 3 * 3600 * 1000).getUTCHours();
    expect(exercicio(ler("o-prazo-de-um-chamado"), 8)).toContain(`às 12h** em UTC, que são ${brasilia}h em Brasília`);
  });
});

describe("Planilha de atendimento", () => {
  const md = ler("planilha-de-atendimento");
  const seg = (h: string) => h.split(":").reduce((a, x) => a * 60 + Number(x), 0);
  const hora = (s: number) => [s / 3600, (s / 60) % 60, s % 60].map((x) => String(Math.floor(x)).padStart(2, "0")).join(":");
  const equipe = [...md.matchAll(/^\| \*\*\d\*\* \| (\w+) \| (\d+) \| (\d\d:\d\d:\d\d) \| (\d+) \|$/gm)].map((x) => ({
    nome: x[1]!,
    n: Number(x[2]),
    tma: seg(x[3]!),
    nota: Number(x[4]),
  }));
  const faixas = [...md.matchAll(/^\| \*\*\d\*\* \| (\d+) \| (\d+) \|$/gm)].map((x) => [Number(x[1]), Number(x[2])] as const);
  const formula = md.match(/^=SE\(E\(C2>=TEMPO\(0;(\d);0\);C2<=TEMPO\(0;(\d);0\)\);(\d+);(\d+)\)$/m)!;
  const pontos = (tma: number) =>
    tma >= Number(formula[1]) * 60 && tma <= Number(formula[2]) * 60 ? Number(formula[3]) : Number(formula[4]);
  const escutas = (nota: number) => faixas.filter(([de]) => de <= nota).at(-1)![1];
  const soma = equipe.reduce((a, p) => a + p.n * p.tma, 0);
  const chamadas = equipe.reduce((a, p) => a + p.n, 0);

  it("o tempo médio simples, o ponderado e o somado", () => {
    expect(equipe.map((p) => p.nome)).toEqual(["Ana", "Beto", "Cida"]);
    /* O nome do menu é o da ajuda da Microsoft. */
    expect(md).toContain("**Realçar Regras de Células**");
    const simples = equipe.reduce((a, p) => a + p.tma, 0) / 3;
    expect(md).toContain(`\`=MÉDIA(C2:C4)\`, dá ${hora(simples)}`);
    expect(md).toContain("=SOMARPRODUTO(B2:B4;C2:C4)/SOMA(B2:B4)");
    expect(md).toContain(`O resultado é **${hora(soma / chamadas)}**`);
    expect(md).toContain(`um número como ${(soma / chamadas / 86400).toFixed(5).replace(".", ",")},`);
    expect(md).toContain(`A diferença aqui é de ${soma / chamadas - simples} segundos`);
    expect(md).toContain(`cheguei a ${hora(soma / chamadas)}`);
    expect(exercicio(md, 2)).toContain(`São **${hora(soma)}**, ou ${soma / 60} minutos`);
    expect(exercicio(md, 2)).toContain(
      `${soma / 60} ÷ ${chamadas} chamadas dá ${(soma / 60 / chamadas).toFixed(2).replace(".", ",")} minutos`,
    );
  });

  it("a meta e as escutas de cada pessoa", () => {
    expect(equipe.map((p) => pontos(p.tma))).toEqual([100, 80, 80]);
    expect(faixas).toHaveLength(4);
    expect([...faixas].sort((a, b) => a[0] - b[0])).toEqual(faixas);
    const [a, b, c] = equipe.map((p) => escutas(p.nota));
    expect(md).toContain(`Ana tem ${a} escutas, Beto, ${b} e Cida, ${c}.`);
    expect(exercicio(md, 4)).toContain(`**${pontos(300)}** e **${pontos(301)}**`);
    expect(exercicio(md, 6)).toContain('=SE(D5="";"sem nota";PROCV(D5;$G$2:$H$5;2;VERDADEIRO))');
    expect(exercicio(md, 6)).not.toMatch(/\*\*\d+\*\*/);
    const final = equipe.map((p) => String(Number((p.nota * 0.6 + pontos(p.tma) * 0.4).toFixed(1))).replace(".", ","));
    expect(exercicio(md, 7)).toContain("=D2*60%+E2*40%");
    expect(exercicio(md, 7)).toContain(`Ana, **${final[0]}**. Beto, **${final[1]}**. Cida, **${final[2]}**.`);
  });

  it("as folgas de cada dia e as trocas possíveis", () => {
    const linhas = [...md.matchAll(/^\| \*\*[2-4]\*\* \| \w+ \|((?: X? ?\|){5})$/gm)].map((x) =>
      x[1]!
        .split("|")
        .slice(0, 5)
        .map((c) => c.trim() === "X"),
    );
    expect(linhas).toHaveLength(3);
    const porDia = [0, 1, 2, 3, 4].map((d) => linhas.filter((l) => l[d]).length);
    expect(md).toContain(`| **De folga** | ${porDia.join(" | ")} |`);
    const dias = ["segunda", "terça", "quarta", "quinta", "sexta"];
    const livres = dias.filter((_, d) => porDia[d] === 0);
    expect(dias.filter((_, d) => porDia[d]! > 1)).toEqual(["quarta"]);
    expect(exercicio(md, 8)).toContain(`para ${livres.slice(0, -1).join(", ")} ou ${livres.at(-1)}, os dias com 0`);
  });

  it("as contas dos outros exercícios", () => {
    const dupla = 90 * 3 + 10 * 8;
    expect(exercicio(md, 1)).toContain(`A média simples daria ${hora(((3 + 8) / 2) * 60)}.`);
    expect(exercicio(md, 1)).toContain(`= ${dupla} minutos, e ${dupla} ÷ 100 = 3,5 minutos, ou **${hora((dupla / 100) * 60)}**`);
    expect(exercicio(md, 1)).toContain(`**${5.5 - dupla / 100} minutos**`);
    expect(exercicio(md, 3)).toContain(`30 − 24 = ${30 % 24}`);
    const textos = ["Concluída", "concluída", "Concluida", "Concluída "];
    expect(textos.map((x) => x.toLowerCase() === "concluída")).toEqual([true, true, false, false]);
    const iguais = textos.filter((x) => x.toLowerCase() === "concluída").length;
    expect(md).toContain(`a contagem de "Concluída" deu ${iguais}.`);
    expect(exercicio(md, 9)).toContain(`essas duas já somam ${iguais}. Como a contagem parou em ${iguais},`);
    expect(exercicio(md, 10)).toContain(`**${(100 * 6) / 60}%** dos clientes de Ana e **${(100 * 10) / 40}%** dos de Cida`);
  });
});

describe("O que a revisão de telas pediu", () => {
  it("a ficha do plano de aula é um bloco com botão de copiar, com um item por linha e sem marcas", () => {
    const secao = ler("plano-de-aula-de-programacao").split("## Ficha para copiar")[1]!.split("\n## ")[0]!;
    const linhas = blocos(secao, "text")[0]!.trim().split("\n");
    expect(linhas).toHaveLength(10);
    for (const l of linhas) expect(l).toMatch(/^[^*-].*:$/);
  });
});

describe("Marketing Cloud: quem pode receber", () => {
  it("os contatos 1 e 2 são a mesma pessoa, e no dia 0 recebem o 1 e o 5", () => {
    const md = ler("marketing-cloud");
    const contatos = [...md.matchAll(/^\| (\d) \| (\S+@\S+) \| (sim|não) \| (sim|não) \|/gm)].map((x) => ({
      id: Number(x[1]),
      email: x[2]!,
      aceitou: x[3] === "sim",
      saiu: x[4] === "sim",
    }));
    expect(contatos).toHaveLength(5);
    const codigo = blocos(md, "js").find((b) => b.includes("function podemReceber"))!;
    const podem = new Function(`${codigo};return podemReceber;`)() as (c: typeof contatos) => typeof contatos;
    expect(podem(contatos).map((c) => c.id)).toEqual([1, 5]);
  });
});

describe("Um manual de marca em duas páginas", () => {
  const md = ler("manual-de-marca-em-duas-paginas");
  type Par = { nome: string; letra: string; fundo: string; minimo: number };
  const m = new Function("console", `${blocos(md, "js")[0]!};return { contraste, reprovados, trilho };`)({ log: () => {} }) as {
    contraste: (a: string, b: string) => number;
    reprovados: (p: Par[]) => string[];
    trilho: Par[];
  };
  const br = (x: number) => x.toFixed(2).replace(".", ",");

  it("os limites da fórmula e a tabela de cores", () => {
    expect(m.contraste("#000000", "#FFFFFF")).toBeCloseTo(21, 10);
    expect(m.contraste("#0B5CAD", "#0B5CAD")).toBe(1);
    const linhas = [...md.matchAll(/^\| \S+ `(#\w{6})` \| \S+ `(#\w{6})` \| ([\d,]+) \| (.+) \|$/gm)];
    expect(linhas).toHaveLength(4);
    for (const [, a, b, valor, passa] of linhas) {
      expect(br(m.contraste(a!, b!))).toBe(valor);
      expect(passa).toBe(m.contraste(a!, b!) >= 4.5 ? "passa" : "**não passa**");
    }
    expect(linhas.map((l) => [l[1], l[2]])).toEqual(m.trilho.map((p) => [p.letra, p.fundo]));
  });

  it("o código acha o par que não passa, e as cores do manual são as do CSS", () => {
    expect(m.reprovados(m.trilho)).toEqual(["sol no branco"]);
    expect(md).toContain("console.log(reprovados(trilho)); // [ 'sol no branco' ]");
    const regra = /^\| 5\. Cores \| (.+) \|$/m.exec(md)![1]!;
    const css = blocos(md, "css")[0]!;
    expect([...css.matchAll(/#\w{6}/g)].map((x) => x[0])).toEqual([...regra.matchAll(/#\w{6}/g)].map((x) => x[0]));
    expect(md).toContain(`| 4. Tamanho mínimo | ${/--logo-minimo: (\d+)px/.exec(css)![1]} pixels`);
  });

  it("os exercícios de conta", () => {
    const [, l, a, t] = /tem (\d+) por (\d+) pixels, e a letra "T" tem (\d+)/.exec(md)!.map(Number) as [number, number, number, number];
    expect(exercicio(md, 1)).toContain(`**${l + 2 * t}** de largura`);
    expect(exercicio(md, 1)).toContain(`**${a + 2 * t}** de altura`);
    const px = (25 / 25.4) * 300;
    expect(exercicio(md, 2)).toContain(`= ${px.toFixed(1).replace(".", ",")}. Arredonde para cima: **${Math.ceil(px)} pixels**`);
    const dito = (n: number, letra: string, fundo: string) => {
      const c = m.contraste(letra, fundo);
      expect(exercicio(md, n)).toContain(letra);
      expect(exercicio(md, n)).toContain(br(c));
      return c;
    };
    const cinza = dito(3, "#8A8A8A", "#FFFFFF");
    expect(cinza >= 3 && cinza < 4.5).toBe(true);
    expect(dito(4, "#777777", "#FFFFFF")).toBeLessThan(4.5);
    expect(dito(4, "#767676", "#FFFFFF")).toBeGreaterThanOrEqual(4.5);
    expect(m.contraste("#0B5CAD", "#0F1C2E")).toBeLessThan(4.5);
    expect(exercicio(md, 5)).toContain(`o contraste dá ${br(m.contraste("#0B5CAD", "#0F1C2E"))}`);
    expect(m.contraste("#7DB7F0", "#0F1C2E")).toBeGreaterThanOrEqual(4.5);
    expect(exercicio(md, 5)).toContain(`que dá ${br(m.contraste("#7DB7F0", "#0F1C2E"))}`);
    expect(exercicio(md, 5)).toContain("Deixe o link **sublinhado**");
    expect(exercicio(md, 5)).toContain(`\`#7DB7F0\` contra \`#E6E6E6\` dá só ${br(m.contraste("#7DB7F0", "#E6E6E6"))}`);
    const novo = { nome: "sol no azul", letra: "#F2C200", fundo: "#0B5CAD", minimo: 4.5 };
    expect(m.reprovados([...m.trilho, novo])).toEqual(["sol no branco", "sol no azul"]);
    expect(m.reprovados([...m.trilho, { ...novo, minimo: 3 }])).toEqual(["sol no branco"]);
    expect(exercicio(md, 8)).toContain(`é ${br(m.contraste(novo.letra, novo.fundo))}`);
  });
});

describe("Telas salvas: 20 minutos por semana", () => {
  const md = ler("telas-salvas-em-20-minutos");
  /* Um laço sem fim no texto reprova em vez de travar a suíte. */
  const comTeto = blocos(md, "js")[0]!.replace("n++;", 'if (++n > 1000) throw new Error("laço sem fim");');
  const semanas = new Function("console", `${comTeto};return semanas;`)({ log: () => {} }) as (
    guardadas: number,
    novas: number,
    porSemana: number,
  ) => number | null;
  /** Desenha os botões com um React de mentira e devolve o que cada um recebeu em onClick. */
  const botoes = (jsx: string, nomes: Record<string, unknown>) => {
    const js = ts.transpileModule(`const v = <>${jsx}</>;`, { compilerOptions: { jsx: ts.JsxEmit.React } }).outputText;
    const React = { Fragment: "f", createElement: (_: unknown, p: { onClick?: unknown } | null, ...f: unknown[]) => (p ? p.onClick : f) };
    const lista = new Function("React", ...Object.keys(nomes), `${js};return v;`)(React, ...Object.values(nomes)) as unknown[];
    return lista.filter((x) => typeof x !== "string");
  };

  it("as semanas do texto e dos exercícios, e os casos da borda", () => {
    for (const [, a, b, c, r] of blocos(md, "js")[0]!.matchAll(/semanas\((\d+), (\d+), (\d+)\)\); \/\/ (\w+)/g))
      expect(String(semanas(Number(a), Number(b), Number(c)))).toBe(r);
    expect(md).toContain(
      `Com 45 telas guardadas, 8 novas por semana e 15 decididas em cada sessão, a pilha acaba em **${semanas(45, 8, 15)} semanas**`,
    );
    /* Pilha vazia e nada que passe da conta: zero semanas. */
    expect(semanas(0, 15, 15)).toBe(0);
    expect(semanas(0, 0, 15)).toBe(0);
    expect(semanas(0, 16, 15)).toBeNull();
    expect(semanas(3, 2, 15)).toBe(1);
    expect(semanas(1, 15, 15)).toBeNull();
    expect(semanas(0, 0, 0)).toBe(0);
    expect(exercicio(md, 1)).toContain(`1.200 ÷ 15 = **${(20 * 60) / 15} segundos**`);
    expect(exercicio(md, 2)).toContain(`**${semanas(30, 5, 10)} semanas**`);
    expect(semanas(20, 12, 10)).toBeNull();
    expect(exercicio(md, 3)).toContain(`20 + 8 × 2 = **${20 + 8 * (12 - 10)}**`);
    expect(exercicio(md, 8)).toContain(`30 ÷ 40 = **${(30 / 40) * 100}%**. De quem entrou: 30 ÷ 200 = **${(30 / 200) * 100}%**`);
    expect(exercicio(md, 8)).toContain(`por que ${200 - 40} pessoas`);
  });

  it("os botões: quem roda ao desenhar e quem roda no clique", () => {
    const salvar = vi.fn(() => undefined);
    const [a, b, c] = botoes(blocos(md, "jsx")[0]!, { salvar });
    expect(salvar).toHaveBeenCalledTimes(1);
    expect(a).toBeUndefined();
    expect(b).toBe(salvar);
    (c as () => void)();
    expect(salvar.mock.calls.at(-1)).toEqual([7]);
    const [errado, certo] = blocos(exercicio(md, 5), "jsx");
    const apagar = vi.fn();
    for (const id of [1, 2, 3]) botoes(errado!, { apagar, tarefa: { id } });
    expect(exercicio(md, 5)).toContain(`roda **${apagar.mock.calls.length} vezes**`);
    apagar.mockClear();
    const [clique] = botoes(certo!, { apagar, tarefa: { id: 2 } });
    expect(apagar).not.toHaveBeenCalled();
    (clique as () => void)();
    expect(apagar).toHaveBeenCalledWith(2);
    salvar.mockClear();
    const [mudo] = botoes(blocos(exercicio(md, 6), "jsx")[0]!, { salvar });
    expect((mudo as () => unknown)()).toBe(salvar);
    expect(salvar).not.toHaveBeenCalled();
  });
});

describe("Estágio, bolsa e hackathon: compare antes de se inscrever", () => {
  const md = ler("comparar-estagio-bolsa-e-hackathon");
  type Programa = Record<"bolsa" | "alimentacao" | "auxilio" | "transporte" | "jornada" | "dias" | "caminho", number>;
  const saidas: string[] = [];
  const m = new Function("console", `${blocos(md, "js")[0]!};return { sobra, horas, porHora, a, b };`)({
    log: (...x: unknown[]) => saidas.push(x.join(" ")),
  }) as Record<"sobra" | "horas" | "porHora", (p: Programa) => number> & { a: Programa; b: Programa };
  const mil = (n: number) => String(n).replace(/(\d)(\d{3})$/, "$1.$2");
  const reais = (n: number) => n.toFixed(2).replace(".", ",");

  it("as duas tabelas, o código e o que ele imprime", () => {
    const linha = (nome: string) => {
      const x = new RegExp(`^\\| \\**${nome}\\** \\| \\**([\\d.]+)[^|]* \\| \\**([\\d.]+)[^|]* \\|$`, "m").exec(md);
      expect(x, nome).not.toBeNull();
      return [x![1]!, x![2]!].map((v) => Number(v.replace(".", "")));
    };
    const campos: [string, keyof Programa][] = [
      ["Bolsa", "bolsa"],
      ["Alimentação", "alimentacao"],
      ["Auxílio-transporte", "auxilio"],
      ["Gasto com transporte", "transporte"],
      ["Jornada", "jornada"],
      ["Dias no escritório", "dias"],
      ["Caminho, ida e volta", "caminho"],
    ];
    for (const [nome, campo] of campos) expect([nome, ...linha(nome)]).toEqual([nome, m.a[campo], m.b[campo]]);
    expect(linha("Sobra")).toEqual([m.sobra(m.a), m.sobra(m.b)]);
    expect(linha("Tempo total")).toEqual([m.horas(m.a), m.horas(m.b)]);
    expect([...md.matchAll(/^console\.log\(.+\); \/\/ (.+)$/gm)].map((x) => x[1])).toEqual(saidas);
    expect(md).toContain(`o A dá ${reais(m.porHora(m.a))}, e o B dá ${reais(m.porHora(m.b))}`);
    expect([m.a.jornada - m.b.jornada, m.horas(m.a) - m.horas(m.b)]).toEqual([10, 2]);
  });

  it("os exercícios de conta", () => {
    const b2 = { ...m.b, bolsa: 2000 };
    expect(exercicio(md, 1)).toContain(`**${mil(m.sobra(b2))}**, ainda menor que os ${mil(m.sobra(m.a))} do A`);
    expect(m.sobra(b2)).toBeLessThan(m.sobra(m.a));
    expect(m.porHora(b2)).toBeGreaterThan(m.porHora(m.a));
    expect(exercicio(md, 1)).toContain(`**${reais(m.porHora(b2))}**, contra ${reais(m.porHora(m.a))}`);
    expect(exercicio(md, 2)).toContain(`**${(Date.UTC(2027, 1, 1) - Date.UTC(2026, 10, 10)) / 864e5} dias**`);
    expect(exercicio(md, 3)).toContain(
      `40 ÷ 4 = **${40 / 4} horas por semana**. Você faria ${6 * 4} das 40. Só comece se achar mais ${40 / 4 - 6} horas`,
    );
    expect(exercicio(md, 4)).toContain(`**${30 / 2} horas**`);
    expect(exercicio(md, 5)).toContain(`seriam ${8 * 5} horas por semana, e o limite é 30`);
    expect(exercicio(md, 6)).toContain(`30 × 8 ÷ 12 = **${(30 * 8) / 12} dias**`);
    expect(exercicio(md, 9)).toContain(`20 em 1.000 dá ${(20 / 1000) * 100}%`);
    expect(exercicio(md, 9)).toContain(`**${Math.round((1 - (1 - 20 / 1000) ** 50) * 100)}%**`);
  });
});

describe("Uma ideia de negócio em uma semana", () => {
  const md = ler("ideia-de-negocio-em-uma-semana");
  type Suposicao = { frase: string; estrago: number; certeza: number };
  const saidas: string[] = [];
  const m = new Function("console", `${blocos(md, "js")[0]!};return { risco, fila, suposicoes };`)({
    log: (x: string) => saidas.push(x),
  }) as {
    risco: (s: Suposicao) => number;
    fila: (l: Suposicao[]) => string[];
    suposicoes: Suposicao[];
  };

  it("a fila das suposições, as conversas e o tempo da fala", () => {
    expect(saidas).toEqual([blocos(md, "text")[0]!.trim()]);
    const motivos = [...md.matchAll(/^\| [A-E] \| .+ \| (.+) \|$/gm)].map((x) => x[1]);
    expect(motivos).toHaveLength(5);
    expect(motivos.filter((x) => x === "falta de tempo")).toHaveLength(3);
    expect(motivos.filter((x) => x === "esqueceu")).toHaveLength(1);
    expect(md).toContain("Três de cinco perderam por **falta de tempo**, e só uma esqueceu");
    const tempos = [...md.matchAll(/^\| [^|*]+ \| (\d+) s \|$/gm)].map((x) => Number(x[1]));
    expect(tempos).toHaveLength(5);
    expect(md).toContain(`| **Total** | **${tempos.reduce((a, x) => a + x, 0)} s** |`);
    expect(tempos.reduce((a, x) => a + x, 0)).toBe(3 * 60);
  });

  it("os exercícios de conta", () => {
    const nova = { frase: "a faculdade deixa ler os prazos do portal", estrago: 3, certeza: 1 };
    expect(exercicio(md, 1)).toContain(`= **${m.risco(nova)}**, empatado com a primeira`);
    expect(
      m
        .fila([...m.suposicoes, nova])
        .slice(0, 2)
        .sort(),
    ).toEqual([`9 ${nova.frase}`, "9 perdem o prazo porque esquecem"]);
    expect(exercicio(md, 2)).toContain(`3 × 130 = **${3 * 130}** palavras. Sobram ${450 - 3 * 130}.`);
    expect(exercicio(md, 3)).toContain(`60 ÷ 5 = **${60 / 5}** pessoas`);
    expect(exercicio(md, 3)).toContain(`12 × 10 = **${(60 / 5) * 10}** precisam`);
    expect(exercicio(md, 8)).toContain(`10.000 ÷ 4 = **${String(10000 / (5 - 1)).replace(/(\d)(\d{3})$/, "$1.$2")}** reais`);
  });
});

describe("Embaixadores de um evento", () => {
  const md = ler("embaixadores-de-um-evento");

  it("o convite e o aviso sobre a data dizem tudo o que a pessoa precisa", () => {
    expect(md).toContain("São três coisas: contar para o seu grupo, compartilhar dois avisos e nos dizer o que as pessoas perguntam.");
    expect(md).toContain("O `hoje` também vai só com o dia, sem a hora.");
  });
  type Convite = { grupo: string; situacao: string; prazo?: string; lembrete?: string };
  const saidas: string[] = [];
  const m = new Function("console", `${blocos(md, "js")[0]!};return { proximoPasso, convites };`)({
    log: (x: string) => saidas.push(x),
  }) as {
    proximoPasso: (c: Convite, hoje: string) => string;
    convites: Convite[];
  };
  const pct = (x: number) => String(Number((x * 100).toFixed(1))).replace(".", ",");

  it("o próximo passo de cada grupo é o da tabela, e o lembrete é um só", () => {
    const tabela = [...md.matchAll(/^\| ([^|]+) \| (?:aceitou|recusou|prazo|lembrete)[^|]* \| ([^|]+) \|$/gm)].map(
      (x) => `${x[1]}: ${x[2]}`,
    );
    expect(tabela).toHaveLength(5);
    expect(saidas).toEqual(tabela);
    /* O convite fica num bloco com "Copiar" e tem as quatro coisas; o motivo da recusa não vai para a planilha. */
    const convite = blocos(md, "text")[0]!;
    for (const parte of ["São três coisas", "duas horas", "você recebe [o que recebe]", "até [dia]"]) expect(convite).toContain(parte);
    expect(exercicio(md, 2)).toContain("**a tarefa, o tempo, a troca e o prazo**");
    expect(exercicio(md, 7)).toContain('Só **"recusou"**.');
    const doGrupo = (g: string) => m.convites.find((c) => c.grupo === g)!;
    expect(exercicio(md, 3)).toContain(`Infraestrutura: **${m.proximoPasso(doGrupo("Infraestrutura"), "2027-03-09")}**`);
    expect(exercicio(md, 3)).toContain(`Turma da noite: **${m.proximoPasso(doGrupo("Turma da noite"), "2027-03-09")}**`);
    /* No próprio dia do prazo ainda se espera. */
    expect(m.proximoPasso(doGrupo("Turma da noite"), "2027-03-10")).toBe("esperar");
    expect(m.proximoPasso(doGrupo("Turma da noite"), "2027-03-11")).toBe("mandar um lembrete");
    const avisado = { ...doGrupo("Infraestrutura"), lembrete: "2027-03-08" };
    const dia = [8, 9, 10, 11, 12].find((d) => m.proximoPasso(avisado, `2027-03-${String(d).padStart(2, "0")}`) !== "esperar");
    expect(exercicio(md, 4)).toContain(`No dia **${dia}**`);
  });

  it("a tabela do resultado e os exercícios de conta", () => {
    const linhas = [...md.matchAll(/^\| ([^|*]+) \| (\d+) de (\d+) \| (\d+) \|$/gm)].map(
      (x) => [x[1]!, Number(x[3]), Number(x[2]), Number(x[4])] as [string, number, number, number],
    );
    expect(linhas).toHaveLength(3);
    const total = [1, 2, 3].map((i) => linhas.reduce((a, l) => a + (l[i] as number), 0));
    expect(md).toContain(`| **Total** | **${total[1]} de ${total[0]}** | **${total[2]}** |`);
    const [est, inf] = linhas as [[string, number, number, number], [string, number, number, number]];
    expect(md).toContain(`vieram **${pct(est[3] / est[1])}** estudantes e **${pct(inf[3] / inf[1])}** da infraestrutura`);
    for (const [grupo, , inscritos, vieram] of linhas)
      expect(exercicio(md, 5)).toContain(`${grupo}: ${vieram} ÷ ${inscritos} = **${pct(vieram / inscritos)}%**`);
    expect(exercicio(md, 5)).toContain(`4 ÷ 6 já daria ${Math.round((4 / 6) * 100)}%`);
    expect(exercicio(md, 1)).toContain(`6 × 3 = **${6 * 3}** convites`);
    expect(exercicio(md, 6)).toContain(`120 ÷ 0,6 = **${Math.round(120 / 0.6)}** inscrições`);
    expect(exercicio(md, 6)).toContain(`**${Math.round(120 / 0.6) - 120}** ficam sem lugar`);
  });
});

describe("Uma estante com olhar crítico", () => {
  const md = ler("estante-com-olhar-critico");

  it("as 17 fichas têm as quatro partes, e só uma obra foi lida inteira", () => {
    const fichas = [
      ...md.matchAll(/^### (.+)\nDe (.+)\.\n\n- \*\*Ideia:\*\* .+\n- \*\*Use:\*\* .+\n- \*\*Cuidado:\*\* .+\n- \*\*Lido:\*\* (.+)$/gm),
    ];
    expect(fichas).toHaveLength(17);
    expect(md.match(/^## Prateleira: /gm)).toHaveLength(5);
    expect(md.match(/^De .+\.$/gm)).toHaveLength(17);
    expect(fichas.filter((f) => /inteir/.test(f[3]!))).toHaveLength(1);
    expect(md).toContain("**Só uma das 17 obras foi lida inteira.**");
    /* As três fichas conferidas nos livros em 01/01/2027: a linha "Lido" diz o trecho que sustenta cada uma. */
    const lido = (titulo: string) => fichas.find((f) => f[1] === titulo)![3];
    expect(lido("O poder do hábito")).toMatch(/capítulos 1 e 3, na primeira parte.*Alcoólicos Anônimos/);
    expect(lido("Cartas entre amigos: sobre ganhar e perder")).toMatch(/quase toda a primeira carta, onde estão os relatos de violência/);
    expect(lido("O caçador de pipas")).toMatch(/a cena da violência, no primeiro quarto do livro/);
    expect(exercicio(md, 3)).toContain("*Casais inteligentes enriquecem juntos*: a ideia dele");
    const titulos = fichas.map((f) => f[1]);
    for (const citado of ["O poder do hábito", "Casais inteligentes enriquecem juntos", "Como organizar sua vida financeira"]) {
      expect(titulos).toContain(citado);
      expect(md).toContain(`*${citado}*`);
    }
  });

  it("os dias de leitura, o domínio público e os outros exercícios de conta", () => {
    const saidas: string[] = [];
    const js = blocos(md, "js")[0]!;
    const dias = new Function("console", `${js};return diasDeLeitura;`)({ log: (x: number) => saidas.push(String(x)) }) as (
      p: number,
      m: number,
      d: number,
    ) => number;
    expect([...js.matchAll(/\/\/ (\d+)$/gm)].map((x) => x[1])).toEqual(saidas);
    expect(saidas).toHaveLength(2);
    expect(md).toContain(`20 minutos por dia, são **${dias(300, 2, 20)} dias**`);
    expect(dias(301, 2, 20)).toBe(31);
    const d = dias(240, 1.5, 20);
    expect(exercicio(md, 1)).toContain(`360 ÷ 20 = **${d} dias**`);
    /* De segunda a sexta, começando no dia 1, uma segunda. */
    let calendario = 0;
    for (let lidos = 0; lidos < d;) if ((++calendario - 1) % 7 < 5) lidos++;
    const semana = ["segunda", "terça", "quarta", "quinta", "sexta"][(calendario - 1) % 7];
    expect([semana, Math.ceil(calendario / 7)]).toEqual(["quarta", 4]);
    expect(exercicio(md, 2)).toContain(`**${semana}-feira da quarta semana**, no ${calendario}º dia`);
    const prazo = Number(/a regra geral é de \*\*(\d+) anos\*\*/.exec(md)![1]);
    expect(prazo).toBe(70);
    expect(exercicio(md, 6)).toContain(`Os ${prazo} anos contam de 1º de janeiro de ${1957 + 1}`);
    const livreEm = (morte: number) => morte + 1 + prazo;
    expect(exercicio(md, 6)).toContain(`**1º de janeiro de ${livreEm(1957)}**`);
    expect(livreEm(1885)).toBeLessThan(2027);
    const machado = Number(/Machado de Assis morreu em (\d{4})/.exec(md)![1]);
    expect(machado).toBe(1908);
    /* "Livre há décadas": pelo menos duas. */
    expect(2027 - livreEm(machado)).toBeGreaterThanOrEqual(20);
    expect(exercicio(md, 7)).toMatch(/\n\*\*Não\.\*\* O romance está em domínio público/);
    expect(exercicio(md, 7)).toContain("pelo artigo 14, não pode impedir **outra** tradução");
    expect(exercicio(md, 7)).toContain("o domínio público dispensa a autorização, e não o nome (artigo 24)");
    expect(exercicio(md, 9)).toContain(`3 ÷ 12 = **${(3 / 12) * 100}%**`);
  });
});

/* Fim de gabaritos-biblioteca-cursos.test.ts */
