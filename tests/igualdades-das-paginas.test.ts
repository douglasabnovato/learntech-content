/* igualdades-das-paginas.test.ts — toda conta escrita por extenso nas páginas das disciplinas é refeita.
   Regra do arredondamento: com "=", resultado inteiro tem de ser exato; com "≈", porcentagem ou casas depois da vírgula,
   vale até meia unidade da última casa escrita.
   Regra das unidades: o nome da unidade não entra na conta; tempo é convertido (ms, s, min, h).
   Para ver o que o leitor não soube ler: LISTAR_CONTAS=contas-nao-lidas.txt npx vitest run tests/igualdades-das-paginas.test.ts */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { lerBinarios, lerContasComDa, lerIgualdades, lerResultadoAntes, lerSomas, linhasDaPagina } from "./igualdades";

const PASTA = path.resolve(__dirname, "../content/learn-tech/disciplinas-paginas");

/* Igualdades que, lidas sozinhas, não fecham, e estão certas na página. */
const EXCECOES: [pagina: string, trecho: string, motivo: string][] = [
  [
    "calculo-numerico/o-computador-arredonda/resumo.md",
    "(100 + 0,4) + 0,4 = 100",
    "a máquina de 3 algarismos do capítulo, que arredonda cada passo",
  ],
  ["algoritmos/dados-entrada-e-saida/exercicios.md", "388 / 30 = 12", "divisão inteira do C"],
  ["algoritmos/dados-entrada-e-saida/exercicios.md", "4 / 6 = 0", "divisão inteira do C"],
  ["estrutura-de-dados-1/matriz-esparsa/exercicios.md", "43 / 2 = 21", "divisão inteira, dita na página"],
  ["orientacao-a-objetos/do-arquivo-ao-programa/exercicios.md", "7 / 2 = 3", "divisão inteira do Java"],
  ["algoritmos/dados-entrada-e-saida/exercicios.md", "28 / 12 = 2", "divisão inteira"],
  ["estrutura-de-dados-1/introducao-a-ordenacao/exercicios.md", "364 / 3 = 121", "divisão inteira"],
  ["estrutura-de-dados-1/introducao-a-ordenacao/exercicios.md", "121 / 3 = 40", "divisão inteira"],
  ["estrutura-de-dados-1/pilhas-e-filas/exercicios.md", "3.725 ÷ 60 = 62", "divisão inteira"],
  ["estrutura-de-dados-1/pilhas-e-filas/exercicios.md", "62 ÷ 60 = 1", "divisão inteira"],
  ["estrutura-de-dados-1/pilhas-e-filas/exercicios.md", "1 ÷ 60 = 0", "divisão inteira"],
  ["organizacao-de-computadores/o-mesmo-laco-mais-faltas/exercicios.md", "5.000 ÷ 64 = 78", "divisão inteira"],
  ["orientacao-a-objetos/threads/exercicios.md", "(10 + 3) / 4 = 3", "divisão inteira"],
  ["orientacao-a-objetos/threads/exercicios.md", "(3 + 4) / 5 = 1", "divisão inteira"],
  ["concurso-de-ti/resolver-questao-e-aprender-com-o-erro/resumo.md", "7 × 8 = 54", "exemplo de distração, errado de propósito"],
  ["contas-do-dia-a-dia/quanto-custa-a-viagem/exercicios.md", "5 = 9", "a página diz que é falso: a equação não tem solução"],
  ["estrutura-de-dados-1/grafos/exercicios.md", "24.000 + 8m = 1.000.000", "m é uma letra, e não metros"],
  [
    "probabilidade/quatro-moldes/exercicios.md",
    "C(10, 2) × 0,2² × 0,8⁸ = 45 × 0,04 × 0,168",
    "as parcelas da direita já estão arredondadas",
  ],
  ["probabilidade/sabendo-disso-muda/exercicios.md", "4/52 × 3/51 = 1", "a resposta é 1 em 221"],
  ["teoria-dos-numeros/a-conta-do-relogio/resumo.md", "10 + 5 = 3", "conta do relógio, de 12 em 12"],
  ["teoria-dos-numeros/a-conta-do-relogio/resumo.md", "2 × 3 = 0", "conta com resto por 6"],
  ["teoria-dos-numeros/o-mesmo-numero-outras-roupas/exercicios.md", "3 = 2", "a página diz que isso não acontece em nenhuma base"],
  /* Conta depois de dois-pontos em que o número da frente não é o resultado: lidas uma a uma em 29/12/2026.
     Se uma nova aparecer como erro: ou a conta está errada, ou entra aqui depois de conferida. */
  [
    "algoritmos-e-complexidade/o-caminho-mais-barato-e-a-volta-completa/exercicios.md",
    "4 minutos depois da Feira: 11 + 4",
    "o primeiro número é dado, e não resultado",
  ],
  [
    "algoritmos-e-complexidade/o-que-acontece-quando-dobra/exercicios.md",
    "9 vezes mais tempo: 9 × 6",
    "o primeiro número é dado, e não resultado",
  ],
  ["analise-de-dados/do-numero-a-decisao/exercicios.md", "9 cada: 976 + 95 − 720", "o primeiro número é dado, e não resultado"],
  [
    "arquitetura-de-computadores/muitas-maos-no-mesmo-servico/exercicios.md",
    "8 núcleos: 4 ÷ 8",
    "o primeiro número é dado, e não resultado",
  ],
  ["contas-do-dia-a-dia/dez-por-cento-de-que/exercicios.md", "75%: 1.200 × 0,75", "o primeiro número é dado, e não resultado"],
  [
    "estrutura-de-dados-2/heaps-que-se-juntam/exercicios.md",
    "4 primeiros níveis estão completos: 1 + 2 + 4 + 8",
    "o primeiro número é dado, e não resultado",
  ],
  [
    "estrutura-de-dados-2/quadtree-de-pontos-e-arvore-r/exercicios.md",
    "25 entradas: 2 · 25 · 25",
    "o primeiro número é dado, e não resultado",
  ],
  [
    "interface-humano-computador/cinco-pessoas-e-um-silencio/exercicios.md",
    "2 pontos: 20 × 2,5",
    "o primeiro número é dado, e não resultado",
  ],
  [
    "organizacao-de-computadores/o-mesmo-laco-mais-faltas/resumo.md",
    "1.808: 2 × 4.096 + 1.808",
    "o primeiro número é dado, e não resultado",
  ],
  ["orientacao-a-objetos/threads/exercicios.md", "2 para a A: 4 × 3 / 2", "o primeiro número é dado, e não resultado"],
  [
    "pensamento-computacional/mandar-repetir-e-mandar-escolher/exercicios.md",
    "100 fica de fora: 5.050 − 100",
    "o primeiro número é dado, e não resultado",
  ],
  [
    "pensamento-computacional/uma-imagem-e-uma-tabela/exercicios.md",
    "256 valores para cada um: 256 × 256 × 256",
    "o primeiro número é dado, e não resultado",
  ],
  ["organizacao-de-computadores/numeros-que-nao-cabem/resumo.md", "−6,5 é −1,101 × 2²", "a conta está em binário, e a página diz"],
  /* Contas com "dá", lidas uma a uma em 29/12/2026. */
  ["circuitos-digitais/o-bit-que-denuncia/exercicios.md", "101 ^ 010 dá 111", "ou-exclusivo, bit a bit"],
  ["dispositivos-moveis/do-toque-a-lista/exercicios.md", "6.430 ÷ 64 dá 100", "a página diz que sobra um pedaço"],
  ["estrutura-de-dados-2/hashing-funcoes-e-colisoes/resumo.md", "-1 % 7 dá -1", "resto do C, que segue o sinal"],
  ["linguagens-formais/da-regra-a-arvore/usos-praticos.md", "-2^2 dá 4", "a regra do Excel, dita na página"],
  ["logica-computacional/somar-ate-dar-a-volta/resumo.md", "1 + 1 dá 0", "soma em binário: e vai 1"],
  ["orientacao-a-objetos/do-arquivo-ao-programa/exercicios.md", "20 / 3 daria 6", "divisão inteira do Java"],
  ["orientacao-a-objetos/do-arquivo-ao-programa/resumo.md", "45 / 60 dá 0", "divisão inteira do Java"],
  ["sistemas-distribuidos/muitos-que-parecem-um/exercicios.md", "2*84/3 dá 56%", "o 84 já está em porcentagem"],
  ["teoria-dos-numeros/o-que-sobra/resumo.md", "-17 % 5 dá −2", "resto do JavaScript, do C e do Java, dito na página"],
];

