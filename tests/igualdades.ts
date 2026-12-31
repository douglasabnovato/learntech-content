/* igualdades.ts — lê as contas escritas por extenso nas páginas (3 × 4 = 12, 15% de 80 = 12, 2³ = 8, 17 mod 5 = 2) e as refaz.
   O que não dá para ler sai com o motivo; nada é pulado calado. */

type Peca = {
  tipo: "n" | "op" | "(" | ")" | "," | "f" | "=" | "≈" | "≡" | "un" | "?" | ".";
  t: string;
  v?: Valor;
  de: number;
  ate: number;
};
type Valor = { x: number; i?: bigint };
export type Lida = { trecho: string; certa: boolean; esquerda: number; direita: number; posicao: number; fim: number };
export type NaoLida = { trecho: string; motivo: string };

const SOBRE = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const SOB = "₀₁₂₃₄₅₆₇₈₉";
const ESCALA: Record<string, number> = {
  mil: 1e3,
  milhão: 1e6,
  milhões: 1e6,
  bilhão: 1e9,
  bilhões: 1e9,
  trilhão: 1e12,
  trilhões: 1e12,
  quatrilhão: 1e15,
  quatrilhões: 1e15,
  quintilhões: 1e18,
};
/* Unidades que podem vir entre um número e um sinal. */
const UNIDADES =
  /^(?:ms|s|min|h|m|km|cm|mm|kg|g|mg|l|ml|bits?|bytes?|KB|MB|GB|TB|PB|KiB|MiB|GiB|Kb|Mb|Gb|Mbps|Gbps|kbps|W|kW|kWh|Wh|V|A|Hz|kHz|MHz|GHz|°C|µs|ns|segundos?|minutos?|horas?|dias?|semanas?|mes(?:es)?|mês|anos?|reais|real|centavos?|pontos?|metros?|pessoas?|vezes|ciclos?|casas?|valores|letras?|pixels?|px|litros?|graus?|quadros?|páginas?|blocos?)$/;
const EM_SEGUNDOS: Record<string, number> = {
  ns: 1e-9,
  µs: 1e-6,
  ms: 1e-3,
  s: 1,
  segundo: 1,
  segundos: 1,
  min: 60,
  minuto: 60,
  minutos: 60,
  h: 3600,
  hora: 3600,
  horas: 3600,
};
const inteiro = (x: number): Valor => (Number.isSafeInteger(x) ? { x, i: BigInt(x) } : { x });

/* 1.200 é mil e duzentos; 1,5 e 3.14 têm parte quebrada. */
export function numeroBr(t: string) {
  if (/^\d{1,3}(?:\.\d{3})+(?:,\d+)?$/.test(t)) return Number(t.replaceAll(".", "").replace(",", "."));
  return Number(t.replace(",", "."));
}

