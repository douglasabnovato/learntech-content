# Hashing: funções e colisões: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Funções

### 1. Divisão
**Enunciado.** Uma tabela tem 11 posições e usa o resto da divisão. Para onde vão 45, 72, 11 e -4?

**Resolução.**

| Chave | Conta | Posição |
|---|---|---|
| 45 | 4 × 11 = 44, sobra 1 | 1 |
| 72 | 6 × 11 = 66, sobram 6 | 6 |
| 11 | não sobra nada | 0 |
| -4 | o C++ dá -4; soma 11 | 7 |

**Resposta:** 1, 6, 0 e 7. Função `dividir`.

### 2. O tamanho da tabela
**Enunciado.** As chaves são 30, 45, 60 e 75. Compare uma tabela de 15 posições com uma de 13.

**Resolução.** Todas são múltiplas de 15, e o resto por 15 é 0. Por 13, os restos são 4, 6, 8 e 10.

**Resposta:** com 15, as 4 colidem. Com 13, que é primo, nenhuma colide.

### 3. Dobra
**Enunciado.** O código 731208456 é cortado em 3 pedaços de 3 dígitos. A tabela tem 1.000 posições. Qual é a posição? Que outro código colide com ele?

**Resolução.** 731 + 208 + 456 = 1.395, e o resto por 1.000 é 395.

**Resposta:** posição 395. O código 208731456 tem os mesmos pedaços em outra ordem: dá a mesma soma e colide.

### 4. Uma função que muda de ideia
**Enunciado.** Um programa guarda pessoas numa tabela e calcula a posição pela **idade**. O que acontece no aniversário de alguém?

**Resposta:** a conta passa a dar outra posição, e a busca procura no lugar errado. A pessoa está na tabela e não é achada. A chave tem de ser algo que não muda enquanto está guardado.

## Endereçamento aberto

### 5. Inserir com sondagem linear
**Enunciado.** Numa tabela de 7 posições, insira 10, 17, 4, 24 e 6, nessa ordem.

**Resolução.**

| Chave | Começa em | Casas ocupadas no caminho | Fica em |
|---|---|---|---|
| 10 | 3 | nenhuma | 3 |
| 17 | 3 | 3 | 4 |
| 4 | 4 | 4 | 5 |
| 24 | 3 | 3, 4, 5 | 6 |
| 6 | 6 | 6 | 0 |

**Resposta:** 6, livre, livre, 10, 17, 4, 24. O 6 passou do fim e voltou ao começo.

### 6. Contar as casas da busca
**Enunciado.** Na tabela do exercício 5, quantas casas a busca olha para achar o 24? E para ver que o 31 não está?

**Resolução.** O 24 começa na 3 e está na 6: olha 3, 4, 5 e 6. O 31 também começa na 3: olha 3, 4, 5, 6, 0 e para na 1, que está livre.

**Resposta:** 4 casas e 6 casas.

### 7. Remover
**Enunciado.** Na mesma tabela, remova o 17 e insira o 24 de novo. Um programa ocupa a primeira casa marcada sem buscar antes. O que dá errado?

**Resolução.** A casa 4 fica com a marca. O 24 começa na 3, que está ocupada, e o programa o guarda na 4. Mas o 24 já estava na 6.

**Resposta:** a tabela fica com dois 24. Se um for removido, a busca ainda acha o outro. Por isso, `inserir` começa por uma busca.

### 8. Hash duplo
**Enunciado.** Com 7 posições e o passo `1 + chave % 6`, insira 10, 17, 4 e 24.

**Resolução.**

| Chave | Começa em | Passo | Caminho |
|---|---|---|---|
| 10 | 3 | 5 | 3 |
| 17 | 3 | 6 | 3, 2 |
| 4 | 4 | 5 | 4 |
| 24 | 3 | 1 | 3, 4, 5 |

O 17 faz 3 + 6 = 9, e o resto por 7 é 2.

**Resposta:** livre, livre, 17, 10, 4, 24, livre.

