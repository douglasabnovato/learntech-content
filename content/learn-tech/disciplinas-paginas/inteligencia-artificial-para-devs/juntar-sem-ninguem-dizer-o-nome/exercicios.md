# Juntar sem ninguém dizer o nome: exercícios resolvidos

Cada rua é um par: sacos de papel e sacos de plástico por semana.

## Os centros

### 1. O centro de três ruas
**Enunciado.** Qual é o centro das ruas [3, 2], [4, 3] e [2, 3]?

**Resolução.** Tire a média de cada coluna: (3 + 4 + 2) ÷ 3 = 3, e (2 + 3 + 3) ÷ 3 ≈ 2,67.

**Resposta:** **3 de papel e uns 2,67 de plástico**. O centro não precisa ser uma rua de verdade.

### 2. A rua nova
**Enunciado.** Uma rua nova junta [10, 6]. Os centros são [3; 2,67], [12, 4] e [5, 14]. Em que grupo ela entra?

**Resolução.** Até [12, 4]: raiz de 2² + 2² ≈ 2,8. Até [3; 2,67]: uns 7,8. Até [5, 14]: uns 9,4.

**Resposta:** **no grupo de papel, o do centro em [12, 4]**. É o mais próximo dos três.

### 3. Um grupo por rua
**Enunciado.** Quanto vale o aperto quando cada rua tem um grupo só dela, e por que isso não serve?

**Resolução.** Cada rua é o próprio centro, e a distância até ele é zero.

**Resposta:** **zero, e ninguém ficou junto de ninguém**. Por isso não se escolhe k só pelo menor aperto.

## O que o grupo não diz

### 4. Agrupar é classificar?
**Enunciado.** Agrupar as nove ruas é a mesma coisa que classificar os itens da esteira? Explique a diferença.

**Resolução.** Na classificação, os nomes existem antes, dados por alguém. Aqui, sai só “grupo 0”.

**Resposta:** **não: no agrupamento, quem dá o nome é você**. O programa só diz quem está perto de quem.

### 5. O grupo que mudou de número
**Enunciado.** Rodei o programa duas vezes, e o grupo 0 virou o grupo 2. Mudou alguma coisa?

**Resolução.** O número é só etiqueta. Compare quem está junto com quem nas duas vezes.

**Resposta:** **talvez nada: o número é só uma etiqueta**. Se as mesmas ruas continuam juntas, é o mesmo resultado.

### 6. Qual é o acerto?
**Enunciado.** Dá para medir o acerto de um agrupamento como se mede o de um classificador?

**Resolução.** Falta a resposta certa para comparar.

**Resposta:** **não: dá para medir o aperto e o uso**. Veja se a decisão tomada com os grupos funcionou.

## Cuidados

### 7. Quilos e gramas
**Enunciado.** Medi o papel em quilos e o plástico em gramas, e agrupei as ruas. O que acontece?

**Resolução.** 3 kg viram o número 3, e 3 kg de plástico viram 3.000. A distância só enxerga o maior.

**Resposta:** **o plástico manda em todos os grupos**. Ponha as colunas na mesma escala antes.

### 8. O raio menor
**Enunciado.** Na fila de casas, o raio de 1,5 virou 0,5. As casas vizinhas ficam a 1 ou mais. O que sai?

**Resolução.** Nenhuma casa tem outra a até 0,5 de distância.

**Resposta:** **todas viram pontos soltos, sem grupo**. O raio também é uma escolha sua.

### 9. O ponto distante
**Enunciado.** Uma rua muito diferente de todas entra no k-médias. O que ela pode fazer com os centros?

**Resolução.** Todo ponto é obrigado a entrar num grupo, e a média sente os valores extremos.

**Resposta:** **ela puxa um centro, ou fica com um só para si**. Olhe os pontos soltos antes de agrupar.
