# Uma imagem é uma tabela de números: exercícios resolvidos

Posição, cor e a fila de números.

## Que cor é?

### 1. Azul e verde
**Enunciado.** Na ordem vermelho, verde e azul, que cor é (0, 0, 255)? E (0, 100, 0)?

**Resolução.** Na primeira, só o azul está ligado, no máximo. Na segunda, só o verde, em menos da metade.

**Resposta:** **azul forte e um verde escuro**. O número maior é a cor que manda.

### 2. Chute o laranja
**Enunciado.** O vermelho é (255, 0, 0), e o amarelo, (255, 255, 0). O laranja fica entre os dois. Que números você chutaria?

**Resolução.** Só o verde muda: de 0 para 255. O meio do caminho é perto de 128.

**Resposta:** **(255, 128, 0), com o verde no meio**. Mexa no verde e veja o tom mudar.

### 3. A cor da web
**Enunciado.** Na web, uma cor aparece como `#FF8000`. São três pares, contados de 16 em 16. Que cor é?

**Resolução.** Nessa contagem, depois do 9 vêm letras: A vale 10, até F, que vale 15. FF vale 15 × 16 + 15 = 255. 80 vale 8 × 16 + 0 = 128. 00 vale 0.

**Resposta:** **(255, 128, 0), um laranja escrito de outro jeito**. A ordem é a mesma: vermelho, verde e azul.

## Quantos e onde

### 4. Contar os números
**Enunciado.** Uma imagem tem 640 colunas e 400 linhas, com três números por pixel. Quantos pixels e quantos números são?

**Resolução.** 640 × 400 = 256.000. Três vezes isso: 768.000.

**Resposta:** **256.000 pixels e 768.000 números ao todo**. É por isso que se comprime o arquivo.

### 5. O último pixel
**Enunciado.** Numa imagem de 8 colunas por 8 linhas, a contagem começa em zero. Qual é a posição do último pixel?

**Resolução.** São 8 colunas: de 0 a 7. O mesmo vale para as linhas.

**Resposta:** **coluna 7, linha 7, um a menos que o tamanho**. Procurar a 8 é o erro clássico.

### 6. Numa fila só
**Enunciado.** Os pixels estão numa fila só, linha depois de linha, começando em zero. A imagem tem 8 colunas. Em que lugar da fila está a coluna 6 da linha 1?

**Resolução.** Uma linha inteira vem antes: 1 × 8 = 8. Mais 6 colunas.

**Resposta:** **lugar 14: linha × largura + coluna**. Sem saber a largura, não dá para achar.

## Mudar a imagem

### 7. Quantas cores?
**Enunciado.** Cada pixel tem três números, e cada número vai de 0 a 255. Quantas cores diferentes dá para escrever?

**Resolução.** São 256 valores para cada um: 256 × 256 × 256.

**Resposta:** **16.777.216, mais de 16 milhões de cores**. O zero também conta: são 256, e não 255.

### 8. Girar a foto
**Enunciado.** Uma foto de 640 × 400 foi girada de lado. Os números dos pixels mudaram?

**Resolução.** Cada pixel leva a sua cor para outra posição. As colunas viram linhas.

**Resposta:** **as cores são as mesmas, em outra ordem**. A imagem passa a ter 400 × 640.

### 9. Verde ou vermelho
**Enunciado.** Um gráfico usa verde para “aprovado” e vermelho para “reprovado”, e mais nada. O que acrescentar?

**Resolução.** Nem todos veem a diferença entre as duas cores, e a impressão pode sair em preto e branco.

**Resposta:** **a palavra ou um sinal, junto da cor**. A cor ajuda, mas não pode falar sozinha.