/* Tira o que não é texto corrido, sem mudar o tamanho das linhas que ficam. */
export function linhasDaPagina(texto: string) {
  const saida: { n: number; texto: string }[] = [];
  let dentro = false;
  texto.split(/\r?\n/).forEach((linha, i) => {
    if (/^\s*(?:```|~~~)/.test(linha)) dentro = !dentro;
    else if (!dentro) saida.push({ n: i + 1, texto: linha });
  });
  return saida;
}

const PADROES: [RegExp, Peca["tipo"]][] = [
  [/R\$ ?/y, "un"],
  [/\d{1,3}(?:\.\d{3})+(?:,\d+)?(?![\d])|\d+(?:[.,]\d+)?/y, "n"],
  [/log₂|log₁₀|raiz(?= ?\()|√|mdc(?=\()|mmc(?=\()|C(?=\(\d)/y, "f"],
  [/\bmod\b/y, "op"],
  [/≈/y, "≈"],
  [/≡/y, "≡"],
  [/…/y, "op"],
  [/[=≠<>≤≥]=*/y, "="],
  [/\*\*|[+×·*÷/^−–-]/y, "op"],
  [/[([]/y, "("],
  [/[)\]]/y, ")"],
  [/[\p{L}_°µ]+/uy, "?"],
  [/[,;:.!?|]/y, "."],
];

function pecas(linha: string): Peca[] {
  const l: Peca[] = [];
  let i = 0;
  while (i < linha.length) {
    if (linha[i] === " " || linha[i] === "\u00a0") {
      i++;
      continue;
    }
    let achou = false;
    for (const [re, tipo] of PADROES) {
      re.lastIndex = i;
      const m = re.exec(linha);
      if (!m) continue;
      let fim = i + m[0].length;
      const p: Peca = { tipo, t: m[0], de: i, ate: fim };
      if (tipo === "n") {
        let base = "";
        while (SOB.includes(linha[fim] ?? "x")) base += SOB.indexOf(linha[fim++]!);
        const depois = /^ ?(\p{L}+)/u.exec(linha.slice(fim));
        if (base) p.v = /^[01]+$/.test(m[0]) || base !== "2" ? inteiro(parseInt(m[0], Number(base))) : { x: NaN };
        else p.v = inteiro(numeroBr(m[0]));
        if (depois && ESCALA[depois[1]!] && depois[0].startsWith(" ")) {
          p.v = inteiro(p.v.x * ESCALA[depois[1]!]!);
          fim += depois[0].length;
        } else if (
          /^[\p{L}_ªº]/u.test(linha.slice(fim)) ||
          /[\p{L}_#]$/u.test(linha.slice(0, i)) ||
          /^:\d/.test(linha.slice(fim)) ||
          /\d:$/.test(linha.slice(0, i))
        ) {
          const un = /^[\p{L}]+/u.exec(linha.slice(fim));
          if (!(un && UNIDADES.test(un[0])) || /[\p{L}_#:]$/u.test(linha.slice(0, i))) {
            p.tipo = "?";
            fim += /^[\p{L}_ªº\d:]*/u.exec(linha.slice(fim))![0].length;
          }
        }
        p.ate = fim;
        p.t = linha.slice(i, fim);
      } else if (tipo === "?" && UNIDADES.test(m[0])) p.tipo = "un";
      else if (tipo === "=" && m[0] !== "=") p.tipo = "?";
      else if (tipo === "." && m[0] === "!" && l.length && /[\d)]/.test(linha[i - 1] ?? "")) p.tipo = "op";
      l.push(p);
      i = fim;
      achou = true;
      break;
    }
    if (achou) continue;
    /* Expoente, % e o que sobrar. */
    const sobre = /^⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+(?![ⁿ⁺ᵏⁱ⁻])/.exec(linha.slice(i));
    if (sobre && l.at(-1)?.tipo === "un") i += sobre[0].length;
    else if (sobre) {
      const v = Number([...sobre[0].replace("⁻", "")].map((c) => SOBRE.indexOf(c)).join("")) * (sobre[0][0] === "⁻" ? -1 : 1);
      l.push({ tipo: "op", t: "^", de: i, ate: i }, { tipo: "n", t: sobre[0], v: inteiro(v), de: i, ate: i + sobre[0].length });
      i += sobre[0].length;
    } else {
      const mod = linha[i] === "%" && /^% ?[\d(]/.test(linha.slice(i)) && linha[i - 1] === " ";
      l.push({ tipo: linha[i] === "%" ? "op" : "?", t: mod ? "mod" : linha[i]!, de: i, ate: i + 1 });
      i++;
    }
  }
  return l;
}

class NaoSei extends Error {}
const mdc = (a: bigint, b: bigint): bigint => (b ? mdc(b, a % b) : a < 0n ? -a : a);

/* 1 + 2 + … + 100: o passo sai dos dois primeiros termos, e todos os escritos têm de cair nele. */
function serie(l: Peca[]): Valor {
  const n = l.filter((_, i) => i % 2 === 0);
  const meio = n.findIndex((p) => p.t === "…");
  if (meio < 2 || meio === n.length - 1 || l.some((p, i) => i % 2 === 1 && p.t !== "+") || n.some((p, i) => i !== meio && p.tipo !== "n"))
    throw new NaoSei("série com reticências");
  const t = n.map((p) => p.v?.x ?? NaN);
  const passo = t[1]! - t[0]!;
  const quantos = (t.at(-1)! - t[0]!) / passo + 1;
  const segue = (termo: (k: number) => number, fim: (k: number) => number) =>
    t.every((x, j) => j === meio || x === (j < meio ? termo(j) : fim(n.length - 1 - j)));
  if (
    Number.isInteger(quantos) &&
    quantos >= 3 &&
    segue(
      (k) => t[0]! + passo * k,
      (k) => t.at(-1)! - passo * k,
    )
  )
    return inteiro(((t[0]! + t.at(-1)!) * quantos) / 2);
  /* 1 + 2 + 4 + … + 512: cada termo multiplica o anterior. */
  const razao = t[1]! / t[0]!;
  const vezes = Math.log(t.at(-1)! / t[0]!) / Math.log(razao);
  if (
    razao > 1 &&
    Math.abs(vezes - Math.round(vezes)) < 1e-9 &&
    segue(
      (k) => t[0]! * razao ** k,
      (k) => t.at(-1)! / razao ** k,
    )
  )
    return inteiro((t.at(-1)! * razao - t[0]!) / (razao - 1));
  return { x: NaN };
}

/* Conta comum: primeiro potência, depois × ÷ mod, depois + −. */
function avaliar(l: Peca[]): Valor {
  let k = 0;
  const vez = () => l[k];
  const juntar = (a: Valor, b: Valor, op: string): Valor => {
    const dois = a.i !== undefined && b.i !== undefined;
    if (op === "+") return dois ? { x: a.x + b.x, i: a.i! + b.i! } : { x: a.x + b.x };
    if (op === "-") return dois ? { x: a.x - b.x, i: a.i! - b.i! } : { x: a.x - b.x };
    if (op === "*") return dois ? { x: a.x * b.x, i: a.i! * b.i! } : { x: a.x * b.x };
    if (op === "mod") {
      if (!dois || !b.i) throw new NaoSei("resto de número quebrado");
      const r = ((a.i! % b.i) + b.i) % b.i;
      return { x: Number(r), i: r };
    }
    return dois && b.i && a.i! % b.i === 0n ? { x: a.x / b.x, i: a.i! / b.i } : { x: a.x / b.x };
  };
  const soma = (): Valor => {
    let v = produto();
    while (vez()?.tipo === "op" && ["+", "−", "-", "–"].includes(vez()!.t)) {
      const op = l[k++]!.t;
      v = juntar(v, produto(), op === "+" ? "+" : "-");
    }
    return v;
  };
  const produto = (): Valor => {
    let v = sinal();
    while (vez()?.tipo === "op" && ["×", "·", "*", "÷", "/", "mod"].includes(vez()!.t)) {
      const op = l[k++]!.t;
      v = juntar(v, sinal(), op === "mod" ? op : "÷/".includes(op) ? "/" : "*");
    }
    return v;
  };
  const sinal = (): Valor => {
    if (vez()?.tipo === "op" && ["−", "-", "+"].includes(vez()!.t)) {
      const menos = l[k++]!.t !== "+";
      const v = sinal();
      return menos ? { x: -v.x, i: v.i === undefined ? undefined : -v.i } : v;
    }
    return potencia();
  };
  const potencia = (): Valor => {
    const a = atomo();
    if (!(vez()?.tipo === "op" && ["^", "**"].includes(vez()!.t))) return a;
    k++;
    const b = sinal();
    if (a.i !== undefined && b.i !== undefined && b.i >= 0n && b.i < 5000n) {
      const i = a.i ** b.i;
      return comSufixo({ x: Number(i), i });
    }
    return comSufixo({ x: a.x ** b.x });
  };
  const comSufixo = (v: Valor): Valor => {
    for (;;) {
      if (vez()?.t === "%" && vez()!.tipo === "op") {
        k++;
        v = { x: v.x / 100 };
        if (vez()?.t === "de" || vez()?.t === "dos" || vez()?.t === "das") {
          k++;
          const b = sinal();
          v = { x: v.x * b.x };
        }
      } else if (vez()?.t === "!" && v.i !== undefined && v.i >= 0n && v.i < 200n) {
        k++;
        let i = 1n;
        for (let j = 2n; j <= v.i; j++) i *= j;
        v = { x: Number(i), i };
      } else if (vez()?.tipo === "un") k++;
      else return v;
    }
  };
  const argumentos = () => {
    k++;
    const a = [soma()];
    while (vez()?.t === "," || vez()?.t === ";") {
      k++;
      a.push(soma());
    }
    if (vez()?.tipo !== ")") throw new NaoSei("parêntese aberto");
    k++;
    return a;
  };
  const atomo = (): Valor => {
    while (vez()?.tipo === "un") k++;
    const p = vez();
    if (!p) throw new NaoSei("falta um número");
    if (p.tipo === "n") {
      k++;
      return comSufixo(p.v!);
    }
    if (p.tipo === "(") {
      const a = argumentos();
      if (a.length > 1) throw new NaoSei("par ou lista entre parênteses");
      return comSufixo(a[0]!);
    }
    if (p.tipo === "f") {
      k++;
      if (p.t === "√" && vez()?.tipo !== "(") return raiz(atomo());
      if (vez()?.tipo !== "(") {
        const a = atomo();
        return { x: p.t === "log₂" ? Math.log2(a.x) : Math.log10(a.x) };
      }
      const a = argumentos();
      if (p.t === "√" || p.t === "raiz") return comSufixo(raiz(a[0]!));
      if (p.t === "log₂") return comSufixo({ x: Math.log2(a[0]!.x) });
      if (p.t === "log₁₀") return comSufixo({ x: Math.log10(a[0]!.x) });
      if (a.length < 2 || a.some((v) => v.i === undefined)) throw new NaoSei("função com outros valores");
      if (p.t === "C") {
        if (a.length > 2) throw new NaoSei("função com outros valores");
        let i = 1n;
        for (let j = 1n; j <= a[1]!.i!; j++) i = (i * (a[0]!.i! - j + 1n)) / j;
        return comSufixo({ x: Number(i), i });
      }
      const i = a.map((v) => v.i!).reduce((x, y) => (p.t === "mdc" ? mdc(x, y) : (x * y) / mdc(x, y)));
      return comSufixo({ x: Number(i), i });
    }
    throw new NaoSei(p.tipo === "?" ? "letra ou palavra na conta" : "conta incompleta");
  };
  const raiz = (v: Valor): Valor => (Number.isInteger(Math.sqrt(v.x)) ? inteiro(Math.sqrt(v.x)) : { x: Math.sqrt(v.x) });
  if (l.some((p) => p.t === "…")) return serie(l);
  const v = soma();
  if (k < l.length) throw new NaoSei("conta com texto no meio");
  return v;
}

/* Quantas casas o texto mostra no último número: a resposta arredondada vale até meia unidade da última casa. */
function folga(l: Peca[]): number {
  const n = l.filter((p) => p.tipo === "n");
  /* 1,3 × 10³⁵: a última casa é a do 1,3. */
  if (n.length === 3 && l.length === 5 && n[1]!.t === "10" && l[3]!.t === "^") return folga(l.slice(0, 1)) * 10 ** n[2]!.v!.x;
  if (n.length !== 1) return 0;
  const t = n[0]!.t.replace(/ .*$/, "");
  const casas = /^\d{1,3}(?:\.\d{3})+$/.test(t) ? 0 : (/[.,](\d+)$/.exec(t)?.[1]!.length ?? 0);
  const escala = Object.entries(ESCALA).find(([nome]) => n[0]!.t.endsWith(" " + nome))?.[1] ?? 1;
  return (0.5 * escala * 10 ** -casas) / (l.some((p) => p.t === "%") ? 100 : 1);
}

export function lerIgualdades(linhaCrua: string) {
  const linha = linhaCrua
    .replaceAll("**", "")
    .replaceAll("`", "")
    .replace(/\[([^\]]*)\]\([^()\s]*(?:\([^()]*\))?[^()\s]*\)/g, "$1")
    .replace(/^\s*(?:[-*]|\d+\.) /, "");
  const p = pecas(linha);
  const lidas: Lida[] = [];
  const naoLidas: NaoLida[] = [];
  p.forEach((sinal, s) => {
    if (sinal.tipo !== "=" && sinal.tipo !== "≈" && sinal.tipo !== "≡") return;
    const parte = (passo: 1 | -1) => {
      const l: Peca[] = [];
      let fundo = 0;
      for (let i = s + passo; i >= 0 && i < p.length; i += passo) {
        const q = p[i]!;
        const abre = passo === 1 ? "(" : ")";
        const fecha = passo === 1 ? ")" : "(";
        if (q.tipo === fecha && fundo === 0) break;
        if (passo === 1 && fundo === 0 && q.tipo === "(" && p[i + 1]?.t === "mod") break;
        if (q.tipo === "=" || q.tipo === "≈" || q.tipo === "≡") break;
        const de = /^d[eoa]s?$/.test(q.t) && p[i - 1]?.t === "%" && ["n", "("].includes(p[i + 1]?.tipo ?? "");
        if (fundo === 0 && (q.tipo === "." || (q.tipo === "?" && !de))) {
          /* Um nome colado num sinal de conta quer dizer que a conta não está inteira aqui. */
          const vizinho = l.at(-1);
          const antes = passo === 1 ? vizinho : p[i];
          if (
            q.tipo === "?" &&
            vizinho?.tipo === "op" &&
            (passo === 1 ? !"%!".includes(vizinho.t) : !(["−", "-"].includes(vizinho.t) && linha[vizinho.ate] !== " "))
          )
            throw new NaoSei("letra ou palavra na conta");
          if (q.tipo === "?" && antes && !l.length) throw new NaoSei(passo === 1 ? "à direita não há número" : "nome à esquerda");
          break;
        }
        if (q.tipo === abre) fundo++;
        if (q.tipo === fecha) fundo--;
        l.push(q);
      }
      if (passo === -1) {
        l.reverse();
        /* nome(3) = 16, v[2] = 9, "raiz de 300 = 17,3", "ln 0,4 ≈ …": o número é só um pedaço do que está à esquerda. */
        const antes = p[p.indexOf(l[0]!) - 1];
        const antesDele = p[p.indexOf(l[0]!) - 2];
        if (l[0] && antes?.tipo === "?" && l[0].tipo === "(" && antes.ate === l[0].de) throw new NaoSei("função ou posição com nome");
        if (l[0]?.tipo === "(" && linha[l[0].de] === "[") throw new NaoSei("função ou posição com nome");
        const nomeAntes = antes && /^d[eoa]s?$/.test(antes.t) ? (antesDele?.t ?? "") : "";
        if (
          antes &&
          (/^(?:ln|log|cos|sen|tg|exp|resto|por|menos|mais|vezes|xor|ou-exclusivo|exclusivo)$/.test(antes.t) ||
            /^(?:raiz|metade|dobro|triplo|terço|resto|módulo|logaritmo)$/i.test(nomeAntes))
        )
          throw new NaoSei("conta em palavras à esquerda");
        if (antes && antes.t === ":" && linha[antes.de - 1] === " ") throw new NaoSei("razão à esquerda");
        if (l[0]?.tipo === "un" && l[0].t[0] !== "R") throw new NaoSei("conta em palavras à esquerda");
      }
      if (!l.length) throw new NaoSei(passo === 1 ? "à direita não há número" : "nome à esquerda");
      return l;
    };
    const inicioFrase = Math.max(0, sinal.de - 60);
    let trecho = linha.slice(inicioFrase, sinal.ate + 30).trim();
    try {
      const [a, b] = [parte(-1), parte(1)];
      trecho = linha.slice(a[0]!.de, b.at(-1)!.ate);
      const [x, y] = [avaliar(a), avaliar(b)];
      const unidades = (l: Peca[]) => new Set(l.filter((q) => q.tipo === "un" && q.t[0] !== "R").map((q) => q.t));
      const [ua, ub] = [[...unidades(a)], [...unidades(b)]];
      const depois = linha.slice(b.at(-1)!.ate);
      const seg = (u: string[]) => (u.length === 1 ? EM_SEGUNDOS[u[0]!] : undefined);
      /* As outras leituras que o texto admite: tempo em outra unidade, "100 × parte ÷ todo = 62,5%", pontos percentuais, "62 × 0,2 = 12,4 milhões" (conta feita em milhões). */
      const fatores = [1];
      if (seg(ub)) fatores.push((seg(ua) ?? 1) / seg(ub)!);
      if (b.at(-1)!.t === "%" && a.some((q) => q.t === "100")) fatores.push(0.01);
      if (/^ pontos/.test(depois) || b.some((q) => /^pontos?$/.test(q.t))) fatores.push(100);
      const escala = b.length === 1 && b[0]!.tipo === "n" ? ESCALA[b[0]!.t.split(" ")[1] ?? ""] : undefined;
      if (escala && !a.some((q) => / /.test(q.t))) fatores.push(escala);
      let certa: boolean;
      if (sinal.tipo === "≡") {
        const m = /^[^(]*\(mod (\d[\d.]*)\)/.exec(linha.slice(b.at(-1)!.ate));
        if (!m || x.i === undefined || y.i === undefined) throw new NaoSei("congruência sem módulo ao lado");
        certa = (x.i - y.i) % BigInt(numeroBr(m[1]!)) === 0n;
      } else if (x.i !== undefined && y.i !== undefined && x.i === y.i) certa = true;
      else {
        /* Com "=", resultado inteiro tem de ser exato. Com "≈", porcentagem, "mil" ou casas depois da vírgula, vale até meia unidade da última casa escrita. */
        const redondo = (l: Peca[], v: Valor) => v.i !== undefined && !l.some((q) => / /.test(q.t.trim()));
        const exata =
          sinal.tipo === "=" &&
          ((redondo(b, y) && folga(b) > 0) || (redondo(a, x) && folga(a) > 0) || (x.i !== undefined && y.i !== undefined));
        certa = fatores.some((f) => {
          /* Dois inteiros já foram comparados algarismo por algarismo. */
          if (x.i !== undefined && y.i !== undefined && sinal.tipo === "=" && f === 1) return false;
          const [quanto, margem] = [Math.abs(x.x * f - y.x), exata ? 0 : Math.max(folga(b), folga(a))];
          /* A poeira do cálculo não pode ser maior que a última casa escrita: 0,30000000000000014 não é 0.1 + 0.2. */
          const poeira = Math.min(1e-9 * Math.max(1, Math.abs(y.x)), Math.max(folga(b), folga(a)) / 100 || Infinity);
          /* Bem no meio, arredonda-se para cima: 2,5 vira 3, e não 2. */
          if (margem > poeira && Math.abs(quanto - margem) <= poeira) return Math.abs(y.x) > Math.abs(x.x * f) || folga(a) === margem;
          return quanto <= margem + poeira;
        });
      }
      lidas.push({ trecho, certa, esquerda: x.x, direita: y.x, posicao: a[0]!.de, fim: b.at(-1)!.ate });
    } catch (erro) {
      if (!(erro instanceof NaoSei)) throw erro;
      naoLidas.push({ trecho, motivo: erro.message });
    }
  });
  return { lidas, naoLidas };
}

export type Resumida = { trecho: string; certa: boolean; valor: number };

/* "A soma é 39", "a média é 130": sem sinal de igual, o texto não diz quais são as parcelas.
   Vale se alguma lista de números do mesmo exercício, ou os algarismos de um número dele, der esse valor. */
export function lerSomas(bloco: string) {
  const texto = bloco.replaceAll("**", "").replaceAll("`", "");
  const NUM = String.raw`[−-]?\d{1,3}(?:\.\d{3})+(?:,\d+)?|[−-]?\d+(?:,\d+)?`;
  const valor = (t: string) => numeroBr(t.replace("−", "-"));
  const listas = [...texto.matchAll(new RegExp(`(?:${NUM})(?:(?:, (?:e )?| e |; | \\| | \\+ )(?:${NUM}))+`, "g"))].map((m) =>
    m[0].match(new RegExp(NUM, "g"))!.map(valor),
  );
  const algarismos = [...texto.matchAll(/\d{1,3}(?:\.\d{3})+|\d{2,}/g)].map((m) => [...m[0].replaceAll(".", "")].map(Number));
  const contas: Resumida[] = [];
  for (const m of texto.matchAll(
    new RegExp(`\\b(soma|média)(?: d[eoa]s? \\p{L}+)? (?:é|dá|vale) (?:de )?(${NUM})(?![\\d]| ?[×·*÷/+−%^:]|h| mil| \\p{L}*ões)`, "giu"),
  )) {
    const v = valor(m[2]!);
    const casas = /,(\d+)$/.exec(m[2]!)?.[1]!.length ?? 0;
    const da = (l: number[]) => {
      const soma = l.reduce((s, x) => s + x, 0);
      return (
        Math.abs((m[1]!.toLowerCase() === "soma" ? soma : soma / l.length) - v) <=
        (m[1]!.toLowerCase() === "soma" ? 1e-9 : 0.5 * 10 ** -casas + 1e-9)
      );
    };
    const pedacos = (l: number[]) => l.flatMap((_, i) => l.slice(i + 1).map((_, j) => l.slice(i, i + j + 2)));
    contas.push({ trecho: m[0], valor: v, certa: algarismos.some(da) || listas.some((l) => pedacos(l).some(da)) });
  }
  return contas;
}

/* "22 é 10110" e "101, que valem 5": o mesmo número nas duas escritas. */
export function lerBinarios(linha: string): Resumida[] {
  const texto = linha.replaceAll("**", "").replaceAll("`", "");
  const pares = [...texto.matchAll(/(?<![\d.,−-])(\d{1,3}) é ([01]{4,})(?!\d|,\d| \d)/g)].map((m) => [m[0], m[2]!, m[1]!] as const);
  const valem = [...texto.matchAll(/(?<![\d.,])([01]{3,}), que (?:valem|vale|é) (\d+)(?!\d|,\d)/g)].map(
    (m) => [m[0], m[1]!, m[2]!] as const,
  );
  return [...pares, ...valem].map(([trecho, bits, n]) => ({ trecho, valor: Number(n), certa: parseInt(bits, 2) === Number(n) }));
}

/* "24.586: 24.576 + 10" e "45 é 32 + 8 + 4 + 1": o resultado vem antes da conta. A conta é virada e lida como as outras.
   Não é resultado, e fica de fora sem precisar de lista: hora (14:30), rótulo no começo da linha ("- 5: 3 + 4"),
   depois de "Com", "Para" ou "Altura", o fim de uma faixa ("de 0 a 999") e uma fração ou data sozinha ("4: 1/2").
   Se a resposta vem depois ("5: 3 + 4 = 7", "3*8 dá 24"), o número da frente também é rótulo. */
const N_ANTES = String.raw`(?:R\$ ?)?[−-]?\d[\d.]*(?:,\d+)?%?(?: (?:mil|milh(?:ão|ões)|bilh(?:ão|ões)))?`;
const SO_CONTA = String.raw`[(√−-]*(?:R\$ ?)?\d(?:[\d.,%()²³⁰¹⁴⁵⁶⁷⁸⁹⁻√!]|R\$ ?| ?(?:[+×·÷*/^]|mod) ?(?=[\d(√−R-])| [−–-] (?=[\d(√R]))*`;
const RESULTADO_ANTES = new RegExp(
  `(?<![\\d.,:/^\\p{L}_\\[(⁰¹²³⁴⁵⁶⁷⁸⁹])(${N_ANTES})(?:(?: [\\p{L}$]+){0,5}:|,? que é|,? que são| é| são) (${SO_CONTA})(?![\\p{L}\\d_ᵏⁿ⁺])`,
  "gu",
);
const ROTULO =
  /(?:^|[\s"“(])(?:com|para|em|no|na|nos|nas|até|a|altura|passo|grupo|linha|item|caso|nível|página|questão|exercício|capítulo|dia|semana) $/i;

export function lerResultadoAntes(linhaCrua: string): Lida[] {
  if (/^\s*#/.test(linhaCrua)) return [];
  const linha = linhaCrua
    .replaceAll("**", "")
    .replaceAll("`", "")
    .replace(/^\s*(?:[-*]|\d+\.) /, "");
  const contas: Lida[] = [];
  for (const m of linha.matchAll(RESULTADO_ANTES)) {
    const [antes, conta] = [linha.slice(0, m.index), m[2]!.replace(/[.,(]+$/, "")];
    const depois = linha.slice(m.index + m[0].length - m[2]!.length + conta.length);
    if ((!antes.trim() && m[0].includes(":")) || ROTULO.test(antes) || /[+×·÷*/^−–-] ?$/.test(antes)) continue;
    if (/^ ?(?:[=≈≡≠<>≤≥+×·÷*/^−–-]|,? (?:que )?(?:dá|daria|dão|é|são)(?!\p{L}))/u.test(depois)) continue;
    /* Um número só, uma fração, uma data ou uma palavra como 01*0 não é conta. */
    if (!/[+×·÷*^/²³]| [−–-] |mod/.test(conta) || /^[−-]?\d+(?:\/\d+)+$/.test(conta) || /(?:^|[^\d.,])0\d/.test(conta)) continue;
    const sinal = /(?:cerca de|perto de|quase|uns|umas) $/.test(antes) ? "≈" : "=";
    const virada = `${conta} ${sinal} ${m[1]}`;
    const lida = lerIgualdades(virada).lidas.find((l) => l.trecho === virada);
    if (lida) contas.push({ ...lida, trecho: m[0].slice(0, m[0].length - m[2]!.length + conta.length), posicao: m.index });
  }
  return contas;
}

/* "3*8 dá 24" e "100 ÷ 8 dá 12, resto 4": o verbo faz o papel do "=", e a conta é lida como as outras.
   Dentro de `código`, dois asteriscos são potência, e não negrito. Só entra quem tem uma conta encostada no verbo. */
export function lerContasComDa(linhaCrua: string) {
  const linha = linhaCrua
    .replace(/`[^`]*`/g, (c) => c.replaceAll("**", "^"))
    .replace(/\[([^\]]*)\]\([^()\s]*(?:\([^()]*\))?[^()\s]*\)/g, "$1")
    .replaceAll("**", "")
    .replaceAll("`", "")
    .replace(/^\s*(?:[-*]|\d+\.) /, "");
  const lidas: Lida[] = [];
  const naoLidas: NaoLida[] = [];
  for (const m of linha.matchAll(/(?<=[\d)²³!]) (dá|dão|daria|dariam) (?=(?:R\$ ?)?[−-]?\d)/g)) {
    const sinal = m.index + 1;
    const virada = `${linha.slice(0, m.index)} = ${linha.slice(m.index + m[0].length)}`;
    const daqui = lerIgualdades(virada);
    const achada = daqui.lidas.find((l) => l.posicao < sinal && l.fim > sinal && l.trecho.indexOf(" = ") === m.index - l.posicao);
    const esquerda = achada ? achada.trecho.split(" = ")[0]! : linha.slice(Math.max(0, m.index - 40), m.index);
    /* "o 6 dá 3" não é conta. */
    if (!/\d[)²³!]* ?(?:[+×·÷*/^%]|mod) ?[(√−-]?\d|\d[)²³]* ?[−–-] ?[(]?\d|[²³]/.test(esquerda)) continue;
    const trecho = achada ? achada.trecho.replace(" = ", m[0]) : linha.slice(Math.max(0, m.index - 40), m.index + 20);
    if (!achada) {
      naoLidas.push({ trecho, motivo: 'conta com "dá" que não se lê inteira' });
      continue;
    }
    const resto = /^,? (?:e )?(?:com )?resto (\d+)(?!\d|,\d)/.exec(linha.slice(achada.fim + m[0].length - 3));
    const divisao = /^(\d[\d.]*) ?[÷/] ?(\d[\d.]*)$/.exec(esquerda);
    const certa =
      resto && divisao
        ? achada.direita * numeroBr(divisao[2]!) + Number(resto[1]) === numeroBr(divisao[1]!) && Number(resto[1]) < numeroBr(divisao[2]!)
        : achada.certa;
    lidas.push({ ...achada, trecho, certa });
  }
  return { lidas, naoLidas };
}
