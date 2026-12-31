/* markdown-guia.mjs — converte o Markdown dos guias de carreira e das aulas da trilha em HTML, sem biblioteca.
 *
 * Cobre só o que os guias usam: títulos, parágrafos, listas (com itens de marcar e uma lista dentro da outra), tabelas,
 * citações, blocos de código, <details> com <summary>, negrito, itálico, código, links e trecho em outra língua,
 * escrito [the call may fail]{en}. Todo o resto do texto sai escapado: HTML escrito no
 * Markdown aparece como texto. O teste guias.test.ts confere, palavra por palavra, que nada do original se perde.
 */
export const escapar = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* A marca de idioma: [texto]{en}. Só as línguas desta lista; outra derruba a geração. Dentro de `código`, é texto comum. */
const IDIOMAS = ["en", "fr"];
const MARCA = /\[([^[\]]+)\]\{([^{}]*)\}/g;

/* O texto sem a marca de idioma, para títulos, endereços e nomes lidos em voz alta. */
export const semIdioma = (s) => s.replace(/(`+).+?\1|\[([^[\]]+)\]\{(?:en|fr)\}/g, (tudo, _crase, texto) => texto ?? tudo);
/* O código sai como está: em `*`, o asterisco é o próprio texto. Fora dele, só some o asterisco que faz par. */
export const semMarca = (s) =>
  semIdioma(s)
    .split(/(`[^`]*`)/)
    .map((t) => (t.startsWith("`") ? t.replaceAll("`", "") : t.replace(/(\*{1,2})(\S(?:.*?\S)??)\1/g, "$2")))
    .join("");

export const slugDe = (s) =>
  semIdioma(s)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/* Só https:, âncora da página, endereço do próprio site ou arquivo vizinho: um javascript: no Markdown derruba a geração.
   De telefone, só os de emergência e apoio: 188 (CVV), 190 (polícia), 192 (SAMU) e 193 (bombeiros). */
const LINK_SEGURO =
  /^(https:\/\/|tel:(188|190|192|193)$|#[\w-]+$|\/[a-z0-9-]+(\/[\w-]+(\.[\w-]+)*)*(#[\w-]+)?$|[a-z0-9-]+(\/[a-z0-9-]+)*\.(html|csv)(#[\w-]+)?$)/;

/* Estes dois sinais guardam lugar durante a conversão. Escritos no texto, puxariam um trecho guardado de outro ponto. */
const semReservado = (texto) => {
  if (/[\uE000\uE001]/.test(texto)) throw new Error("caractere reservado no texto (U+E000 ou U+E001)");
  return texto;
};

export function linha(texto) {
  semReservado(texto);
  const guardados = [];
  const guardar = (html) => `\uE000${guardados.push(html) - 1}\uE000`;
  let s = texto.replace(/(`+)(.+?)\1/g, (_, _c, codigo) => guardar(`<code>${escapar(codigo.trim())}</code>`));
  s = escapar(s);
  const marcarIdioma = (t) =>
    t.replace(MARCA, (_, trecho, lang) => {
      if (!IDIOMAS.includes(lang)) throw new Error(`idioma não aceito: ${lang || "vazio"}. Se é código, como [0-9]{2}, use crase`);
      return `${guardar(`<span lang="${lang}">`)}${trecho}${guardar("</span>")}`;
    });
  /* O endereço tem limite: sem ele, um texto com muitos "](" sem fechar custa o quadrado do tamanho.
     Antes dos links, a marca que está dentro do rótulo. Depois, a que tem um link dentro. */
  s = marcarIdioma(s);
  s = s.replace(/\[([^[\]]+)\]\(([^)\s]{1,2048})\)/g, (_, rotulo, url) => {
    if (!LINK_SEGURO.test(url)) throw new Error(`link não aceito no guia: ${url}`);
    const fora = url.startsWith("https://");
    const aviso = fora ? '<span class="sr-only"> (abre em nova aba)</span>' : "";
    return `${guardar(`<a href="${url}"${fora ? ' target="_blank" rel="noopener noreferrer"' : ""}>`)}${rotulo}${guardar(`${aviso}</a>`)}`;
  });
  s = marcarIdioma(s);
  if (s.includes("]{")) throw new Error(`marca de idioma mal escrita. Se é código, use crase: ${texto}`);
  s = s.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/(^|[^\w*])\*([^\s*](?:[^*]*[^\s*])?)\*(?![\w*])/g, "$1<em>$2</em>");
  return s.replace(/\uE000(\d+)\uE000/g, (_, i) => guardados[Number(i)]);
}

/* Divide a linha da tabela nas barras que não estão dentro de `código`. A barra escrita como \| é texto, com ou sem código. */
function celulas(l) {
  const partes = [""];
  let codigo = false;
  for (const c of l
    .trim()
    .replace(/^\|/, "")
    .replace(/(?<!\\)\|$/, "")
    .replace(/\\\|/g, "\uE001")) {
    if (c === "`") codigo = !codigo;
    if (c === "|" && !codigo) partes.push("");
    else partes[partes.length - 1] += c;
  }
  return partes.map((p) => p.trim().replaceAll("\uE001", "|"));
}

/* Na tabela, a coluna é estreita. A palavra curta com hífen ou colchete fica inteira, porque font-size partido parece duas.
   O código de até 9 letras também: "5" + "5" partido parece duas contas.
   O caminho comprido parte onde ele se divide, depois de cada barra. */
const codigoDaTabela = (html) =>
  html.replace(/<code>([^<]*)<\/code>/g, (_, c) => {
    if (/^([A-Z]:)?[\\/]?[\w.~-]*([\\/][\w.~-]+){2,}[\\/]?$/.test(c)) return `<code>${c.replace(/[\\/](?=.)/g, "$&<wbr />")}</code>`;
    if (/\s/.test(c) && c.replace(/&#?\w+;/g, "x").length <= 9) return `<code><span class="guia-inteiro">${c}</span></code>`;
    return `<code>${c.replace(/[^\s]*[-[][^\s]*/g, (p) => (p.length <= 24 && /\w/.test(p) ? `<span class="guia-inteiro">${p}</span>` : p))}</code>`;
  });

/* O item pode vir vazio: as fichas têm linhas numeradas para a pessoa preencher. */
const ITEM = /^(\s*)([-*]|\d+\.)(?:\s+(.*))?$/;
const TITULO = /^(#{1,6})\s+(.*)$/;
const RESPOSTA = /^\*\*(Resposta|Resolução)/;

/* Converte um texto em HTML. `titulo(nivel, texto)` devolve { tag, id } de cada título, na ordem.
   Com `respostas`, o que vai de "Resposta" ou "Resolução" até o próximo título fica recolhido num <details>. */
export function paraHtml(md, { titulo, respostas = false, modelos = false } = {}) {
  const linhas = semReservado(md).replace(/\r\n/g, "\n").split("\n");
  const saida = [];
  let recolhido = false;
  let tituloAtual = "";
  const fechar = () => {
    if (recolhido) saida.push("</div></details>");
    recolhido = false;
  };

  for (let i = 0; i < linhas.length;) {
    const l = linhas[i];
    if (!l.trim()) {
      i++;
      continue;
    }

    const cerca = /^(`{3,})(\w*)\s*$/.exec(l);
    if (cerca) {
      const corpo = [];
      for (i++; i < linhas.length && linhas[i].trim() !== cerca[1]; i++) corpo.push(linhas[i]);
      if (i >= linhas.length) throw new Error("bloco de código sem fim");
      i++;
      /* ```tela é o que o programa mostra: não é código, e não ganha o botão "Copiar". */
      if (cerca[2] === "tela") {
        saida.push(`<pre class="guia-tela" tabindex="0"><samp>${escapar(corpo.join("\n"))}</samp></pre>`);
        continue;
      }
      /* ```classe é a caixa de um diagrama de classes: nome, campos e métodos, separados por ---. */
      if (cerca[2] === "classe") {
        const partes = corpo
          .join("\n")
          .split(/^---$/m)
          .map((p) => p.trim().split("\n").filter(Boolean));
        if (partes.length !== 3 || partes[0].length !== 1) throw new Error("a caixa de classe tem três partes: nome, campos e métodos");
        const lista = (nome, itens) => `<ul aria-label="${nome}">${itens.map((x) => `<li><code>${escapar(x)}</code></li>`).join("")}</ul>`;
        saida.push(
          `<div class="guia-classe"><p><strong>${escapar(partes[0][0])}</strong></p>${lista("Campos", partes[1])}${lista("Métodos", partes[2])}</div>`,
        );
        continue;
      }
      saida.push(`<div class="guia-copiavel"><pre tabindex="0"><code>${escapar(corpo.join("\n"))}</code></pre></div>`);
      continue;
    }

    const t = TITULO.exec(l);
    if (t) {
      if (!titulo) throw new Error(`título fora de lugar: ${l}`);
      fechar();
      const alvo = titulo(t[1].length, t[2]);
      if (alvo) saida.push(`<${alvo.tag} id="${alvo.id}">${linha(t[2])}</${alvo.tag}>`);
      tituloAtual = t[2];
      i++;
      continue;
    }

    /* O único HTML aceito: um trecho recolhido, com as etiquetas sozinhas na linha. */
    const resumo = l === "<details>" && /^<summary>([^<]+)<\/summary>$/.exec(linhas[i + 1] ?? "");
    if (resumo) {
      if (recolhido) throw new Error("<details> dentro de uma resposta recolhida");
      saida.push(`<details class="guia-resposta"><summary>${escapar(resumo[1])}</summary><div>`);
      recolhido = true;
      i += 2;
      continue;
    }
    if (l === "</details>") {
      if (!recolhido) throw new Error("</details> sem <details>");
      fechar();
      i++;
      continue;
    }

    if (l.startsWith("|")) {
      const tabela = [];
      for (; i < linhas.length && linhas[i].startsWith("|"); i++) tabela.push(celulas(linhas[i]));
      const [cabeca, regua, ...corpo] = tabela;
      /* A marca \ no primeiro título diz que a primeira coluna também é de títulos, para o leitor de tela ligar o valor à linha.
         Em "De \ para", o texto aparece como está; a \ sozinha deixa o canto vazio. Sem a marca, a tabela é comum. */
      const dupla = /(^| )\\( |$)/.test(cabeca[0]);
      if (cabeca[0] === "\\") cabeca[0] = "";
      if (!regua?.every((c) => /^:?-+:?$/.test(c))) throw new Error(`tabela sem a linha de traços: ${l}`);
      if (corpo.some((r) => r.length !== cabeca.length)) throw new Error(`tabela com linha de tamanho diferente: ${l}`);
      const th = cabeca.map((c) => (c ? `<th scope="col">${codigoDaTabela(linha(c))}</th>` : "<td></td>")).join("");
      /* ☐ sozinho numa célula vira caixa de marcar, com o nome da seção e do item. */
      const celula = (c, r) => {
        if (c !== "☐") return codigoDaTabela(linha(c));
        const nome = semMarca(`${tituloAtual ? `${tituloAtual}: ` : ""}${r.find((x) => x && x !== "☐") ?? ""}`);
        return `<label class="guia-caixa"><input type="checkbox" aria-label="${escapar(nome)}" /></label>`;
      };
      const td = (c, r, k) => (dupla && k === 0 && c ? `<th scope="row">${codigoDaTabela(linha(c))}</th>` : `<td>${celula(c, r)}</td>`);
      const trs = corpo.map((r) => `<tr>${r.map((c, k) => td(c, r, k)).join("")}</tr>`).join("\n");
      /* O título da seção entra no nome: duas tabelas com as mesmas colunas não podem soar iguais no leitor de tela. */
      const nome = escapar(semMarca([tituloAtual, cabeca.filter(Boolean).join(", ")].filter(Boolean).join(": ")));
      saida.push(
        `<div class="guia-tabela" role="region" aria-label="Tabela: ${nome}" tabindex="0"><table>\n<thead><tr>${th}</tr></thead>\n<tbody>\n${trs}\n</tbody></table></div>`,
      );
      continue;
    }

    if (l.startsWith(">")) {
      const dentro = [];
      for (; i < linhas.length && linhas[i].startsWith(">"); i++) dentro.push(linhas[i].replace(/^>\s?/, ""));
      /* Sob um título com "em inglês", o leitor de tela troca de idioma.
         Nos modelos, cada linha da citação é uma linha do texto a copiar: a quebra fica. */
      const paragrafos = dentro.join("\n").split(/\n\s*\n/);
      /* Só ganha o botão "Copiar" o que é para levar: o que vem sob "Modelos para copiar" e o que tem lacuna a preencher.
         Exemplo e enunciado são citação comum. */
      const antes = linhas.slice(0, i - dentro.length).findLast((x) => x.trim()) ?? "";
      const modelo = modelos || /\[[^\]]+\](?!\()/.test(semIdioma(dentro.join(" "))) || /\bpreencha\b/i.test(antes);
      saida.push(
        `<blockquote${modelo ? ' class="guia-copiavel"' : ""}${/\bem inglês\b/i.test(tituloAtual) ? ' lang="en"' : ""}>${paragrafos.map((p) => `<p>${p.split("\n").map(linha).join("<br />\n")}</p>`).join("\n")}</blockquote>`,
      );
      continue;
    }

    const it = ITEM.exec(l);
    if (it) {
      const numerada = /\d/.test(it[2]);
      const itens = [];
      for (; i < linhas.length; i++) {
        const m = ITEM.exec(linhas[i]);
        if (m && m[1].length <= it[1].length) {
          if (/\d/.test(m[2]) !== numerada) break;
          itens.push([m[3] ?? ""]);
        } else if (/^\s+\S/.test(linhas[i])) itens.at(-1).push(linhas[i].replace(/^ {1,3}/, ""));
        else break;
      }
      const html = itens.map(([primeira, ...resto]) => {
        const marcar = /^\[([ x])\]\s+(.*)$/.exec(primeira);
        const conteudo = linha(marcar ? marcar[2] : primeira) + (resto.length ? `\n${paraHtml(resto.join("\n"))}` : "");
        return marcar ? `<li><label><input type="checkbox" /> <span>${conteudo}</span></label></li>` : `<li>${conteudo}</li>`;
      });
      /* Opções de questão: o "a)" do texto já marca cada uma, e o ponto da lista sobra. */
      const opcoes = itens.length > 1 && itens.every(([primeira], k) => primeira.startsWith(`${"abcdefgh"[k]}) `));
      const inicio = numerada ? Number(it[2].slice(0, -1)) : 1;
      const abre = numerada
        ? `ol${inicio > 1 ? ` start="${inicio}"` : ""}`
        : /^\[[ x]\]/.test(it[3] ?? "")
          ? 'ul class="guia-marcar"'
          : opcoes
            ? 'ul class="guia-opcoes" role="list"'
            : "ul";
      // Um endereço comprido descia inteiro para a linha de baixo e deixava o "a)" sozinho. Preso à letra, ele quebra por dentro.
      const partes = opcoes ? html.map((h) => h.replace(/^(<li>[a-h]\)) (?=<code>https?:)/, "$1\u00a0")) : html;
      saida.push(`<${abre}>\n${partes.join("\n")}\n</${numerada ? "ol" : "ul"}>`);
      continue;
    }

    if (respostas && RESPOSTA.test(l) && !recolhido) {
      const n = /^(\d+)\./.exec(tituloAtual)?.[1];
      saida.push(
        `<details class="guia-resposta"><summary>Ver a resposta${n ? `<span class="sr-only"> do exercício ${n}</span>` : ""}</summary><div>`,
      );
      recolhido = true;
    }
    const paragrafo = [l];
    for (i++; i < linhas.length && linhas[i].trim() && !/^(#{1,6}\s|\||>|```|\s*([-*]|\d+\.)(\s|$))/.test(linhas[i]); i++)
      paragrafo.push(linhas[i]);
    saida.push(`<p>${paragrafo.map((p) => linha(p.trim())).join("\n")}</p>`);
  }
  fechar();
  return saida.join("\n");
}

/* Texto corrido de um trecho de HTML gerado aqui, para o índice de busca. */
export const textoDe = (html) =>
  html
    .replace(/<span class="sr-only">.*?<\/span>/g, "")
    .replace(/<summary>.*?<\/summary>/g, " ")
    .replace(/<\/?(strong|em|code|a|span)\b[^>]*>/g, "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();

/* Fim de markdown-guia.mjs */
