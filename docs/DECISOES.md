# Registro de decisões de arquitetura (ADR)

Cada decisão tem contexto, escolha e consequência. Mudou de ideia? Acrescente um ADR novo que substitui o antigo; não apague o histórico.

## ADR 1 — Conteúdo como código

- **Contexto:** o conteúdo muda por edição humana, em lotes, e precisa de revisão e histórico.
- **Decisão:** JSON em `content/`, versionado no Git, validado por Zod e por regras de integridade no build e no CI.
- **Consequência:** não existe painel administrativo nem banco para conteúdo. Todo ajuste passa por commit e o erro é pego antes do deploy. O custo é zero.

## ADR 2 — Cloudflare Workers + Static Assets + D1

- **Contexto:** hospedagem precisa ser gratuita, sem hibernar e sem cartão de crédito. Na pesquisa, o Supabase gratuito pausa após 1 semana sem uso, o Neon gratuito tem 0,5 GB e o Vercel Hobby é só para uso não comercial.
- **Decisão:** um único Worker. Os Static Assets servem a leitura, o Hono cuida das rotas dinâmicas e o D1 guarda os acessos.
- **Consequência:** a leitura não consome CPU de Worker, e o banco não dorme. Há dependência de uma única conta Cloudflare.

## ADR 3 — REST versionado em `/v1`, leitura estática

- **Decisão:** recursos de leitura são arquivos `.json` pré-gerados. A única escrita pública é `POST /v1/acessos` (depois veio também `POST /v1/mensagens`, do "Fala aê"). Uma mudança incompatível de formato cria `/v2` sem derrubar `/v1`.
- **Consequência:** cache simples e barato. Não há filtros no servidor; os sites filtram no navegador, como já faziam.

## ADR 4 — Mídia

- **Decisão:** as miniaturas que já existem em tools e career continuam nos próprios sites (`./assets/...`, resolvido por quem consome). As fotos novas de eventos e as capas de instituições do bootcamps vão para `/media` em WebP, sem EXIF, até 1600 px. O vídeo de 47 MB do programa 1 fica no learn-tech.
- **Consequência:** `dist/` fica abaixo de 4 MB. Se o acervo de fotos crescer, a migração natural é para o R2, que tem 10 GB gratuitos.
- **Atualização (03/11/2026):** a previsão de 4 MB foi superada. Hoje `dist/` tem 291 arquivos e 15 MB, dos quais 11 MB são mídia (`du -sh dist`). Ainda cabe com folga no limite dos Static Assets (20 mil arquivos, 25 MiB por arquivo), e a decisão continua valendo. As galerias pendentes de 21 eventos vão aumentar esse número; a proposta é revisar a decisão e migrar a mídia para o R2 quando `dist/` passar de 50 MB.

## ADR 5 — Frontends API-first com fallback local

- **Decisão:** cada site busca na API e, se ela falhar ou demorar, usa os dados locais que já estão no bundle.
- **Consequência:** o deploy da API e o de cada site são independentes. Os dados locais passam a ser só reserva e podem ser removidos depois que a API estiver estável.

## ADR 6 — Identificação sem login

- **Contexto:** o LearnTECH é gratuito. O objetivo é saber quantas pessoas usam e quem são, não controlar acesso.
- **Decisão:** um script único servido pela API, com formulário em Shadow DOM. Ele pede nome completo e e-mail uma vez por navegador e registra projeto, página e horário uma vez por sessão.
- **Consequência:** não há senha nem conta. O texto de finalidade e a política de privacidade explicam a coleta. A retenção é de 12 meses, com exclusão sob pedido.

## ADR 7 — Segurança

- CORS com lista de origens só para escrita; a leitura é pública.
- Validação Zod e corpo limitado a 8 KB.
- Deduplicação de 30 minutos por e-mail e projeto.
- Turnstile opcional, gratuito, ligado por segredo.
- Administração por `ADMIN_TOKEN` (segredo, com no mínimo 24 caracteres), comparado em tempo constante.
- CSV exportado com proteção contra injeção de fórmula.
- Nenhum dado pessoal ou segredo no repositório.

