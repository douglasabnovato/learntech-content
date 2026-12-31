# Nove armários, três de verdade: exercícios resolvidos

A lista guarda o caminho até a coisa. Dois caminhos podem levar ao mesmo lugar.

## Quantas existem?

### 1. Quatro vezes cinco
**Enunciado.** Alguém criou uma parede com `[['livre'] * 4] * 5`. Quantos armários de verdade existem nela?

**Resolução.** O `* 5` de fora repete o caminho para a mesma fileira.

**Resposta:** **4 armários de verdade**, embora a tela mostre 20.

### 2. Três listas vazias
**Enunciado.** Depois de `a = [[]] * 3` e `a[0].append(1)`, como fica `a`? E como criar três listas separadas?

**Resolução.** As três são a mesma lista, e o `append` mexe nela.

**Resposta:** **`[[1], [1], [1]]`**. Para separar: `[[] for _ in range(3)]`.

### 3. Agora com igual
**Enunciado.** Depois de `a = [[]] * 3` e `a[0] = [1]`, como fica `a`?

**Resolução.** O igual troca o caminho do primeiro lugar. Ninguém mexeu na lista antiga.

**Resposta:** **`[[1], [], []]`**: só o primeiro lugar passou a levar a outra lista.

## Fazer a conta da casa

### 4. A última casa
**Enunciado.** Uma parede tem 4 fileiras de 6 armários. Como se escreve o último, em `parede[fileira][coluna]`?

**Resolução.** As contagens começam em zero: as fileiras vão de 0 a 3, e as colunas, de 0 a 5.

**Resposta:** **`parede[3][5]`**, e não `parede[4][6]`, que daria erro.

### 5. Numa lista só
**Enunciado.** Essa parede de 4 por 6 vai ficar numa lista só, de 24 lugares. Em que lugar fica a casa `[f][c]`? E a última?

**Resolução.** Cada fileira completa ocupa 6 lugares.

**Resposta:** **em `f * 6 + c`**. A última: 3 × 6 + 5 = 23.

### 6. O caminho de volta
**Enunciado.** Na mesma lista de 24, com tudo contado a partir de zero, em que fileira e coluna está o lugar 15?

**Resolução.** Divida por 6: dá 2, e sobram 3. O `divmod(15, 6)` faz as duas contas.

**Resposta:** **fileira 2, coluna 3**. Confira pela volta: 2 × 6 + 3 = 15.

## Decidir

### 7. Doze em dez mil
**Enunciado.** São 10 mil armários, e só 12 estão ocupados. Vale criar uma tabela com os 10 mil?

**Resolução.** Quase tudo seria “livre”.

**Resposta:** **não: um dicionário só com os ocupados basta**, como `{(f, c): 'mala'}`. Quem não está nele está livre.

### 8. Quem mexeu?
**Enunciado.** Uma função recebe a tabela e muda casas dela. Quem chamou não esperava. O que combinar?

**Resolução.** A função recebeu o caminho para a mesma tabela.

**Resposta:** **ou o nome avisa, como `ocupar`, ou a função copia antes de mexer**. As duas servem; o silêncio, não.

### 9. A foto que mudou
**Enunciado.** Para comparar antes e depois, alguém guardou `antes = parede[:]`. No fim, as duas estavam iguais. Por quê?

**Resolução.** A cópia rasa copia os caminhos, e não as fileiras.

**Resposta:** **as fileiras são as mesmas nas duas**. Use `copy.deepcopy(parede)`.
