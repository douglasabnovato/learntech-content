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

## Laboratório: pasta `content/learn-tech/laboratorio/`
- **O que é:** demonstrações para avançar passo a passo, em páginas prontas, fora da API. `npm run copias` gera `learn-tech/public/laboratorio/` e o convite de `/aprender` em `src/constants/laboratorioData.js`. `npm run sitemaps` inclui os endereços.
- **Lista:** `laboratorio.json`, com os temas na ordem e, em cada demonstração, `slug`, `nome`, `resumo` e `motor`, o nome global que o script cria, com `cenas` e `rodar(nome)`.
- **Cada demonstração:** uma pasta com `index.html`, que abre com dois cliques e sem servidor, e os scripts ao lado: o motor e o `pagina.js`, que liga os botões. Na página, só `<script src="nome.js"></script>`, depois do `</main>`; o gerador recusa o resto. O gerador põe o cabeçalho e o rodapé do site e troca os endereços.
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
