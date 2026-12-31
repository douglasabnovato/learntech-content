/* gabaritos-estrutura-de-dados-2.test.ts — as respostas de Estrutura de Dados II refeitas: cada estrutura é montada a partir do enunciado. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { br, conferir, exercicio, numeros, type Caso } from "./gabaritos";

const ED = "estrutura-de-dados-2";
const confere = (capitulo: string, casos: Caso[]) => conferir(ED, capitulo, casos);
const enunciado = (capitulo: string, n: number) => exercicio(ED, capitulo, n).enunciado;
const ate = (n: number, inicio = 0) => Array.from({ length: n }, (_, i) => i + inicio);
const soma = (l: number[]) => l.reduce((s, x) => s + x, 0);
const e = (l: (string | number)[]) => (l.length > 1 ? `${l.slice(0, -1).join(", ")} e ${l.at(-1)}` : String(l[0]));
const codigos = (texto: string) => [...texto.matchAll(/`([^`]+)`/g)].map((m) => m[1]!);
/* A lista de números que vem depois de uma palavra: "Insira 10, 17 e 4" vira [10, 17, 4]. */
const lista = (texto: string, depoisDe: string) =>
  numeros(texto.slice(texto.indexOf(depoisDe) + depoisDe.length).match(/^\D*?(\d+(?:(?:, | e )\d+)*)/)![1]!);
