# O cliente do meio: usos práticos

A fonte foi lida em 26/12/2026.

## 1. O site está rápido, na média
O livro do Google sobre manter sistemas no ar mostra um caso: um pedido típico leva uns 50 milésimos de segundo, e 5% dos pedidos levam 20 vezes mais. Um alarme que olhasse só a média não acusaria nada, mesmo com esses pedidos lentos mudando muito ao longo do dia.

A equipe prefere olhar cortes da lista em ordem. A mediana mostra o caso comum. O corte de 99% mostra quase o pior.

**O que fazer:** no painel de tempo de resposta, ponha a mediana e o corte de 99% lado a lado.

**Fonte:** [Google, Site Reliability Engineering, capítulo 4](https://sre.google/sre-book/service-level-objectives/)
## 2. O salário médio da empresa
**Exemplo nosso:** numa empresa, nove pessoas ganham 3 mil reais, e o dono tira 43 mil. A média é 7 mil, e ninguém ali ganha 7 mil. A mediana é 3 mil.

Os dois números estão certos. A média serve para calcular a folha de pagamento: 10 × 7 mil. A mediana serve para dizer quanto ganha quem trabalha ali.

**O que fazer:** quando lerem uma média para você, pergunte qual é a mediana. Se as duas forem distantes, há alguém puxando.
## 3. Prometer um prazo
**Exemplo nosso:** a oficina levou, nos últimos consertos, de 2 a 4 dias quase sempre, e 20 dias numa vez em que faltou peça. A média é 5 dias. Se a oficina promete 5, o cliente comum se programa para esperar mais do que precisa, e o azarado reclama do mesmo jeito.

**O que fazer:** diga o prazo comum e o ruim: "em geral, 3 dias; quando falta peça, até 20". A pessoa se organiza com os dois.
