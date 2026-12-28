# A etiqueta e o valor: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Dinheiro que não fecha
O Python traz o módulo `decimal`, para contas em base dez. A documentação lembra que, na base dois, 1,1 + 2,2 aparece como 3,3000000000000003, e que somar três vezes 0,1 e tirar 0,3 não dá zero.

**O que fazer:** em sistema de caixa, guarde centavos em números inteiros ou use `Decimal`, criado a partir de texto. Nunca compare dinheiro guardado em `float` com `==`.

**Fonte:** [Python, módulo decimal (em inglês)](https://docs.python.org/3/library/decimal.html)
## 2. A pergunta que todo mundo faz
As perguntas frequentes do Python respondem por que mudar a lista `y` também mudou a lista `x`. A resposta tem duas partes: os nomes só apontam para objetos, e listas podem mudar.

**O que fazer:** antes de escrever `y = x` com uma lista, diga em voz alta: “quero a mesma ou quero outra?”. Se quer outra, escreva `x.copy()`.

**Fonte:** [Python, perguntas frequentes de programação (em inglês)](https://docs.python.org/3/faq/programming.html)
## 3. A escala que mudou sozinha
Uma escola copia a escala de fevereiro para fazer a de março. Quem edita março descobre que fevereiro também mudou: cada dia era uma lista, e as duas escalas apontavam para as mesmas.

**O que fazer:** quando há lista dentro de lista, use `copy.deepcopy`, do módulo `copy`. Depois mude um item da cópia e confira a original.

**Exemplo nosso, inventado:** a escola e a escala.
