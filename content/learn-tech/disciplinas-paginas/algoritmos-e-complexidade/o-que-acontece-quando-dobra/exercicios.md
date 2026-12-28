# O que acontece quando dobra: exercícios resolvidos

Em cada um, pergunte primeiro o que acontece com os passos quando a quantidade dobra.

## Achar a forma

### 1. O termo que manda
**Enunciado.** Um programa gasta 7n + 2n³ + 1.000 passos para n caixas. Qual é a ordem de crescimento?

**Resolução.** Quando n cresce, só importa o termo que cresce mais, que é o n³. O 2 que o multiplica não muda a forma.

**Resposta:** é da ordem de **n³**, e os outros termos somem.

### 2. Três vezes mais caixas
**Enunciado.** Um relatório da ordem de n² leva 6 segundos com 5 mil caixas. Quanto deve levar com 15 mil?

**Resolução.** São 3 vezes mais caixas. Como o tempo cresce com o quadrado, são 3² = 9 vezes mais tempo: 9 × 6.

**Resposta:** deve levar perto de **54 segundos**, e não 18.

### 3. Um laço depois do outro
**Enunciado.** Um laço vai de 1 a n. Quando ele acaba, começa outro, também de 1 a n. O programa é da ordem de n²?

**Resolução.** Um depois do outro soma: n + n = 2n. Só se multiplica quando um laço está dentro do outro.

**Resposta:** não. É da **ordem de n**, porque o 2 não muda a forma.

### 4. O contador que dobra
**Enunciado.** Quantas voltas dá o laço `for (let i = 1; i < n; i *= 2)`, com n = 1.000?

**Resolução.** O i vale 1, 2, 4, 8 e assim por diante, até 512. O próximo seria 1.024, que passa de 1.000, e o laço para.

**Resposta:** são **10 voltas**. O contador que dobra dá crescimento log n.

### 5. O laço escondido
**Enunciado.** Dentro de um laço de n voltas há `lista.includes(x)`, numa lista de n itens. Qual é o pior caso?

**Resolução.** O `includes` parece uma conta só, mas percorre a lista: no pior caso, olha os n itens. Isso se repete n vezes.

**Resposta:** é da ordem de **n vezes n**, ou seja, n².

## Ler o que a forma promete

### 6. "Então é lento"
**Enunciado.** Verdadeiro ou falso: "se o programa é O(n²), então ele é lento". Explique o porquê.

**Resolução.** Com poucas caixas, qualquer forma serve. E o O é só um teto: um programa que gasta n passos também cabe em O(n²).

**Resposta:** **falso**. A forma fala de como cresce, e não de quanto demora hoje.

### 7. O seu ou o do colega
**Enunciado.** O seu programa gasta 100n passos, e o do colega, n². Para que tamanhos cada um ganha?

**Resolução.** Empatam quando 100n = n², ou seja, em n = 100. Com menos do que isso, o n² ainda é menor.

**Resposta:** com menos de 100 caixas, ganha o **colega**; com 100, empatam; acima disso, ganha **você**.

### 8. Sessenta caixas, sim ou não
**Enunciado.** Um programa testa todas as escolhas de 60 caixas: são 2⁶⁰, com um passo para cada uma. Fazendo 1 bilhão de passos por segundo, quanto tempo leva?

**Resolução.** 2⁶⁰ é cerca de 1,15 bilhão de bilhões. Dividido por 1 bilhão por segundo, dá 1,15 bilhão de segundos. Um ano tem cerca de 31,6 milhões de segundos.

**Resposta:** leva perto de **36 anos e meio**. No mesmo tempo, uma máquina dez vezes mais rápida só daria conta de 3 caixas a mais.

### 9. Três medidas
**Enunciado.** Um programa levou 0,9 segundo com mil caixas, 1,9 com 2 mil e 4,1 com 4 mil. Que forma é a mais provável?

**Resolução.** A cada dobra, o tempo ficou perto do dobro: 1,9 ÷ 0,9 é cerca de 2,1, e 4,1 ÷ 1,9, cerca de 2,2.

**Resposta:** **n ou n log n**. Só pela medida, não dá para separar os dois: leia o código.
