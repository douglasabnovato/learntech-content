# Contrato: learn-tech

**Papel do site:** ensinar. Programas com módulos, passos e quiz; artigos de carreira e tecnologia; áreas de atuação. Produção em `https://learn-tech-pied.vercel.app`.

Regras comuns, hierarquia das fontes e verificação geral: [`README.md`](README.md).

## O que vira conteúdo aqui

| Material do hd | Recurso | Destino |
|---|---|---|
| Apostila, curso, roteiro de aula, exercícios (pdf, docx, txt) | programa | `learn-tech/programas/<id>` |
| Anotações, reflexões, palestra assistida, texto de carreira | artigo | `learn-tech/blog/<id>` |
| Material que descreve uma profissão ou área | área | `learn-tech/areas/<id>` |
| Código do autor (exemplos, exercícios resolvidos) | passos dentro de um programa (`code`) | `learn-tech/programas/<id>` |

## Programa: `content/learn-tech/programas/<id>.json`
- **Schema:** `programaSchema` em `src/schemas/learn-tech.ts`.
- **Exemplo de referência:** `101.json` (React: Componentes, Estado e a Primeira Aplicação). Ele tem 2 `sources`; programas novos seguem o mínimo de 3.
- **Obrigatórios para o card:** `id`, `category`, `categoryFilter` (só `a-z`, `0-9` e `-`), `title`, `description`, `image`.
- **Página completa:** `modules` (4, ids 0 a 3), `moduleContents` (mesmos títulos), `quiz` com 12 questões (3 por módulo, uma correta cada) e de 3 a 6 `sources` abertas.
- **Passos:** de 12 a 22 no total; cada um com `title`, `code`, `guidance` e `tips`. `lessons: "N passos"`.
- **Seções:** `whatYouBuild`, `whyNow` (números com fonte), `appliedIn`, `forWho`, `marketUsage`, `enrollDetails`.
- **Projeto do programa:** fictício do começo ao fim, sem repetir o de outro programa da trilha. O texto cita o programa anterior e o seguinte.
- **Escola e marca:** o programa reproduz o treinamento (matérias, metodologia, sequência), mas o nome e o logo da escola só aparecem em `sources`. Exercícios usam dados fictícios.
- **id:** o próximo número livre da faixa da categoria (conferir em `content/learn-tech/programas/`).

## Artigo: item em `content/learn-tech/paginas/blog.json`
- **Exemplo de referência:** o primeiro item de `blog.json` (`videoteca-e-leituras-para-autoconhecimento-e-carreira`).
- **Campos:** `id` (slug), `blogURL` (`/blog/<id>`), `img` (de preferência em `/media/learn-tech/blog/`), `title`, `tag`, `author`, `publishedAt`, `lead`, `highlights` (3), `body`, `quote`, `bodyContinued`, `sources`.
- **`readingTime`:** o build calcula (200 palavras por minuto).
- **Tom:** ferramentas, empresas e plataformas podem ser citadas pelo nome. Material de ex-empregador vira conhecimento com a empresa fictícia "Rede Construir+".

## Área: item em `content/learn-tech/areas.json`
- **Schema:** `areaSchema`. **Exemplo:** `front`.
- **Campos:** `paragraphs`, `diaADia`, `competencias`, `ferramentas`, como começar, cards ligados a categorias existentes e pelo menos 1 fonte.

