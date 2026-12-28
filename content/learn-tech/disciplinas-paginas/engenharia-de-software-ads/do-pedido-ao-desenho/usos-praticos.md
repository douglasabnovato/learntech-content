# Do pedido ao desenho: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A decisão trocada continua na pasta
Michael Nygard sugere guardar as decisões importantes em arquivos curtos e numerados, junto do código. Quando uma delas muda, a antiga não é apagada: ganha a marca de substituída. Continua útil saber o que se decidiu antes.

**O que fazer:** escreva hoje uma decisão que você teria de explicar a quem chegar amanhã: o contexto, a escolha e o que se perde com ela.

**Fonte:** [Michael Nygard, documentar decisões](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions)
## 2. O protótipo não vai para o ar
O manual do governo britânico diz que o código de um protótipo não precisa ser seguro nem aguentar muita gente. Por isso mesmo, não deve ser copiado para o serviço de verdade. Ele também pede senha no protótipo publicado, para ninguém confundir com o serviço real.

**O que fazer:** escreva “protótipo” no alto da tela e na pasta do código. Se ele agradar, liste o que falta antes de prometer data.

**Fonte:** [Governo britânico, fazer protótipos](https://www.gov.uk/service-manual/design/making-prototypes)
## 3. A regra repetida em três telas
**Exemplo nosso:** uma escola mudou a nota mínima de 6 para 7. O número estava na tela do professor, no boletim e no relatório da direção. Mudaram dois lugares. O mesmo aluno apareceu aprovado numa folha e reprovado na outra.

**O que fazer:** procure um número de regra no seu programa. Se ele aparece em dois lugares, faça os dois perguntarem ao mesmo ponto.
