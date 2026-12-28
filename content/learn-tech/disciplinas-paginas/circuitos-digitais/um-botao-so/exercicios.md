# Um botão só: exercícios resolvidos

O portão é o do capítulo: B é o botão apertado agora, e F, o fim do caminho.

## Seguir o portão

### 1. No meio do caminho
**Enunciado.** O portão está abrindo, e alguém aperta o botão. Para onde ele vai?

**Resolução.** Vai para **fechando**: no meio do caminho, o botão inverte.

### 2. Sete acontecimentos
**Enunciado.** Começando da fechada, acontece: B, nada, F, B, nada, B, F. Onde o portão termina?

**Resolução.** abrindo, abrindo, aberta, fechando, fechando, abrindo, **aberta**.

## Sinais e sobras

### 3. Duas marcas
**Enunciado.** Um Schmitt com marcas em 2 e 3 está desligado e recebe 2,9, 3,0, 2,1, 2,0 e 2,9. O que sai?

**Resolução.** 0, 1, 1, 0, 0. O 2,9 do fim não liga: é preciso chegar a 3.

### 4. Os códigos que sobram
**Enunciado.** Por que é preciso decidir o que fazer com os códigos de estado que sobram?

**Resolução.** Um ruído pode levar a máquina a um deles. Se nenhuma regra a tira de lá, ela trava. Mande todos para o estado inicial.

### 5. O próximo P
**Enunciado.** Quanto vale o próximo P com P = 0, Q = 1, B = 0 e F = 1?

**Resolução.** `QF` = 1: P vira **1**. Era abrindo, chegou: aberta.

### 6. De onde vem o grupo
**Enunciado.** Que grupo da expressão de P aparece por causa de "abrindo, e apertaram"?

**Resolução.** `QB`: vale para abrindo e para aberta. Nos dois, P passa a 1.

## Mudar a máquina

### 7. O carro no caminho
**Enunciado.** O portão bate num carro. O que muda na máquina?

**Resolução.** Uma entrada nova, "obstáculo". Em fechando, ela leva a abrindo, e ganha de todas. São 32 linhas na tabela em bits.

### 8. Três marcas soltas
**Enunciado.** Uma tela usa `carregando`, `erro` e `temDados`, soltos. Quantas combinações? Quantas servem?

**Resolução.** **8**. Servem, em geral, 4: parado, carregando, erro, com dados.