## ADR 8 — Qualidade

- TypeScript estrito, Vitest e CI no GitHub Actions.
- As regras do `dados.test.js` do learn-tech (ids, módulos, passos, ícones e quiz) foram portadas para a validação do build. Elas continuam valendo para todo programa novo.

## ADR 9 — Status do card de programa e votação de temas (proposta, 03/11/2026)

- **Contexto:** a issue learn-tech #120 pede card colorido para programa lançado, card preto e branco para programa em construção e uma votação para escolher o tema dos cards ainda sem programa.
- **Decisão (status):** o programa ganha o campo opcional `status` (`lancado` ou `novidade`), publicado no resumo de `/v1/learn-tech/programas.json`. O site já respeita esse campo (`statusDoPrograma` em `learn-tech/src/services/conteudo.js`); sem o campo, decide pelos módulos.
- **Proposta (votação), ainda não implementada:** uma tabela `votos` no D1 (`tema`, `email`, `criadoEm`), `POST /v1/votos` aceito só a partir dos quatro domínios, um voto por e-mail e tema, Turnstile ligado e `GET /v1/votos/resumo` público só com contagens. A identificação reaproveita o `/sdk/identificacao.js` (ADR 6), e a política de privacidade ganha a finalidade "votação". Falta o autor aprovar e decidir a lista de temas.

## ADR 10 — Limite de taxa nas escritas e e-mail fora da URL (03/11/2026)

- **Contexto:** a deduplicação é por e-mail (ADR 7), então um robô que troca de e-mail a cada envio consegue encher as tabelas `acessos` e `mensagens` e gastar a cota gratuita de escritas do D1. Os `DELETE` de administração recebiam o e-mail em `?email=`, e com o Workers Logs ligado a URL com dado pessoal pode ir para os logs.
- **Decisão (limite):** `POST /v1/acessos` e `POST /v1/mensagens` passam pelo binding `ratelimits` do Workers (`LIMITADOR_ESCRITA` em `wrangler.jsonc`), gratuito e sem tabela nova: 30 requisições por 60 s por IP (`CF-Connecting-IP`) e rota. Acima disso a resposta é `429` com `Retry-After: 60`. A origem é conferida antes, então origem recusada não consome o limite. Se o binding faltar (testes, ambiente sem ele) ou falhar, a requisição passa: o Turnstile e a deduplicação continuam valendo, e o limite nunca derruba um registro legítimo.
- **Decisão (DELETE):** o e-mail vai no corpo JSON (`{ "email": "..." }`). O `?email=` continua aceito por compatibilidade temporária, com o cabeçalho `Deprecation: true` e marcado como `deprecated` no OpenAPI. Pode sair quando nenhum script do autor usar mais a forma antiga. O `GET /v1/mensagens?email=` continua igual, porque GET não tem corpo; é rota de administração e o filtro é opcional. **Revisto no ADR 16:** as duas formas com `?email=` saíram.
- **Consequência:** o contador é por localização da Cloudflare e aproximado (documentação do binding), então é um filtro leve, não uma cota exata. Uma escola inteira atrás do mesmo NAT pode chegar a 30 envios por minuto; se acontecer, aumente `limit` no `wrangler.jsonc`. O limite só vale a partir do próximo deploy.

## ADR 11 — Uso de cada arquivo do hd (09/11/2026)

