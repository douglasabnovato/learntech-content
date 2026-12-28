# Um site inteiro: perguntas em que o link é a resposta

**Antes de começar:** links, caminhos e o esqueleto da página estão em [HTML e elementos](/fundamentos-da-web/html). O programa que gera o site usa [Node](/fundamentos-da-web/nodejs-e-apis).

## O capítulo em cinco linhas
- Dá para fazer um jogo de perguntas só com páginas e links, sem JavaScript.
- Cada resposta errada leva a uma página que explica o erro.
- O número de páginas cresce depressa. Conte antes de escrever.
- Separe o conteúdo do molde, e um programa pequeno escreve as páginas.
- Antes de publicar, um teste segue todos os links.

## O ponto de partida
O primeiro exercício da disciplina pedia um site de perguntas de múltipla escolha, em que cada opção é um link: a certa leva à próxima, e a errada, a uma página com a razão. É uma ótima ideia de aula, porque obriga a pensar no **site**, e não numa página. A solução abaixo é nossa, escrita agora.

## Conte antes de escrever
Com 4 opções, cada pergunta tem uma página dela e **3 de erro**. Mais o início e o fim:

**páginas = perguntas × 4 + 2**

| Perguntas | Páginas |
|---|---|
| 4 | 18 |
| 10 | 42 |
| 30 | 122 |

E cada pergunta tem 4 opções, mais o "voltar" de cada erro: 7 links. Escrever 18 páginas à mão ainda dá. Mudar o rodapé das 18, não.

## Desenhe o caminho
| De onde | O que a pessoa faz | Para onde vai |
|---|---|---|
| início | clica em começar | pergunta 1 |
| uma pergunta | acerta | pergunta seguinte |
| uma pergunta | erra | uma das 3 páginas "ainda não" dela |
| página "ainda não" | clica em voltar | a mesma pergunta |
| última pergunta | acerta | fim |
| fim | começa de novo | início |

Duas regras saem do desenho:
- **De todo lugar se chega ao fim.** Página sem saída é o erro mais comum de site pequeno.
- **A todo lugar se chega.** Página que ninguém liga é trabalho perdido.

## Exemplo completo: do arquivo ao site
**1. O conteúdo fica num arquivo só**, sem nenhuma etiqueta. Quem escreve as perguntas não precisa saber HTML:

```json
{ "texto": "O que o HTML descreve?", "opcoes": [
  { "texto": "O que cada parte da página é", "certa": true },
  { "texto": "Onde o site fica guardado", "porque": "Isso é o servidor. O HTML não sabe em que computador está." } ] }
```

**2. Uma revisão antes de tudo.** O programa recusa pergunta com nenhuma ou com duas respostas certas, e resposta errada sem explicação. O engano aparece para você, e não para quem joga.

**3. O molde é um só.** Título, idioma e estilo estão numa função. Mudou nela, mudou nas 18.

**4. O texto passa por uma limpeza.** Uma das opções é `href="contato.html"`, e outra fala de `<br>`. Sem cuidado, o navegador leria isso como código:

```js
const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const seguro = (t) => t.replace(/[&<>"]/g, (c) => TROCAS[c]);
```

**5. Gerar.** Os dois arquivos estão no fim do capítulo, para copiar. Salve na mesma pasta e, no terminal, dentro dela:

```bash
node gerar.mjs site
```

Saem 18 páginas na pasta `site`. Abra `index.html` com dois cliques: funciona sem servidor.

**6. Seguir todos os links.** O teste começa no início e anda como quem clica:

```js
const fila = ["index.html"];
while (fila.length) {
  const atual = fila.pop();
  if (vistas.has(atual)) continue;
  vistas.add(atual);
  // para cada link da página: se existe, entra na fila; se não, é um problema
}
```

No fim, link que não existe é link quebrado, e página que não foi vista está solta.

## O que este site não faz
- **Não conta pontos.** Para isso, é preciso guardar algo, e entra o JavaScript.
- **Não esconde a resposta.** Quem olha o endereço dos links descobre a certa: é a que não tem "erro" no nome. Num estudo, tudo bem. Numa prova, a conferência tem de estar no servidor.

## Publicar sem quebrar
O que funciona no seu computador e falha no ar quase sempre é uma destas:

