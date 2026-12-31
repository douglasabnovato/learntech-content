# Learntech Content

> **Vai evoluir o projeto ou trouxe arquivos novos?** Comece por [`docs/COMO-EVOLUIR.md`](docs/COMO-EVOLUIR.md): onde fica cada coisa, o que é gerado pela API, comandos e a checklist de estabilidade.

API de conteúdo do ecossistema **LearnTECH**: um só lugar para os programas, eventos, empresas, vagas, perfis e ferramentas que alimentam os quatro sites. O projeto é gratuito e sem fins comerciais.

| Site | O que consome |
|---|---|
| [learn-tech](https://learn-tech-pied.vercel.app/) | programas, quizzes e páginas |
| [bootcamps](https://bootcamps-dun.vercel.app/) | eventos, edições e galerias |
| [career](https://douglasabnovato.github.io/career/) | empresas, vagas, perfis e destaques |
| [tools](https://douglasabnovato.github.io/tools/) | ferramentas e hospedagens |

## 📍 Estado do projeto

Em produção na Cloudflare, servindo os quatro sites. O estado com evidência (critérios, comandos, datas e números de testes) fica num lugar só: [`docs/MVP.md`](docs/MVP.md). A linha do tempo e as próximas issues em ordem estão em [`docs/ESTADO-DO-PROJETO.md`](docs/ESTADO-DO-PROJETO.md).

> **Cuidado ao mudar a API:** ela alimenta os quatro sites ao mesmo tempo. Campo novo entra como opcional; remover ou renomear campo em `/v1` quebra os sites e exige `/v2` (ADR 3). O teste `tests/contratos-sites.test.ts` falha se um campo que algum site lê sumir.

## Documentos

| Documento | Para quê |
|---|---|
| [`docs/COMO-EVOLUIR.md`](docs/COMO-EVOLUIR.md) | Por onde começar: onde fica cada coisa, comandos e checklist antes de dar por pronto |
| [`docs/ARQUITETURA.md`](docs/ARQUITETURA.md) | Como a API funciona por dentro (build, Worker, D1, SDK) |
| [`docs/DECISOES.md`](docs/DECISOES.md) | ADRs: por que cada escolha foi feita |
| [`docs/MVP.md`](docs/MVP.md) | Estado oficial: os 12 critérios com evidência |
| [`docs/contratos/`](docs/contratos/) | O que cada site recebe e como o conteúdo novo é produzido |
| [`docs/CONTEUDO.md`](docs/CONTEUDO.md), [`docs/DEPLOY.md`](docs/DEPLOY.md), [`docs/PRIVACIDADE.md`](docs/PRIVACIDADE.md) | Editar conteúdo, publicar e tratar dados pessoais |
| [`docs/processo/`](docs/processo/), [`docs/engenharia/`](docs/engenharia/) | Processo das levas do hd e engenharia (backlog, versionamento, design system, relatórios) |
| [`docs/historico/`](docs/historico/) | Análises e diagnósticos antigos, com data. Só consulta: não descrevem o estado atual |

## Como funciona

- **Leitura:** o conteúdo fica em `content/` como JSON versionado no Git. O build valida tudo com Zod e com regras de integridade, depois gera arquivos estáticos em `dist/v1`. A Cloudflare serve esses arquivos direto da borda, sem banco.
- **Escrita:** só duas rotas, o registro de acesso (nome completo, e-mail, projeto, página e horário) e a mensagem do formulário "Fala aê". As duas passam pelo Worker, com origem conferida, Zod, limite de taxa por IP (30 por minuto) e Turnstile opcional, e gravam no D1.
- **Identificação:** os quatro sites carregam o mesmo script, `/sdk/identificacao.js`. Ele pede nome e e-mail uma vez por navegador e registra um acesso por sessão. Não existe login nem senha.

Mais detalhes em [docs/ARQUITETURA.md](docs/ARQUITETURA.md) e [docs/DECISOES.md](docs/DECISOES.md).

## Endpoints

| Método | Caminho | Descrição |
|---|---|---|
| GET | `/v1/index.json` | Índice dos recursos |
| GET | `/v1/openapi.json` | Documentação OpenAPI 3.1 |
| GET | `/v1/learn-tech/programas.json` | Catálogo de programas (campos de card) |
| GET | `/v1/learn-tech/programas/{id}.json` | Programa completo, com módulos e quiz |
| GET | `/v1/learn-tech/areas.json` | Áreas de atuação em tecnologia |
| GET | `/v1/learn-tech/disciplinas.json` e `/v1/learn-tech/disciplinas/{id}.json` | Guia por disciplina dos cursos (ADR 14) |
| GET | `/v1/learn-tech/paginas/{nome}.json` | sobre, aprender, carreira, categorias, blog, faq, navegacao, mentorias, privacidade, termos, estatisticas |
| GET | `/v1/bootcamps/eventos.json` e `/v1/bootcamps/eventos/{slug}.json` | Eventos |
| GET | `/v1/career/{empresas,vagas,perfis,destaques}.json` | Career |
| GET | `/v1/career/modelos-curriculo.json` | Modelos de currículo fictícios |
| GET | `/v1/tools/{ferramentas,hospedagens}.json` e `/v1/tools/{ferramentas,hospedagens}/{slug}.json` | Tools (lista e um item; ADR 13) |
| GET | `/v1/cobertura.json` | Matriz de cobertura do acervo |
| GET | `/v1/saude` | Verificação de funcionamento |
| POST | `/v1/acessos` | Registro de acesso (só a partir dos 4 domínios; 429 acima de 30 por minuto por IP) |
| GET | `/v1/acessos`, `/v1/acessos/resumo` | Administração (token) |
| DELETE | `/v1/acessos` com `{ "email": ... }` no corpo | Apaga os acessos e as mensagens de um e-mail (token) |
| POST | `/v1/mensagens` | Mensagem do formulário "Fala aê" (só a partir dos 4 domínios; 429 acima de 30 por minuto por IP) |
| GET | `/v1/mensagens` | Administração (token) |
| POST | `/v1/acessos/mensagens/consulta` com `{ "email": ... }` no corpo | Mensagens de um e-mail (token) |
| DELETE | `/v1/mensagens` com `{ "email": ... }` no corpo | Apaga só as mensagens de um e-mail (token) |

O e-mail nunca vai na URL, que fica nos registros da Cloudflare: as rotas de administração recusam com 400 (ADR 16).

## Rodando localmente

Requer Node 22.13 ou mais novo (os testes dos adaptadores D1 usam o `node:sqlite`).

```bash
npm install
cp .dev.vars.example .dev.vars        # defina um ADMIN_TOKEN local
npm run db:migrar:local               # cria as tabelas acessos e mensagens no D1 local
npm run dev                           # build + wrangler dev em http://localhost:8787
```

| Comando | O que faz |
|---|---|
| `npm run validar` | Só valida `content/` (rápido, bom antes de commitar conteúdo) |
| `npm test` | Testes (Vitest): conteúdo, rotas de acessos e mensagens, roteamento do Worker e SQL dos adaptadores D1 |
| `npm run typecheck` | TypeScript estrito |
| `npm run lint` | ESLint em `src`, `scripts` e `tests` |
| `npm run build` | Gera `dist/` |
| `npm run verificar` | typecheck + testes + build (a CI roda também o lint) |
| `npm run progresso` | Placar do ecossistema; "Publicação" só fica 100% sem commits fora da `main` |
| `npm run auditar` | `npm audit` nos cinco repositórios, com relatório em `docs/engenharia/relatorios/` |

## Fluxo de publicação

`feature/tasks-DD-MM-AAAA` → `developer` → `main`, sempre com `merge --ff-only` e só depois da CI verde no commit da ponta (ruleset `main protegida`). O passo a passo está em [docs/processo/fluxo-git.md](docs/processo/fluxo-git.md), e `scripts/publicar.sh` automatiza esse fluxo a partir de commits já feitos.

## Deploy

Tudo roda no plano gratuito da Cloudflare. O passo a passo está em [docs/DEPLOY.md](docs/DEPLOY.md). O `deploy.yml` só publica depois que a CI passa num push na `main`, e falha (vermelho) se os segredos da Cloudflare não estiverem cadastrados.

## Editando conteúdo

Veja [docs/CONTEUDO.md](docs/CONTEUDO.md). Resumo: edite o JSON em `content/`, rode `npm run validar`, faça commit e siga o fluxo de publicação. O deploy publica.

## Privacidade

Veja [docs/PRIVACIDADE.md](docs/PRIVACIDADE.md). Nenhum dado pessoal fica no repositório.
