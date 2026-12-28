# Pôr em ordem, uma caixa por vez: exercícios resolvidos

Salvo quando houver outra lista, use as seis caixas do capítulo: 40, 12, 33, 5, 27 e 18.

## Seguir os três métodos

### 1. Uma volta da seleção
**Enunciado.** Faça a primeira volta da seleção na lista 40, 12, 33, 5, 27, 18. Como ela fica?

**Resolução.** A seleção procura a menor de todas, que é o 5, e troca com a que está na frente, o 40. As outras não se mexem.

**Resposta:** fica **5, 12, 33, 40, 27, 18**.

### 2. Uma passada da bolha
**Enunciado.** Faça a primeira passada da bolha na mesma lista: 40, 12, 33, 5, 27, 18. Como ela fica?

**Resolução.** O 40 é maior que cada vizinha da direita. Ele troca com 12, 33, 5, 27 e 18, e chega ao fim.

**Resposta:** fica **12, 33, 5, 27, 18, 40**, com a maior no lugar.

### 3. Duas voltas da inserção
**Enunciado.** Faça as duas primeiras voltas da inserção na mesma lista: 40, 12, 33, 5, 27, 18. Como ela fica?

**Resolução.** Na primeira, o 12 entra antes do 40. Na segunda, o 33 entra entre o 12 e o 40. O resto ainda não foi visto.

**Resposta:** fica **12, 33, 40, 5, 27, 18**, com três em ordem.

### 4. As contas da seleção
**Enunciado.** Quantas comparações a seleção faz com 6 caixas? O número muda se a lista já estiver em ordem?

**Resolução.** Na primeira volta, compara a da frente com as outras 5. Depois, com 4, 3, 2 e 1. Ela não percebe que a lista está pronta.

**Resposta:** são 5 + 4 + 3 + 2 + 1 = **15 comparações, sempre**.

### 5. Duzentas ao contrário
**Enunciado.** Por que a inserção faz 19.900 comparações quando 200 caixas chegam na ordem contrária?

**Resolução.** Cada caixa nova é menor que todas as anteriores e passa por todas elas. A segunda compara 1 vez, a terceira, 2, e a última, 199.

**Resposta:** porque 1 + 2 + … + 199 = 199 × 200 ÷ 2 = **19.900 comparações**.

## Escolher e testar

### 6. Uma palavra a mais
**Enunciado.** Na inserção, alguém trocou a pergunta "é menor que a anterior?" por "é menor ou igual à anterior?". O que se perde?

**Resolução.** A lista ainda sai em ordem. Mas, no empate, a caixa nova passa à frente da que já estava lá.

**Resposta:** perde-se a **ordem de chegada** entre iguais: o método deixa de ser estável.

### 7. Quando gravar custa caro
**Enunciado.** Num aparelho, gravar é muito caro, e comparar é barato. Qual dos três métodos simples você escolheria?

**Resolução.** A bolha e a inserção podem mexer em muitas caixas a cada volta. A seleção faz, no máximo, uma troca por volta.

**Resposta:** a **seleção**: são no máximo n − 1 trocas para n caixas.

### 8. O teste que passa enganado
**Enunciado.** Um teste só confere se a lista que saiu está em ordem. Por que isso não basta?

**Resolução.** Uma função que devolve sempre `[1, 1, 1]` passaria no teste, mesmo recebendo `[3, 1, 2]`. A saída está em ordem, e as caixas sumiram.

**Resposta:** falta conferir se os itens **são os mesmos de antes**.

### 9. Chegaram três
**Enunciado.** A lista tem 5 mil caixas, já em ordem, e chegam mais 3. É melhor encaixar as três ou reordenar tudo com a seleção?

**Resolução.** Encaixar custa, no máximo, umas 5 mil comparações por caixa nova: cerca de 15 mil. A seleção compara quase 5 mil vezes 5 mil, dividido por 2.

**Resposta:** **encaixar as três**. Reordenar custaria mais de 12 milhões de comparações.