- **Contexto:** o acervo decidia por item (uma pasta de até dois níveis). Um item `publicado` com centenas de arquivos escondia imagens e vídeos que nunca foram para a tela, e não dava para afirmar que 100% do hd foi usado (`docs/processo/relatorios/uso-do-hd-2026-11-06.md`).
- **Decisão:** cada arquivo de `arquivos[]` ganha `uso` (`exibido`, `fonte`, `similar`, `referencia`, `tecnico`, `descartado`, `pendente`) e, conforme o uso, `destino` (um dos destinos do item), `similarA` (hash de um arquivo exibido) ou `motivo`. Sem o campo, o arquivo é pendente. "100% usado" passa a ser "nenhum arquivo pendente", e `leva:status` só fecha o lote assim. `hd:uso` mede e marca o que é automático; o resto é decisão do triador, do produtor e do autor.
- **Consequência:** o lote de 30/10 volta a aparecer aberto até os 2.608 arquivos pendentes terem uso. O acervo continua sem nome e sem conteúdo de arquivo; o `motivo` não pode citar pessoa ou cliente. O acervo não é publicado na API, então não há mudança no OpenAPI nem nas cópias dos sites.
- **Revisão (09/11/2026, autor):** o uso `bloqueado` virou `referencia`. O hd serve para virar texto e referência na API; alguns arquivos são exibidos. Arquivo de referência é base de conhecimento do texto e não vai para a tela (ex.: material do ex-empregador, seção 7 das regras editoriais). Nada é enviado para fora do hd: o acervo guarda só o hash e a decisão. `referencia` conta como usado.

## ADR 12: Galeria no programa e no artigo do blog (09/11/2026)

