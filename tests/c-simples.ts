/* c-simples.ts — roda, nos testes, o C das páginas que só usa inteiros, vetores, texto e funções.
   Não é um compilador: traduz para JavaScript, e não imita o int que passa do limite. O que ele não conhece volta como null. */
const FORA =
  /\bstruct\b|\btypedef\b|\bdouble\b|\bfloat\b|malloc|scanf|strcmp|\*\w+ ?[=,;)]|&\w|->|\bFILE\b|\brand\b|long long|unsigned|uint/;
const TIPO = "(?:static )?(?:const )?(?:int|void|char|bool)";
const tamanhos = (colchetes: string) => [...colchetes.matchAll(/\[([^\]]*)\]/g)].map((m) => m[1] || "null").join(", ");

const operando = String.raw`(?:\w+(?:\[(?:[^\[\]]|\[[^\[\]]*\])*\])*|\([^()]*\))`;
/* Em C, `a * b / c` é feito da esquerda para a direita, e cada divisão perde a parte quebrada. */
function contaInteira(conta: string) {
  if (!conta.includes(" / ")) return conta;
  const pecas = conta.match(new RegExp(`${operando}|[*/%]`, "g"))!;
  let feito = pecas[0]!;
  for (let i = 1; i < pecas.length; i += 2)
    feito = pecas[i] === "/" ? `Math.trunc(${feito} / ${pecas[i + 1]})` : `(${feito} ${pecas[i]} ${pecas[i + 1]})`;
  return feito;
}

export function traduzirC(codigo: string): string | null {
  const textos: string[] = [];
  let s = codigo
    .replace(/"(?:[^"\\]|\\.)*"/g, (t) => `@${textos.push(t) - 1}@`)
    .replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, "")
    .replace(/'(\\?.)'/g, (_, c: string) => String(c === "\\0" ? 0 : c === "\\n" ? 10 : c.charCodeAt(c.length - 1)));
  s = s.replace(/\(int\) (?=strlen)/g, "");
  for (const [, nome, valor] of s.matchAll(/^#define (\w+) (\S+)/gm)) s = s.replace(new RegExp(`(?<!#define )\\b${nome}\\b`, "g"), valor!);
  s = s.replace(/^#.*$/gm, "");
  if (FORA.test(s)) return null;
  s = s
    .replace(new RegExp(`^${TIPO} (\\w+)\\(([^)]*)\\) ?\\{`, "gm"), (_, nome: string, entradas: string) => {
      const nomes =
        entradas === "void"
          ? []
          : entradas.split(",").map((e) =>
              e
                .replace(/\[.*?\]/g, "")
                .trim()
                .split(/ +/)
                .at(-1),
            );
      return `function ${nome}(${nomes.join(", ")}) {`;
    })
    .replace(new RegExp(`^${TIPO} \\w+\\([^)]*\\);$`, "gm"), "")
    .replace(
      /(\w+)((?:\[[^\]=;]*\])+) = (\{(?:[^{};]|\{[^{}]*\})*\}|@\d+@)/g,
      (_, nome: string, casas: string, valores: string) =>
        `${nome} = vetor([${tamanhos(casas)}], ${valores.replace(/\{/g, "[").replace(/\}/g, "]")})`,
    )
    .replace(
      /\b(?:const )?(?:int|char|bool) (\w+)((?:\[[^\]=;]+\])+);/g,
      (_, nome: string, casas: string) => `let ${nome} = vetor([${tamanhos(casas)}], []);`,
    )
    .replace(/\b(?:const )?(?:int|char|bool) (?=\w+(?: =|,|;))/g, "let ")
    .replace(new RegExp(`${operando}(?: [*/%] ${operando})+`, "g"), contaInteira);
  /* Divisão que não foi cortada (b/c sem espaços, x /= 2, parêntese dentro de parêntese) daria número quebrado: recusa. */
  if (s.split("/").length !== s.split("Math.trunc(").length) return null;
  return s.replace(/@(\d+)@/g, (_, i: string) => textos[Number(i)]!);
}

type Valor = number | Valor[];
/* As casas que o programa não preencheu valem 0, como numa lista de valores em C. */
function vetor([casas, ...resto]: (number | null)[], valores: unknown): Valor[] {
  const dados = typeof valores === "string" ? [...valores, "\0"].map((c) => c.charCodeAt(0)) : (valores as unknown[]);
  return Array.from({ length: casas ?? dados.length }, (_, i) =>
    resto.length ? vetor(resto, dados[i] ?? []) : ((dados[i] ?? 0) as number),
  );
}

/* Os textos em C são vetores de letras que acabam no 0. */
const letras = (t: string | number[]) => (typeof t === "string" ? [...t].map((c) => c.charCodeAt(0)) : t.slice(0, t.indexOf(0)));
const strlen = (t: number[]) => letras(t).length;
const escrever = (t: number[], inicio: number, novo: string | number[]) => [...letras(novo), 0].forEach((c, i) => (t[inicio + i] = c));
const strcpy = (t: number[], novo: string | number[]) => escrever(t, 0, novo);
const strcat = (t: number[], novo: string | number[]) => escrever(t, strlen(t), novo);

/* A tela do programa, ou null se ele usa o que o tradutor não conhece. */
export function rodarC(codigo: string): string | null {
  const js = traduzirC(codigo);
  if (js === null) return null;
  let tela = "";
  const printf = (forma: string, ...valores: Valor[]) => {
    tela += forma.replace(/%(-?)(\d*)([dcs%])/g, (_, menos: string, largura: string, tipo: string) => {
      if (tipo === "%") return "%";
      const v = valores.shift()!;
      const texto =
        tipo === "d"
          ? String(v)
          : String.fromCharCode(...(tipo === "c" ? [v as number] : (v as number[]).slice(0, (v as number[]).indexOf(0))));
      return menos ? texto.padEnd(Number(largura)) : texto.padStart(Number(largura));
    });
  };
  new Function("vetor", "printf", "strlen", "strcpy", "strcat", `${js}\n${/function main\(/.test(js) ? "main();" : ""}`)(
    vetor,
    printf,
    strlen,
    strcpy,
    strcat,
  );
  return tela;
}

const limpa = (tela: string) => tela.replace(/[ \t]+$/gm, "").trimEnd();
/* Os programas de uma página que têm a tela logo depois: [o que saiu, ou null, e o que a página mostra]. */
export const telasDeC = (texto: string) =>
  [...texto.matchAll(/```c\n((?:(?!```)[\s\S])*)```\n+[^\n`#]*\n*```tela\n([\s\S]*?)```/g)].map(([, codigo, tela]) => {
    const saiu = rodarC(codigo!);
    return [saiu === null ? null : limpa(saiu), limpa(tela!)] as const;
  });
