/* guias.test.ts — os guias de carreira viram página sem perder texto, e o molde do career não sai torto. */
import fs from "node:fs";
import path from "node:path";
import { describe, it, expect } from "vitest";
import { linha, paraHtml, semMarca, slugDe, textoDe } from "../scripts/lib/markdown-guia.mjs";
import { carregarGuias, montarGuia, paginasDosGuias } from "../scripts/lib/guias.mjs";
import { montarRecursos, carregarConteudo } from "../scripts/lib/conteudo";

const CONTENT = path.resolve(__dirname, "../content");
const PASTA = path.join(CONTENT, "career/guias");
const guias = carregarGuias(CONTENT);

/* Só letras e números, na ordem: tira a marcação dos dois lados sem depender do conversor. */
const palavras = (s: string) => s.match(/[\p{L}\p{N}]+/gu) ?? [];
const doMarkdown = (md: string) =>
  md.split(/^```/m).flatMap((trecho, i) =>
    /* Dentro da cerca de código, tudo é texto: "- [x]", "1." e "**" ficam. */
    i % 2
      ? palavras(trecho.replace(/^\w*\s*$/m, ""))
      : palavras(
          trecho
            .replace(/^(\s*)- \[[ x]\] /gm, "$1")
            .replace(/^\s*\d+\.\s/gm, " ")
            .replace(/\]\((https:|#|[a-z0-9-]+\.(html|csv))[^)]*\)/g, "]")
            .replace(/\*\*/g, ""),
        ),
  );

describe("texto dos guias", () => {
  it.each(guias.flatMap((g) => g.partes.map((p, i) => [`${g.slug}/${g.arquivos[i]}`, g, i] as const)))(
    "%s: nenhuma palavra se perde nem troca de lugar",
    (_nome, g, i) => {
      const md = fs.readFileSync(path.join(PASTA, g.slug, g.arquivos[i]!), "utf8");
      const primeiro = /^# (.*)$/m.exec(md)![1]!;
      expect(palavras(`${primeiro} ${textoDe(g.partes[i]!.corpo)}`)).toEqual(doMarkdown(md));
    },
  );

  it("cada exercício tem a resposta recolhida, e cada título tem id único", () => {
    expect(guias.length).toBeGreaterThan(0);
    for (const g of guias) {
      const exercicios = g.partes.find((p) => p.id === "exercicios-resolvidos")!;
      const numerados = exercicios.titulos.filter((t) => /^\d+\./.test(t.texto));
      expect(numerados.length).toBeGreaterThan(0);
      for (const t of numerados) {
        const trecho = exercicios.corpo.split(`id="${t.id}"`)[1]!.split(/<h[3-6] id=/)[0];
        expect(trecho, `${g.slug}: ${t.texto}`).toContain('<details class="guia-resposta">');
      }
      const ids = g.partes.flatMap((p) => [p.id, ...p.titulos.map((t) => t.id)]);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it("só o que é para levar é copiável: modelo, lacuna a preencher e bloco de código", () => {
    const copiavel = '<blockquote class="guia-copiavel">';
    expect(paraHtml("> Eu ajudo [quem] a [quê].")).toContain(copiavel);
    expect(paraHtml("Antes, preencha:\n\n> **Situação:** o que acontecia?")).toContain(copiavel);
    expect(paraHtml("> Oi.", { modelos: true })).toContain(copiavel);
    expect(paraHtml("O caso:\n\n> Uma oficina, com [fonte](https://a.com).")).not.toContain("guia-copiavel");
  });

  it("coluna de caixas tem título", () => {
    for (const g of guias)
      for (const p of g.partes) expect(p.corpo, g.slug).not.toMatch(/<thead><tr><td><\/td>.*<\/thead>\s*<tbody>\s*<tr><td><label/);
  });

  it("cada tabela tem um nome só dela na página", () => {
    for (const g of guias) {
      const nomes = g.partes.flatMap((p) => [...p.corpo.matchAll(/aria-label="(Tabela: [^"]+)"/g)].map((m) => m[1]));
      expect(new Set(nomes).size, g.slug).toBe(nomes.length);
    }
  });

  it("a caixa de classe tem nome, campos e métodos, e recusa o que falta", () => {
    const html = paraHtml("```classe\nConta\n---\n- saldo: int\n---\n+ sacar(): boolean\n+ ver(): List<T>\n```");
    expect(html).toBe(
      '<div class="guia-classe"><p><strong>Conta</strong></p><ul aria-label="Campos"><li><code>- saldo: int</code></li></ul>' +
        '<ul aria-label="Métodos"><li><code>+ sacar(): boolean</code></li><li><code>+ ver(): List&lt;T&gt;</code></li></ul></div>',
    );
    expect(() => paraHtml("```classe\nConta\n---\n- saldo: int\n```")).toThrow("três partes");
  });

  it("na tabela, a palavra de código com hífen ou colchete fica inteira, e o caminho parte nas barras", () => {
    const uma = (codigo: string) => paraHtml(`| a |\n|---|\n| \`${codigo}\` |`);
    expect(uma("font-size")).toContain('<code><span class="guia-inteiro">font-size</span></code>');
    expect(uma("m[2][3]")).toContain('<code><span class="guia-inteiro">m[2][3]</span></code>');
    expect(uma("C:\\aulas\\web\\notas.txt")).toContain("<code>C:\\<wbr />aulas\\<wbr />web\\<wbr />notas.txt</code>");
    expect(uma("/home/ana/notas.txt")).toContain("<code>/<wbr />home/<wbr />ana/<wbr />notas.txt</code>");
    expect(uma("git reset --soft")).toContain('<code>git reset <span class="guia-inteiro">--soft</span></code>');
    expect(uma('"5" + "5"')).toMatch(/<code><span class="guia-inteiro">[^<]+<\/span><\/code>/);
    expect(uma("a > b && c")).not.toContain("guia-inteiro"); // 10 letras
    expect(uma("a > b & c")).toContain("guia-inteiro"); // 9 letras, e mais que isso no HTML
    for (const comum of ["O(n)", "int main(void) { return 0; }"]) expect(uma(comum)).not.toMatch(/guia-inteiro|<wbr/);
    expect(paraHtml("Use `font-size` aqui.")).not.toContain("guia-inteiro");
  });

  it("na tabela de dupla entrada, a primeira célula de cada linha é um título de linha", () => {
    const dupla = paraHtml("| De \\ para | A | B |\n|---|---|---|\n| **A** | não | sim |\n| B | sim | não |");
    expect(dupla.match(/<th scope="row">/g)).toHaveLength(2);
    expect(dupla).toContain('<th scope="row"><strong>A</strong></th><td>não</td>');
    const canto = paraHtml("| \\ | A | B |\n|---|---|---|\n| **C** | 1 | 2 |\n| D | 3 | 4 |");
    expect(canto).toContain('<thead><tr><td></td><th scope="col">A</th>');
    expect(canto).toContain('aria-label="Tabela: A, B"');
    expect(canto).toContain('<th scope="row">D</th><td>3</td>');
    // Sem a marca, a tabela é comum, também com o canto vazio.
    const comum = paraHtml("| | A | B |\n|---|---|---|\n| C | 1 | 2 |");
    expect(comum).toContain("<td>C</td><td>1</td>");
    expect(comum).not.toContain('scope="row"');
    expect(paraHtml("| Letra | `\\n` |\n|---|---|\n| a | b |")).not.toContain('scope="row"');
  });

  it("☐ na tabela vira caixa de marcar, com um nome só dela na página", () => {
    const html = paraHtml("| | Item |\n|---|---|\n| ☐ | `git` **log** |");
    expect(html).toContain('<td><label class="guia-caixa"><input type="checkbox" aria-label="git log" /></label></td>');
    let caixas = 0;
    for (const g of guias) {
      const corpo = g.partes.map((p) => p.corpo).join("\n");
      expect(corpo, g.slug).not.toContain("☐");
      const nomes = [...corpo.matchAll(/<input type="checkbox" aria-label="([^"]+)"/g)].map((m) => m[1]);
      expect(new Set(nomes).size, g.slug).toBe(nomes.length);
      caixas += nomes.length;
    }
    expect(caixas).toBeGreaterThan(40);
  });

  it("nota interna do rascunho não entra", () => {
    for (const g of guias) {
      const tudo = g.partes.map((p) => p.corpo).join("\n");
      expect(tudo).not.toMatch(/HC-\d|Rascunho local|Perguntas? para o autor|hd-codes|\w+\.(md|mjs)\b/i);
    }
  });
});

