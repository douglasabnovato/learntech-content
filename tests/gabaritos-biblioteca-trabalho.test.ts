/* gabaritos-biblioteca-trabalho.test.ts: refaz as contas e roda o código de três páginas da Biblioteca:
   a primeira versão para um cliente, o projeto de curso e a apresentação curta. */
import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const PASTA = path.resolve(__dirname, "../content/learn-tech/biblioteca");
const ler = (slug: string) => fs.readFileSync(path.join(PASTA, `${slug}.md`), "utf8").replace(/\r\n/g, "\n");
const blocos = (md: string, lingua: string) =>
  [...md.matchAll(new RegExp("^```" + lingua + "\\n([\\s\\S]*?)^```", "gm"))].map((m) => m[1]!);
const exercicio = (md: string, n: number) => {
  const m = new RegExp(`^### ${n}\\. [\\s\\S]*?^</details>`, "m").exec(md);
  expect(m, `exercício ${n}`).not.toBeNull();
  return m![0];
};
/** Roda os blocos js juntos e devolve o que foi pedido e as linhas impressas. */
function rodar<T>(codigo: string, nomes: string) {
  const saidas: string[] = [];
  const m = new Function("console", `${codigo};return { ${nomes} };`)({ log: (x: string) => saidas.push(x) }) as T;
  return { ...m, saidas };
}

