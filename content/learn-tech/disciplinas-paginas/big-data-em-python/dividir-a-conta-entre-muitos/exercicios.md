# Dividir a conta entre muitos: exercícios resolvidos

Mapear, embaralhar e reduzir. Em cada exercício, a pergunta é a mesma: dá para juntar os pedaços sem mudar o resultado?

## O que dá para juntar

### 1. O maior de cada máquina
**Enunciado.** O maior valor de cada uma das três máquinas é 40, 55 e 38. Qual é o maior de todos, e por que dá para confiar nele?

**Resolução.** O maior valor de tudo está em alguma das máquinas e é o maior de lá. Por isso, basta comparar os três.

**Resposta:** **55**. O máximo dos máximos é o máximo de tudo.

### 2. A mediana dos pedaços
**Enunciado.** A mediana é o valor do meio. Dá para calcular a de cada máquina e juntar, como se faz com a soma?

**Resolução.** Tome [1, 2, 9] e [3, 4, 5]. As medianas são 2 e 4, e a média delas é 3. Em ordem, tudo junto fica 1, 2, 3, 4, 5, 9, e o meio é 3,5.

**Resposta:** **não dá**. É preciso ordenar tudo, ou aceitar um valor aproximado.

### 3. Contar casas diferentes
**Enunciado.** Uma máquina contou 100 casas diferentes, e a outra, 120. São 220 casas diferentes ao todo?

**Resolução.** Se 30 casas aparecem nas duas, o total é 190. As contagens não dizem quantas se repetem.

**Resposta:** **só se nenhuma aparecer nas duas**. Para contar diferentes, leve quais são as casas, e não só quantas.

### 4. O par que o mapear solta
**Enunciado.** Queremos saber quantas leituras houve em cada hora do dia. Que par *chave, valor* cada máquina deve soltar?

**Resolução.** A chave é aquilo por que se agrupa: a hora. O valor é o que se soma. Cada leitura vale uma.

**Resposta:** **a hora e o número 1**. O reduzir soma os 1 de cada hora.

## O que viaja

### 5. De trinta mil para quinze
**Enunciado.** São 3 máquinas, 5 bairros e 30.000 leituras. Sem adiantar, viajam 30.000 pares. Por que, adiantando, viajam só 15?

**Resolução.** Depois de adiantar, cada máquina tem no máximo um par por bairro. 3 × 5 = 15.

**Resposta:** **um par por bairro em cada máquina**. O número de leituras deixa de importar.

### 6. Quando adiantar não ajuda
**Enunciado.** A chave agora é a casa, e cada casa aparece numa linha só. Adiantar a conta em cada máquina diminui o que viaja?

**Resolução.** Adiantar junta pares da mesma chave. Aqui, cada chave tem um par, e não há o que juntar.

**Resposta:** **não diminui**. Viajam tantos pares quantas são as casas.

## Quanto se ganha

### 7. O teto de noventa por cento
**Enunciado.** Num trabalho, 90% se divide entre as máquinas, e 10% não. Qual é o maior ganho possível, com quantas máquinas quiser?

**Resolução.** Com máquinas sem fim, a parte dividida tende a zero, e sobram os 10%. 1 ÷ (1 − 0,9) = 10.

**Resposta:** **10 vezes**. Nenhuma quantidade de máquinas passa disso.

### 8. O bairro grande demais
**Enunciado.** Um bairro tem 60% das leituras. Há cinco mesas, uma para cada bairro. Quanto tempo dura a etapa de reduzir?

**Resolução.** As cinco mesas trabalham ao mesmo tempo, e a etapa só termina com a última. Quatro ficam paradas, à espera.

**Resposta:** **o tempo da mesa do bairro grande**. Uma saída é partir o bairro em ruas e juntar depois.

### 9. A máquina que quebrou no meio
**Enunciado.** Uma máquina quebra depois de mapear o pedaço dela. É preciso recomeçar o trabalho todo?

**Resolução.** Cada pedaço é calculado sem olhar os outros. Outra máquina pode refazer só o que se perdeu.

**Resposta:** **não**. Refaz-se um pedaço, e o resto continua valendo.