| No seu computador | No servidor | Regra |
|---|---|---|
| `Foto.JPG` abre como `foto.jpg` | erro 404: são nomes diferentes | tudo em minúsculas, sem espaço nem acento |
| `C:/site/estilo.css` | não existe | caminho relativo |
| `/estilo.css` | procura na raiz, e o site está em `/perguntas/` | `estilo.css`, sem a barra |
| página inicial com qualquer nome | o servidor procura `index.html` | use esse nome |

A diferença entre `Foto.JPG` e `foto.jpg` está na [documentação da Microsoft](https://learn.microsoft.com/en-us/windows/wsl/case-sensitivity), e o `index.html`, na do [GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site), as duas em inglês.

Depois de publicar, abra em outro aparelho, fora da sua rede.

## Onde isso aparece no trabalho
- **Documentação e blog:** geradores de site fazem o mesmo, com texto de um lado e molde do outro.
- **Treinamento:** o caminho "errou, explica, volta" serve para integração de equipe.
- **Manutenção:** seguir todos os links é um teste que vale para qualquer site, antes de cada publicação.

## Os dois arquivos, para copiar
Precisa do [Node](/fundamentos-da-web/nodejs-e-apis) 22 ou mais novo. Não instala nada.

### gerar.mjs
```js
// Lê perguntas.json e escreve um site só de HTML. Uso: node gerar.mjs pasta-de-saida
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const TROCAS = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
const seguro = (t) => t.replace(/[&<>"]/g, (c) => TROCAS[c]);

export function revisar({ perguntas }) {
  const erros = [];
  perguntas.forEach(({ opcoes }, i) => {
    const certas = opcoes.filter((o) => o.certa).length;
    if (certas !== 1) erros.push(`Pergunta ${i + 1}: ${certas} respostas certas, e precisa de 1.`);
    opcoes.forEach((o, k) => !o.certa && !o.porque && erros.push(`Pergunta ${i + 1}, opção ${k + 1}: falta explicar o erro.`));
  });
  return erros;
}

const pagina = (titulo, site, miolo) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${seguro(titulo)} | ${seguro(site)}</title>
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<main>
${miolo}
</main>
</body>
</html>
`;

export function montar(site) {
  const erros = revisar(site);
  if (erros.length) throw new Error(erros.join("\n"));
  const { titulo, perguntas } = site;
  const paginas = {};
  const por = (arquivo, nome, miolo) => (paginas[arquivo] = pagina(nome, titulo, miolo));
  por("index.html", "Início", `<h1>${seguro(titulo)}</h1>\n<p>São ${perguntas.length} perguntas. Errar não tira ponto: a página explica.</p>\n<p><a href="pergunta-1.html">Começar</a></p>`);
  perguntas.forEach(({ texto, opcoes }, i) => {
    const n = i + 1;
    const proxima = n < perguntas.length ? `pergunta-${n + 1}.html` : "fim.html";
    const itens = opcoes.map((o, k) => `  <li><a href="${o.certa ? proxima : `pergunta-${n}-erro-${k + 1}.html`}">${seguro(o.texto)}</a></li>`);
    por(`pergunta-${n}.html`, `Pergunta ${n}`, `<p>Pergunta ${n} de ${perguntas.length}</p>\n<h1>${seguro(texto)}</h1>\n<ol type="a">\n${itens.join("\n")}\n</ol>`);
    opcoes.forEach((o, k) => {
      if (!o.certa) por(`pergunta-${n}-erro-${k + 1}.html`, `Pergunta ${n}, ainda não`, `<h1>Ainda não</h1>\n<p>Você escolheu: ${seguro(o.texto)}</p>\n<p>${seguro(o.porque)}</p>\n<p><a href="pergunta-${n}.html">Voltar à pergunta ${n}</a></p>`);
    });
  });
  por("fim.html", "Fim", `<h1>Você chegou ao fim</h1>\n<p>Acertou as ${perguntas.length}, nem que tenha sido na segunda tentativa.</p>\n<p><a href="index.html">Começar de novo</a></p>`);
  return paginas;
}

// Confere o site como quem clica: todo link existe, e toda página é alcançada.
export function conferirLinks(paginas) {
  const problemas = [];
  const vistas = new Set();
  const fila = ["index.html"];
  while (fila.length) {
    const atual = fila.pop();
    if (vistas.has(atual)) continue;
    vistas.add(atual);
    for (const [, alvo] of paginas[atual].matchAll(/<a href="([^"#]+)/g)) {
      if (Object.hasOwn(paginas, alvo)) fila.push(alvo);
      else problemas.push(`${atual}: o link ${alvo} não existe`);
    }
  }
  for (const nome of Object.keys(paginas)) if (!vistas.has(nome)) problemas.push(`${nome}: ninguém chega aqui`);
  return problemas;
}

const ESTILO = `:root { color-scheme:light dark; }
body { max-width:40rem; margin:0 auto; padding:1rem; font:1.125rem/1.6 system-ui, sans-serif; }
li { margin:.5rem 0; }
a { display:inline-block; padding:.35rem 0; }
a:focus-visible { outline:3px solid; outline-offset:3px; }
`;

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const saida = process.argv[2];
  if (!saida) throw new Error("Diga a pasta de saída: node gerar.mjs site");
  const paginas = montar(JSON.parse(readFileSync(new URL("perguntas.json", import.meta.url), "utf8")));
  const problemas = conferirLinks(paginas);
  if (problemas.length) throw new Error(problemas.join("\n"));
  mkdirSync(saida, { recursive: true });
  for (const [nome, html] of Object.entries(paginas)) writeFileSync(path.join(saida, nome), html);
  writeFileSync(path.join(saida, "estilo.css"), ESTILO);
  console.log(`${Object.keys(paginas).length} páginas em ${saida}`);
}
```

### perguntas.json
```json
{
  "titulo": "Quanto você sabe da web?",
  "perguntas": [
    { "texto": "O que o HTML descreve?", "opcoes": [
      { "texto": "O que cada parte da página é", "certa": true },
      { "texto": "A cor e o tamanho das letras", "porque": "Isso é o CSS. O HTML diz que um texto é título; o CSS diz como o título aparece." },
      { "texto": "O que acontece ao clicar", "porque": "Isso costuma ser JavaScript. Links e botões de envio são a exceção: o navegador já sabe o que fazer." },
      { "texto": "Onde o site fica guardado", "porque": "Isso é o servidor. O HTML não sabe em que computador está." } ] },
    { "texto": "Qual link leva à página contato.html, na mesma pasta?", "opcoes": [
      { "texto": "href=\"/contato.html\"", "porque": "A barra no começo parte da raiz do site. Só dá certo se a página estiver na raiz." },
      { "texto": "href=\"contato.html\"", "certa": true },
      { "texto": "href=\"C:/site/contato.html\"", "porque": "Esse caminho só existe no seu computador. No de outra pessoa, o link quebra." },
      { "texto": "href=\"#contato\"", "porque": "O # procura um lugar dentro da mesma página, com id=\"contato\"." } ] },
    { "texto": "Um campo de formulário não chegou ao servidor. Qual a causa mais comum?", "opcoes": [
      { "texto": "Faltou a cor da borda", "porque": "A aparência não muda o que é enviado." },
      { "texto": "Faltou o placeholder", "porque": "O placeholder é só uma dica na tela." },
      { "texto": "Faltou o name", "certa": true },
      { "texto": "Faltou o id", "porque": "O id liga o rótulo ao campo e ajuda o JavaScript. No envio, quem vale é o name." } ] },
    { "texto": "O que o navegador faz com <br></br>?", "opcoes": [
      { "texto": "Mostra um erro", "porque": "O navegador quase nunca reclama de HTML errado. Ele tenta adivinhar, e é aí que mora o perigo." },
      { "texto": "Quebra uma linha", "porque": "Seria com <br> sozinho. O </br> também é lido como uma quebra." },
      { "texto": "Ignora os dois", "porque": "O <br> é válido e quebra a linha. O </br> é um erro, mas também quebra." },
      { "texto": "Quebra duas linhas", "certa": true } ] }
  ]
}
```

## Para conferir se entendeu
- [ ] Contei as páginas antes de começar.
- [ ] Mudei uma pergunta no arquivo e gerei de novo.
- [ ] Meu site não tem link quebrado nem página solta.
