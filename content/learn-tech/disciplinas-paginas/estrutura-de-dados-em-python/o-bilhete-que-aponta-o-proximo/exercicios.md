# O bilhete que aponta o próximo: exercícios resolvidos

Na lista ligada, a ordem mora nos bilhetes, e não no lugar.

## Riscar os bilhetes

### 1. C vai embora
**Enunciado.** A fila é A, B, C, D, com bilhetes de “antes” e “depois”. Quais bilhetes mudam quando C sai?

**Resolução.** Quem estava dos dois lados do C passa a se conhecer.

**Resposta:** **o “depois” de B vira D, e o “antes” de D vira B**.

### 2. Só o depois
**Enunciado.** Se cada bilhete dissesse só quem vem depois, o que faltaria para tirar o C?

**Resolução.** O risco é no bilhete de quem vem antes dele.

**Resposta:** **saber quem é o B**. É preciso andar desde o começo até achá-lo.

### 3. A ordem dos riscos
**Enunciado.** Em `desistir`, alguém trocou a ordem dos dois riscos. O programa quebra?

**Resolução.** Cada risco lê os vizinhos no bilhete de quem sai, e esse bilhete não mudou.

**Resposta:** **não: dá o mesmo resultado**, porque nenhum risco depende do outro.

## As fichas à mão

### 4. Cinco, seis, sete, oito, cinco
**Enunciado.** O balcão guarda as 3 fichas usadas por último. Pediram 5, 6, 7, 8 e 5. Quantas idas ao fundo?

**Resolução.** Quando a 8 chega, a 5 é a mais esquecida, e sai.

**Resposta:** **5 idas**. A 5 voltou logo depois de sair.

### 5. Cinco, cinco, cinco
**Enunciado.** No mesmo balcão, vazio, pediram 5, 5, 5, 6 e 5. Quantas idas ao fundo?

**Resolução.** Só a primeira vez de cada ficha custa uma ida.

**Resposta:** **2 idas**: uma pela 5, outra pela 6.

### 6. O preço de hoje
**Enunciado.** Uma função busca o preço do dia, e alguém pôs `lru_cache` nela para ficar rápida. Qual é o risco?

**Resolução.** A resposta fica guardada, e o preço muda.

**Resposta:** **devolver o preço velho**. Ponha a data entre os parâmetros, ou limpe com `cache_clear()`.

## Vale a pena?

### 7. Até o 500
**Enunciado.** Por que, numa lista ligada, ir ao item 500 é caro?

**Resolução.** Só os vizinhos dele sabem onde ele está.

**Resposta:** **porque é preciso passar por todos os anteriores, um por um**.

### 8. Inserir é barato
**Enunciado.** Um colega quer trocar todas as listas por listas ligadas, “porque inserir é barato”. O que você responde?

**Resolução.** O barato são os riscos. Falta contar como se chega ao lugar.

**Resposta:** **que só é barato com o bilhete na mão**. Para percorrer e ir a uma posição, a lista do Python ganha, e gasta menos memória.

### 9. A lista vazia
**Enunciado.** No exemplo do capítulo, o que é a `ponta` quando não há ninguém na fila?

**Resolução.** Ela é um bilhete de apoio, que liga o fim ao começo.

**Resposta:** **um nó que aponta para si mesmo dos dois lados**. Por isso, percorrer a fila vazia para na hora.
