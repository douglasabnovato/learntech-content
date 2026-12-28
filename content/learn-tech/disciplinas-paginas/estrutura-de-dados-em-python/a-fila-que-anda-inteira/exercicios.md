# A fila que anda inteira: exercícios resolvidos

A lista do Python é uma fileira de lugares colados. Conte quem precisa andar.

## Contar os passos

### 1. Lugar 500
**Enunciado.** Numa lista de mil itens, por que `fila[500]` não demora mais que `fila[0]`?

**Resolução.** Os lugares são colados e têm o mesmo tamanho. O endereço sai de uma conta.

**Resposta:** **porque o Python vai direto**, sem passar pelos 500 da frente.

### 2. Dez pessoas
**Enunciado.** Uma fila de 10 pessoas é atendida com `pop(0)` até acabar. Quantos passos os outros dão, somando tudo?

**Resolução.** Quando sai o primeiro, 9 andam. Depois, 8, e assim por diante.

**Resposta:** 9 + 8 + … + 1 + 0 = **45 passos**.

### 3. O penúltimo
**Enunciado.** Tirar o penúltimo item de uma lista de mil é caro?

**Resolução.** O custo é a quantidade de itens depois do que saiu.

**Resposta:** **não: só um item anda**. Caro é o começo.

## Trocar a conta

### 4. Lista mais lista
**Enunciado.** Um programa faz `lista = lista + [x]` mil vezes, começando vazia. Quantas cópias são feitas, e o que usar no lugar?

**Resolução.** Cada `+` cria uma lista nova e copia a anterior: 0 + 1 + … + 999.

**Resposta:** **499.500 cópias**. Use `lista.append(x)`, que aumenta a mesma lista. `lista += [x]` também serve.

### 5. O mais novo em cima
**Enunciado.** Você quer a lista do mais novo para o mais velho, e usa `insert(0, x)` a cada item. Qual é o jeito barato?

**Resolução.** Pôr no fim é barato. Virar a lista custa uma passada só.

**Resposta:** **`append` em todos e `lista.reverse()` uma vez, no fim**.

### 6. Outro nome, mesmo preço
**Enunciado.** Alguém trocou `lista.pop(0)` por `del lista[0]` para ficar mais rápido. Ficou?

**Resolução.** Os dois tiram o primeiro.

**Resposta:** **não: todos os de trás andam do mesmo jeito**. O que muda é que `pop` devolve o item.

## Decidir

### 7. E pelo fim?
**Enunciado.** Se a fila de 10 for atendida com `pop()`, ninguém anda. Por que não usar sempre assim?

**Resolução.** O `pop()` tira o último que chegou.

**Resposta:** **porque deixa de ser uma fila justa**: quem chegou primeiro espera até o fim. Isso é uma pilha.

### 8. Vinte itens
**Enunciado.** A lista tem 20 itens e sempre terá. Vale trocar o `pop(0)` por outra caixa, por causa do tempo?

**Resolução.** São no máximo 19 passos.

**Resposta:** **pelo tempo, não**. Pela clareza, talvez: um `deque` conta a quem lê que ali há uma fila.

### 9. A lista dobrou
**Enunciado.** Você dobrou os dados de teste, e os passos quadruplicaram. O que procurar no programa?

**Resolução.** Quadruplicar ao dobrar é sinal de uma volta dentro da outra.

**Resposta:** **uma operação que cresce com o tamanho, dentro de uma repetição**. Comece por `pop(0)`, `insert(0, …)` e `x in lista`.
