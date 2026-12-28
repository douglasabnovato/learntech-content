# Caixa dentro de caixa: exercícios resolvidos

A doação tem quatro caixas: a Grande guarda a Azul e a Verde, e a Azul guarda a Pequena. Antes de resolver, ache o caso que se responde na hora.

## O caso base

### 1. Contar as caixas
**Enunciado.** Escreva uma função que conte quantas caixas há na doação, contando a de fora. Cada caixa tem a lista `caixas`, com as de dentro.

**Resolução.** Uma caixa vale 1, mais o que cada caixa de dentro responder: `const quantas = (c) => 1 + c.caixas.reduce((t, d) => t + quantas(d), 0);` Sem caixa dentro, responde 1 na hora.

**Resposta:** na doação do capítulo, a função dá **4 caixas**.

### 2. O que falta aqui
**Enunciado.** O que falta na função `const f = (n) => n + f(n - 1)` para ela terminar?

**Resolução.** Ela sempre chama a si mesma, com um número menor, e nunca responde na hora. O n passa do zero e continua descendo.

**Resposta:** falta o **caso base**. Sem ele, a pilha enche e o programa para com erro.

### 3. O zero que ficou para trás
**Enunciado.** A função `const g = (n) => (n === 0 ? 0 : g(n - 2))` termina para todo n inteiro positivo?

**Resolução.** Com n = 4, passa por 2 e chega a 0. Com n = 5, passa por 3, 1 e −1: pulou o zero e continua descendo, até a pilha encher.

**Resposta:** **não**: falha com os ímpares. Troque a pergunta por `n <= 0`.

### 4. Na ida ou na volta
**Enunciado.** A função `peso` abre uma caixa, soma as latas dela e chama as de dentro. O total se fecha na ida ou na volta?

**Resolução.** Na ida, cada caixa só conhece as próprias latas. O que falta chega quando as de dentro respondem.

**Resposta:** na **volta**, de dentro para fora.

### 5. O fatorial errado
**Enunciado.** Um colega fez o fatorial com laço, escrevendo `total = total * n` a cada uma das n voltas, com o total começando em 1. O que sai para n = 4?

**Resolução.** O n não muda durante o laço: são 4 × 4 × 4 × 4. O certo seria multiplicar pelo contador, que vale 1, 2, 3 e 4.

**Resposta:** sai **256, e não 24**, que é o fatorial de 4.

## Pilha e torre

### 6. A torre de cinco
**Enunciado.** A torre de Hanói com n caixas pede 2ⁿ − 1 movimentos. Quantos são com 5 caixas? Confira pela torre de 4.

**Resolução.** 2⁵ − 1 = 32 − 1. Pela torre menor: leva as 4 de cima, move a maior e leva as 4 de novo, ou seja, 15 + 1 + 15.

**Resposta:** são **31 movimentos**, pelos dois caminhos.

### 7. A torre de vinte
**Enunciado.** A um movimento por segundo, sem parar, quanto tempo leva a torre de 20 caixas?

**Resolução.** São 2²⁰ − 1 = 1.048.575 movimentos. Um dia tem 86.400 segundos, e 1.048.575 ÷ 86.400 é cerca de 12,1.

**Resposta:** pouco mais de **12 dias**, sem descanso.

### 8. Quatro caixas, outra pilha
**Enunciado.** Na doação, há 4 caixas, e a pilha chegou a 3. Dá para arrumar 4 caixas de modo que a pilha chegue a 4? E a só 2?

**Resolução.** A pilha mede a profundidade, e não a quantidade. Uma dentro da outra, em fila, as quatro esperam juntas. Com três soltas dentro da primeira, nunca há mais de duas abertas.

**Resposta:** sim, **os dois casos existem**: depende de como elas se encaixam.

### 9. Recursão ou laço
**Enunciado.** Para somar uma lista comprida de números, você usaria recursão ou laço? Por quê?

**Resolução.** A lista tem um caminho só, do começo ao fim, e cada chamada ocuparia um lugar na pilha, que tem limite. A recursão ajuda quando o dado tem partes dentro de partes.

**Resposta:** **laço**. Guarde a recursão para caixas, pastas e árvores.
