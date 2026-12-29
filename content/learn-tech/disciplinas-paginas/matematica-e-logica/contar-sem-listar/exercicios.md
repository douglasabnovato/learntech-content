# Contar sem listar: exercícios resolvidos

O código da festa tem duas letras, de 26, e dois números, de 0 a 9. As letras e os números podem repetir, a não ser que o exercício diga outra coisa.

## Escolha por escolha

### 1. Letras diferentes
**Enunciado.** Quantos códigos há com duas letras diferentes entre si e dois números quaisquer?

**Resolução.** Primeira letra: 26. Segunda: 25, porque uma já saiu. Números: 10 × 10 = 100. 26 × 25 × 100 = 65.000.

**Resposta:** **65.000 códigos, 2.600 a menos que antes**. São os que tinham a letra dobrada.

### 2. Sem começar em zero
**Enunciado.** No código da festa, o primeiro número não pode ser 0. Quantos códigos sobram?

**Resolução.** Comece pela escolha que tem restrição: 9 opções. Depois, 10 para o outro número e 26 × 26 para as letras. 26 × 26 × 9 × 10 = 60.840.

**Resposta:** **60.840 códigos, e ainda dá**. São mais que as 50 mil fichas.

### 3. O milho na ponta
**Enunciado.** Cinco barracas ficam em fila, com a do milho presa na ponta esquerda. Quantas ordens são possíveis?

**Resolução.** A do milho não se move. As outras quatro trocam entre si: 4 × 3 × 2 × 1 = 24.

**Resposta:** **24 ordens, só das quatro barracas soltas**. Sem a regra do milho, seriam 120.

## A ordem importa?

### 4. Todos contra todos
**Enunciado.** Doze times jogam todos contra todos, uma vez só. Quantos jogos a organização precisa marcar?

**Resolução.** Cada um dos 12 enfrenta 11: 132. Mas A contra B é o mesmo jogo que B contra A: divida por 2.

**Resposta:** **66 jogos, metade de 132**. Com ida e volta, seriam os 132.

### 5. Dois de cada
**Enunciado.** Há 5 cozinheiros e 4 músicos. Quantas equipes dá para montar com 2 de cada grupo?

**Resolução.** Cozinheiros: 5 × 4 ÷ 2 = 10. Músicos: 4 × 3 ÷ 2 = 6. Para cada dupla de um lado, todas as do outro.

**Resposta:** **60 equipes, porque 10 × 6 = 60**. “Para cada” pede multiplicação.

### 6. Um ou outro
**Enunciado.** O lanche é um só: ou um de 4 salgados, ou um de 3 doces. Quantas escolhas há?

**Resolução.** Quem escolhe um salgado não escolhe doce. Os dois grupos não se cruzam: 4 + 3 = 7.

**Resposta:** **sete escolhas: “ou um, ou outro” soma**. Um salgado e um doce dariam 12.

## Certeza e contrário

### 7. Três no mesmo mês
**Enunciado.** Quantas pessoas garantem que ao menos três fazem aniversário no mesmo mês?

**Resolução.** Com 24, ainda dá para pôr duas em cada mês. A pessoa seguinte cai num mês que já tem duas.

**Resposta:** **25 pessoas, uma a mais que 24**. A regra não diz qual é o mês.

### 8. Pelo menos uma vogal
**Enunciado.** Quantos pares de duas letras quaisquer, de 26, têm pelo menos uma vogal? São 5 vogais.

**Resolução.** Conte o contrário. Sem vogal: 21 × 21 = 441. Ao todo: 26 × 26 = 676. 676 − 441 = 235.

**Resposta:** **235 pares, contados pelo que falta**. “Pelo menos um” costuma ficar mais fácil assim.

### 9. Bilhetes demais
**Enunciado.** Um sorteio usa números de 6 dígitos, de 000000 a 999999, e vendeu 1.200.000 bilhetes. Há problema?

**Resolução.** Só existem 10⁶ = 1.000.000 de números. Há mais bilhetes que números.

**Resposta:** **sim: alguns números saíram repetidos, com certeza**. O prêmio pode ter dois donos.
