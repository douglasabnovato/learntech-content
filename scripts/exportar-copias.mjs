/* exportar-copias.mjs — gera a cópia de reserva (fallback) de cada site a partir de content/.
 *
 * A API é a única fonte de conteúdo. Cada site guarda uma cópia local para quando a API não responde;
 * essa cópia NÃO deve ser editada à mão: rode este script depois de mudar content/ e faça o commit
 * dos arquivos gerados em cada site.
 *
 * Uso (na raiz do learntech-content, com os sites como pastas irmãs em mundo-learn-tech/):
 *   npm run copias           # gera
 *   npm run copias:conferir  # só confere se as cópias estão em dia (sai com erro se não)
 *
 * Regras:
 * - Caminhos /media/... viram URL absoluta da API (API_PUBLICA), porque o site não serve /media.
 * - O campo `detalhe` fica fora da cópia: sem API, o card abre o site oficial (a página de detalhe exige a API).
 * - Eventos e catálogo de programas saem de montarRecursos, o mesmo do build: relacionados chegam com
 *   título e URL prontos, e o catálogo traz os mesmos campos de /v1/learn-tech/programas.json (inclusive status).
 * - Roda com tsx (devDependency do build), porque importa scripts/lib/conteudo.ts.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { carregarConteudo, montarRecursos } from "./lib/conteudo.ts";
import { carregarGuias, paginasDosGuias } from "./lib/guias.mjs";
import { carregarBiblioteca, paginasDaBiblioteca, resumoDaBiblioteca } from "./lib/biblioteca.mjs";
import { carregarDisciplinas, paginasDasDisciplinas, resumoDasDisciplinas } from "./lib/disciplinas.mjs";
import { carregarLaboratorio, paginasDoLaboratorio, resumoDoLaboratorio } from "./lib/laboratorio.mjs";
import { diferencas, ESPELHOS } from "./lib/espelhos-a-mao.mjs";
import { carregarTrilha, paginasDaTrilha, resumoDaTrilha } from "./lib/trilha-web.mjs";

const API_PUBLICA = "https://learntech-content.douglasabnovato.workers.dev";
const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITES = path.resolve(RAIZ, "..");
const CONTENT = path.join(RAIZ, "content");
const conferir = process.argv.includes("--conferir");

const ler = (rel) => JSON.parse(fs.readFileSync(path.join(CONTENT, rel), "utf8"));

/* Troca /media/... pela URL absoluta da API, em qualquer profundidade. */
function absolutizar(valor) {
  if (typeof valor === "string") return valor.startsWith("/media/") ? API_PUBLICA + valor : valor;
  if (Array.isArray(valor)) return valor.map(absolutizar);
  if (valor && typeof valor === "object") return Object.fromEntries(Object.entries(valor).map(([k, v]) => [k, absolutizar(v)]));
  return valor;
}

/* Remove a página de detalhe (e o slug que só serve a ela) da cópia local. */
const semDetalhe = (lista) => lista.map(({ detalhe, slug, ...resto }) => resto);

const CABECALHO = (fonte) =>
  `/* GERADO por learntech-content/scripts/exportar-copias.mjs a partir de ${fonte}.\n` +
  `   Não edite à mão: mude o conteúdo na API e rode o script de novo. */\n\n`;

const json = (v) => JSON.stringify(v, null, 2);

/* Soma de conferência (FNV-1a de 32 bits) de uma lista de endereços. O teste do bootcamps refaz a mesma conta. */
const somaDe = (urls) => {
  let h = 0x811c9dc5;
  for (const c of urls.join("\n")) h = Math.imul(h ^ c.codePointAt(0), 0x01000193) >>> 0;
  return h.toString(16).padStart(8, "0");
};

