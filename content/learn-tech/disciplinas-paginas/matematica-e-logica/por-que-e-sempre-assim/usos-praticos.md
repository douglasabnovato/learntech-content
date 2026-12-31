# Por que é sempre assim?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O programa provado que tinha um erro
Em 2 de junho de 2006, Joshua Bloch contou que a busca binária de um livro conhecido, provada e testada, tinha um erro. A soma das duas pontas passava do maior número que cabia naquele tipo. O problema podia aparecer em listas de cerca de um bilhão de itens. A versão que ele mesmo escreveu para o Java tinha o mesmo defeito.

**O que fazer:** ao lado de cada prova ou teste, escreva o que ele supõe: tamanho máximo, tipo do número, ordem da lista. Teste perto desses limites.

**Fonte:** [Joshua Bloch, no blog do Google Research (em inglês)](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/)
## 2. Duas frases contra Euler
Euler supôs que eram precisas ao menos cinco quintas potências para somar outra. Em 1966, uma busca por computador achou quatro: 27⁵ + 84⁵ + 110⁵ + 133⁵ = 144⁵. O artigo tinha só duas frases.

**O que fazer:** se um “sempre” parece óbvio, ponha o computador para procurar uma exceção antes de construir em cima dele.

**Fonte:** [Wikipédia, conjectura de Euler (em inglês)](https://en.wikipedia.org/wiki/Euler%27s_sum_of_powers_conjecture)
## 3. A regra de frete que falhava no zero
**Exemplo nosso, inventado:** uma loja testou o frete com pedidos de R$ 20, R$ 80 e R$ 300. Um pedido só com brinde, de R$ 0, dividiu por zero e travou o caixa.

**O que fazer:** teste a regra com 0, 1, vazio, negativo e um valor enorme antes de testar os casos comuns.
