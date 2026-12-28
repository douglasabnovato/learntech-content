# Abrir a lista no meio: exercícios resolvidos

O `bisect` diz em que posição o valor caberia. Os exemplos usam listas em ordem crescente.

## Em que posição?

### 1. Vinte e cinco
**Enunciado.** Em `[10, 20, 30]`, que posição `bisect_left` e `bisect_right` dão para o 25? E para o 20?

**Resolução.** As duas só discordam quando há um igual.

**Resposta:** **para o 25, 2 nas duas. Para o 20, 1 na esquerda e 2 na direita**.

### 2. Está ou caberia?
**Enunciado.** `i = bisect_left(a, 25)` deu 2. Isso prova que o 25 está na lista `a`?

**Resolução.** Ele só diz onde o 25 caberia.

**Resposta:** **não: confira `i < len(a) and a[i] == 25`**. Sem a primeira parte, um valor maior que todos dá erro.

### 3. Quantos entre os dois?
**Enunciado.** Numa lista de chegadas em ordem, `c`, como contar as que estão entre `a` e `b`, incluindo as pontas, sem percorrer?

**Resolução.** Uma busca acha onde a faixa começa. A outra, onde ela termina.

**Resposta:** **`bisect_right(c, b) - bisect_left(c, a)`**: duas buscas e uma conta de menos.

## A borda da tabela

### 4. Quatro horas em ponto
**Enunciado.** As faixas são até 1 hora, até 4, até 12 e até 24, por 5, 12, 20 e 30 reais. Com `bisect_right` no lugar de `bisect_left`, quanto pagaria quem ficou 4 horas?

**Resolução.** O `bisect_right` põe o 4 depois do 4: posição 2.

**Resposta:** **20 reais, em vez de 12**.

### 5. Testes que passam
**Enunciado.** Para testar essa tabela, alguém usou 2, 7 e 15 horas, e tudo passou. O teste é bom?

**Resolução.** Longe da borda, as duas funções dão a mesma resposta.

**Resposta:** **não: faltam 1, 4, 12 e 24**, e um valor acima de 24. É na borda que o erro mora.

### 6. Fora de ordem
**Enunciado.** A lista de limites ficou fora de ordem depois de uma mudança. O `bisect` avisa?

**Resolução.** Ele confia na ordem, e não a confere.

**Resposta:** **não: responde uma posição errada, sem erro nenhum**. Confira antes com `limites == sorted(limites)`.

## Escolher

### 7. Por que vinte?
**Enunciado.** Por que bastam cerca de 20 olhadas para achar um valor entre um milhão, em ordem?

**Resolução.** Cada olhada elimina metade. Conte quantas vezes 2 se multiplica até passar de um milhão.

**Resposta:** **porque 2²⁰ é 1.048.576**: vinte metades levam de um milhão a um.

### 8. Mil de uma vez
**Enunciado.** Chegaram mil itens novos para uma lista em ordem com um milhão. É melhor usar `insort` mil vezes ou outra saída?

**Resolução.** Cada `insort` pode empurrar centenas de milhares de itens.

**Resposta:** **juntar tudo e ordenar uma vez**.

### 9. Só saber se existe
**Enunciado.** Você só quer saber se a etiqueta existe. Lista em ordem ou conjunto?

**Resolução.** A ordem não ajuda nessa pergunta.

**Resposta:** **conjunto**. A lista em ordem vale quando a pergunta é de faixa ou de vizinho.
