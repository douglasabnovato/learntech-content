# A curva que passa perto

Cem medidas de um sensor barulhento. Passar uma curva por todas é desenhar o barulho. O que se quer é a tendência: uma curva simples, que erra um pouco em todas, e pouco no total.

**Antes de começar:** a reta que melhor passa, no exercício 6 de [Para que lado subir](/disciplinas/calculo-2/para-que-lado-subir), e o [capítulo 6](/disciplinas/calculo-numerico/eliminar-sem-se-queimar). Um sistema se escreve `[3 3 | 6; 3 5 | 9]`: depois da barra vem o lado direito.

## A ideia central: escolha a família, e a conta acha os números
Você escolhe as **formas**: 1, x, x², exp(x)… A conta acha **quanto** de cada uma, para a soma dos **quadrados** dos erros ser a menor possível.

Por que quadrados? Erros de sinais opostos não se cancelam, os grandes pesam mais, e a conta vira um **sistema linear**.

**As equações normais.** Cada casa da matriz é o produto de duas formas, somado nos pontos. Cada casa da direita, uma forma vezes y, somada. A matriz é simétrica: Cholesky.

## Exemplo completo: uma parábola (caso discreto)
Os pontos, inventados: (0, 1), (1, 2), (2, 2), (3, 5) e (4, 8). Formas 1, x e x²:

> o sistema `[5 10 30 | 18; 10 30 100 | 53; 30 100 354 | 183]` tem solução `(1,2; −0,3; 0,5)`

**y = 1,2 − 0,3x + 0,5x²**. A soma dos quadrados dos erros é **0,8**. Com a melhor reta, y = 0,2 + 1,7x, é **4,3**.

**A parábola é melhor?** O erro **nunca sobe** com mais formas. Com cinco, ele zera, e volta-se à interpolação. Pergunte se caiu o **bastante** para valer uma letra a mais, e teste em pontos que não entraram na conta.

## O caso contínuo
E se, em vez de pontos, há uma função num trecho inteiro? Troque a soma pela **integral**. A reta mais próxima de x², de 0 a 1:

> o sistema `[1 1/2 | 1/3; 1/2 1/3 | 1/4]` tem solução `(−1/6; 1)`

**y = x − 1/6.** Não é a tangente: ela erra pouco no trecho **todo**, e não só perto de um ponto.

## O caso não linear
"Linear" quer dizer que os **números procurados** entram sem expoente nem função. 1,2 − 0,3x + 0,5x² é linear neles. y = a·exp(bx) não é: o b está dentro da exponencial.

**O truque:** tome o logaritmo. ln(y) = ln(a) + bx é uma reta. Com quatro pontos inventados:

| x | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| y | 2,1 | 2,9 | 4,6 | 6,7 |

A reta de ln(y) tem inclinação 0,394 e ln(a) = 0,717. Então **y = 2,05·exp(0,394x)**: cresce **48%** por passo.

**O preço:** os erros medidos são os do **logaritmo**. Os valores pequenos ganham peso. Não é a mesma resposta que se teria com os erros de y. Serve bem quando o erro é uma porcentagem.

| Forma | Transforme em |
|---|---|
| y = a·exp(bx) | ln(y) contra x |
| y = a·xᵇ | ln(y) contra ln(x) |
| y = 1/(a + bx) | 1/y contra x |

A [demonstração](/laboratorio/a-curva-que-passa-perto) acha a melhor constante, compara uma reta com uma parábola, endireita uma exponencial com o logaritmo e mostra o estrago de um ponto errado.

## Passo a passo: ajustar
1. **Desenhe os pontos.** Sempre.
2. Que forma faz sentido para o fenômeno?
3. É linear nos números procurados? Se não, dá para transformar?
4. Monte as equações normais e resolva.
5. Desenhe os **erros**. Têm um desenho? Falta uma forma.
6. Há um ponto muito fora? Investigue antes de tirar.
7. Não use fora do trecho medido.

Com muitos graus, x, x², x³… ficam parecidos, e a matriz fica mal condicionada. As bibliotecas usam bases ortogonais ou QR.

## Para fazer hoje
Ajuste a olho uma reta nos gastos dos últimos meses. Que mês está fora? O que houve nele?
