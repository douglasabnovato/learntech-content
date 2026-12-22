# Como evoluir o learntech-content

Guia curto para a próxima remessa de arquivos e para qualquer mudança na API. O processo completo de levas está em `processo/README.md`; aqui fica o caminho mais curto, com os comandos.

## 1. O que este repositório é
- **Fonte única do conteúdo** dos quatro sites: `content/` (JSON) e `media/` (WebP e PDF).
- **API** na Cloudflare: `/v1/...`, só leitura, mais as escritas de acesso e mensagens no D1.
- **Gerador das cópias de reserva** dos sites (`npm run copias`) e dos sitemaps (`npm run sitemaps`).

Os sites nunca recebem conteúdo editado à mão. Todo conteúdo novo nasce aqui.

## 2. Quando chegar uma remessa nova de arquivos
Desde 06/11/2026, cada passo tem um responsável fixo: um agente com papel único ou o autor (`processo/agentes.md`). O padrão de cada site está em `contratos/`.

| Passo | Comando ou ação | Detalhe em |
|---|---|---|
| 1. Branch do dia | `git checkout main && git pull --ff-only && git checkout -b feature/tasks-DD-MM-AAAA` | `processo/fluxo-git.md` |
| 2. Colocar os arquivos | na pasta `mundo-learn-tech/hd/`, nunca dentro do repositório | `processo/README.md` (Recepção) |
| 3. Inventário | `npm run hd:inventariar`, depois `npm run hd:inventariar -- --registrar` | `processo/README.md` (Inventário) |
| 4. Triagem | ficha de cada item no `content/acervo.json`: direitos, estado `triado`, destino `projeto/recurso/id`, `triagem` com confiança e o `uso` proposto de cada arquivo (`npm run hd:imagens` e `npm run hd:uso -- --aplicar` adiantam o automático) | `processo/agentes.md`, `processo/regras-editoriais.md` |
| 5. Plano do lote (A1) | `processo/lotes/AAAA-MM-DD-*.md`, aprovado pelo autor | `processo/checklists.md` |
| 6. Produção | um JSON por item no destino (tabela da seção 3), estado `produzido` | `contratos/<projeto>.md`, `processo/modelos.md`, `processo/pesquisa.md` |
| 7. Validação | `npm run validar` e `npm run verificar`, mais a revisão independente por amostra | `processo/README.md` (Validação) |
| 8. Integração | `npm run copias` e `npm run sitemaps`, depois os testes de cada site | seção 5 |
| 9. Publicação | commits por tema → feature → developer → main → `npm run deploy` | `processo/fluxo-git.md`, `DEPLOY.md` |
| 10. Fechamento | `npm run hd:uso -- --relatorio` (zero pendentes), `npm run leva:status`, `npm run progresso`, relatório do lote e `PROXIMOS-PASSOS.md` | `processo/README.md` (Fechamento) |

## 3. Para onde vai cada tipo de material
| Material recebido | Destino | Exemplo de referência |
|---|---|---|
| Curso ou treinamento que o autor fez | `content/learn-tech/programas/<id>.json` e `content/bootcamps/eventos/<slug>.json` | `programas/101.json`, `eventos/rocketseat-ignite.json` |
| Evento de que participou ou que organizou | `content/bootcamps/eventos/<slug>.json`, mais um artigo com os bastidores | `eventos/codexperience.json` |
| Texto, relato ou aprendizado | item em `content/learn-tech/paginas/blog.json` | `testes-tecnicos-online` |
| Empresa onde trabalhou ou que recomenda | `content/career/empresas.json` (+ modelo de currículo, se couber) | `pitang` |
| Portal ou canal de vagas | `content/career/vagas.json` | `coodesh` |
| Pessoa de referência (só pública) | `content/career/perfis.json` | `sujeito-programador` |
| Ferramenta ou hospedagem citada | `content/tools/ferramentas.json` ou `hospedagens.json` | `figma`, `vercel` |
| Fotos | `media/bootcamps/eventos/<slug>/N.webp`, tratadas com `scripts/tratar-fotos.py` | `media/bootcamps/eventos/fator-s-challenge/` |
| Capa sem imagem própria | `python scripts/gerar-capa.py <destino.webp> "<título>" "<rótulo>"` | `media/learn-tech/blog/` |