/* Cada saída: site, arquivo relativo ao site e conteúdo gerado. */
function saidas() {
  const r = [];
  const tools = (nome, fonte, lista) =>
    r.push({
      site: "tools",
      arquivo: `data/${nome}.js`,
      texto: CABECALHO(fonte) + `export const ${nome === "tools" ? "toolsList" : "hostsList"} = ${json(absolutizar(semDetalhe(lista)))};\n`,
    });
  tools("tools", "content/tools/ferramentas.json", ler("tools/ferramentas.json"));
  tools("host", "content/tools/hospedagens.json", ler("tools/hospedagens.json"));

  const career = (arquivo, nome, fonte, valor) =>
    r.push({ site: "career", arquivo, texto: CABECALHO(fonte) + `export const ${nome} = ${json(valor)};\n` });
  career("js/good-companies.js", "companies", "content/career/empresas.json", absolutizar(semDetalhe(ler("career/empresas.json"))));
  career("js/jobs.js", "jobs", "content/career/vagas.json", absolutizar(semDetalhe(ler("career/vagas.json"))));
  career("js/perfis-dev.js", "profiles", "content/career/perfis.json", absolutizar(semDetalhe(ler("career/perfis.json"))));
  career("js/destaques.js", "destaques", "content/career/destaques.json", ler("career/destaques.json"));
  if (fs.existsSync(path.join(CONTENT, "career/modelos-curriculo.json"))) {
    career("js/curriculos.js", "curriculos", "content/career/modelos-curriculo.json", absolutizar(ler("career/modelos-curriculo.json")));
  }

  /* Guias de carreira: páginas prontas, com o cabeçalho e o rodapé do detalhe.html do próprio site. */
  const moldeDosGuias = path.join(SITES, "career/detalhe.html");
  if (fs.existsSync(moldeDosGuias)) {
    for (const p of paginasDosGuias(carregarGuias(CONTENT), fs.readFileSync(moldeDosGuias, "utf8"))) {
      r.push({ site: "career", pasta: "guias", ...p });
    }
  }

  const { conteudo, erros } = carregarConteudo(CONTENT);
  if (erros.length) throw new Error(`content/ inválido, rode npm run validar:\n${erros.join("\n")}`);
  const recursos = montarRecursos(conteudo);
  const recurso = (caminho) => recursos.find((x) => x.caminho === caminho).dados;

  /* Eventos do bootcamps divididos (ADR 15, Decisão D05 de 09/12/2026, o padrão da D20): events.data.ts leva só os
     campos de card, que a home, os filtros e o prerender da grade usam; o `content` de cada evento vai para
     conteudo/<slug>.ts, que o detalhe carrega sob demanda. Antes, os 27 eventos inteiros (42,4 kB gzip, 40,2 kB
     deles de content) entravam no JavaScript da home. */
  const eventos = absolutizar([...recurso("bootcamps/eventos.json")].sort((a, b) => Number(a.id) - Number(b.id)));
  r.push({
    site: "bootcamps",
    arquivo: "src/entities/event/api/events.data.ts",
    texto:
      CABECALHO("content/bootcamps/eventos/*.json (só os campos de card; o content está em conteudo/<slug>.ts)") +
      `import type { BootcampEventCard } from "../model/types";\n\n` +
      `export const events: BootcampEventCard[] = ${json(eventos.map(({ content, ...card }) => card))};\n`,
  });
  for (const e of eventos) {
    if (!/^[a-z0-9-]+$/.test(e.slug)) throw new Error(`bootcamps: slug "${e.slug}" não serve de nome de arquivo`);
    r.push({
      site: "bootcamps",
      arquivo: `src/entities/event/api/conteudo/${e.slug}.ts`,
      pasta: "src/entities/event/api/conteudo",
      texto:
        CABECALHO(`content/bootcamps/eventos/*.json (o content de ${e.slug})`) +
        `import type { BootcampEvent } from "../../model/types";\n\n` +
        `const conteudo: BootcampEvent["content"] = ${json(e.content)};\n\nexport default conteudo;\n`,
    });
  }

  /* A conferência das imagens: quantas fotos a galeria de cada evento tem na API e a soma dos endereços, com a capa.
     Só o teste do bootcamps lê este arquivo; se uma foto voltar ou sumir da cópia, ele reprova. */
  const imagens = eventos.map((e) => {
    const fotos = (e.content.gallery ?? []).map((g) => g.url);
    const chave = /^[a-z][a-z0-9]*$/.test(e.slug) ? e.slug : `"${e.slug}"`;
    return `  ${chave}: { fotos: ${fotos.length}, soma: "${somaDe([e.coverImage, ...fotos])}" },\n`;
  });
  r.push({
    site: "bootcamps",
    arquivo: "src/entities/event/api/imagens.conferencia.ts",
    texto:
      CABECALHO("content/bootcamps/eventos/*.json (só para o teste: a conta das imagens de cada evento)") +
      `export const imagensNaApi: Record<string, { fotos: number; soma: string }> = {\n${imagens.join("")}};\n`,
  });

  /* Blog do learn-tech dividido (Decisão LIDER D20, 20/11/2026): blogData.js leva só os campos de card e o lide,
     que a home, a lista, as trilhas e o topo do artigo usam; o resto de cada artigo vai para blog/<id>.js, que o
     site carrega sob demanda. Antes, os 46 artigos inteiros (94 kB gzip) entravam no JavaScript da home e do artigo. */
  const blog = absolutizar(ler("learn-tech/paginas/blog.json").itens);
  const CAMPOS_DE_CARD = ["id", "blogURL", "img", "title", "tag", "author", "publishedAt", "readingTime", "lead"];
  const cards = blog.map((a) => Object.fromEntries(CAMPOS_DE_CARD.filter((c) => c in a).map((c) => [c, a[c]])));
  r.push({
    site: "learn-tech",
    arquivo: "src/constants/blogData.js",
    texto: CABECALHO("content/learn-tech/paginas/blog.json") + `const blogData = ${json(cards)};\n\nexport default blogData;\n`,
  });
  for (const a of blog) {
    const resto = Object.fromEntries(Object.entries(a).filter(([c]) => !CAMPOS_DE_CARD.includes(c)));
    r.push({
      site: "learn-tech",
      arquivo: `src/constants/blog/${a.id}.js`,
      pasta: "src/constants/blog",
      texto:
        CABECALHO(`content/learn-tech/paginas/blog.json (artigo ${a.id})`) + `const artigo = ${json(resto)};\n\nexport default artigo;\n`,
    });
  }
  /* Catálogo de programas do learn-tech (só os campos de card, como /v1/learn-tech/programas.json):
     completa a reserva manual programsData.js com os programas novos, para listas e cards funcionarem sem API. */
  const catalogo = [...recurso("learn-tech/programas.json")].sort((a, b) => a.id - b.id);
  r.push({
    site: "learn-tech",
    arquivo: "src/constants/programasCatalogo.js",
    texto:
      CABECALHO("content/learn-tech/programas/*.json") +
      `const programasCatalogo = ${json(absolutizar(catalogo))};\n\nexport default programasCatalogo;\n`,
  });

  /* Apresentação do learn-tech (/conheca): reserva local da página quando a API não responde (issue #21). */
  r.push({
    site: "learn-tech",
    arquivo: "src/constants/conhecaData.js",
    texto:
      CABECALHO("content/learn-tech/paginas/conheca.json") +
      `const conhecaData = ${json(ler("learn-tech/paginas/conheca.json"))};\n\nexport default conhecaData;\n`,
  });

  /* Categorias do learn-tech: ícones vão por nome ("FaCode"); o site hidrata com src/constants/icones.js. */
  const categorias = ler("learn-tech/paginas/categorias.json").itens;
  r.push({
    site: "learn-tech",
    arquivo: "src/constants/categoriesData.js",
    texto:
      CABECALHO("content/learn-tech/paginas/categorias.json") +
      `const categoriesData = ${json(absolutizar(categorias))};\n\nexport default categoriesData;\n`,
  });

  /* Trilhas por objetivo (learn-tech#132): reserva local da página /trilhas. */
  r.push({
    site: "learn-tech",
    arquivo: "src/constants/trilhasData.js",
    texto:
      CABECALHO("content/learn-tech/paginas/trilhas.json") +
      `const trilhasData = ${json(ler("learn-tech/paginas/trilhas.json"))};

export default trilhasData;
`,
  });

  /* Trilha Fundamentos da web: páginas prontas em public/, e o cartão dela para a página /trilhas. */
  const trilhaWeb = carregarTrilha(CONTENT);
  if (trilhaWeb) {
    for (const p of paginasDaTrilha(trilhaWeb, ler("learn-tech/paginas/navegacao.json").itens)) {
      r.push({ site: "learn-tech", pasta: "public/fundamentos-da-web", arquivo: `public/fundamentos-da-web/${p.arquivo}`, texto: p.texto });
    }
    r.push({
      site: "learn-tech",
      arquivo: "src/constants/trilhaWebData.js",
      texto:
        CABECALHO("content/learn-tech/fundamentos-da-web/trilha.json") +
        `const trilhaWebData = ${json(resumoDaTrilha(trilhaWeb))};\n\nexport default trilhaWebData;\n`,
    });
  }

  /* Biblioteca: páginas prontas em public/biblioteca/, e o convite na página /resources. */
  const biblioteca = carregarBiblioteca(CONTENT);
  if (biblioteca) {
    for (const p of paginasDaBiblioteca(biblioteca, ler("learn-tech/paginas/navegacao.json").itens)) {
      r.push({ site: "learn-tech", pasta: "public/biblioteca", arquivo: `public/biblioteca/${p.arquivo}`, texto: p.texto });
    }
    r.push({
      site: "learn-tech",
      arquivo: "src/constants/bibliotecaData.js",
      texto:
        CABECALHO("content/learn-tech/biblioteca/biblioteca.json") +
        `const bibliotecaData = ${json(resumoDaBiblioteca(biblioteca))};\n\nexport default bibliotecaData;\n`,
    });
  }

  /* Disciplinas: páginas prontas em public/disciplinas/, e o convite na página /trilhas. */
  const disciplinas = carregarDisciplinas(CONTENT);
  if (disciplinas) {
    for (const p of paginasDasDisciplinas(disciplinas, ler("learn-tech/paginas/navegacao.json").itens)) {
      r.push({ site: "learn-tech", pasta: "public/disciplinas", arquivo: `public/disciplinas/${p.arquivo}`, texto: p.texto });
    }
    r.push({
      site: "learn-tech",
      arquivo: "src/constants/disciplinasData.js",
      texto:
        CABECALHO("content/learn-tech/disciplinas-paginas/disciplinas.json") +
        `const disciplinasData = ${json(resumoDasDisciplinas(disciplinas))};\n\nexport default disciplinasData;\n`,
    });
  }

  /* Laboratório: demonstrações prontas em public/laboratorio/, e o convite na página /aprender. */
  const laboratorio = carregarLaboratorio(CONTENT);
  if (laboratorio) {
    for (const p of paginasDoLaboratorio(laboratorio, ler("learn-tech/paginas/navegacao.json").itens)) {
      r.push({ site: "learn-tech", pasta: "public/laboratorio", arquivo: `public/laboratorio/${p.arquivo}`, texto: p.texto });
    }
    r.push({
      site: "learn-tech",
      arquivo: "src/constants/laboratorioData.js",
      texto:
        CABECALHO("content/learn-tech/laboratorio/laboratorio.json") +
        `const laboratorioData = ${json(resumoDoLaboratorio(laboratorio))};\n\nexport default laboratorioData;\n`,
    });
  }

  if (fs.existsSync(path.join(CONTENT, "learn-tech/areas.json"))) {
    r.push({
      site: "learn-tech",
      arquivo: "src/constants/areasData.js",
      texto:
        CABECALHO("content/learn-tech/areas.json") +
        `const areasData = ${json(absolutizar(ler("learn-tech/areas.json")))};\n\nexport default areasData;\n`,
    });
  }
  return r;
}

