# Dizer o mesmo com menos

Cem mil letras cabem em trezentas? Cabem, se forem a mesma frase repetida. E cem mil bytes sorteados? Esses **crescem** ao serem compactados. A diferença não está no programa. Está no quanto o texto surpreende.

**Antes de começar:** bytes, do [capítulo 1](/disciplinas/introducao-a-computacao/por-que-acao-virou-outra-palavra).

## A ideia central: o previsível não precisa ser dito
"Bom dia, tudo b…" Você já sabe o resto. Então ele quase não carrega informação. Compactar é gastar pouco com o que se espera e mais com o que surpreende.

**Primeira ideia: contar repetidos.** `BBBBBBBPPPBBBBBB` vira `7B3P6B`. Ótimo para desenho com áreas lisas. Péssimo para texto: `ABRACADABRA` vira `1A1B1R1A1C1A1D1A1B1R1A`, o **dobro**.

**Segunda ideia: código curto para o comum.** É o método de **Huffman**.

## Exemplo completo: ABRACADABRA
Conte: A aparece 5 vezes; B e R, 2; C e D, 1. Junte sempre os **dois mais raros**:

1. C e D: 2.
2. Agora há A 5, B 2, R 2 e CD 2. Junte B e CD: 4.
3. R 2 e o grupo de 4: 6.
4. A 5 e o grupo de 6: 11.

Descendo de volta, cada desvio é um 0 ou um 1:

| Letra | Vezes | Código |
|---|---|---|
| A | 5 | `0` |
| R | 2 | `10` |
| B | 2 | `110` |
| C | 1 | `1110` |
| D | 1 | `1111` |

O texto todo: `01101001110011110110100`. São **23 bits**. Com 8 por letra, seriam 88. Com o mínimo fixo para cinco letras, 3 por letra, seriam 33.

Não há separador, e não faz falta: nenhum código é o começo de outro. Leia da esquerda e só há um jeito.

Falta contar a **tabela**. Quem recebe precisa dela. Num texto de 11 letras, ela custa mais que a economia.

A [demonstração](/laboratorio/dizer-o-mesmo-com-menos) junta os grupos e lê os bits, um passo por vez. A árvore desse código, montada num programa, está em [Comprimir e indexar](/disciplinas/estrutura-de-dados-2/comprimir-e-indexar).

## Existe um limite
Claude Shannon mostrou quanto cada letra vale, em média, dado o quanto é comum. Aqui, 2,04 bits. Vezes 11: 22,4. Nenhum código que troque letra por letra usa menos, em média. O nosso, com 23, encostou.

Medido com o gzip, que junta as duas ideias e ainda acha trechos repetidos:

| Arquivo | Antes | Depois |
|---|---|---|
| a mesma frase, muitas vezes | 100.004 | **301** |
| bytes sorteados | 100.000 | **100.053** |

O tamanho exato muda um pouco com a versão do programa. O que não muda: o repetido encolhe muito, e o sorteado não encolhe.

Nenhum programa encolhe **tudo**. Se todo arquivo de 100 bytes virasse um de 99, dois deles teriam de virar o mesmo, e não haveria volta.

## Perder de propósito
Foto e música aceitam outra saída: jogar fora o que quase não se percebe. É o caso do JPEG e do MP3. Encolhe muito, e **não volta**. Salvar de novo e de novo piora. Para texto e contrato, só sem perda. Para exame médico, siga a regra do hospital.

## Passo a passo: vai compactar?
1. Pode perder algo? Se não, só método sem perda.
2. Já está compactado (foto, vídeo, zip)? Não adianta de novo.
3. Meça com um arquivo **seu**.
4. Conte o tempo de abrir, e não só o tamanho.
5. Confira a volta: abra e compare.
6. Vai cifrar também? Compacte **antes**. Cifrado parece sorteado.

## Para fazer hoje
Compacte um texto e uma foto. Compare os dois ganhos.
