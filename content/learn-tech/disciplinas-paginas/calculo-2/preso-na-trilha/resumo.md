# Preso na trilha

O topo da montanha fica fora da trilha, e você não pode sair dela. Qual é o ponto mais alto **da trilha**? No mapa, dá para ver: é onde ela encosta numa curva de nível sem cruzá-la. Se cruzasse, bastava andar mais um pouco para subir.

**Antes de começar:** gradiente e pontos críticos, do [capítulo 8](/disciplinas/calculo-2/para-que-lado-subir).

## Existe um melhor?
O **teorema de Weierstrass** garante: uma função contínua, numa região **fechada** (com a borda) e **limitada** (cabe num círculo), tem um maior e um menor valor.

Tire uma condição, e a garantia some. Em x² + y² < 1, sem a borda, a função x não tem maior valor: chega perto de 1, e nunca é.

**Com a garantia, a busca é curta:** pontos críticos de dentro, e a borda.

**Exemplo completo.** x² + y² − 2x, no disco de raio 2.

- **dentro:** parciais 2x − 2 e 2y. Zero em (1, 0), com valor **−1**;
- **na borda:** x² + y² = 4, e a função vira 4 − 2x. Vai de 0, em (2, 0), a **8**, em (−2, 0).

Menor: −1. Maior: 8.

## A ideia central: na borda, as setas se alinham
E quando a borda não se deixa trocar assim? Quer-se o melhor de f, preso em g(x, y) = c. No melhor ponto, a trilha encosta na curva de nível de f. As duas têm a mesma tangente, e os gradientes, perpendiculares a ela, ficam **alinhados**:

> gradiente de f = λ × gradiente de g

São os **multiplicadores de Lagrange**. O λ é um número a descobrir. Vale onde o gradiente de g não é zero.

## Exemplo completo: 60 reais
A satisfação é xy, com x e y quantidades. Um custa 2, e o outro, 3. Há 60 reais: 2x + 3y = 60.

- em x: y = 2λ;
- em y: x = 3λ;
- na trilha: 2(3λ) + 3(2λ) = 60, e λ = 5.

**x = 15, y = 10**, com satisfação de 150. Nas pontas da trilha, sem um dos dois produtos, ela vale 0. Então 150 é mesmo o **maior**. Gastou-se metade em cada um: 30 e 30.

**O λ quer dizer algo.** É quanto o melhor valor melhora se a trilha afrouxar 1. Com 61 reais, o melhor passa a 155,04. Subiu perto de **5**. Economistas dizem "preço-sombra": é quanto vale mais um real de orçamento.

A [demonstração](/laboratorio/preso-na-trilha) percorre os 60 reais, alinha duas setas, afrouxa o orçamento e procura o maior valor dentro e na borda de um disco.

## Passo a passo: com restrição
1. O que se quer melhorar? O que prende?
2. A região é fechada e limitada? Então há resposta.
3. Pontos críticos de dentro.
4. Na borda: dá para trocar uma letra? Troque. Não dá? Lagrange.
5. Monte: uma equação por letra, mais a da trilha.
6. Há quinas, ou pontos em que o gradiente de g é zero? São candidatos também.
7. Calcule f em todos. Compare.

## Para fazer hoje
Num mapa com relevo, siga uma estrada com o dedo. Onde ela encosta numa linha sem cruzar?
