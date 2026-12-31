/* organizacao-gabarito.test.ts — as respostas de Organização de Computadores, refeitas a partir dos números do próprio enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas/organizacao-de-computadores");
const ler = (capitulo: string, arquivo: string) =>
  fs.readFileSync(path.join(PASTA, capitulo, `${arquivo}.md`), "utf8").replaceAll("\r", "");
const RAPIDO = "mais-rapido-quanto-e-em-que";
const LINGUA = "a-lingua-da-maquina";
const NUMEROS = "numeros-que-nao-cabem";
const PROCESSADOR = "um-processador-em-cem-linhas";
const LINHA = "a-linha-e-os-seus-engasgos";
const CACHE = "o-mesmo-laco-mais-faltas";
const DISCO = "falar-com-o-mundo-de-fora";
const BATIDAS = "uma-instrucao-em-varias-batidas";

const br = (n: number, casas = 2) => n.toLocaleString("pt-BR", { maximumFractionDigits: casas }).replace("-", "−");
/* Os números de um texto em português: 1.000 é mil, e 0,5 é meio. */
const numeros = (texto: string) =>
  (texto.match(/−?\d+(?:\.\d{3})*(?:,\d+)?/g) ?? []).map((n) => Number(n.replaceAll(".", "").replace(",", ".").replace("−", "-")));
const bits = (n: number, quantos: number) => (n >>> 0).toString(2).padStart(32, "0").slice(-quantos);
const comSinal = (n: number, quantos: number) => (n << (32 - quantos)) >> (32 - quantos);

