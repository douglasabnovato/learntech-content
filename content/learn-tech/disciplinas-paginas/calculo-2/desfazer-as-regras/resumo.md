# Desfazer as regras

Derivar é seguir a receita. Integrar é provar o bolo e adivinhar a receita. Não há regra para o produto, nem para o quociente. O que há são dois jeitos de reconhecer que uma regra **passou** por ali.

**Antes de começar:** primitiva, do [capítulo 2](/disciplinas/calculo-2/o-atalho), e as [regras de derivação](/disciplinas/calculo-1/as-regras-do-jogo).

## A ideia central: duas regras ao contrário
- **Substituição** desfaz a regra da **cadeia**. Procure uma função **e a derivada dela**, multiplicando.
- **Por partes** desfaz a regra do **produto**. Troca uma integral difícil por outra, que se espera mais fácil.

## Exemplo completo: substituição
`(2x + 5) · cos(x² + 5x)`. Dentro do cosseno há x² + 5x, e do lado de fora está 2x + 5, a derivada dele. Chame u = x² + 5x. Então du = (2x + 5) dx, e sobra só o cosseno de u:

> `(2x + 5) · cos(x² + 5x)` tem primitiva `sen(x² + 5x)`

**Falta um número?** Pode acertar. Em `x³ · exp(−x⁴)`, a derivada de −x⁴ é −4x³, e só há x³. Multiplique e divida por −4:

> `x³ · exp(−x⁴)` tem primitiva `−exp(−x⁴)/4`

**Falta um x?** Não pode. `exp(−x²)` sozinha não sai assim. Ela não sai de jeito nenhum com as funções comuns.

**Troque também as pontas.** De 0 a 4, `x · raiz(x² + 9)`: com u = x² + 9, vai de 9 a 25. A integral de `x · raiz(x² + 9)` de 0 a 4 é `98/3`.

## Exemplo completo: por partes
Da regra do produto, passando um termo para o outro lado:

> integral de u·v' = u·v − integral de u'·v

Em `x · exp(x)`, escolha u = x, que fica mais simples ao derivar, e v' = exp(x). Sobra a integral de exp(x):

> `x · exp(x)` tem primitiva `x · exp(x) − exp(x)`

E se a escolha fosse a outra? Apareceria x²·exp(x)/2: pior que no começo. Piorou? Volte e troque.

**Para u,** prefira nesta ordem: logaritmo, arco-tangente, potência, seno ou cosseno, exponencial. É um conselho, e não uma lei.

A [demonstração](/laboratorio/desfazer-as-regras) acha a derivada de dentro, troca as pontas junto com a letra, compara duas escolhas por partes e explica duas respostas para a mesma conta.

## Passo a passo: qual usar?
1. Está na tabela, ou quase? Use.
2. Há algo e a derivada desse algo? Substituição.
3. É um produto de famílias diferentes, como x e seno? Por partes.
4. É um logaritmo sozinho? Por partes, com v' = 1.
5. Nenhuma? Veja o [capítulo 4](/disciplinas/calculo-2/quando-nada-encaixa).
6. Derive o resultado. Sempre.

## Para fazer hoje
Escolha uma função qualquer e derive. Dê o resultado a alguém e peça a primitiva.
