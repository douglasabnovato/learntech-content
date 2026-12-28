# O dado viciado: exercícios resolvidos

Quase todos se resolvem com a mesma pergunta: quantos valores existem, e quantos caem em cada face?

## Cortar a régua

### 1. Cara ou coroa
**Enunciado.** Escreva, com `Math.random()`, uma linha que devolva "cara" ou "coroa" com a mesma chance.

**Resolução.** `Math.random() < 0.5 ? "cara" : "coroa"`. Metade da régua para cada um.

### 2. Que números saem?
**Enunciado.** Que números podem sair de `Math.floor(Math.random() * 6)`? Serve para um dado?

**Resolução.** De 0 a 5. Faltou somar 1. O 6 nunca sai, porque o sorteio nunca chega a 1.

### 3. E com `Math.round`?
**Enunciado.** `Math.round(Math.random() * 5) + 1` dá de 1 a 6. É honesto?

**Resolução.** Não. O 1 só sai de 0 a 0,5, e o 6, de 4,5 a 5: **meia** fatia cada. As outras têm uma inteira. As pontas saem metade das vezes: 10% contra 20%.

## Contar os valores

### 4. Quantos números?
**Enunciado.** Você quer sortear uma idade de 18 a 65 anos, com as duas pontas valendo. Quantos números existem?

**Resolução.** As duas pontas contam, e por isso se soma 1: 65 − 18 + 1 = **48**.

### 5. Dado de 8 lados
**Enunciado.** Multiplicando por 10 e tirando o resto por 8, quem é favorecido?

**Resolução.** 10 = 8 + 2: as faces 1 e 2, com 20% cada. As outras seis têm 10%.

### 6. Quando o resto é honesto?
**Enunciado.** Com que quantidade de valores o resto por 6 não favorece ninguém?

**Resolução.** Com múltiplos de 6: 12, 60, 600. Com 1.000.000.000 de valores, sobram 4, e a diferença é tão pequena que não se nota. O erro existe, mas não pesa. Multiplicar direto é mais simples e evita a conta.

## Olhar de novo

### 7. A soma de dois dados
**Enunciado.** Sortear de 2 a 12 é o mesmo que somar dois dados?

**Resolução.** Não. O 7 sai de 6 jeitos (1+6, 2+5, 3+4 e os inversos), e o 2, de um só. São 6 em 36 contra 1 em 36. Para imitar dois dados, jogue dois dados.

### 8. O teste que falha às vezes
**Enunciado.** Um teste joga o dado 100 vezes e exige que todas as faces saiam pelo menos 10 vezes. Presta?

**Resolução.** Não. O esperado é 16 ou 17 de cada, e ficar abaixo de 10 acontece de vez em quando num dado honesto. Um teste que falha à toa acaba ignorado. Troque o sorteio por valores escolhidos, ou jogue muito mais vezes com uma folga maior.