function exercicio(capitulo: string, n: number) {
  const trecho = ler(capitulo, "exercicios")
    .split(/^### /m)
    .find((t) => t.startsWith(`${n}. `))!;
  return {
    enunciado: /\*\*Enunciado\.\*\* (.*)/.exec(trecho)![1]!,
    resposta: /\*\*Resolução\.\*\* (.*)/.exec(trecho)![1]!.replaceAll("**", ""),
  };
}
/* Cada trecho esperado tem de estar na resposta, sem outro algarismo encostado nele. */
function confere(capitulo: string, n: number, conta: (dados: number[], enunciado: string) => (string | number)[]) {
  const { enunciado, resposta } = exercicio(capitulo, n);
  for (const parte of conta(numeros(enunciado), enunciado)) temNumero(resposta, String(parte), `${capitulo}, exercício ${n}`);
}
function temNumero(texto: string, parte: string, onde: string) {
  const escapada = parte.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  expect(texto, onde).toMatch(new RegExp(`(?<![\\d−]|\\d[.,])${escapada}(?!\\d|[.,]\\d)`));
}
const noResumo = (capitulo: string, ...partes: string[]) => {
  const texto = ler(capitulo, "resumo").replaceAll("**", "");
  for (const p of partes) temNumero(texto, p, `${capitulo}, resumo`);
};

/* Uma cache que troca o bloco usado há mais tempo, e quantas leituras faltam. */
function faltas(enderecos: number[], vias = 1) {
  const grupos = Array.from({ length: 16 / vias }, () => [] as number[]);
  let quantas = 0;
  for (const e of enderecos) {
    const bloco = Math.floor(e / 64);
    const grupo = grupos[bloco % grupos.length]!;
    const i = grupo.indexOf(bloco);
    if (i >= 0) grupo.splice(i, 1);
    else {
      quantas++;
      if (grupo.length === vias) grupo.shift();
    }
    grupo.push(bloco);
  }
  return quantas;
}
const tabela = (n: number, linhas: boolean) => Array.from({ length: n * n }, (_, k) => (linhas ? k : (k % n) * n + Math.floor(k / n)) * 4);
/* A soma de 5 até 1: o que cada instrução grava, o que ela lê, e se desvia. */
const volta = (ultima: boolean) => [
  { nome: "add", grava: "t1", le: ["t1", "t0"], desvia: false },
  { nome: "addi", grava: "t0", le: ["t0"], desvia: false },
  { nome: "bne", grava: "", le: ["t0"], desvia: !ultima },
];
const SOMA = [
  { nome: "addi", grava: "t0", le: [], desvia: false },
  { nome: "addi", grava: "t1", le: [], desvia: false },
  ...[1, 2, 3, 4, 5].flatMap((k) => volta(k === 5)),
  { nome: "sw", grava: "", le: ["t1"], desvia: false },
];
function ciclosNaLinha(atalho: boolean, desvios: boolean) {
  const pronto: Record<string, number> = {};
  let entra = 0;
  for (const i of SOMA) {
    entra = Math.max(entra + 1, ...i.le.map((r) => pronto[r] ?? 0));
    if (i.grava) pronto[i.grava] = entra + (atalho ? 1 : 3);
    if (i.desvia && desvios) entra += 2;
  }
  return entra + 4;
}
/* A pirâmide de laranjas em MIPS, rodada aqui: a camada n tem n × n. Devolve o total e quantas instruções de cada tamanho. */
function piramide(camadas: number) {
  const vezes = { conta: 0, lw: 0, sw: 0, desvio: 0, salto: 0, mult: 0 };
  const r = { a0: 0, v0: 0, ra: 0, sp: 0, lo: 0 };
  const memoria: Record<number, number> = {};
  /* Cada linha é uma instrução: o tamanho dela, o que faz e, se desvia, para onde. */
  const programa: [keyof typeof vezes, () => number | void][] = [
    ["conta", () => void (r.sp = 4096)],
    ["conta", () => void (r.a0 = camadas)],
    ["salto", () => ((r.ra = 3), 5)], //          jal laranjas
    ["sw", () => void (memoria[0] = r.v0)],
    ["salto", () => 99], //                       j fim
    ["desvio", () => (r.a0 !== 0 ? 8 : undefined)], // laranjas: bne $a0, $zero, resto
    ["conta", () => void (r.v0 = 0)],
    ["salto", () => r.ra], //                     jr $ra
    ["conta", () => void (r.sp -= 8)], //         resto:
    ["sw", () => void (memoria[r.sp] = r.ra)],
    ["sw", () => void (memoria[r.sp + 4] = r.a0)],
    ["conta", () => void (r.a0 -= 1)],
    ["salto", () => ((r.ra = 13), 5)], //         jal laranjas
    ["lw", () => void (r.a0 = memoria[r.sp + 4]!)],
    ["lw", () => void (r.ra = memoria[r.sp]!)],
    ["conta", () => void (r.sp += 8)],
    ["mult", () => void (r.lo = r.a0 * r.a0)],
    ["conta", () => void (r.a0 = r.lo)], //       mflo
    ["conta", () => void (r.v0 += r.a0)],
    ["salto", () => r.ra],
  ];
  for (let pc = 0; pc < programa.length;) {
    const [tipo, faz] = programa[pc]!;
    vezes[tipo]++;
    pc = faz() ?? pc + 1;
  }
  return { total: memoria[0]!, vezes, instrucoes: Object.values(vezes).reduce((a, b) => a + b, 0) };
}

describe("os gabaritos de Organização de Computadores", () => {
  it("capítulo 1: tempo, ganho e o valor do meio", () => {
    confere(RAPIDO, 1, ([milhoes, ciclos, ghz]) => [milhoes! * ciclos!, `${br((milhoes! * ciclos!) / (ghz! * 1000))} s`]);
    confere(RAPIDO, 2, ([ghzVelho, media, ghzNovo]) => {
      const cada = media! / ghzVelho!;
      expect(ghzNovo).toBeLessThan(ghzVelho!);
      return [
        `${br(media!)} ÷ ${br(ghzVelho!)} = ${br(cada)} nanossegundo`,
        `${br(cada)} × ${br(ghzNovo!)} = ${(cada * ghzNovo!).toFixed(1).replace(".", ",")} ciclos`,
      ];
    });
    confere(RAPIDO, 3, ([menos, antes, depois]) => {
      const fica = 1 - menos! / 100;
      return [`${br(fica)} × ${br(depois!)} = ${br(fica * depois!)}`, `${br(100 - (100 * fica * depois!) / antes!)}% menos tempo`];
    });
    confere(RAPIDO, 5, ([total, antes, depois]) => {
      const novo = total! - antes! + depois!;
      return [`para ${br(novo)} ms`, `${br(total! / novo)} vez`, `foram ${antes! / depois!} vezes`];
    });
    confere(RAPIDO, 6, ([parte]) => [`Sobram ${100 - parte!}%`, `= ${br(100 / (100 - parte!))} vezes`, `Os ${100 - parte!}% mandam`]);
    confere(RAPIDO, 7, (t) => {
      const ordem = [...t].sort((a, b) => a - b);
      return [`do meio, ${ordem[2]} ms`, `um de ${ordem[4]}`, `A média, ${Math.floor(t.reduce((a, b) => a + b, 0) / t.length)}`];
    });
    const media = 0.6 * 1 + 0.3 * 4 + 0.1 * 2;
    expect(media).toBeCloseTo(2);
    noResumo(
      RAPIDO,
      "= 100 ms",
      "Tempo: 70 ms",
      `Tempo: ${br((100 * (0.6 + 0.3 * 6 + 0.2)) / 3, 1)} ms`,
      `${700 + 200 + 10} ms`,
      `${350 + 200 + 100} ms`,
    );
  });

  it("capítulo 2: campos, endereços e quantas instruções", () => {
    const palavra = parseInt(/`([0-9a-f]{8})`/.exec(exercicio(LINGUA, 1).enunciado)![1]!, 16);
    const reg = (n: number) => `$t${n - 8}`;
    const [de, para] = [(palavra >>> 21) & 31, (palavra >>> 16) & 31];
    confere(LINGUA, 1, () => [
      `\`${bits(palavra >>> 26, 6)}\` é ${palavra >>> 26}`,
      `${de} (t${de - 8}), ${para} (t${para - 8})`,
      `é ${br(comSinal(palavra, 16))}`,
      `addi ${reg(para)}, ${reg(de)}, ${comSinal(palavra, 16)}`,
    ]);
    const vezes = Number(/por (\d+) sem/.exec(exercicio(LINGUA, 2).enunciado)![1]);
    confere(LINGUA, 2, () => [`sll $t0, $t0, ${Math.log2(vezes)}`]);
    confere(LINGUA, 4, ([indice, comeco, bytes]) => [
      `${comeco} + ${indice} × ${bytes} = ${comeco! + indice! * bytes!}`,
      `com ${comeco} em s0`,
      `${indice! * bytes!}($s0)`,
    ]);
    confere(LINGUA, 5, () => [`de ${br(-(2 ** 15))} a ${br(2 ** 15 - 1)}`]);
    expect(Number(/zero, (\d+)`/.exec(exercicio(LINGUA, 5).enunciado)![1])).toBeGreaterThan(2 ** 15 - 1);
    confere(LINGUA, 6, ([n]) => [`3 × ${n} + 1 = ${2 + 3 * n! + 1}`]);
    const { total, instrucoes } = piramide(5);
    expect(total).toBe([1, 2, 3, 4, 5].reduce((s, n) => s + n * n, 0));
    noResumo(
      LINGUA,
      `${SOMA.length} instruções executadas`,
      `${(10 * 11) / 2}, em ${2 + 3 * 10 + 1} instruções`,
      `pirâmide de 5 camadas dá ${total} laranjas, em ${instrucoes} instruções`,
      "fica com 42",
    );
  });

  it("capítulo 3: bits, sinal, corte e frações", () => {
    confere(NUMEROS, 1, ([a, b]) => {
      const parcelas = [0, 1, 2].filter((k) => (b! >> k) & 1).map((k) => a! << k);
      return [`O ${b} é \`${bits(b!, 3)}\``, `parcelas ${parcelas.join(" e ")}`, `Dá ${a! * b!}`];
    });
    confere(NUMEROS, 2, ([n, de, para]) => [`\`${bits(n!, de!)}\` vira \`${bits(n!, para!)}\``, `daria ${n! & (2 ** de! - 1)}`]);
    confere(NUMEROS, 3, ([n, quantos]) => [`por ${2 ** quantos!}: ${n! % 2 ** quantos!}`, `O ${n} é \`${n!.toString(2)}\``]);
    confere(NUMEROS, 4, ([n, quantos]) => [
      `Troca: \`${bits(~n!, quantos!)}\``,
      `Mais 1: \`${bits(~n! + 1, quantos!)}\``,
      `próprio ${br(comSinal(-n!, quantos!))}`,
    ]);
    confere(NUMEROS, 7, ([a, b]) => [
      "São 1/2 e 1/4",
      `${a!.toString(2).replace(".", ",")} e ${b!.toString(2).replace(".", ",")}`,
      `Somam ${(a! + b!).toString(2).replace(".", ",")}`,
    ]);
    noResumo(
      NUMEROS,
      br(comSinal(40000, 16)),
      `| 13 | ${23 * 13} |`,
      `\`${bits(Math.floor(100 / 7), 7)}\` é ${Math.floor(100 / 7)}`,
      `resto, ${100 % 7}`,
      String(0.1 + 0.2),
      br(Math.fround(16777217)),
    );
  });

  it("capítulo 4: os fios da tabela, o desvio e o ciclo", () => {
    const linhas = ler(PROCESSADOR, "resumo")
      .split("\n")
      .filter((l) => l.startsWith("|"))
      .map((l) =>
        l
          .split("|")
          .slice(1, -1)
          .map((c) => c.trim().replace(/[`*]/g, "")),
      );
    const topo = linhas.find((l) => ["add", "lw", "sw", "beq"].every((i) => l.includes(i)))!;
    const fios = linhas.filter((l) => /^(RegDst|ALUSrc|MemtoReg|RegWrite|MemRead|MemWrite|Branch)/.test(l[0]!));
    expect(fios).toHaveLength(7);
    const fio = (nome: string, instrucao: string) => fios.find((l) => l[0]!.startsWith(nome))![topo.indexOf(instrucao)];
    // O addi não está na tabela: a resposta sai por eliminação, fio por fio.
    expect([fio("RegWrite", "sw"), fio("ALUSrc", "add"), fio("MemRead", "lw")]).toEqual(["0", "0", "1"]);
    expect(exercicio(PROCESSADOR, 1).resposta).toMatch(/^`addi`\./);
    const nunca = fios.filter((l) => ["add", "lw"].every((i) => l[topo.indexOf(i)] !== "1")).map((l) => /^\w+/.exec(l[0]!)![0]);
    expect(exercicio(PROCESSADOR, 2).resposta).toContain(`${nunca.join(" e ")}.`);
    expect(["0", "1"]).not.toContain(fio("RegDst", "sw"));
    confere(PROCESSADOR, 4, ([pc, salto]) => [`${pc} + 4 + (${br(salto!)} × 4) = ${pc! + 4 + salto! * 4}`]);
    const [endereco] = numeros(exercicio(PROCESSADOR, 6).enunciado);
    expect(endereco! % 4).not.toBe(0);
    confere(PROCESSADOR, 6, () => ["múltiplo de 4"]);
    confere(PROCESSADOR, 7, (etapas) => {
      const soma = etapas.reduce((a, b) => a + b, 0);
      return [`${br(soma)} picossegundos: ${br(1000 / soma)} GHz`];
    });
  });

  it("capítulo 5: a linha, as esperas e as apostas", () => {
    confere(LINHA, 1, () => ["10 + 4 = 14 ciclos"]);
    expect(exercicio(LINHA, 1).enunciado).toMatch(/^Dez instruções/);
    const esperas = (noMeio: number) => ["nenhuma", "uma", "duas"][Math.max(0, 2 - noMeio)]!;
    expect(exercicio(LINHA, 2).resposta.toLowerCase()).toBe(
      `${esperas(0)}. se houver uma instrução independente no meio, ${esperas(1)}. com duas no meio, ${esperas(2)}.`,
    );
    confere(LINHA, 4, ([voltas]) => [`erra ${voltas! - 1}, e perde ${(voltas! - 1) * 2} ciclos`, "perde 2"]);
    const etapas = numeros(/Com tempos de ([^:]+) picossegundos/.exec(ler(LINHA, "resumo"))![1]!);
    const maior = Math.max(...etapas);
    confere(LINHA, 5, ([tira]) => {
      const novo = Math.max(...etapas.map((t) => (t === maior ? t - tira! : t)));
      return [`de ${maior} para ${maior - tira!}`, `cai para ${novo}`, `continuaria em ${maior}`];
    });
    const ideal = ciclosNaLinha(true, false);
    const semAtalho = ciclosNaLinha(false, true);
    const comAtalho = ciclosNaLinha(true, true);
    confere(LINHA, 6, () => [`${comAtalho} ÷ ${SOMA.length} = ${br(comAtalho / SOMA.length)}`, `${br(5 / 3)} também`]);
    noResumo(
      LINHA,
      `| ideal | 0 | 0 | ${ideal} |`,
      `| sem atalho | ${semAtalho - comAtalho} | ${comAtalho - ideal} | ${semAtalho} |`,
      `| com atalho | 0 | ${comAtalho - ideal} | ${comAtalho} |`,
    );
    noResumo(LINHA, `${br(SOMA.length * 1000)} picossegundos`, `${comAtalho} × ${maior} = ${br(comAtalho * maior)}`);
  });

  it("capítulo 6: blocos, lugares, páginas e faltas", () => {
    confere(CACHE, 1, ([acerto, mais, parte]) => [
      `${acerto} + ${br(parte! / 100)} × ${mais} = ${br(acerto! + (parte! / 100) * mais!)} ciclos`,
    ]);
    confere(CACHE, 2, ([blocos, bytes, endereco]) => {
      const bloco = Math.floor(endereco! / bytes!);
      return [
        `÷ ${bytes} = ${bloco}`,
        `sobram ${endereco! % bytes!}`,
        `por ${blocos} = ${bloco % blocos!}`,
        `byte ${endereco! % bytes!} do bloco ${bloco}`,
      ];
    });
    confere(CACHE, 3, () => ["blocos 16, 32, 48", `${br(16 * 64)} em ${br(16 * 64)}`]);
    confere(CACHE, 5, ([quantos, cabe]) => {
      const uma = Array.from({ length: quantos! }, (_, k) => k * 4);
      expect(quantos! * 4).toBeGreaterThan(cabe!);
      expect(faltas([...uma, ...uma])).toBe(2 * faltas(uma));
      return [`São ${br(quantos! * 4)} bytes`];
    });
    confere(CACHE, 6, ([pagina, endereco]) => {
      const posicao = endereco! % pagina!;
      return [`página ${Math.floor(endereco! / pagina!)}`, `posição ${posicao}`, `= ${posicao}`];
    });
    confere(CACHE, 7, ([endereco]) => [`página ${Math.floor(endereco! / 4096)}`]);
    const porLinhas = faltas(tabela(64, true));
    const porColunas = faltas(tabela(64, false));
    noResumo(
      CACHE,
      `÷ 16 = ${porLinhas} faltas`,
      `${br(porColunas)} faltas`,
      `× 100 = ${br(1 + (porLinhas / 4096) * 100)}`,
      `= ${1 + (porColunas / 4096) * 100}`,
    );
    expect([faltas(tabela(16, true)), faltas(tabela(16, false))]).toEqual([16, 16]);
    const briga = Array.from({ length: 20 }, (_, k) => (k % 2) * 1024);
    noResumo(
      CACHE,
      "têm 16 faltas",
      `20 leituras, ${faltas(briga)} faltas`,
      `${faltas(briga, 2)} faltas e ${20 - faltas(briga, 2)} acertos`,
    );
    for (const vias of [1, 4, 16])
      noResumo(CACHE, `| ${vias} | ${16 / vias} | ${78 % (16 / vias)} | ${Math.floor(78 / (16 / vias))} | ${vias} |`);
    noResumo(
      CACHE,
      `| ${br(4000)} | 64 |`,
      `| ${br(Math.ceil(4000 / 64) * 64)} |`,
      `| ${br(1000 * 64)} |`,
      `página 2, posição ${br(10000 - 2 * 4096)}`,
      `= ${br(7 * 4096 + (10000 % 4096))}`,
    );
  });

  it("capítulo 7: o disco, os avisos, a reserva e a chance", () => {
    confere(DISCO, 1, ([voltas]) => [`= ${br(60 / voltas!, 3)} segundo, ou ${br(60000 / voltas!)} ms`, `leva ${br(30000 / voltas!)} ms`]);
    confere(DISCO, 2, ([cada]) => [`÷ ${br(cada!)} ms`, `perto de ${Math.round(1000 / cada!)} leituras`]);
    const [ghz, pergunta] = numeros(/Um processador de (\d+ GHz gasta \d+) ciclos/.exec(ler(DISCO, "resumo"))![1]!);
    const parte = (vezes: number) => `${br((vezes * pergunta!) / (ghz! * 1e7), 4)}%`;
    expect(exercicio(DISCO, 3).enunciado).toContain("mil vezes por segundo");
    confere(DISCO, 3, () => [`${pergunta} mil ciclos: ${parte(1000)}`]);
    const [um, dois, reserva] = exercicio(DISCO, 5)
      .enunciado.match(/[01]{4}/g)!
      .map((b) => parseInt(b, 2)) as [number, number, number];
    confere(DISCO, 5, () => [`= \`${bits(um ^ dois, 4)}\``, `\`${bits(reserva, 4)}\`: \`${bits(um ^ dois ^ reserva, 4)}\``]);
    confere(DISCO, 6, ([quebra]) => {
      const nenhum = (1 - quebra! / 100) ** 4;
      return [`${br(1 - quebra! / 100)}⁴ ≈ ${br(nenhum, 3)}`, `é ${br(100 * (1 - nenhum), 1)}%`];
    });
    confere(DISCO, 8, ([pedidos, ms]) => [
      `Em fila, ${(pedidos! * ms!) / 1000} segundos`,
      `${pedidos! / 10} rodadas de ${ms} ms: ${((pedidos! / 10) * ms!) / 1000} segundo`,
    ]);
    const chegar = 8 + 60000 / 7200 / 2;
    const levar = 4096 / 150000;
    noResumo(
      DISCO,
      `| ${br(60000 / 7200 / 2)} ms |`,
      `| ${br(chegar + levar, 1)} ms |`,
      `= ${br(chegar + levar, 1)} segundos`,
      `= ${br(chegar + 1000 * levar, 1)} ms`,
    );
    noResumo(
      DISCO,
      `| 5 | ${(5 * pergunta!) / 1000} mil | ${parte(5)} |`,
      `| 200 mil | ${(200000 * pergunta!) / 1e6} milhões | ${parte(200000)} |`,
      `= ${br((4096 / 4) * pergunta!)} ciclos`,
    );
    for (const bytes of [8, 64]) noResumo(DISCO, `= ${6 + bytes / 8} | ${Math.round((100 * bytes) / (6 + bytes / 8))} |`);
  });

  it("capítulo 8: batidas por instrução, médias e quem ganha", () => {
    const resumo = ler(BATIDAS, "resumo").replaceAll("**", "");
    const de = (nome: string) => Number(new RegExp(`^\\| \`${nome}\` \\|.*\\| (\\d) \\|$`, "m").exec(resumo)![1]);
    const batidas: Record<string, number> = { add: de("add"), addi: de("add"), lw: de("lw"), sw: de("sw"), bne: de("beq") };
    confere(BATIDAS, 1, () => [`São ${batidas.add} batidas`, `= ${3 * batidas.add!}`]);
    let media = 0;
    const umaCasa = (n: number) => n.toFixed(1).replace(".", ",");
    confere(BATIDAS, 2, (_, enunciado) => {
      expect(enunciado).toContain("um `lw`, um `sw`, dois `addi` e um `bne`");
      const cada = [batidas.lw!, batidas.sw!, batidas.addi!, batidas.addi!, batidas.bne!];
      const soma = cada.reduce((a, b) => a + b, 0);
      media = soma / cada.length;
      return [`(${cada.join(" + ")}) ÷ ${cada.length} = ${soma} ÷ ${cada.length} = ${umaCasa(media)}`];
    });
    confere(BATIDAS, 3, ([m, batida, unico]) => {
      expect(m).toBeCloseTo(media);
      return [
        `${umaCasa(m!)} × ${batida} = ${br(m! * batida!)}`,
        m! * batida! > unico! ? "O ciclo único ganha" : "As várias etapas ganham",
      ];
    });
    confere(BATIDAS, 4, () => [`÷ ${umaCasa(media)} = ${br(1000 / media, 1)}`, `menor que ${br(1000 / media)} picossegundos`]);
    confere(BATIDAS, 5, () => [`somariam ${200 + 100}`]);
    confere(BATIDAS, 6, () => ["EPC + 4"]);
    const total = SOMA.reduce((s, i) => s + batidas[i.nome]!, 0);
    const linha = ciclosNaLinha(true, true);
    noResumo(
      BATIDAS,
      `| ${total} | 300 | ${br(total * 300)} |`,
      `| ${linha} | 300 | ${br(linha * 300)} |`,
      `${total} ÷ ${SOMA.length} = ${br(total / SOMA.length)}`,
      br((total / SOMA.length) * 300, 0),
    );
    /* A multiplicação busca, entende e faz as contas, uma por batida. */
    const { vezes, instrucoes } = piramide(5);
    const naPiramide = (contas: number) =>
      vezes.conta * batidas.add! +
      vezes.lw * batidas.lw! +
      vezes.sw * batidas.sw! +
      (vezes.desvio + vezes.salto) * batidas.bne! +
      vezes.mult * (2 + contas);
    noResumo(
      BATIDAS,
      `= ${br(250 + 150 + 32 * 200 + 100)}`,
      `| ${instrucoes} | 6.900 | ${br(instrucoes * 6900)} |`,
      `| ${naPiramide(32)} | 300 | ${br(naPiramide(32) * 300)} |`,
      `são ${naPiramide(32)} batidas`,
      `${naPiramide(8)} e ${naPiramide(1)}`,
    );
  });
});
