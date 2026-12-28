# Pôr em ordem, em pedaços: exercícios resolvidos

Os montes que vão ser juntados já estão em ordem. Só as duas caixas da frente interessam.

## Juntar e separar

### 1. Juntar cinco caixas
**Enunciado.** Junte os montes 3, 8, 20 e 5, 9 olhando só as frentes. Quantas comparações foram feitas?

**Resolução.** Compare 3 com 5: sai o 3. Depois 8 com 5: sai o 5. Depois 8 com 9: sai o 8. Depois 20 com 9: sai o 9. O 20 entra sem comparar.

**Resposta:** sai **3, 5, 8, 9, 20**, com 4 comparações.

### 2. Dois montes de cinquenta
**Enunciado.** Quantas comparações são precisas, no máximo, para juntar dois montes de 50 caixas?

**Resolução.** Cada comparação põe uma caixa na saída. Quando sobra uma caixa só, ela entra sem comparar.

**Resposta:** no máximo **99 comparações**, uma a menos que as 100 caixas.

### 3. Em volta do 18
**Enunciado.** Separe a lista 40, 12, 33, 5, 27, 18 em volta do pivô 18. Em que lugar ele fica?

**Resolução.** Menores que 18 são o 12 e o 5. Maiores são o 40, o 33 e o 27. O pivô fica entre os dois grupos.

**Resposta:** na **terceira posição**, e dali ele não sai mais.

### 4. A metade de n²
**Enunciado.** O capítulo diz que ordenar dois montes de metade, por um método n², custa a metade de ordenar o monte inteiro. De onde vem isso?

**Resolução.** Cada monte tem n/2 caixas e custa (n/2)² = n²/4. São dois: 2 × n²/4.

**Resposta:** da conta: dá **n²/2**, a metade de n².

### 5. Quantos níveis
**Enunciado.** Dividindo sempre ao meio, em quantos níveis uma lista de 1.024 caixas vira montes de uma caixa só?

**Resolução.** 1.024 vira 512, 256, 128, 64, 32, 16, 8, 4, 2 e 1. Em cada nível, juntar tudo custa menos de 1.024 comparações.

**Resposta:** em **10 níveis**, porque 2¹⁰ = 1.024.

## O pior caso e a escolha

### 6. A lista já em ordem
**Enunciado.** Com o pivô sempre no começo, o quicksort fez 499.500 comparações numa lista de mil caixas já em ordem. Por quê?

**Resolução.** O pivô é sempre a menor caixa. Nada fica do lado das menores, e só ele sai de cena a cada volta.

**Resposta:** porque soma 999 + 998 + … + 1 = **499.500 comparações**, como comparar todas com todas.

### 7. O último salto
**Enunciado.** No método de Shell, o último salto pode ser 2, em vez de 1?

**Resolução.** Com salto 2, as caixas das casas pares só são comparadas entre si, e as das ímpares, também entre si. Um grupo nunca encontra o outro.

**Resposta:** **não**. O último salto precisa ser 1 para a lista ficar em ordem.

### 8. Ao contrário piora?
**Enunciado.** A intercalação fez 4.932 comparações com mil caixas em ordem, 5.044 com elas ao contrário e 8.722 embaralhadas. O que isso mostra?

**Resolução.** Em ordem ou ao contrário, um dos montes acaba logo, e o outro desce sem comparar. Embaralhados, os dois acabam quase juntos.

**Resposta:** que a ordem contrária **quase não atrapalha**. A embaralhada é a que mais compara.

### 9. Dez mil notas
**Enunciado.** São 10 mil notas inteiras, de 0 a 100. Que método põe todas em ordem com menos trabalho?

**Resolução.** Há só 101 valores possíveis. Faça um monte para cada valor e ponha cada nota no seu. Um método n log n faria uns 130 mil passos.

**Resposta:** a **contagem**: uma passada, com cerca de 10 mil passos.