/* O exercício inteiro, do título à última linha. */
function inteiro(capitulo: string, n: number) {
  const arquivo = path.resolve(__dirname, `../content/learn-tech/disciplinas-paginas/${ED}/${capitulo}/exercicios.md`);
  const partes = fs.readFileSync(arquivo, "utf8").split(/^### /m);
  return partes.find((t) => t.startsWith(`${n}. `))!;
}
/* Trechos que ficam na resolução, como as linhas de uma tabela. */
function naPagina(capitulo: string, n: number, ...trechos: string[]) {
  const texto = inteiro(capitulo, n);
  for (const t of trechos) expect(texto, `${capitulo}, exercício ${n}`).toContain(t);
}

describe("Os gabaritos de Estrutura de Dados II", () => {
  it("achar um texto: força bruta, KMP, Horspool, Sunday e restos", () => {
    const TEXTO = "achar-um-texto";
    const janelas = (t: string, p: string) => ate(t.length - p.length + 1);
    const ocorre = (t: string, p: string) => janelas(t, p).filter((i) => t.startsWith(p, i));
    const ateDiferir = (a: string, b: string) => [...a].findIndex((c, i) => c !== b[i]) + 1 || a.length;
    const prefixos = (p: string) =>
      ate(p.length, 1).map((n) =>
        ate(n)
          .filter((k) => p.slice(0, k) === p.slice(n - k, n))
          .at(-1)!,
      );
    const horspool = (p: string) => (c: string) =>
      p.lastIndexOf(c, p.length - 2) < 0 ? p.length : p.length - 1 - p.lastIndexOf(c, p.length - 2);
    const sunday = (p: string) => (c: string) => p.length - p.lastIndexOf(c);
    const inverte = (t: string) => [...t].reverse().join("");
    function buscaHorspool(t: string, p: string) {
      let comparacoes = 0;
      const achou: number[] = [];
      for (let i = 0; i <= t.length - p.length; i += horspool(p)(t[i + p.length - 1]!)) {
        comparacoes += ateDiferir(inverte(p), inverte(t.slice(i, i + p.length)));
        if (t.startsWith(p, i)) achou.push(i);
      }
      return { comparacoes, achou };
    }
    confere(TEXTO, [
      [
        1,
        (_, texto) => {
          const [p, t] = codigos(texto) as [string, string];
          const contas = janelas(t, p).map((i) => ateDiferir(p, t.slice(i, i + p.length)));
          return [`${soma(contas)} comparações. O padrão está na posição ${e(ocorre(t, p))}.`];
        },
      ],
      [2, ([letras, as]) => [`${letras! - as!} · ${as! + 1} = ${br((letras! - as!) * (as! + 1))}`]],
      [3, (_, texto) => [`${prefixos(codigos(texto)[0]!).join(", ")}.`]],
      [
        4,
        (_, texto) => {
          const [p, t] = codigos(texto) as [string, string];
          let [i, j, comparacoes] = [0, 0, 0];
          const andou: number[] = [];
          while (j < p.length) {
            comparacoes++;
            if (t[i] === p[j]) [i, j] = [i + 1, j + 1];
            else if (j) {
              andou.push(j - prefixos(p)[j - 1]!);
              j = prefixos(p)[j - 1]!;
            } else i++;
          }
          expect(ocorre(t, p)).toEqual([i - j]);
          return [`${andou[0]} casas. No fim, o padrão é achado na posição ${i - j}, com ${comparacoes} comparações.`];
        },
      ],
      [5, (_, texto) => [`nas posições ${e(ocorre(codigos(texto)[1]!, codigos(texto)[0]!))}.`]],
      [
        6,
        (_, texto) => {
          const salto = horspool(codigos(texto)[0]!);
          return [`C = ${salto("C")}, A = ${salto("A")}, S = ${salto("S")} e todas as outras = ${salto("O")}, até o O`];
        },
      ],
      [
        7,
        (_, texto) => {
          const { achou, comparacoes } = buscaHorspool(codigos(texto)[1]!, codigos(texto)[0]!);
          return [`posição ${e(achou)}, com ${comparacoes} comparações.`];
        },
      ],
      [8, ([letras], texto) => [`${buscaHorspool("A".repeat(letras!), codigos(texto)[0]!).comparacoes}, o mesmo que`]],
      [
        9,
        (_, texto) => {
          const [p, t] = codigos(texto) as [string, string];
          const estados = ate(t.length).map((i) => ate(p.length).map((k) => Number(i >= k && t.slice(i - k, i + 1) === p.slice(0, k + 1))));
          naPagina(TEXTO, 9, ...estados.map((s, i) => `| ${s.join(" ")} |${i === t.length - 1 ? "\n" : ""}`));
          const fim = estados.findIndex((s) => s.at(-1));
          return [`liga na posição ${fim} do texto. O padrão começa na ${fim} − ${p.length} + 1 = ${fim - p.length + 1}.`];
        },
      ],
      [
        10,
        ([p, t, m]) => {
          const pares = ate(3).map((i) => Number(String(t).slice(i, i + 2)));
          const iguais = pares.map((x) => x % m! === p! % m!);
          expect(iguais).toEqual([true, false, true]);
          return ["em duas. Na primeira, é coincidência. Na terceira, achou."];
        },
      ],
      [11, () => [`${82 % numeros(enunciado(TEXTO, 10))[2]!}. Em C++`]],
      [
        13,
        (_, texto) => {
          const p = codigos(texto)[0]!;
          const linha = (salto: (c: string) => number) => [...p, "?"].map(salto).join(" | ");
          naPagina(TEXTO, 13, `| Sunday | ${linha(sunday(p))} |`, `| Horspool | ${linha(horspool(p))} |`);
          return [`O ${p.at(-1)} vale ${sunday(p)(p.at(-1)!)} no Sunday e ${horspool(p)(p.at(-1)!)} no Horspool.`];
        },
      ],
      [
        14,
        (_, texto) => {
          const [p, t] = codigos(texto) as [string, string];
          const paradas = [0];
          while (!t.startsWith(p, paradas.at(-1))) paradas.push(paradas.at(-1)! + sunday(p)(t[paradas.at(-1)! + p.length]!));
          return [`${e(paradas)}, onde achou. São ${paradas.length} paradas. A força bruta passaria por ${t.indexOf(p) + 1}.`];
        },
      ],
    ]);
  });

  it("árvore B, disputas e passadas", () => {
    const B = "arvore-b-e-intercalacao-de-arquivos";
    type No = { c: number[]; f: No[] };
    function ler(texto: string): No {
      const pecas = texto.match(/\[[\d ]+\]|[()]/g)!;
      const no = (): No => {
        const c = pecas.shift()!.match(/\d+/g)!.map(Number);
        const f: No[] = [];
        if (pecas.at(0) === "(") {
          pecas.shift();
          while (pecas.at(0) !== ")") f.push(no());
          pecas.shift();
        }
        return { c, f };
      };
      return no();
    }
    const escrever = (n: No): string => `[${n.c.join(" ")}]${n.f.length ? `(${n.f.map(escrever).join(" ")})` : ""}`;
    const lado = (n: No, k: number) => n.c.filter((x) => x < k).length;
    /* Se o filho i passou de 2d chaves, corta no meio, e a chave do meio sobe. */
    function cortar(pai: No, i: number, d: number) {
      const { c, f } = pai.f[i]!;
      if (c.length <= 2 * d) return;
      const m = Math.floor(c.length / 2);
      pai.c.splice(i, 0, c[m]!);
      pai.f.splice(i, 1, { c: c.slice(0, m), f: f.slice(0, m + 1) }, { c: c.slice(m + 1), f: f.slice(m + 1) });
    }
    const comRaiz = (raiz: No, d: number, mudar: (n: No) => void) => {
      mudar(raiz);
      const acima: No = { c: [], f: [raiz] };
      cortar(acima, 0, d);
      const topo = acima.c.length ? acima : raiz;
      return topo.c.length ? topo : topo.f[0]!;
    };
    function por(n: No, k: number, d: number) {
      const i = lado(n, k);
      if (!n.f.length) return void n.c.splice(i, 0, k);
      por(n.f[i]!, k, d);
      cortar(n, i, d);
    }
    function tirar(n: No, k: number, d: number) {
      const i = lado(n, k);
      if (!n.f.length) return void n.c.splice(i, 1);
      let desce = i;
      if (n.c[i] === k) {
        let folha = n.f[++desce]!;
        while (folha.f.length) folha = folha.f[0]!;
        n.c[i] = folha.c[0]!;
        k = n.c[i]!;
      }
      tirar(n.f[desce]!, k, d);
      if (n.f[desce]!.c.length >= d) return;
      const esq = Math.max(0, desce - 1); // junta com o irmão da esquerda, quando há
      const [a, b] = [n.f[esq]!, n.f[esq + 1]!];
      n.f.splice(esq, 2, { c: [...a.c, ...n.c.splice(esq, 1), ...b.c], f: [...a.f, ...b.f] });
      cortar(n, esq, d);
    }
    const inserir = (r: No, k: number, d: number) => comRaiz(r, d, (n) => por(n, k, d));
    const remover = (r: No, k: number, d: number) => comRaiz(r, d, (n) => tirar(n, k, d));
    const quatro = () => inserir(ler(codigos(enunciado(B, 4))[0]!), 15, 2);
    const cinco = () => remover(quatro(), lista(enunciado(B, 5), "remova o")[0]!, 2);
    const arquivos = () => codigos(enunciado(B, 9)).map(numeros);
    /* Cada disputa guarda o perdedor, e o vencedor segue. */
    const torneio = (l: number[][]) => {
      const [a, b, c, d] = l.map((x) => x[0]!) as [number, number, number, number];
      const [x, y] = [Math.min(a, b), Math.min(c, d)];
      return { vence: Math.min(x, y), final: Math.max(x, y), primeira: Math.max(a, b), outra: Math.max(c, d) };
    };
    confere(B, [
      [
        2,
        ([...v], texto) => {
          const k = v.at(-1)!;
          const visita = (n: No): string[] => [`[${n.c.join(" ")}]`, ...(n.f.length ? visita(n.f[lado(n, k)]!) : [])];
          const nos = visita(ler(codigos(texto)[0]!));
          expect(nos).toHaveLength(2);
          return [`a raiz e \`${nos[1]}\`. O ${k} não está`];
        },
      ],
      [
        3,
        (_, texto) => {
          const [primeira, ...resto] = lista(texto, "Insira");
          const ordem = lista(texto, "ordem")[0]!;
          return [`\`${escrever(resto.reduce((r, k) => inserir(r, k, ordem), { c: [primeira!], f: [] } as No))}\``];
        },
      ],
      [4, () => [`\`${escrever(quatro())}\``]],
      [5, () => [`\`${escrever(cinco())}\``]],
      [6, (_, texto) => [`\`${escrever(lista(texto, "remova").reduce((r, k) => remover(r, k, 2), cinco()))}\``]],
      [
        7,
        ([d, niveis]) => {
          const cheia = soma(ate(niveis!).map((n) => (2 * d! + 1) ** n)) * 2 * d!;
          const vazia = 1 + 2 * d! * soma(ate(niveis! - 1).map((n) => (d! + 1) ** n));
          return [`de ${br(vazia)} a ${br(cheia)} chaves`];
        },
      ],
      [
        8,
        ([bloco, chave]) => {
          const d = ate(bloco!)
            .filter((x) => chave! * (4 * x + 1) <= bloco!)
            .at(-1)!;
          return [`${d}. São até ${2 * d} chaves e ${2 * d + 1} filhos`];
        },
      ],
      [
        9,
        () => {
          const t = torneio(arquivos());
          return [
            `o vencedor é o ${t.vence}. Ficam guardados o ${t.final} na final, o ${t.primeira} na primeira disputa e o ${t.outra} na outra.`,
          ];
        },
      ],
      [
        10,
        () => {
          const l = arquivos();
          const sai = torneio(l).vence;
          const t = torneio(l.map((x) => (x[0] === sai ? x.slice(1) : x)));
          naPagina(B, 10, `O ${t.final} vence, e o ${t.primeira} fica guardado`, `O ${t.vence} vence, e o ${t.final} fica guardado`);
          return [`o vencedor é o ${t.vence}.`];
        },
      ],
      [
        11,
        ([pedacos, a, , b]) => {
          const passadas = (n: number, k: number): number => (n === 1 ? 0 : 1 + passadas(Math.ceil(n / k), k));
          return [`${passadas(pedacos!, a!)} e ${passadas(pedacos!, b!)}.`];
        },
      ],
    ]);
    /* Árvore B+: a folha que se divide manda uma cópia para cima; o nó de dentro manda a própria chave. */
    type Mais = { c: number[]; f: Mais[] };
    function porMais(raiz: Mais, k: number, d: number): Mais {
      const descer = (n: Mais): [number, Mais] | null => {
        const i = n.c.filter((x) => x <= k).length;
        if (!n.f.length) n.c.splice(i, 0, k);
        else {
          const novo = descer(n.f[i]!);
          if (novo) {
            n.c.splice(i, 0, novo[0]);
            n.f.splice(i + 1, 0, novo[1]);
          }
        }
        if (n.c.length <= 2 * d) return null;
        const m = Math.floor(n.c.length / 2);
        const sobe = n.c[m]!;
        const direita = { c: n.c.slice(n.f.length ? m + 1 : m), f: n.f.splice(m + 1) };
        n.c = n.c.slice(0, m);
        return [sobe, direita];
      };
      const novo = descer(raiz);
      return novo ? { c: [novo[0]], f: [raiz, novo[1]] } : raiz;
    }
    const nivel = (l: Mais[]): Mais[][] => (l.length ? [l, ...nivel(l.flatMap((n) => n.f))] : []);
    const caixa = (n: Mais) => `[${n.c.join(" ")}]`;
    const limpo = inteiro(B, 13).replace(/→/g, " ").replace(/ +/g, " ");
    let mais: Mais = { c: [], f: [] };
    for (const k of lista(inteiro(B, 13), "insira")) {
      mais = porMais(mais, k, 1);
      if (k >= 40) for (const l of nivel([mais])) expect(limpo, `B+ depois do ${k}`).toContain(l.map(caixa).join(" "));
    }
    const [de, para] = numeros(enunciado(B, 14)).slice(-2) as [number, number];
    const lidos = [mais];
    while (lidos.at(-1)!.f.length) lidos.push(lidos.at(-1)!.f[lidos.at(-1)!.c.filter((x) => x <= de).length]!);
    const folhas = nivel([mais]).at(-1)!;
    const dentro = lidos.length - 1;
    for (let i = folhas.indexOf(lidos.at(-1)!); folhas[i]!.c.at(-1)! <= para;) lidos.push(folhas[++i]!);
    const nomes = lidos.map((n) => `\`${caixa(n)}\``);
    confere(B, [[14, () => [`${lidos.length} nós, que são ${nomes.slice(0, dentro).join(", ")} e as folhas ${e(nomes.slice(dentro))}.`]]]);
  });

  type Arvore = { k: number; e: Arvore | null; d: Arvore | null; v?: boolean };
  const no = (k: number, esq: Arvore | null = null, dir: Arvore | null = null, v = false): Arvore => ({ k, e: esq, d: dir, v });
  /* `20(10 30v)`: o 20 com o 10 à esquerda e o 30, vermelho, à direita. O traço é um lado vazio. */
  function lerArvore(texto: string) {
    const pecas = texto.match(/\d+v?|[-()]/g)!;
    const um = (): Arvore | null => {
      const p = pecas.shift()!;
      if (p === "-") return null;
      const n = no(parseInt(p), null, null, p.endsWith("v"));
      if (pecas[0] !== "(") return n;
      pecas.shift();
      n.e = um();
      n.d = um();
      pecas.shift();
      return n;
    };
    return um()!;
  }
  const escrever = (n: Arvore | null): string =>
    n ? `${n.k}${n.v ? "v" : ""}${n.e || n.d ? `(${escrever(n.e)} ${escrever(n.d)})` : ""}` : "-";
  const doCodigo = (capitulo: string, n: number, i = 0) => lerArvore(codigos(enunciado(capitulo, n))[i]!);

  it("AVL, rubro-negra e splay", () => {
    const ARV = "arvores-que-se-equilibram";
    const altura = (n: Arvore | null): number => (n ? 1 + Math.max(altura(n.e), altura(n.d)) : -1);
    const subirEsquerda = (n: Arvore) => no(n.e!.k, n.e!.e, no(n.k, n.e!.d, n.d));
    const subirDireita = (n: Arvore) => no(n.d!.k, no(n.k, n.e, n.d!.e), n.d!.d);
    function acertar(n: Arvore) {
      const dif = altura(n.e) - altura(n.d);
      if (dif > 1) return subirEsquerda(altura(n.e!.e) < altura(n.e!.d) ? no(n.k, subirDireita(n.e!), n.d) : n);
      if (dif < -1) return subirDireita(altura(n.d!.d) < altura(n.d!.e) ? no(n.k, n.e, subirEsquerda(n.d!)) : n);
      return n;
    }
    const por = (n: Arvore | null, k: number): Arvore =>
      !n ? no(k) : acertar(k < n.k ? no(n.k, por(n.e, k), n.d) : no(n.k, n.e, por(n.d, k)));
    function tirar(n: Arvore, k: number): Arvore | null {
      if (k !== n.k) return acertar(k < n.k ? no(n.k, tirar(n.e!, k), n.d) : no(n.k, n.e, tirar(n.d!, k)));
      if (!n.e || !n.d) return n.e ?? n.d;
      let menor = n.d;
      while (menor.e) menor = menor.e;
      return acertar(no(menor.k, n.e, tirar(n.d, menor.k)));
    }
    const eAvl = (n: Arvore | null): boolean => !n || (Math.abs(altura(n.e) - altura(n.d)) < 2 && eAvl(n.e) && eAvl(n.d));
    /* Rubro-negra: o conserto acontece no avô, na volta da inserção. */
    function porCor(n: Arvore | null, k: number): Arvore {
      if (!n) return no(k, null, null, true);
      const novo = k < n.k ? no(n.k, porCor(n.e, k), n.d, n.v) : no(n.k, n.e, porCor(n.d, k), n.v);
      const [pai, tio] = k < n.k ? [novo.e!, novo.d] : [novo.d!, novo.e];
      if (!pai.v || !(pai.e?.v || pai.d?.v)) return novo;
      if (tio?.v) {
        novo.e = { ...novo.e!, v: false };
        novo.d = { ...novo.d!, v: false };
        return { ...novo, v: true };
      }
      const topo =
        k < n.k
          ? subirEsquerda(pai.d?.v ? no(novo.k, { ...subirDireita(pai) }, novo.d) : novo)
          : subirDireita(pai.e?.v ? no(novo.k, novo.e, { ...subirEsquerda(pai) }) : novo);
      return no(topo.k, { ...topo.e!, v: true }, { ...topo.d!, v: true });
    }
    /* Splay: o último nó da busca sobe, de dois em dois níveis, a partir de baixo. */
    function subir(raiz: Arvore, k: number) {
      const caminho = [raiz];
      for (let p: Arvore | null = raiz; p && p.k !== k;) {
        p = k < p.k ? p.e : p.d;
        if (p) caminho.push(p);
      }
      const x = caminho.pop()!;
      const girar = (p: Arvore, f: Arvore) => {
        if (p.e === f) [p.e, f.d] = [f.d, p];
        else [p.d, f.e] = [f.e, p];
      };
      const trocar = (acima: Arvore | undefined, de: Arvore) => {
        if (acima?.e === de) acima.e = x;
        else if (acima) acima.d = x;
      };
      while (caminho.length) {
        const pai = caminho.pop()!;
        const avo = caminho.pop();
        const reto = avo && (avo.e === pai) === (pai.e === x);
        if (avo && reto) girar(avo, pai);
        girar(pai, x);
        if (avo && !reto) {
          trocar(avo, pai);
          girar(avo, x);
        }
        trocar(caminho.at(-1), avo ?? pai);
      }
      return x;
    }
    function porSplay(raiz: Arvore | null, k: number) {
      if (!raiz) return no(k);
      const r = subir(raiz, k);
      return k < r.k ? no(k, r.e, no(r.k, null, r.d)) : no(k, no(r.k, r.e, null), r.d);
    }
    const nove = () => lista(enunciado(ARV, 9), "Insira").reduce<Arvore | null>(porSplay, null)!;
    const dez = () => subir(nove(), lista(enunciado(ARV, 10), "busque o")[0]!);
    const quatro = () => tirar(doCodigo(ARV, 4), lista(enunciado(ARV, 4), "Remova o")[0]!)!;
    confere(ARV, [
      [1, () => [`\`${escrever(subirEsquerda(doCodigo(ARV, 1)))}\``]],
      [
        2,
        () => {
          const quais = ate(3).map((i) => doCodigo(ARV, 2, i));
          expect(quais.map(eAvl)).toEqual([true, false, false]);
          const difs = quais.slice(1).map((n) => br(altura(n.e) - altura(n.d)));
          return [`só a primeira. Nas outras, a diferença é ${difs.join(" e ")}.`];
        },
      ],
      [3, (_, texto) => [`\`${escrever(lista(texto, "Insira").reduce<Arvore | null>(por, null))}\``]],
      [4, () => [`\`${escrever(quatro())}\``]],
      [5, (_, texto) => [`\`${escrever(tirar(quatro(), lista(texto, "remova o")[0]!))}\``]],
      [
        6,
        ([h]) => {
          const menos = (x: number): number => (x < 2 ? x + 1 : 1 + menos(x - 1) + menos(x - 2));
          return [`${menos(h!)} nós.`];
        },
      ],
      [
        8,
        (_, texto) => {
          const passos: string[] = [];
          lista(texto, "Insira").reduce<Arvore | null>((r, k) => {
            const nova = { ...porCor(r, k), v: false };
            passos.push(`| \`${escrever(nova)}\` |`);
            return nova;
          }, null);
          naPagina(ARV, 8, ...passos);
          return [passos.at(-1)!.slice(2, -2)];
        },
      ],
      [9, () => [`\`${escrever(nove())}\``]],
      [10, () => [`\`${escrever(dez())}\``]],
      [
        11,
        (_, texto) => {
          const buscou = subir(dez(), lista(texto, "busque o")[0]!);
          naPagina(ARV, 11, `\`${escrever(buscou)}\``);
          const r = subir(buscou, lista(texto, "remova o")[0]!);
          const maior = subir(r.e!, Infinity);
          return [`\`${escrever(no(maior.k, maior.e, r.d))}\``];
        },
      ],
    ]);
  });

  it("heaps que se juntam", () => {
    const HEAPS = "heaps-que-se-juntam";
    const dist = (n: Arvore | null): number => (n ? 1 + Math.min(dist(n.e), dist(n.d)) : 0);
    const nos = (n: Arvore | null): Arvore[] => (n ? [n, ...nos(n.e), ...nos(n.d)] : []);
    const deitar = (n: Arvore) => (dist(n.e) < dist(n.d) ? no(n.k, n.d, n.e) : n);
    const unir = (a: Arvore | null, b: Arvore | null): Arvore | null => {
      if (!a || !b) return a ?? b;
      return a.k < b.k ? deitar(no(a.k, a.e, unir(a.d, b))) : unir(b, a);
    };
    const quatro = () => unir(doCodigo(HEAPS, 4), doCodigo(HEAPS, 4, 1))!;
    /* Binomial: cada árvore é a raiz com a lista de filhos, da maior ordem para a menor. */
    type Bin = { k: number; f: Bin[] };
    const ligar = (a: Bin, b: Bin): Bin => (a.k < b.k ? { k: a.k, f: [b, ...a.f] } : ligar(b, a));
    function somar(arvores: Bin[], nova: Bin): Bin[] {
      const igual = arvores.find((a) => a.f.length === nova.f.length);
      return igual
        ? somar(
            arvores.filter((a) => a !== igual),
            ligar(igual, nova),
          )
        : [...arvores, nova].sort((a, b) => a.f.length - b.f.length);
    }
    const oito = () => lista(enunciado(HEAPS, 8), "Insira").reduce<Bin[]>((l, k) => somar(l, { k, f: [] }), []);
    const uns = (n: number) => [...n.toString(2)].filter((b) => b === "1").length;
    confere(HEAPS, [
      [
        1,
        () => {
          const d = Object.fromEntries(nos(doCodigo(HEAPS, 1)).map((n) => [n.k, dist(n)]));
          expect(new Set([d[9], d[8], d[6]]).size).toBe(1);
          return [`1: ${d[1]}. 5: ${d[5]}. 3: ${d[3]}. 9, 8 e 6: ${d[9]}.`];
        },
      ],
      [
        2,
        () => {
          const antes = doCodigo(HEAPS, 1);
          expect(
            nos(antes)
              .filter((n) => dist(n.e) < dist(n.d))
              .map((n) => n.k),
          ).toEqual([antes.k]);
          return [`não. Basta trocar os lados da raiz: \`${escrever(deitar(antes))}\``];
        },
      ],
      [
        3,
        (_, texto) => {
          const passos: string[] = [];
          lista(texto, "Insira").reduce<Arvore | null>((h, k) => {
            const novo = unir(h, no(k));
            passos.push(`| \`${escrever(novo)}\` |`);
            return novo;
          }, null);
          naPagina(HEAPS, 3, ...passos);
          return [passos.at(-1)!.slice(2, -2)];
        },
      ],
      [4, () => [`\`${escrever(quatro())}\``]],
      [5, () => [`\`${escrever(unir(quatro().e, quatro().d))}\``]],
      [6, ([caminho]) => [`${2 ** caminho! - 1} nós.`]],
      [
        7,
        (v) =>
          v.map((n) => {
            const ordens = [...n.toString(2)].flatMap((b, i, l) => (b === "1" ? [`B${l.length - 1 - i}`] : []));
            return `| ${n} | ${n.toString(2)} | ${e(ordens)} |`;
          }),
      ],
      [
        8,
        () => {
          const [b0, b2] = oito() as [Bin, Bin];
          expect([b0.f.length, b2.f.length, b2.f[0]!.f.length]).toEqual([0, 2, 1]);
          return [
            `uma B0 com o ${b0.k} e uma B2, em que o ${b2.k} tem os filhos ${e(b2.f.map((f) => f.k))}, e o ${b2.f[0]!.f[0]!.k} está embaixo do ${b2.f[0]!.k}.`,
          ];
        },
      ],
      [
        9,
        () => {
          const [b0, b1] = oito()[1]!.f.reduce<Bin[]>(somar, []) as [Bin, Bin];
          return [`uma B0 com o ${b0.k} e uma B1 com o ${b1.k} na raiz.`];
        },
      ],
      [
        10,
        ([a, b, c, d]) => {
          const ligacoes = (x: number, y: number) => uns(x) + uns(y) - uns(x + y); // cada ligação tira uma árvore
          return [
            `${ligacoes(a!, b!)} ligações e ${ligacoes(c!, d!) || "nenhuma"}. Conferindo: ${a} + ${b} = ${a! + b!}, que é ${(a! + b!).toString(2)}, uma B3 e uma B2.`,
          ];
        },
      ],
    ]);
  });

  it("comprimir e indexar", () => {
    const COMP = "comprimir-e-indexar";
    const codificar = (t: string) => t.replace(/(.)\1{2,}/g, (tudo, c: string) => `${tudo.length}${c}`);
    const decodificar = (t: string) => t.replace(/(\d+)(\D)/g, (_, n: string, c: string) => c.repeat(Number(n)));
    type Peso = { peso: number; vez: number; letras: string[]; lados?: [Peso, Peso] };
    /* No empate, vem antes quem entrou antes: as letras em ordem e, depois, as somas. */
    function huffman(contagens: [string, number][]) {
      let fila: Peso[] = contagens.map(([l, peso], vez) => ({ peso, vez, letras: [l] }));
      const somas: number[] = [];
      while (fila.length > 1) {
        fila.sort((a, b) => a.peso - b.peso || a.vez - b.vez);
        const [a, b, ...resto] = fila as [Peso, Peso, ...Peso[]];
        somas.push(a.peso + b.peso);
        fila = [...resto, { peso: a.peso + b.peso, vez: 100 + somas.length, letras: [...a.letras, ...b.letras], lados: [a, b] }];
      }
      const codigo: Record<string, string> = {};
      const andar = (n: Peso, bits: string) =>
        n.lados ? n.lados.forEach((l, i) => andar(l, bits + i)) : void (codigo[n.letras[0]!] = bits);
      andar(fila[0]!, "");
      return { codigo, somas };
    }
    const contar = (t: string) => [...new Set(t)].sort().map((l): [string, number] => [l, t.split(l).length - 1]);
    const quatro = () => {
      const t = codigos(enunciado(COMP, 4))[0]!;
      const { codigo } = huffman(contar(t));
      return { t, codigo, bits: [...t].map((l) => codigo[l]).join("") };
    };
    const documentos = () => [...enunciado(COMP, 11).matchAll(/\d, "([^"]+)"/g)].map((m) => m[1]!.split(" "));
    const onde = (serve: (d: string[]) => boolean) => documentos().flatMap((d, i) => (serve(d) ? [i + 1] : []));
    confere(COMP, [
      [
        1,
        (_, texto) => {
          const t = codigos(texto)[0]!;
          return [`\`${codificar(t)}\`. De ${t.length} letras, ficaram ${codificar(t).length}.`];
        },
      ],
      [
        2,
        (_, texto) => {
          const t = decodificar(codigos(texto)[0]!);
          return [
            `\`${t}\`, com ${contar(t)
              .map(([, n]) => n)
              .join(" + ")} = ${t.length} letras`,
          ];
        },
      ],
      [
        4,
        () => {
          const partes = Object.entries(quatro().codigo)
            .sort()
            .map(([l, b]) => `${l} \`${b}\``);
          return [`${e(partes)}.`];
        },
      ],
      [
        5,
        ([fixo]) => {
          const { bits, t } = quatro();
          naPagina(COMP, 5, `\`${bits}\``);
          return [`${bits.length} bits, contra ${fixo! * t.length}.`];
        },
      ],
      [
        6,
        ([letras], texto) => {
          const contagens = [...texto.matchAll(/(\d+) ([A-Z])/g)].map((m): [string, number] => [m[2]!, Number(m[1])]);
          const { codigo, somas } = huffman(contagens);
          const tamanhos = contagens.map(([l]) => codigo[l]!.length);
          return [
            `${somas.join(" + ")} = ${soma(somas)} bits, ou ${br(soma(somas) / letras!)} bits por letra. Os códigos têm ${e(tamanhos)} bits.`,
          ];
        },
      ],
      [
        7,
        ([letras, fixo]) => {
          const { codigo } = huffman(ate(letras!).map((i): [string, number] => [String.fromCharCode(65 + i), 1]));
          expect(new Set(Object.values(codigo).map((b) => b.length))).toEqual(new Set([fixo]));
          return [`nada. Todos os códigos têm ${fixo} bits`];
        },
      ],
      [
        8,
        (_, texto) => {
          const [a, b, n, bits, outro] = codigos(texto) as [string, string, string, string, string];
          const ler = (t: string) => {
            const letras = (t.match(new RegExp(`${a}|${b}|${n}`, "g")) ?? []).map((x) => ({ [a]: "A", [b]: "B", [n]: "N" })[x]);
            return { letras: letras.join(""), sobra: t.length - (t.match(new RegExp(`${a}|${b}|${n}`, "g")) ?? []).join("").length };
          };
          expect([ler(bits).sobra, ler(outro).sobra]).toEqual([0, 1]);
          return [`\`${ler(bits).letras}\`. O segundo está incompleto`];
        },
      ],
      [
        9,
        (_, texto) => {
          const t = codigos(texto)[0]!;
          const trios: string[] = [];
          for (let i = 0; i < t.length;) {
            const igual = (volta: number) => ate(t.length - i).findIndex((k) => t[i + k] !== t[i + k - volta] || i + k === t.length - 1);
            const [volta, n] = ate(i, 1)
              .map((v) => [v, igual(v)] as const)
              .reduce((x, y) => (y[1] > x[1] ? y : x), [0, 0] as const);
            trios.push(`(${n ? volta : 0}, ${n}, ${t[i + n]})`);
            i += n + 1;
          }
          return [`${trios.join(" ")}.`];
        },
      ],
      [
        10,
        (_, texto) => {
          let saiu = "";
          for (const [, volta, n, letra] of texto.matchAll(/\((\d+), (\d+), (\w+|espaço)\)/g)) {
            for (let i = 0; i < Number(n); i++) saiu += saiu[saiu.length - Number(volta)];
            saiu += letra === "espaço" ? " " : letra;
          }
          return [`\`${saiu}\`.`];
        },
      ],
      [
        11,
        () => [
          `\`casa E azul\` está em ${e(onde((d) => d.includes("casa") && d.includes("azul")))}.`,
          `\`verde OU da\` está em ${e(onde((d) => d.includes("verde") || d.includes("da")))}.`,
        ],
      ],
      [12, () => [`só no documento ${e(onde((d) => d.join(" ").includes("casa azul")))}.`]],
      [
        13,
        ([palavras, a, b, c, , , filhos]) => {
          const vezes = [a!, b!, c!, c!, 1, 1];
          expect(vezes).toHaveLength(palavras!);
          const primeira = 2 + ((palavras! - 2) % (filhos! - 1));
          const juntas = vezes.slice(-primeira);
          expect(vezes.length - primeira + 1).toBe(filhos); // a raiz fica cheia
          return [
            `${primeira} palavras na primeira junção, e ${soma(vezes.slice(0, -primeira))} + ${2 * soma(juntas)} = ${soma(vezes) + soma(juntas)} bytes.`,
          ];
        },
      ],
      [
        14,
        (_, texto) => {
          const [sol, girassol, tudo] = codigos(texto) as [string, string, string];
          const achados = tudo.split(" ").filter((x) => x === sol).length;
          return [`sem a marca, ${achados}, e uma está errada. Com a marca, ${achados - tudo.split(girassol).length + 1}.`];
        },
      ],
    ]);
    /* O Huffman adaptativo do capítulo: antes de somar, o nó troca de lugar com o primeiro da fila que tem o mesmo peso. */
    type Vivo = { peso: number; letra?: string; pai?: Vivo; lado: string };
    function adaptativo() {
      const raiz: Vivo = { peso: 3, lado: "" };
      const par: Vivo = { peso: 2, pai: raiz, lado: "0" };
      const folha = (letra: string, pai: Vivo, lado: string): Vivo => ({ peso: 1, letra, pai, lado });
      const fila = [raiz, par, folha("A", raiz, "1"), folha("B", par, "0"), folha("C", par, "1")];
      const codigo = (n: Vivo): string => (n.pai ? codigo(n.pai) + n.lado : "");
      const folhas = () => fila.filter((n) => n.letra);
      const contarMais = (letra: string) => {
        for (let n = folhas().find((x) => x.letra === letra); n; n = n.pai) {
          const [i, j] = [fila.findIndex((x) => x.peso === n!.peso), fila.indexOf(n)];
          const outro = fila[i]!;
          if (outro !== n && outro !== n.pai) {
            [fila[i], fila[j]] = [n, outro];
            [n.pai, n.lado, outro.pai, outro.lado] = [outro.pai, outro.lado, n.pai, n.lado];
          }
          n.peso++;
        }
      };
      return { folhas, codigo, contarMais };
    }
    const QUINZE = codigos(enunciado(COMP, 15))[0]!;
    const escrita = adaptativo();
    expect(Object.fromEntries(escrita.folhas().map((n) => [n.letra, escrita.codigo(n)]))).toEqual({ A: "1", B: "00", C: "01" });
    const partes = [...QUINZE].map((letra) => {
      const bits = escrita.codigo(escrita.folhas().find((n) => n.letra === letra)!);
      escrita.contarMais(letra);
      return bits;
    });
    function lerVivo(bits: string) {
      const { folhas, codigo, contarMais } = adaptativo();
      let [lido, aberto] = ["", ""];
      for (const b of bits) {
        const achou = folhas().find((n) => codigo(n) === aberto + b);
        aberto = achou ? "" : aberto + b;
        if (!achou) continue;
        lido += achou.letra;
        contarMais(achou.letra!);
      }
      return lido;
    }
    expect(lerVivo(partes.join(""))).toBe(QUINZE);
    confere(COMP, [
      [15, () => [`\`${partes.join(" ")}\`, ou \`${partes.join("")}\`. São ${partes.join("").length} bits.`]],
      [
        16,
        (_, texto) => {
          const bits = codigos(texto)[0]!;
          expect(bits.slice(1)).toBe(partes.join("").slice(1));
          expect(bits[0]).not.toBe(partes[0]![0]);
          return [`lê \`${lerVivo(bits)}\`, e não \`${QUINZE}\``];
        },
      ],
    ]);
  });

  it("hashing: posições, sondagens e listas", () => {
    const HASH = "hashing-funcoes-e-colisoes";
    const livre = (t: (number | undefined)[]) => t.map((x) => x ?? "livre").join(", ");
    /* Insere andando de `passo` em `passo` e devolve a tabela e o caminho de cada chave. */
    function sondar(tamanho: number, chaves: number[], passo: (k: number) => number = () => 1) {
      const tabela = Array.from<number | undefined>({ length: tamanho });
      const caminhos = chaves.map((k) => {
        const caminho = [k % tamanho];
        while (tabela[caminho.at(-1)!] !== undefined) caminho.push((caminho.at(-1)! + passo(k)) % tamanho);
        tabela[caminho.at(-1)!] = k;
        return caminho;
      });
      return { tabela, caminhos };
    }
    const cinco = () => sondar(lista(enunciado(HASH, 5), "tabela de")[0]!, lista(enunciado(HASH, 5), "insira"));
    const olha = (k: number) => {
      const { tabela } = cinco();
      const casas = [k % tabela.length];
      while (tabela[casas.at(-1)!] !== undefined && tabela[casas.at(-1)!] !== k) casas.push((casas.at(-1)! + 1) % tabela.length);
      return casas.length;
    };
    const primo = (n: number) => ate(Math.floor(Math.sqrt(n)) - 1, 2).every((d) => n % d !== 0);
    confere(HASH, [
      [
        1,
        ([m], texto) => {
          const chaves = texto
            .match(/vão (.+)\?/)![1]!
            .match(/-?\d+/g)!
            .map(Number);
          return [`${e(chaves.map((k) => ((k % m!) + m!) % m!))}. Função`];
        },
      ],
      [
        2,
        (v) => {
          const [a, b] = v.slice(-2) as [number, number];
          const chaves = v.slice(0, -2).slice(0, 4);
          expect([new Set(chaves.map((k) => k % a)).size, new Set(chaves.map((k) => k % b)).size]).toEqual([1, chaves.length]);
          return [`com ${a}, as ${chaves.length} colidem. Com ${b}, que é primo, nenhuma colide.`];
        },
      ],
      [
        3,
        (_, texto) => {
          const dobra = (c: string) => soma(c.match(/\d{3}/g)!.map(Number)) % 1000;
          const codigo = texto.match(/código (\d+)/)![1]!;
          const outro = exercicio(ED, HASH, 3).resposta.match(/código (\d+)/)![1]!;
          expect(outro).not.toBe(codigo);
          expect(dobra(outro)).toBe(dobra(codigo));
          return [`posição ${dobra(codigo)}.`];
        },
      ],
      [5, () => [`${livre(cinco().tabela)}.`]],
      [6, (_, texto) => [`${olha(lista(texto, "achar o")[0]!)} casas e ${olha(lista(texto, "que o")[0]!)} casas.`]],
      [
        8,
        ([m], texto) => {
          const { tabela, caminhos } = sondar(m!, lista(texto, "insira"), (k) => 1 + (k % 6));
          naPagina(HASH, 8, ...lista(texto, "insira").map((k, i) => `| ${k} | ${k % m!} | ${1 + (k % 6)} | ${caminhos[i]!.join(", ")} |`));
          return [`${livre(tabela)}.`];
        },
      ],
      [
        9,
        ([m, , passo]) => {
          const casas = [...new Set(ate(20).map((i) => (1 + i * passo!) % m!))];
          return [`só a ${casas.join(" e a ")}. Com as duas ocupadas, a inserção falha, mesmo com ${m! - casas.length} casas livres.`];
        },
      ],
      [
        10,
        ([m], texto) => {
          const listas = Array.from({ length: m! }, () => [] as number[]);
          for (const k of lista(texto, "insira")) listas[k % m!]!.unshift(k);
          const cheias = listas.flatMap((l, i) => (l.length ? [`osição ${i}: ${l.join(", ")}.`] : []));
          const k = lista(texto, "achar o")[0]!;
          return [...cheias, `A busca compara ${listas[k % m!]!.indexOf(k) + 1} chaves.`];
        },
      ],
      [
        11,
        ([m], texto) => {
          const casas = Array.from<number | undefined>({ length: m! });
          const segue: Record<number, number> = {};
          for (const k of lista(texto, "Insira")) {
            let fim = k % m!;
            if (casas[fim] === undefined) casas[fim] = k;
            else {
              while (fim in segue) fim = segue[fim]!;
              segue[fim] = ate(m!)
                .filter((i) => casas[i] === undefined)
                .at(-1)!;
              casas[segue[fim]!] = k;
            }
          }
          const corrente = (i: number): number[] => [casas[i]!, ...(i in segue ? corrente(segue[i]!) : [])];
          return [`a lista que começa na 2 é ${corrente(2).join(", ")}.`];
        },
      ],
      [
        12,
        ([chaves, porcento, outro]) => {
          const tamanho = ate(100, chaves! / (porcento! / 100)).find(primo)!;
          const naoAcha = (carga: number) => br((1 + 1 / (1 - carga) ** 2) / 2);
          return [
            `${br(tamanho)}. Com ${outro}, uma busca que não acha olha, em média, ${naoAcha(chaves! / outro!)} casas, e não ${naoAcha(0.5)}.`,
          ];
        },
      ],
      [
        14,
        ([p, m, a, b], texto) => {
          const chaves = lista(texto, "chaves");
          const linhas = chaves.map((k) => [k, a! * k + b!, (a! * k + b!) % p!, ((a! * k + b!) % p!) % m!]);
          naPagina(HASH, 14, ...linhas.map((l) => `| ${l.join(" | ")} |`));
          const zero = linhas.filter((l) => l[3] === 0).map((l) => l[0]!);
          return [`o ${zero.join(" e o ")} vão para a posição 0.`];
        },
      ],
    ]);
  });

  it("hashing que cresce: diretório e divisão linear", () => {
    const CRESCE = "hashing-que-cresce";
    /* Os baldes, pelo começo dos bits que cada um guarda. */
    function dividir(chaves: number[], bits: number, cabem = 2) {
      const baldes: Record<string, number[]> = { "": [] };
      const dono = (k: number) => Object.keys(baldes).find((b) => k.toString(2).padStart(bits, "0").startsWith(b))!;
      for (const k of chaves) {
        while (baldes[dono(k)]!.length === cabem) {
          const cheio = dono(k);
          const velhas = baldes[cheio]!;
          delete baldes[cheio];
          for (const b of ["0", "1"])
            baldes[cheio + b] = velhas.filter((v) =>
              v
                .toString(2)
                .padStart(bits, "0")
                .startsWith(cheio + b),
            );
        }
        baldes[dono(k)]!.push(k);
      }
      return baldes;
    }
    const juntar = (baldes: Record<string, number[]>, k: number) => {
      let b = Object.keys(baldes).find((x) => baldes[x]!.includes(k))!;
      baldes[b] = baldes[b]!.filter((x) => x !== k);
      for (;;) {
        const amigo = b.slice(0, -1) + (b.endsWith("0") ? "1" : "0");
        if (!b || !baldes[amigo] || baldes[b]!.length + baldes[amigo].length > 2) return baldes;
        const todos = [...baldes[b]!, ...baldes[amigo]];
        delete baldes[b];
        delete baldes[amigo];
        b = b.slice(0, -1);
        baldes[b] = todos;
      }
    };
    const quatro = () => dividir(lista(enunciado(CRESCE, 4), "Insira"), 5);
    function linear(chaves: number[], inicio: number, casas: number, limite = 0.8) {
      let [base, vez] = [inicio, 0];
      let baldes = Array.from({ length: inicio }, () => [] as number[]);
      const lugar = (k: number) => (k % base < vez ? k % (2 * base) : k % base);
      for (const [i, k] of chaves.entries()) {
        baldes[lugar(k)]!.push(k);
        if ((i + 1) / (baldes.length * casas) <= limite) continue;
        vez++;
        const todas = [...baldes, []];
        baldes = todas.map((_, b) => todas.flat().filter((x) => lugar(x) === b));
        if (vez === base) [base, vez] = [2 * base, 0];
      }
      return { baldes, vez };
    }
    confere(CRESCE, [
      [
        1,
        ([de, para], texto) => {
          const chaves = lista(texto, "vão");
          const fica = chaves.filter((k) => k % de! === k % para!);
          return [`${e(chaves.map((k) => k % para!))}. Só o ${fica.join(" e o ")} fica`];
        },
      ],
      [
        2,
        ([chaves]) => {
          const copias = (cresce: (t: number) => number, inicio: number) => {
            let [t, total] = [inicio, 0];
            while (t < chaves!) [t, total] = [cresce(t), total + t];
            return br(total);
          };
          return [`${copias((t) => 2 * t, 1)} e ${copias((t) => t + 100, 100)}.`];
        },
      ],
      [
        3,
        ([bits, usa], texto) => {
          const [a, b] = numeros(texto).slice(-2);
          return [`entradas ${a! >> (bits! - usa!)} e ${b! >> (bits! - usa!)}. No código, a conta é \`chave >> ${bits! - usa!}\``];
        },
      ],
      [4, () => Object.entries(quatro()).map(([b, l]) => `| ${b} | ${l.length ? l.join(", ") : "nenhuma"} |`)],
      [5, ([global, local]) => [`${2 ** global!} e ${2 ** (global! - local!)}.`]],
      [
        6,
        ([bits]) => {
          const baldes = dividir([0, 1, 2], bits!);
          const usa = Math.max(...Object.keys(baldes).map((b) => b.length));
          const vazios = Object.values(baldes).filter((l) => !l.length).length;
          return [`usa ${usa} bits: são ${2 ** usa} entradas e ${Object.keys(baldes).length} baldes, ${vazios} deles vazios.`];
        },
      ],
      [
        8,
        () => {
          const baldes = [13, 25].reduce(juntar, quatro());
          expect(Object.keys(baldes).sort()).toEqual(["0", "1"]);
          expect(new Set(baldes["1"])).toEqual(new Set([30, 28]));
          return [`Balde 0: ${e([...baldes["0"]!].sort())}. Balde 1: 30 e 28.`];
        },
      ],
      [
        9,
        ([inicio, casas], texto) => {
          const { baldes, vez } = linear(lista(texto, "Insira"), inicio!, casas!);
          return [...baldes.map((l, i) => `| ${i} | ${l.join(", ")} |`), `A vez é do balde ${vez}.`];
        },
      ],
      [10, ([base, vez], texto) => [`${e(lista(texto, "procura").map((k) => (k % base! < vez! ? k % (2 * base!) : k % base!)))}.`]],
      [11, ([inicio, casas, limite, chaves]) => [`${linear(ate(chaves!), inicio!, casas!, limite! / 100).baldes.length}.`]],
    ]);
  });

  it("quadtree e árvore R", () => {
    const QUAD = "quadtree-de-pontos-e-arvore-r";
    type Ponto = [number, number];
    type Quad = { p: Ponto; f: (Quad | null)[] };
    const pontos = (texto: string) => [...texto.matchAll(/\((\d+), (\d+)\)/g)].map((m): Ponto => [Number(m[1]), Number(m[2])]);
    const quadrante = ([x, y]: Ponto, [a, b]: Ponto) => (b >= y ? 0 : 2) + (a >= x ? 1 : 0); // NO, NE, SO, SE
    const por = (q: Quad | null, p: Ponto): Quad => {
      if (!q) return { p, f: [null, null, null, null] };
      const i = quadrante(q.p, p);
      return { p: q.p, f: q.f.map((f, j) => (i === j ? por(f, p) : f)) };
    };
    const montar = (l: Ponto[]) => l.reduce<Quad | null>(por, null)!;
    const mostrar = (q: Quad | null): string =>
      q ? `(${q.p.join(",")})${q.f.some(Boolean) ? `[${q.f.map(mostrar).join(" ")}]` : ""}` : "-";
    type Caixa = [Ponto, Ponto];
    const caixas = (texto: string) => {
      const l = pontos(texto);
      return ate(l.length / 2).map((i): Caixa => [l[2 * i]!, l[2 * i + 1]!]);
    };
    const toca = ([[a, b], [c, d]]: Caixa, [[x, y], [z, w]]: Caixa) => a <= z && x <= c && b <= w && y <= d;
    const envolve = (l: Ponto[]): Caixa => {
      const [xs, ys] = [l.map((p) => p[0]), l.map((p) => p[1])];
      return [
        [Math.min(...xs), Math.min(...ys)],
        [Math.max(...xs), Math.max(...ys)],
      ];
    };
    const area = ([[a, b], [c, d]]: Caixa) => (c - a) * (d - b);
    const falar = ([[a, b], [c, d]]: Caixa) => `(${a}, ${b}) a (${c}, ${d})`;
    const nove = () => {
      const l = caixas(enunciado(QUAD, 9));
      return { l, folhas: [envolve([l[0]!, l[2]!].flat()), envolve([l[3]!, l[1]!].flat())] as [Caixa, Caixa] };
    };
    confere(QUAD, [
      [2, (_, texto) => [`\`${mostrar(montar(pontos(texto)))}\``]],
      [
        3,
        (_, texto) => {
          const janela = caixas(texto)[0]!;
          let nos = 0;
          const achados: string[] = [];
          const [[x1, y1], [x2, y2]] = janela;
          const andar = (q: Quad | null) => {
            if (!q) return;
            nos++;
            if (toca(janela, [q.p, q.p])) achados.push(`(${q.p.join(", ")})`);
            const lados = [
              [x1, y2],
              [x2, y2],
              [x1, y1],
              [x2, y1],
            ].map((c) => quadrante(q.p, c as Ponto));
            for (const i of new Set(lados)) andar(q.f[i]!);
          };
          andar(montar(pontos(enunciado(QUAD, 2))));
          return [`${e(achados)}, com ${nos} nós visitados.`];
        },
      ],
      [5, (_, texto) => [`${falar(envolve(pontos(texto)))}, com área`, `= ${br(area(envolve(pontos(texto))))}.`]],
      [
        8,
        ([objetos, , caixa, , objeto, tocam]) => {
          const com = objetos! * caixa! + tocam! * objeto!;
          return [`${br(com)} contra ${br(objetos! * objeto!)}, perto de ${Math.round((objetos! * objeto!) / com)} vezes menos`];
        },
      ],
      [9, () => [`As caixas delas são ${falar(nove().folhas[0])} e ${falar(nove().folhas[1])}.`]],
      [
        10,
        (_, texto) => {
          const cresce = nove().folhas.map((f) => area(envolve([...f, ...pontos(texto)])) - area(f));
          naPagina(QUAD, 10, ...cresce.map((c) => `Cresce ${br(c)}.`));
          return [`para a ${cresce[0]! < cresce[1]! ? "primeira" : "segunda"}`];
        },
      ],
      [11, ([cheio, minimo, niveis]) => [`de ${br(2 * minimo! ** (niveis! - 1))} a ${br(cheio! ** niveis!)}.`]],
      [
        12,
        (_, texto) => {
          const janela = caixas(texto)[0]!;
          const { l, folhas } = nove();
          const cinco = caixas(enunciado(QUAD, 10))[0]!;
          const abertas = [envolve([...folhas[0], ...cinco]), folhas[1]].map((f) => toca(janela, f));
          expect(abertas).toEqual([true, false]);
          expect([l[0]!, l[2]!, cinco].some((c) => toca(janela, c))).toBe(false);
          return [`${1 + abertas.filter(Boolean).length} nós, e nada é achado.`];
        },
      ],
    ]);
    const pares = inteiro(QUAD, 6).split("**Resposta.**")[0]!.split(/^- /m).slice(1).map(caixas);
    expect(pares.map(([a, b]) => toca(a!, b!))).toEqual([true, false, true]);
    naPagina(QUAD, 6, "- a) Sim", "- b) Não", "- c) Sim");
    naPagina(QUAD, 4, `\`${mostrar(montar(pontos(inteiro(QUAD, 4))))}\``);
    naPagina(QUAD, 9, "duas folhas, `[1 3]` e `[4 2]`");
    /* A árvore de regiões: conta os lados que tocam cada parte e divide enquanto passa do limite. */
    const cantos = [...inteiro(QUAD, 13).matchAll(/\((\d+),(\d+)\)/g)].map((m): Ponto => [Number(m[1]), Number(m[2])]);
    const lados = cantos.map((p, i) => envolve([p, cantos[(i + 1) % cantos.length]!]));
    const [, mapa, limite, vezes] = numeros(inteiro(QUAD, 13).split("Enunciado.")[1]!) as [number, number, number, number];
    const regiao = ([x, y]: Ponto, tamanho: number, resta: number): string => {
      const toques = lados.filter((l) =>
        toca(l, [
          [x, y],
          [x + tamanho, y + tamanho],
        ]),
      ).length;
      if (toques <= limite || !resta) return String(toques);
      const m = tamanho / 2;
      const partes = [
        [x, y + m],
        [x + m, y + m],
        [x, y],
        [x + m, y],
      ] as Ponto[];
      return `[${partes.map((p) => regiao(p, m, resta - 1)).join(" ")}]`;
    };
    naPagina(QUAD, 13, `**Resposta:** \`${regiao([0, 0], mapa, vezes)}\``);
  });

  it("quicksort e timsort", () => {
    const ORDENAR = "quicksort-e-timsort";
    /* A partição de Hoare, com o pivô do meio. */
    function partir<T>(v: T[], valor: (x: T) => number, ini = 0, fim = v.length - 1) {
      const pivo = valor(v[ini + Math.floor((fim - ini) / 2)]!);
      let [i, j, trocas] = [ini - 1, fim + 1, 0];
      for (;;) {
        do i++;
        while (valor(v[i]!) < pivo);
        do j--;
        while (valor(v[j]!) > pivo);
        if (i >= j) return { v, corte: j, trocas };
        [v[i], v[j]] = [v[j]!, v[i]!];
        trocas++;
      }
    }
    const id = (x: number) => x;
    function ordenar<T>(v: T[], valor: (x: T) => number, ini = 0, fim = v.length - 1, desconto = 0): T[] {
      if (ini >= fim) return v;
      const { corte } = partir(v, valor, ini, fim);
      ordenar(v, valor, ini, corte - desconto, desconto);
      return ordenar(v, valor, corte + 1, fim, desconto);
    }
    /* A regra dos três do topo e, se `fundo`, também a dos três seguintes. */
    function arrumar(pilha: number[], fundo: boolean) {
      const p = [...pilha];
      while (p.length > 1) {
        let n = p.length - 2;
        const quebra = (i: number) => i > 0 && p[i - 1]! <= p[i]! + p[i + 1]!;
        if (quebra(n) || (fundo && quebra(n - 1))) {
          if (p[n - 1]! < p[n + 1]!) n--;
        } else if (p[n]! > p[n + 1]!) break;
        p.splice(n, 2, p[n]! + p[n + 1]!);
      }
      return p;
    }
    confere(ORDENAR, [
      [
        1,
        (_, texto) => {
          const { v, corte } = partir(lista(texto, "Parta"), id);
          return [
            `devolve ${corte}. As partes são ${v.slice(0, corte + 1).join(", ")} e ${v.slice(corte + 1).join(", ")}.`.replace(
              /, (\d+) e (\d+)\.$/,
              ", $1 e $2.",
            ),
          ];
        },
      ],
      [
        2,
        (_, texto) => {
          const v = lista(texto, "Parta");
          const { trocas, corte } = partir(v, id);
          return [`${trocas} trocas de valores iguais. O ganho é a divisão em ${corte + 1} e ${v.length - corte - 1}.`];
        },
      ],
      [
        3,
        () => {
          const v = lista(exercicio(ED, ORDENAR, 3).resposta, "");
          const errado = ordenar([...v], id, 0, v.length - 1, 1);
          expect(ordenar([...v], id)).toEqual([...v].sort((a, b) => a - b));
          expect(errado).not.toEqual([...v].sort((a, b) => a - b));
          return [`O programa deixaria ${errado.join(", ")}.`];
        },
      ],
      [
        5,
        (_, texto) => {
          const v = lista(texto, "pivô em");
          const pivo = [v[0]!, v[Math.floor((v.length - 1) / 2)]!, v.at(-1)!].sort((a, b) => a - b)[1]!;
          expect([v.filter((x) => x < pivo).length, v.filter((x) => x > pivo).length]).toEqual([3, 2]);
          return [`o ${pivo}.`, "três valores são menores que ele, e dois são maiores"];
        },
      ],
      [7, (_, texto) => [`${ordenar(texto.match(/\b\d\w?(?=[, ])/g)!, (x) => parseInt(x)).join(", ")}. Os iguais`]],
      [
        8,
        (_, texto) => {
          const v = lista(texto, "Separe");
          const trechos: number[] = [];
          for (let i = 0; i < v.length;) {
            let j = i + 1;
            const desce = v[j]! < v[i]!;
            while (j < v.length && (desce ? v[j]! < v[j - 1]! : v[j]! >= v[j - 1]!)) j++;
            trechos.push(j - i);
            i = j;
          }
          return [`${trechos.length} trechos, com ${e(trechos)} valores.`];
        },
      ],
      [
        9,
        ([n]) => {
          let [resta, sobra] = [n!, 0];
          for (; resta >= 64; resta >>= 1) sobra |= resta & 1;
          const minimo = resta + sobra;
          const cheios = Math.floor(n! / minimo);
          return [`${resta} + ${sobra} = **${minimo}**. São ${cheios} trechos de ${minimo} e um de ${n! % minimo}: ${cheios + 1} trechos`];
        },
      ],
      [
        10,
        ([minimo, ...v]) => {
          const trecho = v.slice(0, minimo).sort((a, b) => a - b);
          return [`${trecho.join(", ")}. O ${v[minimo!]} fica para a próxima busca`];
        },
      ],
      [
        11,
        (_, texto) => {
          const [a, b] = [lista(texto, "Junte"), lista(texto, "com")];
          let comparacoes = 0;
          for (let [i, j] = [0, 0]; i < a.length && j < b.length; comparacoes++)
            if (b[j]! < a[i]!) j++;
            else i++;
          return [`${comparacoes} comparações, e o primeiro 6 sai da cópia.`];
        },
      ],
      [
        12,
        (v, texto) => {
          const pilha = [...lista(texto, "trechos de"), lista(texto, "um de")[0]!];
          expect(pilha).toEqual(v.slice(0, 5));
          return [`a pilha fica ${arrumar(pilha, false).join(", ")}, com`, `Sobra um trecho de ${arrumar(pilha, true).join(", ")}.`];
        },
      ],
    ]);
  });

  it("tries, ternária e Patricia", () => {
    const TRIES = "tries";
    const nos = (palavras: string[]) => new Set(palavras.flatMap((p) => ate(p.length, 1).map((n) => p.slice(0, n)))).size;
    const tres = () => codigos(enunciado(TRIES, 1));
    /* Árvore ternária: menor à esquerda, maior à direita, igual para baixo. */
    type T = { l: string; e?: T; m?: T; d?: T };
    function ternaria(palavras: string[]) {
      const topo: T = { l: "" };
      let quantos = 0;
      const descer = (p: string, criar: boolean) => {
        let [pai, lado, visitas] = [topo, "m" as "e" | "m" | "d", 0];
        for (let i = 0; i < p.length;) {
          if (!pai[lado]) {
            if (!criar) return visitas;
            pai[lado] = { l: p[i]! };
            quantos++;
          }
          pai = pai[lado]!;
          visitas++;
          lado = p[i]! < pai.l ? "e" : p[i]! > pai.l ? "d" : "m";
          if (lado === "m") i++;
        }
        return visitas;
      };
      for (const p of palavras) descer(p, true);
      return { quantos, visitas: (p: string) => descer(p, false) };
    }
    confere(TRIES, [
      [1, () => [`${nos(tres())} nós, para ${tres().join("").length} letras.`]],
      [
        3,
        (_, texto) => {
          const sobram = nos(tres().filter((p) => p !== codigos(texto)[0]));
          return [`${nos(tres()) - sobram} nós`, `Sobram ${sobram}.`];
        },
      ],
      [
        4,
        (_, texto) => {
          const sobram = nos(tres().filter((p) => p !== codigos(texto)[0]));
          expect(sobram).toBe(nos(tres()));
          return [`nenhum. Continuam ${sobram} nós`];
        },
      ],
      [
        6,
        (_, texto) => {
          const chaves = codigos(texto);
          const alvo = chaves.pop()!;
          return [`\`${chaves.filter((c) => alvo.startsWith(c)).sort((a, b) => b.length - a.length)[0]}\``];
        },
      ],
      [
        7,
        (_, texto) => {
          const palavras = codigos(texto)
            .filter((p) => p.length > 1)
            .slice(0, 4);
          const { quantos, visitas } = ternaria(palavras);
          return [`= ${quantos} nós. A busca por \`galo\` visita ${visitas("galo")}`];
        },
      ],
      [
        8,
        (_, texto) => {
          const [alvo, a, b] = codigos(texto) as [string, string, string];
          return [`${ternaria(a.split(", ")).visitas(alvo)} e ${ternaria(b.split(", ")).visitas(alvo)}.`];
        },
      ],
      [9, ([n, vetor]) => [`${br(n! * vetor!)} e ${br(n! * 3)}. Nos dois casos, ${n! - 1} não são nulos.`]],
      [12, ([a, b]) => [`1 + 2 · ${a! - 1} = ${2 * a! - 1}, e 1 + 2 · ${b! - 1} = ${br(2 * b! - 1)}.`]],
    ]);

    /* Patricia: cada nó olha o primeiro bit em que as chaves dele se separam. */
    type Pat = string | { bit: number; f: [Pat, Pat] };
    const separa = (chaves: string[]) => ate(chaves[0]!.length).find((i) => new Set(chaves.map((c) => c[i])).size > 1)!;
    const patricia = (chaves: string[]): Pat => {
      if (chaves.length === 1) return chaves[0]!;
      const bit = separa(chaves);
      return { bit, f: ["0", "1"].map((b) => patricia(chaves.filter((c) => c[bit] === b))) as [Pat, Pat] };
    };
    const chega = (n: Pat, c: string): string => (typeof n === "string" ? n : chega(n.f[Number(c[n.bit])]!, c));
    const chaves = codigos(enunciado(TRIES, 10));
    naPagina(
      TRIES,
      10,
      ...chaves.slice(1).map((c, i) => {
        const folha = chega(patricia(chaves.slice(0, i + 1)), c);
        return `| \`${c}\` | \`${folha}\` | ${separa([folha, c])} |`;
      }),
    );
    const arvore = patricia(chaves) as { bit: number; f: [{ bit: number; f: [{ bit: number; f: [string, string] }, string] }, string] };
    const [um, direita] = arvore.f;
    confere(TRIES, [
      [
        10,
        () => [
          `a raiz olha o bit ${arvore.bit}. À direita está \`${direita}\`. À esquerda, um nó olha o bit ${um.bit}: à direita dele está \`${um.f[1]}\``,
          `um nó olha o bit ${um.f[0].bit} e separa \`${um.f[0].f[0]}\` de \`${um.f[0].f[1]}\``,
        ],
      ],
      [11, (_, texto) => [`chega a \`${chega(arvore, codigos(texto)[0]!)}\``]],
    ]);
  });
});