/* Somas e médias ditas em palavras cujas parcelas não estão ao lado, lidas e conferidas à mão em 29/12/2026.
   Se uma nova aparecer aqui em baixo como erro: ou a conta está errada, ou entra nesta lista depois de conferida. */
const SEM_PARCELAS = new Set([
  "calculo-2/ate-o-infinito/usos-praticos.md | média dá 2,6",
  "analise-de-dados/o-cliente-do-meio/exercicios.md | média é 7,5",
  "analise-de-dados/o-cliente-do-meio/usos-praticos.md | média é 5",
  "analise-de-dados/quanto-pode-ser-sorte/exercicios.md | média é 40",
  "analise-de-dados/quanto-pode-ser-sorte/resumo.md | média é de 23",
  "arquitetura-de-computadores/contar-com-dois-dedos/exercicios.md | soma é 103",
  "big-data-em-python/dividir-a-conta-entre-muitos/usos-praticos.md | média das médias dá 4,5",
  "estrutura-de-dados-1/introducao-e-complexidade/exercicios.md | soma é 4",
  "estrutura-de-dados-2/hashing-que-cresce/exercicios.md | soma é 1.023",
  "estrutura-de-dados-2/hashing-que-cresce/exercicios.md | soma é 4.500",
  "introducao-a-analise-de-sistemas/siga-o-papel/resumo.md | soma dá 59",
  "introducao-a-analise-de-sistemas/um-relatorio-que-ninguem-usa/exercicios.md | média de vendas é 60",
  "ler-em-ingles/um-livro-curto-em-outra-lingua/resumo.md | soma dá 60",
  "logica-computacional/somar-ate-dar-a-volta/exercicios.md | soma é 11101100",
  "matematica-e-logica/por-que-e-sempre-assim/exercicios.md | soma dá 5.050",
  "matematica-e-logica/por-que-e-sempre-assim/resumo.md | soma é 2",
  "montagem-e-manutencao/a-mesa-a-gaveta-e-o-deposito/exercicios.md | média é 14",
  "organizacao-de-computadores/numeros-que-nao-cabem/resumo.md | soma dá 0",
  "probabilidade/quanto-isso-balanca/usos-praticos.md | média de x é 9",
  "probabilidade/uma-familia-de-curvas/exercicios.md | média é 1,65",
  "sistemas-de-informacao-e-sociedade/quando-o-sistema-erra-com-alguem/exercicios.md | média é 700",
  "sistemas-operacionais-ads/quem-passa-na-frente/exercicios.md | soma é 1,15",
]);

