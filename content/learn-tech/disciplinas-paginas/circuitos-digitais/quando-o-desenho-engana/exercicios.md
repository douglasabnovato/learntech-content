# Quando o desenho engana: exercícios resolvidos

O sinal `'` quer dizer "não": `A'` vale 1 quando A vale 0.

## Juntar

### 1. Vizinhos ou não
**Enunciado.** Os casos 6 (`0110`) e 7 (`0111`), de quatro letras, se juntam?

**Resolução.** Sim. Só a letra D muda, e fica `A'BC`.

### 2. Os números que faltam
**Enunciado.** Uma função de A, B e C é Σm(1, 4, 7). Escreva-a com maxtermos. E o contrário dela?

**Resolução.** ΠM(0, 2, 3, 5, 6): os que faltam. O contrário é Σm(0, 2, 3, 5, 6), com os mesmos números.

## Escolher

### 3. Dois sensores de três
**Enunciado.** Três sensores, e o alarme toca com dois ou mais: casos 3, 5, 6 e 7. Qual é a expressão?

**Resolução.** `AB + AC + BC`. Os três são essenciais.

### 4. Oito casos de uma vez
**Enunciado.** Um grupo cobre 8 casos, de quatro letras. Quantas letras sobram na expressão?

**Resolução.** **1**: cada dobra apaga uma letra, e 8 são três dobras.

### 5. Essencial e máximo
**Enunciado.** Todo grupo essencial é também um grupo máximo? E o contrário?

**Resolução.** Sim: ele é escolhido entre os máximos. O contrário é que não vale: `BD`.

### 6. Onde entra o tanto faz
**Enunciado.** No método em lista, o "tanto faz" entra em que fase?

**Resolução.** Só na 1, para aumentar os grupos. Na 2, ele não precisa ser coberto.

## Conferir

### 7. O risco de baixo
**Enunciado.** O risco e do placar, embaixo à esquerda, acende em 0, 2, 6 e 8, com 10 a 15 livres. O programa dá `C'A' + BA'`. Bate com o mapa?

**Resolução.** Sim: `A' e (B ou C')`, a mesma de "Portas que somam".

### 8. Grupos demais
**Enunciado.** Com dez letras, a conta 3ⁿ/n dá quantos grupos?

**Resolução.** 59.049 ÷ 10: uns **5.905** grupos. À mão, não.
