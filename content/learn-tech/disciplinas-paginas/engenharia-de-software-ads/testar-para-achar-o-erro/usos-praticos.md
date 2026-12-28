# Testar para achar o erro: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Antes de consertar, repita o erro em pequeno
Martin Fowler aconselha: quando um teste grande, que passa pela tela, acha um defeito, repita esse defeito num teste pequeno antes de consertar. O teste pequeno garante que ele não volta.

**O que fazer:** no próximo defeito, escreva primeiro o teste que falha. Só então conserte, e veja o mesmo teste passar.

**Fonte:** [Martin Fowler, a pirâmide de testes](https://martinfowler.com/bliki/TestPyramid.html)
## 2. Resposta em menos de dez minutos
O DORA recomenda que quem programa receba a resposta dos testes automáticos em menos de dez minutos, no próprio computador e no servidor que monta o programa. E que pessoas também explorem o sistema à mão, durante todo o trabalho.

**O que fazer:** meça quanto os seus testes demoram. Se passar de dez minutos, procure o mais lento e veja se ele cabe num teste menor.

**Fonte:** [DORA, automação de testes](https://dora.dev/capabilities/test-automation/)
## 3. A promoção até sexta
**Exemplo nosso:** a loja anunciou desconto “até sexta”. O sistema parou de dar o desconto à meia-noite de quinta para sexta. Na sexta de manhã, a fila reclamou, e com razão.

**O que fazer:** em toda regra com “até”, “a partir de” ou “no máximo”, teste o último valor que vale e o primeiro que não vale.
