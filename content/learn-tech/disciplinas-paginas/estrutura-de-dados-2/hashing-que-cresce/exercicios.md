# Hashing que cresce: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Crescer de uma vez

### 1. Quem muda de lugar
**Enunciado.** Uma tabela com listas passa de 7 para 17 posições. Para onde vão 5, 19, 24 e 35? Quem continua na mesma posição?

**Resolução.**

| Chave | Resto por 7 | Resto por 17 |
|---|---|---|
| 5 | 5 | 5 |
| 19 | 5 | 2 |
| 24 | 3 | 7 |
| 35 | 0 | 1 |

**Resposta:** 5, 2, 7 e 1. Só o 5 fica, porque é menor que os dois tamanhos.

### 2. Dobrar ou somar 100
**Enunciado.** Um programa guarda 1.000 chaves e só cresce quando a tabela está cheia. Compare duas regras pelo total de chaves copiadas:
- a) começa com 1 posição e dobra;
- b) começa com 100 posições e soma 100.

**Resolução.**
- **a)** Copia 1, 2, 4… até 512. A soma é 1.023.
- **b)** Copia 100, 200, 300… até 900. A soma é 4.500.

**Resposta:** 1.023 e 4.500. E a diferença aumenta: com mais chaves, a regra b copia cada vez mais por chave, e a regra a continua perto de 1.

## Hashing extensível

### 3. A entrada do diretório
**Enunciado.** As chaves têm 5 bits, e o diretório usa 3. Em que entrada caem o 22 e o 7?

**Resolução.** 22 é 10110, e os 3 primeiros bits são 101, que valem 5. O 7 é 00111, e os 3 primeiros são 001.

**Resposta:** entradas 5 e 1. No código, a conta é `chave >> 2`.

### 4. Inserir
**Enunciado.** As chaves têm 5 bits, e cabem 2 por balde. Insira 6, 25, 13, 30, 9 e 28 numa tabela vazia.

**Resolução.**

| Chave | Em binário | O que acontece |
|---|---|---|
| 6 | 00110 | entra no único balde |
| 25 | 11001 | entra |
| 13 | 01101 | balde cheio: o diretório passa a 1 bit, e o balde se divide |
| 30 | 11110 | entra com o 25 |
| 9 | 01001 | o balde 0 está cheio: o diretório passa a 2 bits, e ele se divide |
| 28 | 11100 | o balde 1 está cheio e se divide, sem dobrar |

Na última linha, o 25 e o 30 começam com 11, e o 28 também. O balde 11 continua cheio. O diretório passa a 3 bits, e ele se divide de novo.

**Resposta:**

| Bits do balde | Chaves |
|---|---|
| 00 | 6 |
| 01 | 13, 9 |
| 10 | nenhuma |
| 110 | 25 |
| 111 | 30, 28 |

### 5. Contar as entradas
**Enunciado.** O diretório tem profundidade global 5. Quantas entradas ele tem? Quantas apontam para um balde com profundidade local 2?

**Resolução.** São 2⁵ = 32 entradas. O balde fixa 2 bits, e os outros 3 podem ser quaisquer: 2³ = 8.

**Resposta:** 32 e 8.

### 6. Chaves parecidas
**Enunciado.** As chaves têm 8 bits, e cabem 2 por balde. Só há três: 0, 1 e 2. De que tamanho fica o diretório? Como evitar isso?

**Resolução.** Em binário, são 00000000, 00000001 e 00000010. As três têm os 6 primeiros bits iguais. Só o sétimo separa o 2 dos outros.

**Resposta:** o diretório usa 7 bits: são 128 entradas e 8 baldes, 6 deles vazios. A saída é passar a chave por uma boa função hash e usar os bits do resultado.

### 7. Achar o amigo
**Enunciado.** Quem é o amigo do balde 110? E o do balde 10? Quando dois amigos podem se juntar?

**Resposta:** 111 e 11: muda só o último bit. Eles se juntam se têm a mesma profundidade local e se as chaves dos dois cabem num balde.

### 8. Remover
**Enunciado.** Na tabela final do exercício 4, remova o 13 e depois o 25.

**Resolução.**

| Remove | O que acontece |
|---|---|
| 13 | o balde 01 fica com o 9 e se junta ao 00: 6 e 9 cabem num balde |
| 25 | o 110 fica vazio e se junta ao 111. O balde que sobra, 11, se junta ao 10, que também está vazio |

Agora nenhum balde usa mais de 1 bit, e o diretório encolhe duas vezes.

**Resposta:** diretório de 1 bit. Balde 0: 6 e 9. Balde 1: 30 e 28.

## Hashing linear

### 9. Inserir
**Enunciado.** A tabela começa com 3 baldes de 2 casas. O limite de carga é 80%. Insira 9, 4, 7, 12, 11, 16 e 6.

**Resolução.** Os quatro primeiros entram sem divisão: 4 chaves em 6 casas dão 67%.

| Chave | Balde | Carga | O que acontece |
|---|---|---|---|
| 11 | 11 % 3 = 2 | 5 de 6, 83% | o balde 0 se divide: 12 fica, e 9 vai para o balde 3 |
| 16 | 16 % 3 = 1 | 6 de 8, 75% | o balde 1 está cheio: o 16 é extra |
| 6 | 6 % 3 = 0, que já se dividiu; 6 % 6 = 0 | 7 de 8, 88% | o balde 1 se divide: 7 fica, e 4 e 16 vão para o balde 4 |

**Resposta:**

| Balde | Chaves |
|---|---|
| 0 | 12, 6 |
| 1 | 7 |
| 2 | 11 |
| 3 | 9 |
| 4 | 4, 16 |

A vez é do balde 2.

### 10. Que conta usar
**Enunciado.** A rodada começou com 4 baldes, e a vez é do balde 2. Onde a busca procura 9, 14, 7 e 4?

**Resolução.**

| Chave | Resto por 4 | Já se dividiu? | Balde |
|---|---|---|---|
| 9 | 1 | sim | 9 % 8 = 1 |
| 14 | 2 | não | 2 |
| 7 | 3 | não | 3 |
| 4 | 0 | sim | 4 % 8 = 4 |

**Resposta:** 1, 2, 3 e 4.

### 11. Quantos baldes
**Enunciado.** Uma tabela linear começa com 4 baldes de 10 casas e tem limite de 80%. Quantos baldes ela tem depois de 1.000 inserções?

**Resolução.** Cada balde a mais permite mais 8 chaves, que são 80% de 10. 1.000 dividido por 8 dá 125.

**Resposta:** 125.

## Escolher

### 12. Qual técnica
**Enunciado.** Que técnica serve melhor em cada caso?
- a) uma tabela na memória, de um programa que lê um arquivo e termina;
- b) uma tabela em disco, em que cada busca deve abrir um balde só;
- c) uma tabela em disco que cresce sempre, sem espaço para um diretório.

**Resposta.**
- **a)** Crescer de uma vez, dobrando: é simples, e a média é boa.
- **b)** Extensível: o diretório leva direto ao balde, e não há extras.
- **c)** Linear: não tem diretório e cresce um balde de cada vez.