let divergentes = 0;
for (const s of saidas()) {
  const destino = path.join(SITES, s.site, s.arquivo);
  if (!fs.existsSync(path.join(SITES, s.site))) {
    console.warn(`- ${s.site}: pasta não encontrada, pulei`);
    continue;
  }
  const texto = s.texto.replace(/\r?\n/g, "\r\n");
  const atual = fs.existsSync(destino) ? fs.readFileSync(destino, "utf8") : "";
  if (atual.replace(/\r\n/g, "\n") === texto.replace(/\r\n/g, "\n")) {
    console.log(`= ${s.site}/${s.arquivo} (em dia)`);
    continue;
  }
  if (conferir) {
    console.log(`x ${s.site}/${s.arquivo} desatualizado`);
    divergentes++;
    continue;
  }
  fs.mkdirSync(path.dirname(destino), { recursive: true });
  fs.writeFileSync(destino, texto);
  console.log(`+ ${s.site}/${s.arquivo}`);
}
/* Pastas geradas arquivo a arquivo (o blog e a trilha web do learn-tech, os guias do career e o content dos eventos do
   bootcamps): o que sobrou de um item que saiu da API também é cópia velha, inclusive nas pastas de dentro. */
const geradas = new Map();
for (const s of saidas().filter((x) => x.pasta)) {
  const chave = path.join(SITES, s.site, s.pasta);
  if (!geradas.has(chave)) geradas.set(chave, new Set());
  geradas.get(chave).add(path.join(SITES, s.site, s.arquivo));
}
for (const [pasta, esperados] of geradas) {
  if (!fs.existsSync(pasta)) continue;
  const achados = fs.readdirSync(pasta, { recursive: true, withFileTypes: true }).filter((e) => e.isFile());
  for (const inteiro of achados.map((e) => path.join(e.parentPath, e.name)).filter((f) => !esperados.has(f))) {
    if (conferir) {
      console.log(`x ${path.relative(SITES, inteiro)} sobrando (item fora da API)`);
      divergentes++;
    } else {
      fs.rmSync(inteiro);
      console.log(`- ${path.relative(SITES, inteiro)} (item fora da API)`);
    }
  }
}

/* A política e os termos o site guarda à mão: aqui só se acusa a diferença, sem escrever no arquivo. */
for (const e of ESPELHOS) {
  const arquivo = path.join(SITES, e.site, e.arquivo);
  if (!fs.existsSync(path.join(SITES, e.site))) continue;
  const site = fs.existsSync(arquivo) ? await import(pathToFileURL(arquivo).href) : {};
  const achadas = diferencas(ler(e.fonte), site);
  if (!achadas.length) {
    console.log(`= ${e.site}/${e.arquivo} (feito à mão, igual à API)`);
    continue;
  }
  console.log(`x ${e.site}/${e.arquivo} difere da API em ${achadas.join(", ")}: acerte à mão`);
  divergentes++;
}

if (conferir && divergentes) {
  console.error(`${divergentes} cópia(s) desatualizada(s): rode npm run copias; as feitas à mão, acerte no site`);
  process.exit(1);
}

/* Fim de exportar-copias.mjs */
