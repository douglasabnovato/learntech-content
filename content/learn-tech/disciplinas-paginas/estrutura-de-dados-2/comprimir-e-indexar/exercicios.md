# Comprimir e indexar: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

## Repetições

### 1. Comprimir
**Enunciado.** Comprima `BRRRRRUUUM`, trocando só as sequências de 3 letras ou mais.

**Resolução.** O B está sozinho e fica como está. São 5 letras R, que viram `5R`, e 3 letras U, que viram `3U`. O M fica como está.

**Resposta:** `B5R3UM`. De 10 letras, ficaram 6.

### 2. Descomprimir
**Enunciado.** Que texto está em `12AB3C`? Quantas letras ele tem?

**Resolução.** O número pode ter mais de um algarismo: é 12, e não 1 e 2. Então são 12 letras A. O B não tem número antes, e vale uma vez. Depois, 3 letras C.

**Resposta:** `AAAAAAAAAAAABCCC`, com 12 + 1 + 3 = 16 letras.

### 3. O texto com algarismos
**Enunciado.** O que acontece se o texto for `3A`, e o programa não reclamar dos algarismos? Dê uma forma de resolver.

**Resolução.** Nada se repete, e o código sai igual: `3A`. Na volta, o programa lê "três vezes o A" e escreve `AAA`. O texto mudou.

**Resposta:** uma saída é escolher uma letra de marca, como `#`, e escrever `#3A` só quando for uma contagem. Um `#` do próprio texto passa a ser sempre escrito como contagem: `#1#`.

## Huffman

### 4. Montar a árvore
**Enunciado.** Monte os códigos de `ABACAXI`. No empate, junte primeiro as que vêm antes no alfabeto, e as letras antes das somas.

**Resolução.** As contagens são A 3, B 1, C 1, I 1 e X 1.

| Junta | Soma |
|---|---|
| B e C | 2 |
| I e X | 2 |
| as duas somas | 4 |
| o A, com 3, e a soma 4 | 7 |

O A fica à esquerda da raiz.

**Resposta:** A `0`, B `100`, C `101`, I `110` e X `111`.

### 5. Contar os bits
**Enunciado.** Quantos bits `ABACAXI` ocupa com esses códigos? E com 3 bits para cada letra?

**Resolução.** São 3 letras A, com 1 bit, e 4 letras com 3 bits: 3 + 12 = 15. O texto vira `010001010111110`. Com 3 bits para cada uma, são 7 · 3 = 21.

**Resposta:** 15 bits, contra 21. A tabela não está na conta.

### 6. A partir das contagens
**Enunciado.** Num texto de 100 letras há 40 A, 25 B, 20 C, 10 D e 5 E. Quantos bits o Huffman usa?

**Resolução.** Some o valor de cada junção. Cada letra paga um bit em cada junção de que participa.

| Junta | Soma |
|---|---|
| E 5 e D 10 | 15 |
| essa soma e o C 20 | 35 |
| o B 25 e essa soma | 60 |
| o A 40 e essa soma | 100 |

**Resposta:** 15 + 35 + 60 + 100 = 210 bits, ou 2,1 bits por letra. Os códigos têm 1, 2, 3, 4 e 4 bits.

### 7. Quando não adianta
**Enunciado.** Um texto usa 8 letras, todas o mesmo número de vezes. Quanto o Huffman economiza, comparado com 3 bits por letra?

**Resolução.** As junções vão de duas em duas: 8 árvores viram 4, depois 2, depois 1. Todas as letras ficam no mesmo nível, o terceiro.

**Resposta:** nada. Todos os códigos têm 3 bits, e ainda é preciso guardar a tabela.

### 8. Ler os bits
**Enunciado.** Com A `0`, B `10` e N `11`, leia `10011011`. E o que há de errado em `1001101`?

**Resolução.** Leia até chegar a uma folha, escreva a letra e volte para a raiz: `10`, `0`, `11`, `0`, `11`. No segundo, os bits são `10`, `0`, `11`, `0` e `1`. O último `1` não chega a nenhuma folha.

**Resposta:** `BANAN`. O segundo está incompleto: falta pelo menos um bit.

## LZ77

### 9. Comprimir
**Enunciado.** Escreva os trios do LZ77 para o texto `ABCABCABCD`.

**Resolução.** As três primeiras letras são novas. Na posição 3, voltando 3 casas, o trecho igual tem 6 letras: `ABCABC`. Ele passa da posição 3, e isso é permitido. A próxima é o D.

**Resposta:** (0, 0, A) (0, 0, B) (0, 0, C) (3, 6, D).

### 10. Descomprimir
**Enunciado.** Que texto está em (0, 0, C) (0, 0, O) (2, 2, espaço) (5, 3, A) (0, 0, D) (0, 0, A)?

**Resolução.**

| Trio | O que faz | Texto até aqui |
|---|---|---|
| os dois primeiros | escreve C e O | `CO` |
| (2, 2, espaço) | copia `CO` | `COCO ` |
| (5, 3, A) | volta ao começo e copia `COC` | `COCO COCA` |
| os dois últimos | escreve D e A | `COCO COCADA` |

