# A curva que imita a outra: usos práticos

A fonte foi lida em 29/12/2026.

## 1. O seno que vem na biblioteca
O código em C de uma biblioteca clássica de matemática, a fdlibm, está aberto. Para ângulos de até π/4, o seno é um polinômio de grau 13, só com potências ímpares. O comentário promete um erro relativo menor que 1 dividido por 2⁵⁸.

O primeiro coeficiente é −0,1666666666666663, quase −1/6. Quase: os números foram ajustados para espalhar o erro pelo trecho todo, em vez de concentrar a precisão no zero. E, se o ângulo é minúsculo, a função devolve o próprio x: a reta deste curso.

**Fonte:** Netlib, [k_sin.c](https://www.netlib.org/fdlibm/k_sin.c), em inglês. A explicação do ajuste é nossa.

## 2. O balanço do jogo
**Exemplo nosso.** Um jogo tem um balanço, e quem programou trocou sen(x) por x para poupar conta. Com 0,1 radiano, o erro é de 0,2%, e ninguém nota. Com 0,5 radiano, quase 29 graus, passa a 4,3%.

Quando deixaram o personagem se balançar mais alto, o balanço ficou estranho. A imitação tem região. Ao mudar o uso, confira se ainda se está nela.

## 3. Tirar 5% não é dividir por 1,05
**Exemplo nosso.** O preço com imposto de 5% é 100 reais. Qual era o preço sem ele? "Tire 5%": 95. A conta certa é 100 ÷ 1,05, que dá 95,24.

Trocar 1 ÷ (1 + x) por 1 − x é parar no grau 1. Com 5%, faltam 24 centavos. Com 30%, a reta diz 70, e o certo é 76,92. Com mais um termo, 1 − x + x², dá 79. Longe do zero, nem o segundo termo salva.