## Disciplina: `content/learn-tech/disciplinas/<id>.json`
- **Schema:** `disciplinaSchema` (ADR 14). **Padrão:** `docs/processo/padrao-disciplina.md` (#48). **Exemplo de formato:** `tests/apoio/disciplina-dcc013.json`.
- **Campos:** `id` (nome do arquivo), `codigo`, `nome`, `curso`, `grau`, `instituicao`, `ano` (4 dígitos ou "a confirmar"), `referencia` (formato fixo, conferido no build), `capitulos` (título, subcapítulos, resumo e exercícios com resolução), `usosPraticos` (exatamente 3, com fonte), `links` (repositório e visual) e `updatedAt`.
- **Só depois do A1 da disciplina.**

## Tabela com título em cada linha (trilha, Biblioteca e disciplinas)
- **A marca:** uma `\` no primeiro título diz que a primeira coluna também é de títulos. O leitor de tela passa a dizer a linha junto com o valor.
- **Canto vazio:** `| \ | Pilha | Fila |`. A `\` não aparece na página.
- **Canto com nome:** `| De \ para | pronta | entregue |`. O texto aparece como está.
- **Sem a marca,** a tabela é comum. O teste está em `tests/guias.test.ts`.

## Trilha de aulas: pasta `content/learn-tech/fundamentos-da-web/`
- **Não é recurso da API:** nada em `/v1` nem nos schemas. `npm run copias` gera as páginas prontas em `learn-tech/public/fundamentos-da-web/` e o cartão de `/trilhas` em `src/constants/trilhaWebData.js`. `npm run sitemaps` inclui os endereços.
- **Lista:** `trilha.json`, com as aulas na ordem (`slug`, `nome`, `resumo`) e `atualizadoEm`.
- **Cada aula:** `resumo.md`, `usos-praticos.md`, `exercicios.md`, `exemplo.md` se houver código para baixar, e a pasta `demonstracao/`, que abre com dois cliques, sem servidor. `exemplo/` vai para o site como está.
- **Links no texto:** a partir da raiz do site (`/fundamentos-da-web/<slug>`, sem barra no fim). Na demonstração, relativos: o gerador os troca.
- **Estilo e botões:** `public/trilha/` do learn-tech, escritos à mão.
- **Testes:** `tests/trilha-web.test.ts` confere as páginas, e `tests/fundamentos-da-web/` roda o código das aulas. O de Git usa o Git instalado.
- **Fica fora:** código HC, nome de arquivo do acervo e pergunta para o autor.

## Biblioteca: pasta `content/learn-tech/biblioteca/`
- **O que é:** leituras de livros e cursos e projetos comentados, em páginas prontas. Não é recurso da API: `npm run copias` gera `learn-tech/public/biblioteca/` e o convite de `/resources` em `src/constants/bibliotecaData.js`. `npm run sitemaps` inclui os endereços.
- **Lista:** `biblioteca.json`, com os temas na ordem e, em cada texto, `slug`, `nome` e `resumo`. Texto fora da lista derruba a geração.
- **Cada texto:** `<slug>.md`, com um `# ` só e as seções em `## `. Exercício é `### N. pergunta`, com a resposta em `<details>` e `<summary>Resposta do exercício N</summary>`. A última seção é `## Para fazer hoje`.
- **Estilo e busca:** `public/trilha/biblioteca.css` e `biblioteca.js` do learn-tech, escritos à mão, por cima do `pagina.css` da trilha.
- **Teste:** `tests/biblioteca.test.ts`.
- **Fica fora:** código HC, nome de empresa ou pessoa a confirmar e pergunta para o autor.

## Disciplinas: pasta `content/learn-tech/disciplinas-paginas/`
- **O que é:** uma disciplina inteira, capítulo por capítulo, em páginas prontas. Não é o recurso `disciplina` da API (ADR 14), que lê `content/learn-tech/disciplinas/`. `npm run copias` gera `learn-tech/public/disciplinas/` e o convite de `/trilhas` em `src/constants/disciplinasData.js`. `npm run sitemaps` inclui os endereços.
- **Lista:** `disciplinas.json`, com `slug`, `nome`, `resumo`, `origem` (a referência da disciplina, só com fatos confirmados) e os capítulos na ordem.
- **Cada capítulo:** `resumo.md`, `exercicios.md` e `usos-praticos.md`. O `# ` do resumo é o nome do capítulo na lista. Nos exercícios, os grupos são `## ` e cada exercício, `### N. nome`. O que vem de `**Resposta` ou `**Resolução` em diante fica recolhido: nada que resolva o exercício vem antes. Um bloco ```tela é o que o programa mostra. Um bloco ```classe é a caixa de um diagrama de classes: nome, campos e métodos, separados por `---`.
- **Demonstração:** a do Laboratório com o mesmo slug. Lá, `texto` leva de volta ao capítulo.
- **Programas inteiros:** pasta `programas/` do capítulo, só depois de compilados e testados na CI do repositório deles. Sem ela, a página avisa que eles ainda vêm. Arquivo que só existe no enunciado, como o `main.cpp` de um exercício, vai em `exemplos`, no `disciplinas.json`, e não conta. Aceita `.c`, `.h`, `.cpp`, `.java`, `.mjs` e `.sql`. Cada parte liga os programas que cita, e o aviso fica nos exercícios ou, se eles não citam nenhum, na primeira parte que cita. Programa da pasta que nenhum texto cita é erro, menos os `.h`.
- **Teste:** `tests/disciplinas-paginas.test.ts`.
- **Fica fora:** caminho de rascunho, nome de colega ou professor e trabalho em grupo.

## Laboratório: pasta `content/learn-tech/laboratorio/`
- **O que é:** demonstrações para avançar passo a passo, em páginas prontas, fora da API. `npm run copias` gera `learn-tech/public/laboratorio/` e o convite de `/aprender` em `src/constants/laboratorioData.js`. `npm run sitemaps` inclui os endereços.
- **Lista:** `laboratorio.json`, com os temas na ordem e, em cada demonstração, `slug`, `nome`, `resumo` e `motor`, o nome global que o script cria, com `cenas` e `rodar(nome)`. A demonstração de um capítulo tem também `texto`, com o nome e o endereço dele.
- **Cada demonstração:** uma pasta com `index.html`, que abre com dois cliques e sem servidor, e os scripts ao lado: o motor e o `pagina.js`, que liga os botões. Na página, só `<script src="nome.js"></script>`, depois do `</main>`; o gerador recusa o resto. O gerador põe o cabeçalho e o rodapé do site e troca os endereços.
- **No celular (demonstração de capítulo):** o passo é o último da área, também no HTML, e fica preso no pé da tela, a tabela que cresce mostra as últimas linhas e rola por dentro, e a página rola só até o resultado aparecer. O botão "Próximo" aparece já na primeira tela a 320×640 e não pode mudar de lugar entre dois cliques. Nas demonstrações sem tabela que cresce, o que vem antes do passo fica em `.area`, e o passo se prende à página inteira. Sem tabela que cresce, `fotografar()` guarda o desenho antes do passo, e `acompanhar(antes)` leva a página até o que mudou.
- **Classes:** nenhuma pode ter o nome de uma classe do site (`pagina.css`, `biblioteca.css`), que mudaria o desenho. O teste fica no `learn-tech`.
- **Teste:** `tests/laboratorio.test.ts`.
- **Fica fora:** nome ou código de disciplina, link para rascunho e trabalho em grupo.

## Checklist do produtor
- [ ] `npm run validar`: `lessonsCount` igual aos passos, numeração, títulos iguais entre `modules` e `moduleContents`, quiz consistente.
- [ ] Nenhum nome de escola, cliente ou pessoa dentro das aulas.
- [ ] `whyNow` sem número sem fonte.
- [ ] Relacionados com eventos do bootcamps, ferramentas do tools ou empresas da career, quando a ligação for real.
- [ ] Imagem com `alt` e servida por `/media`.

## Verificação na tela
- **API:** `/v1/learn-tech/programas/<id>.json`; o artigo em `/v1/learn-tech/paginas/blog.json`.
- **Cópias no site:** `src/constants/programasCatalogo.js` (card de programa) e `src/constants/blogData.js` (card e lide do artigo), com o resto de cada artigo em `src/constants/blog/<id>.js` (Decisão LIDER D20, 20/11/2026: o site carrega o corpo sob demanda).
- **Páginas:** `/program/<categoryFilter>/<id>` (título do programa, sem "Conteúdo indisponível" com a API no ar) e `/blog/<id>` (`document.title` igual ao título do artigo).
- **Sitemap:** `learn-tech/public/sitemap.xml`.