const paginas = (fs.readdirSync(PASTA, { recursive: true }) as string[])
  .filter((f) => f.endsWith(".md"))
  .map((f) => ({ nome: f.replaceAll("\\", "/"), linhas: linhasDaPagina(fs.readFileSync(path.join(PASTA, f), "utf8")) }));

describe("As contas escritas nas páginas das disciplinas", () => {
  it("cada igualdade que dá para ler está certa", () => {
    const erros: string[] = [];
    const naoLidas: string[] = [];
    const usadas = new Set<number>();
    let certas = 0;
    for (const { nome, linhas } of paginas) {
      for (const { n, texto } of linhas) {
        const { lidas, naoLidas: fora } = lerIgualdades(texto);
        const comDa = lerContasComDa(texto);
        for (const l of [...lidas, ...lerBinarios(texto), ...lerResultadoAntes(texto), ...comDa.lidas]) {
          const excecao = EXCECOES.findIndex(([pagina, trecho]) => pagina === nome && trecho === l.trecho);
          if (l.certa) certas++;
          else if (excecao >= 0) usadas.add(excecao);
          else erros.push(`${nome}:${n} — ${l.trecho}`);
        }
        naoLidas.push(...[...fora, ...comDa.naoLidas].map((l) => `${l.motivo} | ${nome}:${n} | ${l.trecho}`));
      }
      const blocos = linhas
        .map((l) => l.texto)
        .join("\n")
        .split(/^#{2,3} /m);
      for (const s of blocos.flatMap(lerSomas)) {
        if (s.certa) certas++;
        else if (SEM_PARCELAS.has(`${nome} | ${s.trecho}`)) naoLidas.push(`soma ou média sem as parcelas ao lado | ${nome} | ${s.trecho}`);
        else erros.push(`${nome} — "${s.trecho}": nenhuma lista de números do trecho dá esse valor`);
      }
    }
    if (process.env.LISTAR_CONTAS) {
      const motivos = new Map<string, number>();
      for (const l of naoLidas) motivos.set(l.split(" | ")[0]!, (motivos.get(l.split(" | ")[0]!) ?? 0) + 1);
      const resumo = [
        `${certas} conferidas, ${EXCECOES.length} exceções, ${naoLidas.length} não lidas`,
        ...[...motivos].sort((a, b) => b[1] - a[1]).map(([m, q]) => `${q} · ${m}`),
      ];
      fs.writeFileSync(process.env.LISTAR_CONTAS, [...resumo, "", ...naoLidas.sort()].join("\n"));
    }
    expect(erros).toEqual([]);
    /* Exceção que não aparece mais na página sai da lista. */
    expect(EXCECOES.filter((_, i) => !usadas.has(i))).toEqual([]);
    /* Se o leitor quebrar, ele lê menos, e não passa calado. Hoje são 1.358: ao mudar as páginas, acerte o piso. */
    expect(certas).toBeGreaterThanOrEqual(1354);
  });

  it.each([
    ["3 × 4 = 12, e 39 + 5 = 44", 2],
    ["15% de 80 = 12", 1],
    ["2³² = 4.294.967.296", 1],
    ["1.200 ÷ 7 ≈ 171,4", 1],
    ["17 mod 5 = 2 e 17 % 5 = 2", 2],
    ["1/2 + 1/3 = 5/6", 1],
    ["13^865 ≡ 13 (mod 247)", 1],
    ["1 + 2 + … + 100 = 5.050", 1],
    ["C(5, 2) = 10 e 4! = 24", 2],
    ["R$ 10 × 3 = R$ 30", 1],
    ["100 milhões × 2 ÷ 2 bilhões = 100 ms", 1],
    ["raiz(9) + √16 = 7", 1],
    ["1011₂ = 11", 1],
  ])("lê %s", (texto, quantas) => {
    const { lidas, naoLidas } = lerIgualdades(texto);
    expect(naoLidas).toEqual([]);
    expect(lidas.map((l) => l.certa)).toEqual(Array(quantas).fill(true));
  });

  it.each([
    "3 × 4 = 13",
    "15% de 80 = 13",
    "2³ = 9",
    "1.200 ÷ 7 ≈ 171,5",
    "17 mod 5 = 3",
    "1/2 + 1/3 = 4/6",
    "12 ≡ 1 (mod 10)",
    "1 + 2 + … + 100 = 5.051",
    "10 ÷ 4 = 2",
  ])("acusa %s", (texto) => {
    expect(lerIgualdades(texto).lidas.map((l) => l.certa)).toEqual([false]);
  });

  it.each(["x + 3 = 5", "f(3) = 16", "v[2] = 9", "raiz de 300 = 17,3", "ln 0,4 = 0,92", "n × 3 = 12"])(
    "diz que não sabe ler %s",
    (texto) => {
      const { lidas, naoLidas } = lerIgualdades(texto);
      expect([lidas.length, naoLidas.length]).toEqual([0, 1]);
    },
  );

  it.each([
    "o endereço físico é 24.586: 24.576 + 10.",
    "cerca de 7,33 minutos: 22 ÷ 3.",
    "são 4 peças no total: 3 + 1.",
    "45 é 32 + 8 + 4 + 1.",
    "7 + 28 + 56 = 91, que é 7 · 13.",
  ])("lê o resultado que vem antes: %s", (texto) => {
    expect(lerResultadoAntes(texto).map((l) => l.certa)).toEqual([true]);
    /* Com o último algarismo da conta trocado, acusa. */
    const torto = texto.replace(/(\d)\.$/, (_, d) => `${(Number(d) + 1) % 10}.`);
    expect(lerResultadoAntes(torto).map((l) => l.certa)).toEqual([false]);
  });

  it.each([
    "a aula é às 14:30 - 15:10.",
    "às 14: 30 pessoas.",
    "- 5: 3 + 4.",
    "1. 2: 5 × 4.",
    "Com 4 núcleos: 2 + 8 ÷ 4.",
    "some de 0 a 999: 999 × 1.000 ÷ 2.",
    "Altura 5: 1 + 7 + 4.",
    "Avisar dá 24: 100*2 dá 200.",
    "voltas 5: 3 + 4 = 7.",
    "até 512 valores e 1: 1 + 2 + 4 + … + 512.",
    "o limite em 4: 1/2.",
    "entregue no dia 9: 24/12/2026.",
    "páginas 3: 10-12.",
    "a cadeia 0: 01*0.",
    "são 3: 4, 5 e 6.",
  ])("não toma por conta: %s", (texto) => {
    expect(lerResultadoAntes(texto)).toEqual([]);
  });

  it.each([
    ["Avisar: 3*8 dá 24. Perguntar: 100*2 dá 200.", 2],
    ["100 ÷ 8 dá 12, resto 4", 1],
    ["`2**32 / 2**16` dá 65.536.", 1],
    ["são `0.9*10 + 0.1*210` dá 30 ms;", 1],
    ["2.000 ÷ 300 dá 6,67.", 1],
    ["5 × 2 e 2 × 5 dão 10, mas", 1],
    ["para [8.192 linhas](https://exemplo.example/a), `64000/8192` dá 7,8 milionésimos", 1],
  ])("lê a conta com dá: %s", (texto, quantas) => {
    expect(lerContasComDa(texto).lidas.map((l) => l.certa)).toEqual(Array(quantas).fill(true));
  });

  it.each([
    "3*8 dá 25.",
    "100 ÷ 8 dá 12, resto 5",
    "100 ÷ 8 dá 12.",
    "100 ÷ 8 dá 11, resto 12",
    "`2**32 / 2**16` dá 65.535.",
    "2.000 ÷ 300 dá 6,68.",
  ])("acusa a conta com dá: %s", (texto) => {
    expect(lerContasComDa(texto).lidas.map((l) => l.certa)).toEqual([false]);
  });

  it.each([
    ["0.1 + 0.2 dá 0.30000000000000004", true],
    ["0.1 + 0.2 dá 0.30000000000000014", false],
    ["0.1 + 0.2 dá 0.3000000000000001", false],
    ["1 ÷ 3 dá 0,3333333333333333", true],
    ["1 ÷ 3 dá 0,3333333333333343", false],
    ["0.1 + 0.2 dá 0.3", true],
  ])("confere até a última casa escrita: %s", (texto, certa) => {
    expect(lerContasComDa(texto).lidas.map((l) => l.certa)).toEqual([certa]);
  });

  it.each(["O 6 dá 3 voltas.", "A linha 4 dá 10 no total.", "Das 14:30 dá 2 horas."])("não toma por conta com dá: %s", (texto) => {
    expect(lerContasComDa(texto)).toEqual({ lidas: [], naoLidas: [] });
  });

  it("somas em palavras e números em binário", () => {
    expect(lerSomas("O resto de 987.654 por 9. A soma é 39.")[0]!.certa).toBe(true);
    expect(lerSomas("O resto de 987.654 por 9. A soma é 38.")[0]!.certa).toBe(false);
    expect(lerBinarios("22 é 10110, e os 3 primeiros bits são 101, que valem 5.").map((l) => l.certa)).toEqual([true, true]);
    expect(lerBinarios("os bits são 101, que valem 6.")[0]!.certa).toBe(false);
  });
});
