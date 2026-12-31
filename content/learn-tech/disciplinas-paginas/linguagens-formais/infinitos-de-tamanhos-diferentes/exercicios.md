# Infinitos de tamanhos diferentes: exercícios resolvidos

As filas e as funções são as do resumo. O primeiro lugar da fila é o 0.

## Relações

### 1. O mesmo mês
**Enunciado.** "Faz aniversário no mesmo mês que" é uma equivalência? Quantos grupos ela forma?

**Resolução.** É uma equivalência. Forma no máximo **12** grupos, um por mês.

### 2. Diferença de um
**Enunciado.** Nos números de 1 a 5, "a diferença é no máximo 1". Quais propriedades essa relação tem?

**Resolução.** Reflexiva e simétrica. Transitiva, não: 1 com 2, 2 com 3, e 1 sem 3. É o caso dos "parecidos".

### 3. O círculo
**Enunciado.** Com a → b, b → c e c → a, quantos pares tem o fecho transitivo?

**Resolução.** São **9** pares: todos com todos, e cada um consigo. Numa lista de dependências, um círculo desses é defeito.

## Lugares na fila

### 4. O par (3, 2)
**Enunciado.** Em que lugar da fila dos pares está o par (3, 2)?

**Resolução.** Antes da soma 5 há 1 + 2 + 3 + 4 + 5 = 15 pares, e ele é o terceiro da diagonal. `lugarDoPar(3, 2)` dá 17.

### 5. O décimo texto
**Enunciado.** Qual texto feito de `a` e `b` está no lugar 10 da fila?

**Resolução.** É "abb": `textoNoLugar(10, 'ab')`. Antes dele há 1 + 2 + 4 = 7 textos de até duas letras.

## A diagonal

### 6. Uma fila de três
**Enunciado.** Uma fila de sequências tem 110, 011 e 000. Que sequência a diagonal deixa de fora?

**Resolução.** A diagonal é 110. Com tudo trocado, a sequência de fora é **001**.

### 7. A sequência no começo
**Enunciado.** "É só pôr a sequência nova no começo da fila." Isso resolve o problema?

**Resolução.** Não. Faça a diagonal da fila nova, e outra fica fora. O argumento vale para **qualquer** fila.

## Frações

### 8. As frações
**Enunciado.** As frações cabem numa fila, mesmo havendo sempre outra entre duas delas?

**Resolução.** Sim. Uma fração positiva é um par de naturais, e os pares cabem. Pule as de denominador 0 e as repetidas, como 2/4. Para as negativas, intercale, como nos inteiros. Entre duas frações há sempre outra, e mesmo assim elas têm o tamanho dos naturais.
