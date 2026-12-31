/* calculo.ts — lê as contas como as páginas de Cálculo as escrevem, e as refaz por número. */
import vm from "node:vm";
import { expect } from "vitest";

/* Lê uma conta como a página a escreve: "5cos(5x)", "24x · (3x² + 1)³", "|x − 3| < 2". */
const EXPOENTE: Record<string, string> = { "¹": "1", "²": "2", "³": "3", "⁴": "4", "⁵": "5", ˣ: "x" };
const FUNCOES = {
  raiz: Math.sqrt,
  sen: Math.sin,
  cos: Math.cos,
  tg: Math.tan,
  exp: Math.exp,
  ln: Math.log,
  arcsen: Math.asin,
  arccos: Math.acos,
  arctg: Math.atan,
  senh: Math.sinh,
  cosh: Math.cosh,
  tgh: Math.tanh,
  argsenh: Math.asinh,
  pi: Math.PI,
  mod: Math.abs,
};
/* O sinal de menos na frente de uma potência não pode encostar nela em JavaScript: −x² vira 0 - x ** 2. */
const negativo = (js: string) => js.replace(/(^|\()-/g, "$10-");
function js(conta: string): string {
  return negativo(
    conta
      .replace(/\|([^|]+)\|/g, "mod($1)")
      .replace(/(\d),(\d)/g, "$1.$2")
      .replace(/[¹²³⁴⁵ˣ]/g, (e) => `**${EXPOENTE[e]}`)
      .replaceAll("·", "*")
      .replaceAll("−", "-")
      .replaceAll("π", "pi")
      .replace(/(^|[^\w.])(\d+(?:\.\d+)?)(?=[a-z])/g, "$1$2*")
      .replaceAll(" ", ""),
  );
}
export type Funcao = (x: number) => number;
export const funcao = (conta: string, letra = "x"): Funcao => vm.runInNewContext(`(${letra}) => ${js(conta)}`, { ...FUNCOES });
/* "1 < x < 5" e "x < 1 ou x > 5" viram verdadeiro ou falso. */
export function condicao(texto: string): (x: number) => boolean {
  const partes = texto.split(" ou ").map((parte) => {
    const lados = parte.split(/ ([<>≤≥]) /);
    const elos: string[] = [];
    for (let i = 0; i + 2 < lados.length; i += 2)
      elos.push(`${js(lados[i]!)}${lados[i + 1]!.replace("≤", "<=").replace("≥", ">=")}${js(lados[i + 2]!)}`);
    expect(elos.length, texto).toBeGreaterThan(0);
    return `(${elos.join("&&")})`;
  });
  return vm.runInNewContext(`(x) => ${partes.join("||")}`, { ...FUNCOES });
}
export const derivada = (f: Funcao, x: number, h = 1e-5) => (f(x + h) - f(x - h)) / (2 * h);
export const PONTOS = [-2.3, -1.4, -0.6, -0.35, 0.25, 0.45, 0.8, 1.3, 2.7];

/* Confere onde as duas existem, e exige ao menos três pontos. */
export function mesmaDerivada(conta: string, dita: string, letra = "x") {
  const [f, g] = [funcao(conta, letra), funcao(dita, letra)];
  let vistos = 0;
  for (const x of PONTOS) {
    const [medida, escrita] = [derivada(f, x), g(x)];
    if (!Number.isFinite(medida) || !Number.isFinite(escrita)) continue;
    vistos++;
    expect(Math.abs(medida - escrita) / Math.max(1, Math.abs(escrita)), `derivada de ${conta} em ${x}`).toBeLessThan(1e-5);
  }
  expect(vistos, `pontos de ${conta}`).toBeGreaterThanOrEqual(3);
}
export const numero = (t: string) => Number(t.replaceAll(".", "").replace(",", ".").replace("−", "-").replace(/ .*/, ""));

/* A tabela que tem este cabeçalho, sem o cabeçalho. */
export function tabelaDe(texto: string, cabecalho: string): string[][] {
  const partes = texto.split(`\n${cabecalho}\n`);
  expect(partes, cabecalho).toHaveLength(2);
  const linhas = /^(?:\|.*\n)+/.exec(partes[1]!)![0].trim().split("\n").slice(1);
  return linhas.map((l) =>
    l
      .replace(/[*`]/g, "")
      .split("|")
      .slice(1, -1)
      .map((c) => c.trim()),
  );
}

/* A integral de a até b: muitas fatias de topo curvo. A função precisa existir nas duas pontas. */
export function integral(f: Funcao, a: number, b: number, n = 4000): number {
  const h = (b - a) / n;
  let soma = f(a) + f(b);
  for (let i = 1; i < n; i++) soma += (i % 2 ? 4 : 2) * f(a + i * h);
  return (soma * h) / 3;
}

/* Guarda dos argumentos: o teste não sabe ler uma prova, mas acusa a frase que falta ou que saiu da ordem. */
export const semMarcas = (t: string) => t.replace(/\*\*|`/g, "").replace(/\s+/g, " ");
export function falta(texto: string, frases: string[]): string | undefined {
  let de = 0;
  return frases.find((frase) => {
    const onde = texto.indexOf(frase, de);
    de = onde + frase.length;
    return onde < 0;
  });
}
