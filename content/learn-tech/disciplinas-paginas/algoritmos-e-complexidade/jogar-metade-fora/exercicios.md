# Jogar metade fora: exercícios resolvidos

A prateleira guarda dez caixas em ordem, pelos dias até vencer: 3, 10, 10, 25, 60, 88, 91, 91, 120 e 200. A primeira posição é a 0.

## Usar a fronteira

### 1. Antes do dia 90
**Enunciado.** A busca diz que a primeira caixa com 90 dias ou mais está na posição 6. Quantas caixas vencem antes disso?

**Resolução.** As posições vão de 0 a 5 antes da fronteira. Como a contagem começa em 0, a posição da fronteira já é a quantidade.

**Resposta:** são **6 caixas**, sem contar nenhuma a mais.

### 2. Do dia 10 ao dia 60
**Enunciado.** Quantas caixas vencem do dia 10 ao dia 60, contando os dois? Use duas buscas.

**Resolução.** A primeira com 61 dias ou mais está na posição 5. A primeira com 10 ou mais, na posição 1. Entre as duas fronteiras há 5 − 1 caixas.

**Resposta:** são **4 caixas**: 10, 10, 25 e 60.

### 3. A prateleira vazia
**Enunciado.** O que a busca da fronteira devolve quando a prateleira está vazia? Quantas olhadas ela dá?

**Resolução.** O começo e o fim já valem 0. A condição do laço, `ini < fim`, falha antes da primeira volta.

**Resposta:** devolve a **posição 0, com 0 olhadas**: é onde a primeira caixa entraria.

### 4. Nomes fora do lugar
**Enunciado.** Uma lista de nomes foi posta em ordem, mas "Álvaro" foi parar no fim, depois do "Zeca". O que houve?

**Resolução.** A ordenação comparou o código das letras, em que o "Á" vem depois do "z". A busca pela metade só acerta se usar a mesma regra que ordenou.

**Resposta:** faltou a **ordem da língua**. Em JavaScript, use `localeCompare` para ordenar e para procurar.

### 5. O número secreto
**Enunciado.** Pensei num número inteiro de 1 a 100. Quantas perguntas do tipo "é maior que…?" bastam para descobrir?

**Resolução.** Cada pergunta corta as possibilidades pela metade. Com 6 perguntas, separam-se 2⁶ = 64 números, e faltam alguns. Com 7, são 2⁷ = 128.

**Resposta:** bastam **7 perguntas**, qualquer que seja o número.

## Por que funciona

### 6. Por que não menos um
**Enunciado.** Quando a caixa do meio serve, o código faz `fim = meio`. Por que não faz `fim = meio - 1`?

**Resolução.** A caixa do meio serve, e pode ser justamente a primeira que serve. Com o menos um, ela sairia da procura.

**Resposta:** porque se **perderia a resposta** certa.

### 7. O laço que não acaba
**Enunciado.** E se alguém trocar `ini = meio + 1` por `ini = meio`? Teste com `ini = 3` e `fim = 4`, numa caixa que não serve.

**Resolução.** O meio é a parte inteira de 3,5, ou seja, 3. Como a caixa 3 não serve, o ini passa a valer 3 outra vez, e nada mudou.

**Resposta:** o laço **não acaba nunca**. Toda volta precisa diminuir a procura.

### 8. Uma busca só
**Enunciado.** Vou procurar uma caixa só, uma única vez, numa prateleira fora de ordem. Vale a pena ordenar antes?

**Resolução.** Olhar uma a uma custa, no máximo, n olhadas. Ordenar custa mais do que isso, e ainda falta procurar depois.

**Resposta:** **não**. A ordem se paga quando há muitas buscas.

### 9. Trabalha e chama a metade
**Enunciado.** Uma função gasta n passos e chama a si mesma uma vez, com metade do tamanho. Qual é o custo total?

**Resolução.** A soma é n + n/2 + n/4 e assim por diante. Cada parcela é a metade da anterior, e o total nunca chega a 2n.

**Resposta:** é da **ordem de n**, e não de n log n.