describe("condições do autor nas três páginas", () => {
  it.each(["primeira-versao-para-um-cliente", "do-curso-ao-portfolio", "apresentacao-sem-cara-de-modelo"])(
    "%s: sem empresa, turma nem rastro de projeto real, e diz o que é inventado ou nosso",
    (slug) => {
      const md = ler(slug);
      expect(md).not.toMatch(/SOAP|Full Cycle|Black Box|ABC da|Oracle|Alura|\bONE\b|turma \d|—|!\[/i);
      const lista = JSON.parse(fs.readFileSync(path.join(PASTA, "biblioteca.json"), "utf8")) as {
        temas: { textos: { slug: string; atualizadoEm?: string }[] }[];
      };
      expect(lista.temas.flatMap((t) => t.textos).find((t) => t.slug === slug)!.atualizadoEm).toBe("2027-01-01");
      expect(md).toMatch(/\*\*O que foi lido\.\*\* .*(inventad|noss)/);
    },
  );
});

describe("A primeira versão para um cliente", () => {
  const md = ler("primeira-versao-para-um-cliente");
  type Item = { nome: string; horas: number };
  type Plano = { horas: number; entra: Item[]; depois: Item[] };
  const m = rodar<{ itens: Item[]; primeiraVersao: (p: object) => Plano }>(blocos(md, "js")[0]!, "itens, primeiraVersao");
  const nomes = (l: Item[]) => l.map((i) => i.nome);

  it("o código imprime o que a página mostra, com as horas da tabela", () => {
    expect(m.saidas.join("\n")).toBe(blocos(md, "text")[0]!.trim());
    const tabela = [...md.matchAll(/^\| [^|]+ \| (\d+) \|$/gm)].map((x) => Number(x[1]));
    expect(tabela).toEqual(m.itens.map((i) => i.horas));
    const soma = tabela.reduce((a, x) => a + x, 0);
    expect(md).toContain(`A lista soma ${soma} horas. **Cabe metade**`);
    expect(soma / 2).toBe(8 * 10 * 0.75);
    expect((Date.UTC(2027, 3, 27) - Date.UTC(2027, 2, 2)) / 86400000).toBe(56);
  });

  it("o corte não pula para um item menor, e a lista que cabe inteira entra inteira", () => {
    const p = { semanas: 1, horasPorSemana: 10, reserva: 0 };
    /* Com a reserva em 0,3, a conta dava 62,99… e o último item caía fora. */
    expect(m.primeiraVersao({ semanas: 3, horasPorSemana: 30, reserva: 30, itens: [{ nome: "tudo", horas: 63 }] }).depois).toEqual([]);
    const itens = [6, 5, 1].map((horas, i) => ({ nome: String(i), horas }));
    expect(nomes(m.primeiraVersao({ ...p, itens }).entra)).toEqual(["0"]);
    expect(m.primeiraVersao({ ...p, horasPorSemana: 12, itens }).depois).toEqual([]);
  });

  it("os exercícios de conta", () => {
    const h = Object.fromEntries(m.itens.map((i) => [i.nome, i.horas]));
    expect(h.busca).toBeLessThan(h["caução"]!);
    expect(exercicio(md, 1)).toContain(`com ${h.busca}, não basta`);
    expect(exercicio(md, 1)).toContain(`3 semanas trazem ${String(3 * 10 * 0.75).replace(".", ",")}`);
    expect(3 * 10 * 0.75).toBeGreaterThan(h["caução"]!);
    const ritmo = 30 / h.cadastro!;
    const faltam = (h.busca! + h.pedido! + h["publicação"]!) * ritmo;
    expect(exercicio(md, 2)).toContain(`= **${String(ritmo).replace(".", ",")}** vez o previsto`);
    expect(exercicio(md, 2)).toContain(`viram ${faltam}. Restam 5 semanas, ou 50 horas`);
    expect(exercicio(md, 2)).toContain(`**Faltam ${faltam - 5 * 10} horas.**`);
    expect(exercicio(md, 4)).toContain(`leva **${h.aplicativo}**, metade`);
    expect(exercicio(md, 6)).toContain(`**${(14 / 20) * 100}%** respondidos e **${(9 / 20) * 100}%** emprestados`);
    expect(exercicio(md, 7)).toContain(`10 × 30 = **R$ ${10 * 30}**`);
    expect(exercicio(md, 7)).toContain(`300 ÷ 5 = **${300 / 5}** empréstimos`);
    expect(exercicio(md, 7)).toContain(`seriam só R$ ${9 * 5}`);
    const menos = m.primeiraVersao({ semanas: 8, horasPorSemana: 8, reserva: 25, itens: m.itens });
    expect(exercicio(md, 10)).toContain(`sobram **${menos.horas}**`);
    expect(nomes(menos.entra)).toEqual(["cadastro", "busca"]);
    const semFolga = m.primeiraVersao({ semanas: 8, horasPorSemana: 8, reserva: 20, itens: m.itens });
    expect(exercicio(md, 10)).toContain(`sobram ${String(semFolga.horas).replace(".", ",")} horas`);
    expect(nomes(semFolga.entra)).toEqual(["cadastro", "busca", "pedido"]);
    expect(exercicio(md, 10)).toContain(`somam ${h.cadastro! + h.busca!}, e com o pedido são ${h.cadastro! + h.busca! + h.pedido!}`);
  });
});

describe("Do projeto de curso ao portfólio", () => {
  const md = ler("do-curso-ao-portfolio");
  const js = blocos(md, "js");
  type F = (t: string) => string;
  const m = rodar<{ cifrar: F; decifrar: F; decifrarEmPassos: F; CODIGO: Record<string, string> }>(
    js.slice(0, 2).join("\n"),
    "cifrar, decifrar, decifrarEmPassos, CODIGO",
  );
  type Compra = { ok: boolean; faltas: string[]; estoque: Record<string, number> };
  const loja = rodar<{ comprar: (e: object, c: object) => Compra }>(js[2]!, "comprar");

  it("os códigos imprimem o que a página mostra", () => {
    const t = blocos(md, "text");
    expect(m.saidas.join("\n") + "\n").toBe(t[0]! + t[1]!);
    expect(loja.saidas.join("\n")).toBe(t[2]!.trim());
    expect(md).toContain(`"gato" vira "${m.cifrar("gato")}"`);
  });

  it("a tabela dos passos é o que o programa faz", () => {
    let texto = m.cifrar("toalha");
    expect(md).toContain(`| cifrado | \`${texto}\` |`);
    let mudou = 0;
    for (const [letra, palavra] of Object.entries(m.CODIGO)) {
      const antes = texto;
      texto = texto.replaceAll(palavra, letra);
      if (texto === antes) continue;
      mudou++;
      expect(md).toContain(`| desfaz \`${palavra}\` | \`${texto}\` |`);
    }
    expect(mudou).toBe(3);
  });

  it("lendo uma vez só, todo texto em minúsculas de até 4 letras volta igual", () => {
    const letras = [..."aeioulhmvt"];
    let textos = [""];
    let quebram = 0;
    for (let n = 1; n <= 4; n++) {
      textos = textos.flatMap((t) => letras.map((l) => t + l));
      for (const t of textos) {
        if (m.decifrar(m.cifrar(t)) !== t) throw new Error(t);
        if (m.decifrarEmPassos(m.cifrar(t)) !== t) quebram++;
      }
    }
    expect(quebram).toBeGreaterThan(0);
  });

  it("os exercícios", () => {
    expect(exercicio(md, 2)).toContain(`**"${m.cifrar("Água")}"**`);
    expect(m.decifrar(m.cifrar("Água"))).toBe("Água");
    expect(loja.comprar({ mel: 3 }, { mel: -2 }).ok).toBe(false);
    expect(exercicio(md, 5)).toContain(`de 3 iria para ${3 - -2}`);
    expect(loja.comprar({ mel: 3 }, { toString: 1 }).faltas).toEqual(["toString"]);
    expect(exercicio(md, 8)).toContain(`"uli" volta como "${m.decifrarEmPassos(m.cifrar("uli"))}"`);
    expect(exercicio(md, 10)).toContain(`Era **"${m.decifrar("tovoali")}"**`);
    expect(m.cifrar("toa")).toBe("tovoali");
  });
});

describe("Uma apresentação sem cara de modelo", () => {
  const md = ler("apresentacao-sem-cara-de-modelo");
  type Tela = { titulo?: string; itens?: string[]; fala?: string };
  const m = rodar<{ conferir: (t: Tela[], min: number, ppm?: number) => string[] }>(blocos(md, "js")[0]!, "conferir");
  const mil = (n: number) => String(n).replace(/(\d)(\d{3})$/, "$1.$2");

  it("o código imprime o que a página mostra, e nada acusa quando está certo", () => {
    expect(m.saidas.join("\n")).toBe(blocos(md, "text")[0]!.trim());
    expect(m.conferir([{ titulo: "A sala 7 fica vazia", fala: "palavra ".repeat(520) }], 4)).toEqual([]);
    expect(m.conferir([{ titulo: "x", itens: Array(7).fill("y") }], 1)).toEqual(["Tela 1: 7 itens, é muito"]);
    expect(m.conferir([{ titulo: "Insira sua mensagem" }], 1)).toHaveLength(1);
  });

  it("a conta do tempo e das palavras", () => {
    const tempos = [...md.matchAll(/^\| \d \| .+ \| (\d+) s \|$/gm)].map((x) => Number(x[1]));
    expect(tempos).toHaveLength(5);
    const soma = tempos.reduce((a, x) => a + x, 0);
    expect(md).toContain(`${tempos.join(" + ")} = **${soma} segundos**, ou ${soma / 60} minutos`);
    const cabem = (soma / 60) * 130;
    expect(md).toContain(`4 × 130 = **${cabem} palavras**`);
    expect(md).toContain(`tinha 700. Corte **${700 - cabem}**`);
    const passa = Math.round(((700 - cabem) / 130) * 60);
    expect(md).toContain(`passa ${Math.floor(passa / 60)} minuto e ${passa % 60} segundos`);
    expect(md).toContain(`As outras **${48 - 5} saem**`);
  });

  it("os exercícios de conta", () => {
    expect(exercicio(md, 2)).toContain(`= **${910 / 130} minutos**. Em 6 cabem ${6 * 130} palavras: corte ${910 - 6 * 130}.`);
    expect(exercicio(md, 3)).toContain(`8 × 130 = **${mil(8 * 130)}** palavras`);
    expect(exercicio(md, 5)).toContain(`= **${25 - 8}**`);
    expect(exercicio(md, 6)).toContain(`540 ÷ 45 = ${540 / 45} blocos, e 12 ÷ 3 = **${540 / 45 / 3} para cada**`);
  });
});

/* Fim de gabaritos-biblioteca-trabalho.test.ts */
