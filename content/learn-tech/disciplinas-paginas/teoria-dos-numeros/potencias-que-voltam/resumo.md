# Potências que voltam

Embaralhe um baralho sempre do mesmo jeito. Uma hora, ele volta à ordem do começo. Com potências é igual: multiplique por 3 sem parar, módulo 7, e você volta ao 1. Saber **quando** volta é o que faz funcionar a compra segura pela internet.

**Antes de começar:** congruências, do [capítulo 7](/disciplinas/teoria-dos-numeros/a-conta-do-relogio).

## A ideia central: o pequeno teorema de Fermat
Se p é primo e não divide a:

> aᵖ⁻¹ ≡ 1 (mod p)

**Por quê?** Multiplique 1, 2, …, p − 1 por a. Módulo p, nenhum dá 0, e nenhum se repete, porque se pode cortar o a. São os **mesmos números**, em outra ordem. Então os produtos são iguais:

> aᵖ⁻¹ × (p − 1)! ≡ (p − 1)! (mod p)

p não divide (p − 1)!. Corte.

Vale também assim, sem condição: aᵖ ≡ a (mod p).

## Exemplo completo: 2¹⁰⁰ por 13
`2^12 ≡ 1 (mod 13)`. Então o expoente se reduz módulo **12**: 100 = 8 × 12 + 4. Sobra 2⁴ = 16.

> `2^100 ≡ 3 (mod 13)`

A base se reduz módulo p. O expoente, módulo **p − 1**.

A [demonstração](/laboratorio/potencias-que-voltam) anda pelas potências até voltar ao 1, reduz o expoente e faz 3¹³ com cinco multiplicações.

## Wilson
Se p é primo, (p − 1)! ≡ −1 (mod p). Por exemplo, `1 * 2 * 3 * 4 * 5 * 6 ≡ -1 (mod 7)`.

**Por quê?** Cada número faz par com o seu inverso e some: 2 × 4 e 3 × 5. Sobram os que são inversos de si mesmos: x² ≡ 1, só 1 e −1.

O contrário também vale: se n > 1 é composto, não dá −1. É um teste **perfeito** de primo, e inútil: o fatorial é enorme.

## Euler: quando o módulo não é primo
**φ(n)** conta os números de 1 a n que são primos com n.

- p primo: φ(p) = p − 1;
- potência: φ(pᵏ) = pᵏ − pᵏ⁻¹;
- **a e b primos entre si:** φ(a·b) = φ(a) × φ(b). A prova sai da tabela do [capítulo 9](/disciplinas/teoria-dos-numeros/tres-pistas-um-numero).

φ(36) = φ(4) × φ(9) = 2 × 6 = **12**. São 1, 5, 7, 11, 13, 17, 19, 23, 25, 29, 31 e 35.

**Teorema de Euler:** se mdc(a, n) = 1, então a elevado a φ(n) ≡ 1 (mod n). Com n primo, é Fermat.

**Por quê?** Escolha um número de cada classe que é prima com n. É um **sistema reduzido de resíduos**, com φ(n) números. Módulo 10: 1, 3, 7 e 9. Multiplique todos por a. Continuam primos com n, e dois não caem na mesma classe, porque a tem inverso. São os mesmos, em outra ordem: por 3, dão 3, 9, 1 e 7. Os dois produtos são iguais módulo n. Corte o produto dos números, que é primo com n, e sobra a elevado a φ(n) ≡ 1.

> `5^12 ≡ 1 (mod 36)`

φ(n) **serve**, mas pode não ser a menor volta: `7^4 ≡ 1 (mod 100)`, e φ(100) = 40.

## Fermat ao contrário engana
Se 2ⁿ⁻¹ não é 1, n **não** é primo, e isso se sabe sem achar fator nenhum. Se é 1, talvez seja. O 341 passa, e é 11 × 31:

> `2^340 ≡ 1 (mod 341)`

É um **pseudoprimo**. Com base 3, ele cai. Mas há compostos que passam com todas as bases primas com eles, como o 561. Os testes de verdade usam uma versão mais dura.

## Potência grande, poucas contas
Para 3¹³, não multiplique 12 vezes. Eleve ao quadrado: 3, 3², 3⁴, 3⁸. E 13 = 8 + 4 + 1. São 5 multiplicações. Com expoente de 600 algarismos, uns poucos milhares, reduzindo sempre.

## Passo a passo: aⁿ módulo m
1. mdc(a, m) é 1? Se não, os teoremas não valem: reduza na mão.
2. m é primo? Use m − 1. Não é? φ(m).
3. Troque o expoente pelo resto.
4. Eleve ao quadrado e vá reduzindo.
5. Expoente negativo é o inverso: a elevado a φ(m) − 1.

## Para fazer hoje
Faça as potências de 3, módulo 7, até voltar ao 1. E as de 2? Voltaram antes?