Regra de cobertura: o mesmo material deve aparecer no máximo de projetos que o tema permitir (`processo/README.md`, 7b).

## 4. Mudar a estrutura (campo ou recurso novo)
1. **Schema:** `src/schemas/*.ts` (Zod). Campo novo começa como `optional()`.
2. **Regras e resumo:** `scripts/lib/conteudo.ts` (integridade, `montarRecursos`). Os campos de card do catálogo de programas ficam em `CAMPOS_RESUMO` (`src/schemas/learn-tech.ts`).
3. **Teste:** `tests/conteudo.test.ts`, um caso que planta o erro e outro que confere o recurso gerado.
4. **OpenAPI:** `scripts/lib/openapi.ts`, quando muda rota ou formato.
5. **Decisão:** ADR em `DECISOES.md` quando muda contrato, privacidade ou arquitetura.
   - **Regra do contrato (ADR 3):** campo novo entra como `optional()`. Remover ou renomear campo em `/v1` quebra os quatro sites ao mesmo tempo e exige `/v2`, com os sites migrando antes. `tests/contratos-sites.test.ts` lista o que cada site lê e falha se um desses campos sumir; campo novo que um site passar a ler entra nessa lista.
6. **Cópias:** `npm run copias`. O gerador usa o mesmo `montarRecursos` do build, então a cópia sai igual à API.
7. **Sites:** o código de cada site que exibe o campo novo, com o teste dele (veja o `docs/COMO-EVOLUIR.md` de cada site).

## 5. Comandos
| Comando | Para quê |
|---|---|
| `npm run validar` | Só confere `content/` (rápido) |
| `npm run verificar` | Typecheck, testes (166 em 12/11/2026, com o contrato dos quatro sites e o de links dos documentos) e build |
| `npm run lint` | ESLint (obrigatório na CI) |
| `npm run copias` / `copias:conferir` | Gera ou confere as cópias de reserva nos quatro sites (pastas irmãs) |
| `npm run sitemaps` | Gera os sitemaps dos quatro sites |
| `npm run e2e` | Playwright contra produção: fluxos, acessibilidade e capturas (`npx playwright install chromium` depois de atualizar o Playwright) |
| `npm run progresso` | Placar de 0 a 100 |
| `npm run kpis -- --revisoes <pasta>` | KPIs da semana numa tabela com o real e a meta: JS, LCP, CI, PRs revisados, MVP, HD e backlog. Precisa do `gh`; grava `docs/engenharia/relatorios/kpis-AAAA-MM-DD.md` |
| `npm run deploy` | Build e publicação na Cloudflare (wrangler autenticado) |

## 6. Estabilidade: o que conferir antes de dar por pronto
- [ ] `npm run verificar` e `npm run lint` verdes.
- [ ] `npm run copias:conferir` em dia e os testes de cada site verdes.
- [ ] CI verde na branch, e `main` e developer iguais à feature (`processo/fluxo-git.md`).
- [ ] `npm run deploy` feito e `GET /v1/saude` com `status: ok`.
- [ ] `npm run e2e`: fluxos e acessibilidade sem violação crítica (55 de 55 na CI em 11/11/2026, run 43084149168).
- [ ] Workflow `disponibilidade` verde no GitHub.
- [ ] Workflow `e2e` verde no GitHub (roda toda segunda às 06h23 de Brasília; veja abaixo como ler).