### 9. Um passo que não passa por todas
**Enunciado.** Uma tabela tem 8 posições. Uma chave começa na 1 e tem passo 4. Que casas ela visita? O que isso ensina?

**Resolução.** 1, 5, 9 % 8 = 1, 5…

**Resposta:** só a 1 e a 5. Com as duas ocupadas, a inserção falha, mesmo com 6 casas livres. Com um tamanho primo, qualquer passo de 1 a `tamanho - 1` passa por todas.

## Encadeamento

### 10. Listas
**Enunciado.** Numa tabela de 5 posições com listas, insira 12, 7, 20, 2 e 35, sempre na frente. Como ficam as listas? Quantas chaves a busca compara para achar o 12?

**Resolução.** O 12, o 7 e o 2 vão para a posição 2. O 20 e o 35 vão para a 0.

**Resposta:** posição 0: 35, 20. Posição 2: 2, 7, 12. As outras ficam vazias. A busca compara 3 chaves.

### 11. Encadeamento coalescido
**Enunciado.** Numa tabela de 7 posições, quem colide vai para a última casa livre da tabela e é ligado ao fim da lista. Insira 9, 16, 5 e 13.

**Resolução.**

| Chave | Posição | O que acontece |
|---|---|---|
| 9 | 2 | fica na 2 |
| 16 | 2 | colide; vai para a 6, e a 2 aponta para a 6 |
| 5 | 5 | fica na 5 |
| 13 | 6 | a casa tem o 16; vai para a 4, e a 6 aponta para a 4 |

**Resposta:** a lista que começa na 2 é 9, 16, 13. O 13 não colidiu com o 9: as duas listas se juntaram. É daí que vem o nome.

## Ocupação

### 12. Escolher o tamanho
**Enunciado.** Um programa vai guardar 600 chaves com sondagem linear e quer no máximo 50% de ocupação. Que tamanho usar? E se usar 800 posições?

**Resolução.** 600 dividido por 0,5 dá 1.200. O primeiro primo a partir daí é 1.201. Com 800 posições, a ocupação é 600 / 800 = 75%.

**Resposta:** 1.201. Com 800, uma busca que não acha olha, em média, 8,5 casas, e não 2,5. Além disso, 800 não é primo.

### 13. Escolher a estrutura
**Enunciado.** Tabela hash serve para cada caso?
- a) achar o cadastro pelo número do cliente;
- b) listar os pedidos do dia 10 ao dia 20;
- c) contar quantas vezes cada palavra aparece num texto.

**Resposta.**
- **a)** Sim: é uma busca por uma chave exata.
- **b)** Não: a tabela não guarda ordem. Uma árvore de busca responde melhor.
- **c)** Sim: a palavra é a chave, e o contador vai junto.

## Hashing universal

### 14. Outra função da família
**Enunciado.** Com p = 11, 5 posições, a = 2 e b = 5, calcule as posições das chaves 3, 8 e 1. Alguma colide?

**Resolução.**

| Chave | 2 × chave + 5 | % 11 | % 5 |
|---|---|---|---|
| 3 | 11 | 0 | 0 |
| 8 | 21 | 10 | 0 |
| 1 | 7 | 7 | 2 |

**Resposta:** o 3 e o 8 vão para a posição 0. Com a = 3 e b = 4, no resumo, eles não colidiam. Nenhuma função serve para todas as chaves, e por isso a garantia fala do sorteio.

### 15. Dois erros
**Enunciado.** Diga o que dá errado: (a) o sorteio aceita `a = 0`; (b) a tabela chama `sortear` no começo de cada inserção e de cada busca.

**Resolução.**

(a) Com `a = 0`, a chave some da conta: a posição é sempre `b % p % tamanho`. Todas as chaves colidem.

(b) Cada função manda a chave para um lugar. A inserção guarda pela primeira função, e a busca procura pela segunda. Quase sempre, ela olha a posição errada e diz que a chave não existe.

**Resposta:** `a` começa em 1, e a função é sorteada uma vez, quando a tabela nasce. Só se troca de função refazendo a tabela inteira.