describe("conversor", () => {
  it("HTML do texto aparece como texto, e link perigoso derruba a geração", () => {
    expect(linha("<img src=x onerror=alert(1)> `<b>`")).toBe("&lt;img src=x onerror=alert(1)&gt; <code>&lt;b&gt;</code>");
    // Na tabela, a barra escrita como \\| é texto e não abre outra coluna.
    const tabela = paraHtml("| e | ou |\n|---|---|\n| `&&` | `\\|\\|` |\n| a \\| b | c |");
    expect(tabela).toContain("<code>||</code>");
    expect(tabela).toContain("a | b");
    expect(tabela.match(/<td/g)).toHaveLength(4);
    expect(() => linha("[x](javascript:alert)")).toThrow(/não aceito/);
    // Um título de outra página do site pode; outro domínio disfarçado de caminho, não.
    expect(linha("[x](/disciplinas/a#exercicios)")).toContain('href="/disciplinas/a#exercicios"');
    for (const ruim of ["//a.com", "//a.com#x", "/a#x#y", "/a#", "/a?b#c"]) expect(() => linha(`[x](${ruim})`), ruim).toThrow(/não aceito/);
    expect(linha("[x](https://a.dev)")).toContain('rel="noopener noreferrer"');
    // Ligar, só para emergência e apoio, e sem abrir outra aba.
    for (const n of ["188", "190", "192", "193"]) expect(linha(`[${n}](tel:${n})`)).toBe(`<a href="tel:${n}">${n}</a>`);
    for (const ruim of ["tel:191", "tel:1921", "tel:+5532999990000", "tel:", "tel:192;x", "TEL:192", "sms:192"])
      expect(() => linha(`[x](${ruim})`), ruim).toThrow(/não aceito/);
  });

  it("a lista de opções a), b), c) sai com uma marca só, e as outras listas não mudam", () => {
    expect(paraHtml("- a) um\n- b) dois")).toBe('<ul class="guia-opcoes" role="list">\n<li>a) um</li>\n<li>b) dois</li>\n</ul>');
    for (const comum of ["- a) um", "- a) um\n- c) três", "- um\n- a) dois", "- a) um\n- dois", "- a um\n- b dois"])
      expect(paraHtml(comum), comum).toMatch(/^<ul>/);
    expect(paraHtml("1. a) um\n2. b) dois")).toMatch(/^<ol>/);
    // Só o endereço fica preso à letra; o código curto continua com o espaço comum.
    expect(paraHtml("- a) `https://loja.example/`\n- b) `x = 1`")).toContain(
      "<li>a)\u00a0<code>https://loja.example/</code></li>\n<li>b) <code>x = 1</code></li>",
    );
  });

  it("a marca de idioma vira <span lang>, sozinha ou com itálico, negrito, código e link", () => {
    expect(linha("Leia [the call may fail]{en} e pare.")).toBe('Leia <span lang="en">the call may fail</span> e pare.');
    expect(linha("[*Le Petit Prince*]{fr}")).toBe('<span lang="fr"><em>Le Petit Prince</em></span>');
    expect(linha("**[must]{en}** e [**may**]{en}")).toBe(
      '<strong><span lang="en">must</span></strong> e <span lang="en"><strong>may</strong></span>',
    );
    expect(linha("[use `a[0]{en}` here]{en}")).toBe('<span lang="en">use <code>a[0]{en}</code> here</span>');
    expect(linha("[[docs]{en}](/guias)")).toBe('<a href="/guias"><span lang="en">docs</span></a>');
    expect(linha("[read the [docs](/guias)]{en}")).toBe('<span lang="en">read the <a href="/guias">docs</a></span>');
    expect(textoDe(linha("um [may]{en} dois"))).toBe("um may dois");
  });

  it("a marca de idioma só aceita a lista, e o HTML de dentro dela aparece como texto", () => {
    for (const errada of ["[der]{de}", "[x]{EN}", "[x]{}", '[x]{en" onclick="y}', "[x]{en fr}", "[x]{constructor}"])
      expect(() => linha(errada), errada).toThrow("idioma não aceito");
    for (const torta of ["[a [b] c]{en}", "[]{en}", "[x]{en"]) expect(() => linha(torta), torta).toThrow("mal escrita");
    expect(linha('[<img src=x onerror="y">]{en}')).toBe('<span lang="en">&lt;img src=x onerror=&quot;y&quot;&gt;</span>');
    expect(linha("[</span><script>]{fr}")).toBe('<span lang="fr">&lt;/span&gt;&lt;script&gt;</span>');
    expect(() => linha("[[x](javascript:alert)]{en}")).toThrow("link não aceito");
  });

  it("um endereço sem fim não trava a geração, e o sinal reservado é recusado", () => {
    const texto = "[a](".repeat(100000);
    /* Conta o processador gasto, e não o relógio: numa máquina ocupada, o relógio anda e a conta não. */
    const antes = process.cpuUsage();
    expect(linha(texto)).toBe(texto);
    expect(linha("](".repeat(50000))).toBe("](".repeat(50000));
    const { user, system } = process.cpuUsage(antes);
    expect((user + system) / 1000).toBeLessThan(10_000);
    expect(linha(`[x](/${"a".repeat(2047)})`)).toMatch(/^<a href/);
    expect(linha(`[x](/${"a".repeat(2048)})`)).not.toContain("<a");
    for (const sinal of ["\uE000", "\uE001"]) {
      expect(() => linha(`um ${sinal}0${sinal} dois`)).toThrow("caractere reservado");
      expect(() => paraHtml(`| a${sinal} | b |\n|---|---|\n| 1 | 2 |`)).toThrow("caractere reservado");
    }
    expect(() => linha("de [0-9]{1,4} letras")).toThrow("use crase");
    expect(() => linha("a[i]{ fim")).toThrow("use crase");
    expect(linha("de `[0-9]{1,4}` letras")).toBe("de <code>[0-9]{1,4}</code> letras");
  });

  it("a marca de idioma não entra no endereço do título nem no nome da tabela, e não faz da citação um modelo", () => {
    expect(slugDe("O que [may]{en} promete")).toBe("o-que-may-promete");
    expect(semMarca("[*must*]{en} e `a[0]{en}`")).toBe("must e a[0]{en}");
    expect(semMarca("**x** e *y*: `n`, `*`, +, *, )")).toBe("x e y: n, *, +, *, )");
    expect(semMarca("a **e** b, a **ou** b")).toBe("a e b, a ou b");
    expect(paraHtml("| [may]{en} | b |\n|---|---|\n| 1 | 2 |")).toContain('aria-label="Tabela: may, b"');
    expect(paraHtml("> [The call may fail.]{en}")).toBe('<blockquote><p><span lang="en">The call may fail.</span></p></blockquote>');
    expect(paraHtml("> [seu nome]")).toContain("guia-copiavel");
  });

  it("listas, tabela e código", () => {
    expect(paraHtml("1. um\n   - dentro\n2. dois")).toBe("<ol>\n<li>um\n<ul>\n<li>dentro</li>\n</ul></li>\n<li>dois</li>\n</ol>");
    expect(paraHtml("| a | b |\n|---|---|\n| `x|y` | 2 |")).toContain("<td><code>x|y</code></td>");
    expect(paraHtml("## D. Em inglês\n> Hi", { titulo: () => null })).toContain('lang="en"');
    expect(paraHtml("1.\n2.")).toBe("<ol>\n<li></li>\n<li></li>\n</ol>");
    expect(() => paraHtml("| a | b |\n|---|---|\n| 1 |")).toThrow(/tamanho diferente/);
    expect(() => paraHtml("```\nsem fim")).toThrow(/sem fim/);
    expect(paraHtml("```js\na < b\n```")).toContain("a &lt; b");
    expect(linha("**a** e *b*, 2 * 3 * 4")).toBe("<strong>a</strong> e <em>b</em>, 2 * 3 * 4");
  });
});

