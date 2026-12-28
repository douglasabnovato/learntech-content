# Entrar e sair pelas duas pontas: exercícios resolvidos

O `deque` é uma caixa barata nas duas pontas. Nos exemplos, a frente é a esquerda.

## O que sai?

### 1. Um, dois, três
**Enunciado.** Num `deque` vazio entraram 1, 2 e 3, com `append`. O que sai, na ordem, com `pop`, `popleft` e `pop`?

**Resolução.** O `pop` tira de trás, e o `popleft`, da frente.

**Resposta:** **primeiro o 3, depois o 1, e por fim o 2**.

### 2. Cheio
**Enunciado.** `d = deque([1, 2, 3], maxlen=3)`. Como fica depois de `d.append(4)`? E, em seguida, de `d.appendleft(0)`?

**Resolução.** Com a caixa cheia, quem entra por uma ponta empurra para fora o da outra.

**Resposta:** **`[2, 3, 4]`, e depois `[0, 2, 3]`**.

### 3. Rodízio
**Enunciado.** O que faz `rotate(1)` em `deque(['a', 'b', 'c'])`, e para que serve?

**Resolução.** O último vem para a frente.

**Resposta:** **fica `['c', 'a', 'b']`**. Para mandar o da frente para o fim, como na vez de lavar a louça, use `rotate(-1)`.

## A janela das três horas

### 4. Por que a posição?
**Enunciado.** No programa do maior movimento, o `deque` guarda a posição de cada hora, e não o valor. Por quê?

**Resolução.** É preciso saber quando cada um sai da janela.

**Resposta:** **porque só o valor 5 não diz de que hora ele é**. A posição diz as duas coisas: a hora e, indo à lista, o valor.

### 5. Só cai
**Enunciado.** O movimento foi 9, 8, 7, 6, com janela de 3 horas. Alguém perde a chance e sai por trás?

**Resolução.** Cada novo é menor que o anterior. Quando o 9 vencer, o 8 será o maior.

**Resposta:** **não: todos ainda podem ser o maior um dia**. Eles saem só pela frente, quando o prazo acaba.

### 6. Só sobe
**Enunciado.** Agora o movimento foi 1, 2, 3, 4, com a mesma janela. Quantos ficam no `deque` depois de cada hora?

**Resolução.** Cada novo é maior que todos os que esperavam.

**Resposta:** **um só: o que acabou de chegar**. Os menores saem por trás.

## Escolher

### 7. A pilha do editor
**Enunciado.** Um programa usa uma lista como pilha, com `append` e `pop()`. Precisa virar `deque`?

**Resolução.** As duas operações mexem só no fim da lista.

**Resposta:** **não: o fim da lista já é barato**.

### 8. Pular para o meio
**Enunciado.** O programa atende pela frente, mas também mostra, o tempo todo, a pessoa da posição 500. O `deque` resolve bem?

**Resolução.** No `deque`, chegar ao meio pede andar até lá.

**Resposta:** **resolve a frente, e não o meio**. Se as duas perguntas são frequentes, meça as duas caixas antes de escolher.

### 9. Faltou luz
**Enunciado.** A fila de pedidos de uma loja precisa continuar existindo depois de uma queda de energia. O `deque` serve?

**Resolução.** Ele vive na memória do programa.

**Resposta:** **não: some junto com o programa**. A fila deve morar num banco de dados, num arquivo ou num serviço de filas.
