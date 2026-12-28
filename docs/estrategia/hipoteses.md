# Hipóteses do MVP (learntech-content#23)

**Estado: proposta do Claude (20/11/2026), a decidir pelo autor.** Decisão LIDER D18: escrever o rascunho para o autor decidir rápido. A aposta é de negócio, então quem decide é o autor. O Claude só copia para os `docs/MVP.md` depois do ok dele.

Formato pedido na #23: **"Acreditamos que X fará Y; saberemos quando Z."** A métrica tem que ser coletável no plano gratuito (P-04). As fontes de cada métrica estão em [`marketing.md`](marketing.md), seção 4, e a ferramenta de visitas em [`medicao.md`](medicao.md).

## Como as metas foram propostas

Ainda não há medição de visitas, então não existe linha de base. Por isso a proposta tem dois passos:

1. **Linha de base:** as 4 semanas seguintes à ligação da medição (#24) dão o número de partida de cada site.
2. **Meta:** um múltiplo da linha de base, medido nas 8 semanas seguintes, com publicação regular de conteúdo do hd ([`marketing.md`](marketing.md), calendário).

O autor pode trocar o múltiplo por um número absoluto quando tiver a linha de base.

## Ecossistema (a API herda esta)

> Acreditamos que **publicar o acervo do autor com método de ensino e com a história dele** fará **pessoas que estão entrando ou crescendo em tecnologia voltarem e se identificarem**. Saberemos quando **as identificações por mês dobrarem em relação à linha de base, nas 8 semanas com publicação semanal**.

Métrica: identificações por mês (D1, já coletada). Não depende da #24.

## learn-tech

> Acreditamos que **programas com projeto, quiz e o caso real do autor** farão **quem começa um programa ir além do primeiro módulo**. Saberemos quando **pelo menos 1 em cada 4 visitas a um programa abrir uma segunda página do mesmo programa ou da mesma trilha**.

Métrica: visitas por página e páginas por visita (#24).

## bootcamps

> Acreditamos que **o relato do autor sobre eventos que ele foi e quer ir** fará **quem lê descobrir um evento novo e seguir para o conteúdo do mesmo tema**. Saberemos quando **pelo menos 1 em cada 10 visitas a um evento clicar em "Veja também no ecossistema" ou no link oficial do evento**.

Métrica: cliques em links de saída (#24, se a ferramenta contar eventos; senão, visitas às páginas de destino vindas do bootcamps).

## career

> Acreditamos que **empresas que o autor admira, com vagas e modelos de currículo para conversar** farão **pessoas puxarem conversa com o autor**. Saberemos quando **acontecerem pelo menos 2 conversas por mês que citem uma empresa, vaga ou currículo do career**.

Métrica: contagem manual do autor (conversas iniciadas), até existir um formulário de contato.

## tools

> Acreditamos que **as ferramentas que o autor usa de verdade, com o uso descrito** farão **quem monta o ambiente de estudo voltar ao tools para escolher a próxima ferramenta**. Saberemos quando **as visitas de retorno passarem de 20% das visitas do mês**.

Métrica: visitas de retorno (#24; a ferramenta escolhida precisa distinguir retorno sem cookie, ou a métrica muda para buscas por visita, tools#57).

**Revisão de 27/12/2026, proposta:** nem o GoatCounter nem o Cloudflare medem retorno de um mês para o outro ([`medicao.md`](medicao.md)). Se o autor escolher um dos dois, a frase passa a ser:

> Acreditamos que **as ferramentas que o autor usa de verdade, com o uso descrito** farão **quem monta o ambiente de estudo procurar no tools a próxima ferramenta**. Saberemos quando **pelo menos 1 em cada 5 visitas do mês fizer uma busca**.

Métrica: visitas com ao menos uma busca, sobre o total de visitas. A busca vira um evento com nome fixo, sem o texto digitado. O número 1 em 5 repete os 20% da frase original, sem linha de base; o autor pode trocar. Ela mede interesse, e não retorno.

## O que o autor decide

- [ ] Aceitar, trocar ou reescrever cada uma das 5 frases.
- [ ] Aceitar o modelo de linha de base mais múltiplo, ou dar números absolutos.
- [ ] Depois do ok, o Claude copia as frases para o critério 2 de cada `docs/MVP.md`, e a #23 fecha.