describe("páginas", () => {
  const molde = fs.readFileSync(path.resolve(__dirname, "apoio/detalhe-molde.html"), "utf8");

  it("gera a área, uma página por guia e o índice, com endereço próprio", () => {
    const paginas = paginasDosGuias(guias, molde);
    const csv = ["guias/vendas.csv", "guias/produtos.csv", "guias/faixas.csv"];
    expect(paginas.map((p) => p.arquivo)).toEqual([
      "guias/index.html",
      ...guias.map((g) => `guias/${g.slug}.html`),
      ...csv,
      "guias/busca.json",
    ]);
    for (const g of guias) {
      const html = paginas.find((p) => p.arquivo === `guias/${g.slug}.html`)!.texto;
      expect(html).toContain(`<link rel="canonical" href="https://douglasabnovato.github.io/career/guias/${g.slug}.html" />`);
      expect(html).not.toMatch(/(href|src)="\.\/(js|css|assets|public)\//);
      expect(html).not.toContain("preload-detalhe");
    }
  });

  it("todo link entre guias e para arquivo leva a algo que existe, com a âncora", () => {
    const paginas = new Map(paginasDosGuias(guias, molde).map((p) => [p.arquivo.replace("guias/", ""), p.texto]));
    let vizinhos = 0;
    for (const g of guias) {
      const corpo = g.partes.map((p) => p.corpo).join("\n");
      for (const [, alvo] of corpo.matchAll(/href="([^"]+)"/g)) {
        if (alvo!.startsWith("https://")) continue;
        const [arquivo, ancora] = alvo!.split("#") as [string, string | undefined];
        const destino = paginas.get(arquivo || `${g.slug}.html`);
        expect(destino, `${g.slug}: ${alvo}`).toBeDefined();
        if (ancora) expect(destino, `${g.slug}: ${alvo}`).toContain(`id="${ancora}"`);
        vizinhos++;
      }
    }
    expect(vizinhos).toBeGreaterThan(10);
  });

  it("dois guias não podem publicar arquivo de dados com o mesmo nome", () => {
    const g = { ...guias[0]!, dados: [{ nome: "a.csv", texto: "" }] };
    expect(() => paginasDosGuias([g, { ...g, slug: "outro" }], molde)).toThrow(/nome repetido/);
  });

  it("para se o detalhe.html mudar de forma", () => {
    expect(() => paginasDosGuias(guias, molde.replace("<title>", "<titulo>"))).toThrow(/esperava 1 "title"/);
  });

  it("os guias não criam recurso na API", () => {
    const caminhos = montarRecursos(carregarConteudo(CONTENT).conteudo).map((r) => r.caminho);
    expect(caminhos.filter((c) => c.includes("guia"))).toEqual([]);
  });

  it("recusa slug inválido", () => {
    expect(() => montarGuia({ slug: "Não", partes: [], atualizadoEm: "2026-12-26" }, () => "")).toThrow(/slug/);
  });
});
