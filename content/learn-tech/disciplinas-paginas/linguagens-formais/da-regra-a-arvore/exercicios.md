# Da regra à árvore: uma calculadora que entende a ordem: exercícios resolvidos

A gramática e a calculadora são as do resumo. O texto da conta fica entre crases, como no programa.

## Árvores

### 1. Quantas árvores
**Enunciado.** Quantas árvores tem `n+n+n` na gramática ambígua? Isso muda o resultado da conta?

**Resolução.** Duas: juntar primeiro os da esquerda ou os da direita. Para a soma, o resultado é o mesmo. Se o sinal fosse o da subtração, não: `8-3-2` daria 3 ou 7.

### 2. Dez menos dois vezes três
**Enunciado.** Escreva em forma de lista a árvore de `10-2*3`. Quanto dá a conta?

**Resolução.** Fica `["-", 10, ["*", 2, 3]]`. A conta é 10 − 6, e dá **4**.

## Mudar a gramática

### 3. A potência
**Enunciado.** Em JavaScript, `2**3**2` é 512, e não 64. O que muda na regra da gramática?

**Resolução.** Ela junta pela **direita**: `P → F ** P | F`. A função lê o fator e, se houver `**`, chama a si mesma. Assim ela para, porque já leu algo antes. Confira a [tabela da linguagem](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence).

### 4. Parou no meio
**Enunciado.** O que a calculadora responde para `(2+`, com o parêntese aberto e a soma pela metade?

**Resolução.** Esperava um número ou "(", e o texto acabou. Ela ainda não reclama do parêntese: falta algo antes.

## Armadilhas

### 5. O "senão" de quem
**Enunciado.** Em `se A então se B então X senão Y`, de qual dos dois "se" é o "senão"?

**Resolução.** Há duas árvores: o "senão" pode ser do primeiro ou do segundo "se". As linguagens com chaves herdadas do C ligam ao mais próximo. Use sempre as chaves, e a dúvida some.

### 6. A função que se chama
**Enunciado.** Por que uma função `E` que começa chamando `E()` trava o programa?

**Resolução.** Ela se chama sem ter lido nada, e está no mesmo lugar de antes. A pilha de chamadas enche, e o programa para com erro.

## Aumentar a calculadora

### 7. Resto da divisão
**Enunciado.** Acrescente à calculadora o resto da divisão, com o sinal `%`. Em que lugares mexer?

**Resolução.** No `termo`, ao lado de `*` e `/`, porque tem a mesma força. E em mais dois lugares: a lista de sinais e a tabela de contas. Esquecer o primeiro dá "não conheço".

### 8. Lista com vírgulas
**Enunciado.** Escreva a gramática de uma lista como `1,2,3`, sem vírgula sobrando no fim.

**Resolução.** `L → n | n , L`. Depois da vírgula é obrigatório vir uma lista. `1,2,` fica errado.
