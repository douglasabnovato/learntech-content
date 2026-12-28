# Portas que somam: exercícios resolvidos

Duas regras são iguais quando respondem igual em todos os casos. O somador completo recebe dois bits e o "vai um" da direita, e usa 5 portas.

## Encurtar uma regra

### 1. O C tanto faz
**Enunciado.** Encurte a regra `(A e B e C) ou (A e B e não C)` até sobrar só o que importa.

**Resolução.** As duas partes pedem A e B. Uma pede C, e a outra pede o contrário. Um dos dois sempre acontece.

**Resposta:** sobra **`A e B`**. O valor do C não muda nada.

### 2. O não que sobra
**Enunciado.** Encurte a regra `A e (não A ou B)`, pensando no que acontece quando A é 1.

**Resolução.** Se A é 0, a regra inteira é 0. Se A é 1, o `não A` é 0, e o parêntese vale o mesmo que B.

**Resposta:** fica **`A e B`**, com duas letras em vez de três.

### 3. Um não por fora
**Enunciado.** Encurte a regra `não (A ou não (B ou A))`, entrando com o "não" no parêntese.

**Resolução.** O "não" de fora troca o OU por E e nega cada parte: `não A e (B ou A)`. Se A é 1, dá 0. Se A é 0, o parêntese vale o mesmo que B.

**Resposta:** fica **`não A e B`**: só dá 1 quando A é 0 e B é 1.

### 4. O parêntese importa
**Enunciado.** As regras `A ou (B e C)` e `(A ou B) e C` respondem igual em todos os casos?

**Resolução.** Procure um caso em que se separem. Com A = 1 e C = 0, a primeira dá 1, porque A basta. A segunda dá 0, porque falta o C.

**Resposta:** **não são iguais**. Um único caso diferente já basta para provar.

### 5. Quando é melhor contar o que apaga
**Enunciado.** O risquinho do meio do número acende em 2, 3, 4, 5, 6, 8 e 9. Em quais algarismos ele apaga?

**Resolução.** Tire esses sete dos dez algarismos: sobram 0, 1 e 7. São três casos em vez de sete.

**Resposta:** apaga em **0, 1 e 7**. Às vezes é mais fácil escrever a regra do que apaga e negar tudo.

## O somador

### 6. As linhas da tabela
**Enunciado.** Quantas linhas tem a tabela com todos os casos de um somador completo?

**Resolução.** São três entradas: os dois bits e o "vai um" que veio da direita. Cada entrada dobra os casos: 2 × 2 × 2.

**Resposta:** tem **8 linhas**, de 000 até 111.

### 7. Para 32 bits
**Enunciado.** Com um somador completo em cada coluna, quantos somadores tem um circuito que soma números de 32 bits? E quantas portas, com 5 em cada somador?

**Resolução.** Um somador para cada coluna: 32. Multiplique pelas portas: 32 × 5.

**Resposta:** são **32 somadores e 160 portas**, um ao lado do outro.

### 8. Uma conta demorada
**Enunciado.** No somador em que cada bit espera o vizinho, por que `1111` + `0001` está entre as contas mais demoradas?

**Resolução.** Na primeira coluna, 1 + 1 já manda "vai um". Na segunda, o que chega encontra outro 1 e manda de novo. E assim até o fim.

**Resposta:** porque o **"vai um" atravessa todas as colunas**, uma de cada vez.

## Lembrar ou não

### 9. Dois circuitos do placar
**Enunciado.** Um circuito acende os risquinhos de um algarismo. Outro conta os gols. Qual deles precisa lembrar do que já aconteceu?

**Resolução.** Para acender o 7, basta saber que chegou um 7. Para contar o próximo gol, é preciso saber quantos já foram.

**Resposta:** **o que conta os gols**: ele é sequencial. O dos risquinhos é combinacional.