**Resposta:** `COCO COCADA`.

## Índice invertido

### 11. Montar e consultar
**Enunciado.** Os documentos são: 1, "a casa azul"; 2, "azul da casa"; 3, "casa verde e carro azul". Onde estão `casa E azul` e `verde OU da`?

**Resolução.** As listas são: casa 1, 2 e 3; azul 1, 2 e 3; verde 3; da 2. O "e" fica com o que está nas duas listas, e o "ou" junta as duas, em ordem.

**Resposta:** `casa E azul` está em 1, 2 e 3. `verde OU da` está em 2 e 3.

### 12. A frase exata
**Enunciado.** Nos mesmos documentos, onde está a frase "casa azul"? Conte as posições do zero.

**Resolução.**

| Documento | Posição de casa | Posição de azul | Azul logo depois? |
|---|---|---|---|
| 1 | 1 | 2 | sim |
| 2 | 2 | 0 | não |
| 3 | 0 | 4 | não |

**Resposta:** só no documento 1. A busca com "e" traria os três.

## Huffman por palavras

### 13. A primeira junção
**Enunciado.** Um texto tem 6 palavras diferentes. A primeira aparece 5 vezes; a segunda, 3; a terceira e a quarta, 2; as outras duas, 1. Cada nó pode ter até 4 filhos. Quantas entram na primeira junção? Quantos bytes ocupa o texto?

**Resolução.** A primeira junção tem 2 + (6 − 2) % 3 = 2 + 1 = **3** palavras. São as mais raras: 1, 1 e uma das que aparecem 2 vezes. Elas somam 4.

Sobram 4 nós: 5, 3, 2 e o grupo de 4. Eles enchem a raiz.

| Palavras | Vezes | Bytes |
|---|---|---|
| as de 5, 3 e 2 | 10 | 1 cada |
| as três do grupo | 4 | 2 cada |

**Resposta:** 3 palavras na primeira junção, e 10 + 8 = 18 bytes.

**O erro comum** é juntar 4 logo no começo. Sobrariam 3 nós na raiz, com um lugar vazio, e o total subiria: 4 palavras teriam 2 bytes.

### 14. A busca que acha demais
**Enunciado.** Sem a marca, "sol" tem o código `7`, e "girassol", o código `250 7`. O texto comprimido é `7 250 7 12`. Quantas vezes a busca direta por "sol" acha? E com a marca?

**Resolução.** Sem a marca, o byte 7 aparece duas vezes. A segunda é o fim de "girassol".

Com a marca, o primeiro byte de cada código tem um bit a mais. O começo de um código é sempre 128 ou mais, e o resto é sempre menor que 128. Um código nunca começa no meio de outro.

**Resposta:** sem a marca, 2, e uma está errada. Com a marca, 1. A outra saída é descomprimir desde o começo, o que perde a vantagem.

## Huffman adaptativo

### 15. Comprimir `CCAC`
**Enunciado.** O alfabeto é A, B e C. Os códigos começam em A = 1, B = 00 e C = 01, e cada letra vale 1. Comprima `CCAC`.

**Resolução.** No começo, a fila de pesos é: raiz 3, o par de B e C com 2, A com 1, B com 1, C com 1.

1. **C** sai como `01`. O primeiro da fila com peso 1 é o A. O C troca de lugar com ele e passa a valer 2. O pai dele é a raiz, que vai a 4. Agora C = `1`, B = `00` e A = `01`.
2. **C** sai como `1`. Ele vale 2, e o par de B e A também vale 2 e está na frente. Eles trocam, e o C vai a 3. Agora C = `0`, B = `10` e A = `11`.
3. **A** sai como `11`. Ele e o B valem 1, e o B está na frente. Eles trocam, e o A vai a 2. O pai vai a 3. Agora A = `10` e B = `11`.
4. **C** sai como `0`.

**Resposta:** `01 1 11 0`, ou `011110`. São 6 bits.

**Confira a volta:** com a mesma árvore do começo, `01` é C. Faça as mesmas trocas, e o próximo bit, `1`, também é C.

### 16. Um bit errado
**Enunciado.** No exercício 15, o primeiro bit chegou trocado: `111110`. O que lê quem descomprime? Compare com o Huffman comum.

**Resolução.** O primeiro `1` é lido como A, e não como C. O A já é o primeiro da fila com peso 1, e nada troca: ele só passa a valer 2. Quem lê segue com contagens que não são as de quem escreveu.

| Bits | Lê | Era |
|---|---|---|
| `1` | A | C |
| `1` | A | C |
| `11` | C | A |
| `10` | C | C |

**Resposta:** lê `AACC`, e não `CCAC`. Acertou só a última letra, e por sorte: as duas árvores já são diferentes. No Huffman comum, um bit errado também estraga algumas letras. Mas a tabela não muda, e muitas vezes a leitura volta a acertar mais adiante. No adaptativo, as contagens ficam diferentes até o fim.