### Como ler o workflow `e2e`
- **Quando roda:** toda segunda-feira, à mão na aba Actions ("Run workflow") e quando `.github/workflows/e2e.yml` muda.
- **O que roda:** os grupos `fluxos`, `acessibilidade` e `capturas` contra a produção dos quatro sites. O grupo `estabilidade` (CLS) fica de fora, porque a rede do runner varia; rode-o na máquina com `npx playwright test -c e2e/playwright.config.mjs --project=estabilidade`. Se uma página falhar, `node e2e/diagnosticar-cls.mjs <site>` mostra quais elementos se moveram (uso no cabeçalho do script).
- **Vermelho:** um fluxo quebrou, o axe achou violação `critical`, um alvo de toque ficou abaixo de 44 px a 360 px (o menu e as abas do learn-tech, learn-tech#164; os sites irmãos, #68) ou **o modal de identificação do SDK** falhou na 1ª visita: violação `critical` ou `serious` do axe no shadow DOM, campo ou botão abaixo de 44 px, borda de campo abaixo de 3:1, texto de erro abaixo de 4,5:1 (claro ou escuro) a caixa cortada sem rolagem a 800×360 e 640×400 (#71), ou o erro no nome longe do nome ou só na cor da borda (#80). **Até o deploy da API**, que é do autor, o SDK em produção é o antigo, com alvos de 42 e 40 px e borda de 1,48:1: cada teste do modal tem um `test.fail` que só vale enquanto o SDK publicado não tem a marca da correção dele (`MARCA_71` e `MARCA_81` no `acessibilidade.spec.mjs`), então o run fica verde com a anotação e volta a valer sozinho depois do deploy; o teste de guarda do modal (abre na 1ª visita) não tem `test.fail` e fica vermelho se o modal sumir (#81). Para provar uma mudança no SDK antes do deploy: `E2E_SDK=public/sdk/identificacao.js npx playwright test -c e2e/playwright.config.mjs --project=acessibilidade -g modal`. O `campos-acessibilidade.spec.mjs` (#74), com a borda dos campos e o foco da busca nos 4 sites, **não** fica vermelho antes do deploy: cada site com deploy pendente tem um `test.fail` só contra a produção (a lista `PENDENTE`). Quando o deploy sair, o Playwright marca "passou, mas devia falhar" e o run fica vermelho: tire o site da lista. O mesmo vale para o teste do texto da busca de /programs (learn-tech#179, `PENDENTE_TEXTO`). Em 25/11/2026, o learn-tech saiu das 2 listas: o #182 levou as correções ao ar, e o `PENDENTE_TEXTO` ficou `null`. O `regioes-vivas-acessibilidade.spec.mjs` (career#47 e learn-tech#175) fica vermelho se a lista com busca de um dos 4 sites tiver 0 ou mais de 1 região viva, ou se uma região viva envolver links (os cards), antes ou depois de uma busca sem resultado; ele não tem `test.fail`, porque os 4 sites já passavam na produção em 08/12/2026. Abra o passo "Fluxos, acessibilidade e capturas" para ver o teste, e baixe o artefato `e2e-relatorios` para o trace (`artefatos/`) e o HTML do Playwright (`html/index.html`).
- **Verde com pendência:** o resumo do job (aba Summary) tem a tabela por página com `critical`, `serious`, `moderate` e `minor`. Toda `serious` nova vira issue no site dela.
- **Capturas:** ficam no artefato, em `capturas/`, por site, página e largura.
- O artefato fica 30 dias no GitHub.
## 7. Onde está cada documento
- **Fluxo de agentes e contratos:** `processo/agentes.md` e `contratos/`. **Instruções para o Claude:** `../CLAUDE.md`.
- **Estado do projeto** (o que fizemos e o que queremos fazer, com as issues em ordem): `ESTADO-DO-PROJETO.md`.
- **Estado atual das conversas:** `processo/ESTADO.md`. **Pendências do autor:** `../PROXIMOS-PASSOS.md`.
- **Arquitetura e decisões:** `ARQUITETURA.md`, `DECISOES.md`. **Conteúdo:** `CONTEUDO.md`. **Deploy:** `DEPLOY.md`. **Privacidade:** `PRIVACIDADE.md`.
- **Processo:** `processo/` (levas, regras, modelos, pesquisa, fluxo Git, MVP por repositório).
- **Engenharia:** `engenharia/` (backlog, versionamento, design system e relatórios gerados pelos scripts).
- **Histórico:** `historico/` guarda análises e diagnósticos com data. Não descrevem o estado atual; o estado está em `MVP.md`. Documento que deixou de valer vai para lá, com a mesma subpasta de origem.
