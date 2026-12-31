# Privacidade do registro de acesso e das mensagens

## O que é coletado

| Dado                    | Por quê                                                         |
| ----------------------- | --------------------------------------------------------------- |
| Nome completo e e-mail  | Saber quem usa o LearnTECH e poder falar com quem pediu contato |
| Site (projeto) e página | Saber qual conteúdo é usado                                     |
| Data e hora (UTC)       | Contar acessos por período                                      |

No banco de dados não guardamos senha, IP, localização nem dados de navegador, e não há cookies de rastreamento. O que as outras empresas recebem ao carregar a página está em [Serviços de outras empresas](#serviços-de-outras-empresas). O nome e o e-mail ficam também no próprio navegador (`localStorage`), para não perguntar de novo.

## Mensagens do formulário "Fala aê"

| Dado                                             | Por quê                               |
| ------------------------------------------------ | ------------------------------------- |
| Nome completo e e-mail                           | Responder à pessoa                    |
| Motivo e texto da mensagem (até 4000 caracteres) | Entender e atender o pedido           |
| Site (projeto) e página de onde veio             | Saber em que contexto surgiu a dúvida |
| Data e hora (UTC)                                | Ordenar e responder no prazo          |

Ficam na tabela `mensagens` do D1, acessível só com o `ADMIN_TOKEN`. A única finalidade é responder ao contato, como diz a página de privacidade do learn-tech. Não guardamos IP nem dados de navegador no banco: o IP só serve, na hora, para o limite de envios repetidos. O Turnstile não está ligado em nenhum dos quatro sites; se for ativado, o IP e o token vão à Cloudflare na hora, o token não é guardado, e a página de privacidade precisa citá-lo antes.

## Base legal e finalidade (LGPD)

A finalidade é informada no formulário: "essa identificação nos ajuda a aperfeiçoar o conteúdo". Os dados ficam no D1, hospedado na Cloudflare; não são vendidos, não vão para os outros serviços e não são usados para propaganda.

## Retenção e exclusão

- Acessos e mensagens são apagados automaticamente após 365 dias (`RETENCAO_DIAS`, o mesmo cron diário apaga as duas tabelas).
- Quem pedir a exclusão tem todos os acessos **e todas as mensagens** do e-mail apagados com `DELETE /v1/acessos`, com o e-mail no corpo JSON (ver [DEPLOY.md](DEPLOY.md)). `DELETE /v1/mensagens` apaga só as mensagens. O e-mail vai no corpo para não ficar na URL nem nos registros da Cloudflare; com o e-mail na URL, a API recusa a chamada. O que foi apagado ainda pode ser restaurado pelo histórico do D1 (Time Travel, sempre ligado) por 7 dias no plano gratuito e 30 no pago; depois disso, não existe mais.
- O pedido chega pelo próprio "Fala aê", com o motivo `privacidade`. Depois de atender, apague o e-mail com o comando acima; a mensagem do pedido sai junto.
- A própria pessoa pode apagar o que está no navegador executando `LearnTECH.esquecer()` no console, ou limpando os dados do site.

## Serviços de outras empresas

Medido em 31/12/2026 nas páginas publicadas (77 do learn-tech, 28 do bootcamps, 96 do career e 56 do tools), só com leitura. Todo serviço recebe o IP de quem abre a página. Ao incluir ou tirar um serviço, atualize esta tabela e a seção 8 da página de privacidade.

| Serviço                  | Sites                            | Para quê                                       | Fonte lida                                                                                                                 |
| ------------------------ | -------------------------------- | ---------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Vercel (hospedagem)      | learn-tech, bootcamps            | Entregar as páginas                            | medição                                                                                                                    |
| GitHub Pages             | career, tools                    | Entregar as páginas                            | medição                                                                                                                    |
| Cloudflare (Workers, D1) | os quatro                        | API, imagens e banco de dados                  | `wrangler.jsonc`                                                                                                           |
| Google Fonts             | career, tools                    | Letras                                         | [Google Fonts, Privacy](https://fonts.google.com/faq#privacy)                                                              |
| Vercel Speed Insights    | bootcamps                        | Velocidade das páginas                         | [Speed Insights, Privacy](https://vercel.com/docs/speed-insights/privacy-policy)                                           |
| YouTube                  | os quatro, nas páginas com vídeo | Capa e vídeo                                   | [Ajuda do YouTube](https://support.google.com/youtube/answer/171780)                                                       |
| Google (ícones de sites) | career, tools                    | Ícone de empresas e ferramentas                | medição                                                                                                                    |
| unpkg                    | career                           | Ícones da interface                            | medição                                                                                                                    |
| Pixabay                  | learn-tech, bootcamps            | Fotos; grava o cookie `__cf_bm`                | [Cookies da Cloudflare](https://developers.cloudflare.com/fundamentals/reference/policies-compliances/cloudflare-cookies/) |
| Luma                     | bootcamps                        | Imagens de um evento; grava o cookie `__cf_bm` | a mesma                                                                                                                    |

As páginas da Vercel e do YouTube não dizem se o serviço grava cookies. Na medição, ao carregar a página, nenhum dos dois gravou. O player do YouTube guardou dados no armazenamento local dele (`ytidb::LAST_RESULT_ENTRY_KEY` e `yt-icons-last-purged`). Depois do play, não foi medido.

**Registros da API:** com `observability` ligado no `wrangler.jsonc`, a Cloudflare guarda por até 7 dias o endereço e os cabeçalhos de cada chamada às rotas de `run_worker_first` (identificação, formulário e saúde). Os cabeçalhos podem ter o IP (`cf-connecting-ip`) e o navegador; o corpo, com nome, e-mail e mensagem, não entra. Fonte: [Workers Logs](https://developers.cloudflare.com/workers/observability/logs/workers-logs/). Desligar só esses registros (`"logs": { "enabled": true, "invocation_logs": false }`) mantém os avisos de erro sem IP; é mudança de configuração e espera o ok do autor. Se for feita, tire a frase da seção 8.

## Pendência

Falta definir o **e-mail de contato para pedidos de privacidade**. Ele entra na página de privacidade do learn-tech (`content/learn-tech/paginas/privacidade.json` e `src/constants/privacyData.js`).