- **Contexto:** no learn-tech, o programa (`image`) e o artigo (`img`) só tinham uma imagem de capa. Fotos do hd que cabiam no tema não tinham onde aparecer e ficavam como `referencia` (issue learn-tech#136).
- **Decisão:** campo opcional `galeria: [{ url, alt, legenda? }]` no programa (`fotoGaleriaSchema` em `src/schemas/learn-tech.ts`) e no item do blog (conferido em `scripts/lib/conteudo.ts`, porque o blog é página livre). O `alt` é obrigatório. A mídia segue a regra comum: `/media/...` precisa existir.
- **Consequência:** a OpenAPI do programa ganha o campo, gerada do schema. O learn-tech mostra a galeria no detalhe do programa e no fim do artigo, com ampliação num diálogo nativo. A primeira galeria é a do Hack Dev (HD-0007): duas fotos no programa 1005 e uma no artigo.

## ADR 13: Um recurso por item no tools (20/11/2026)

- **Contexto:** a página de detalhe do tools baixava as listas inteiras (`ferramentas.json`, 118 kB, e `hospedagens.json`) para mostrar um item só, e só então pedia a miniatura, que é o LCP. No celular com cache frio, o LCP ficou em 3,2 s (meta de 2,5 s). O preconnect não mudou nada, e a URL da miniatura não segue o slug em todos os itens (36 de 97), então o site não consegue adivinhá-la. Decisão LIDER D20, opção C.
- **Decisão:** `/v1/tools/ferramentas/{slug}.json` e `/v1/tools/hospedagens/{slug}.json`, um por item com slug, com o mesmo objeto da lista. O schema não muda: é o mesmo `ferramentaSchema`. Segue o padrão de `/v1/bootcamps/eventos/{slug}.json` e fica fora do `index.json`, como os eventos e os programas.
- **Consequência:** a OpenAPI ganha as duas rotas. Depois do deploy da API (do autor), o `js/detalhe.js` do tools pode buscar só o item, nas duas pastas, e cair nas listas se o recurso não existir. Essa troca no tools é um passo à parte.

## ADR 14: Tipo "disciplina" no learn-tech (22/11/2026)

- **Contexto:** o Desafio hd-codes (#49) transforma as disciplinas dos cursos da `5-expertise` em guias, uma por vez, com o padrão em `docs/processo/padrao-disciplina.md`. Nenhum tipo existente cabia: o programa tem módulos e quiz, e o artigo tem corpo livre. O autor aprovou o tipo novo em 22/11/2026 ("tipo disciplina sim", decisão 120, repassada pelo Líder).
- **Decisão:** `src/schemas/disciplina.ts`, um JSON por disciplina em `content/learn-tech/disciplinas/<id>.json`, publicado em `/v1/learn-tech/disciplinas.json` e `/v1/learn-tech/disciplinas/{id}.json`. Campos:
  - a referência é obrigatória e no formato fixo do autor, conferida contra os campos (`montarReferencia`);
  - o `ano` aceita 4 dígitos ou "a confirmar", e nunca é inventado;
  - os capítulos trazem os títulos originais, os subcapítulos, o resumo estratégico e os exercícios com a resolução passo a passo;
  - são exatamente 3 usos práticos, cada um com fonte;
  - os links do repositório e do visual são opcionais, porque o repositório pode ainda não existir.
- **Consequência:**
  - a OpenAPI ganha as duas rotas, e o recurso por item fica fora do `index.json`, como nos programas e eventos;
  - o exemplo da DCC013 fica em `tests/apoio/disciplina-dcc013.json`, como teste de formato, e não em `content/`. Conteúdo de disciplina só entra depois do A1 dela;
  - a página no learn-tech e a cópia (`npm run copias`) são um passo à parte.

## ADR 15: Cópia dos eventos do bootcamps dividida em cards e conteúdo (09/12/2026)

- **Contexto:** sem API configurada, o bootcamps começa a home com a cópia local dos eventos (`events.data.ts`), para a 1ª renderização bater com o HTML do prerender. A cópia leva os 27 eventos inteiros: 42,4 kB gzip, dos quais 40,2 kB são o `content` (texto longo, parágrafos, currículo, edições e fontes), que só a página do evento usa. É quase todo o pedaço `utils` (52,7 kB gzip) que a home baixa, e pesa no critério 7 do MVP ([bootcamps#73](https://github.com/douglasabnovato/bootcamps/issues/73): JS inicial ≤ 100 KB gzip). Decisão D05 do Líder, 09/12/2026, com o mesmo padrão da D20 (o blog do learn-tech).
- **Decisão:**
  - `npm run copias` grava `events.data.ts` só com os campos de card (tipo `BootcampEventCard`);
  - o `content` de cada evento vai para `src/entities/event/api/conteudo/<slug>.ts`;
  - o site carrega esse arquivo sob demanda, no detalhe, e o prerender junta os 2 no build.
- **O que não muda:**
  - o schema (`src/schemas/bootcamps.ts`) e a API: `/v1/bootcamps/eventos.json` e `/v1/bootcamps/eventos/{slug}.json` seguem com o evento inteiro;
  - a OpenAPI.
- **Consequência:**
  - o slug do evento vira nome de arquivo e precisa casar com `^[a-z0-9-]+$` (o gerador falha se não casar);
  - um evento que sai da API tem o arquivo de conteúdo apagado pela cópia, como os artigos do blog;
  - no bootcamps, o detalhe sem API espera um pedaço a mais. A home e os filtros usam só o tipo de card.

## ADR 16: E-mail nunca na URL das rotas de administração (31/12/2026)

- **Contexto:** os registros de chamada da Cloudflare (Workers Logs) guardam a URL por até 7 dias e não escondem o parâmetro `email`. O `GET /v1/mensagens?email=` e a forma antiga dos `DELETE` deixavam ali o e-mail de quem escreveu, inclusive num pedido de exclusão.
- **Decisão:** a consulta por e-mail passa a ser `POST /v1/acessos/mensagens/consulta`, com os filtros no corpo, que não entra nos registros. O caminho fica sob `/v1/acessos/`, prefixo que `run_worker_first` já manda ao Worker: medido num Worker local em 31/12, um caminho sob `/v1/mensagens/` caía nos arquivos estáticos e dava 404. Toda rota de administração responde 400 se a URL tiver um campo de e-mail ou um valor com `@`, sem repetir o valor. Saem o `?email=` dos `DELETE` e o cabeçalho `Deprecation`. Nenhum site nem script do repositório usava a forma antiga.
- **Consequência:** um comando antigo guardado pelo autor para de funcionar e diz o motivo; a URL dessa tentativa ainda fica nos registros até vencer. Vale a partir do próximo deploy.
