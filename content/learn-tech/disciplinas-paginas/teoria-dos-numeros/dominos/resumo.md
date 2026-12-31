# Dominós

Só há selos de 4 e de 5 reais. Dá para pagar qualquer valor inteiro a partir de 12? São infinitos valores, e ninguém vai testar todos. Mas dá para provar com quatro contas e uma frase.

**Antes de começar:** jeitos de provar e a indução mais simples, em [Por que é sempre assim?](/disciplinas/matematica-e-logica/por-que-e-sempre-assim).

## Observar não é provar
**Dedução** vai do geral ao caso. **Observar** muitos casos e apostar no geral é outra coisa, e engana. A conta n² + n + 41 dá um número primo para n = 0, 1, 2… até 39. Quarenta acertos seguidos. Nas contas em destaque desta disciplina, `*` é vezes e `^` é elevado a. Em n = 40, `40^2 + 40 + 41` = `41 * 41`. Falhou.

A **indução matemática** tem "indução" no nome, mas é dedução: prova todos.

## A ideia central: três formas da mesma ideia

| Princípio | O que se prova |
|---|---|
| **primeira forma** | vale no primeiro; e, se vale em k, vale em k + 1 |
| **segunda forma** | vale no primeiro; e, se vale em **todos** até k, vale em k + 1 |
| **boa ordenação** | todo conjunto não vazio de naturais tem um **menor** elemento |

A segunda serve quando o caso seguinte não depende só do vizinho.

**As três são equivalentes:** aceite uma, e as outras saem. Em círculo:

- **Da boa ordenação sai a segunda forma.** Suponha que a afirmação falhe em algum lugar. O menor lugar em que falha não é o primeiro, já conferido. Em todos antes dele, vale. Então o passo diz que vale nele também. Contradição.
- **Da segunda sai a primeira.** Quem prova o passo usando só o vizinho k também o prova quando pode usar todos até k.
- **Da primeira sai a boa ordenação.** Seja A um conjunto de naturais **sem** menor elemento. Mostre, por indução, que nenhum número até n está em A. O 0 não está, ou seria o menor. Se nenhum até k está, k + 1 também não: seria o menor. Então A é vazio.

## Exemplo completo: os selos
**Primeiros casos.** 12 = 4 + 4 + 4. 13 = 4 + 4 + 5. 14 = 4 + 5 + 5. 15 = 5 + 5 + 5.

**O passo.** Tome um valor n de 16 em diante, e suponha que todos de 12 até n − 1 dão certo. Então n − 4 dá certo, porque é pelo menos 12. Junte um selo de 4. Pronto: n dá certo.

Foram precisos **quatro** primeiros casos, porque o passo volta quatro casas. Com um só, 13 ficaria sem apoio. E 11 não dá mesmo.

A [demonstração](/laboratorio/dominos) paga valores com selos de 4 e 5, derruba um palpite de quarenta acertos e acha o furo da prova dos cavalos.

## A boa ordenação em ação: o menor culpado
Suponha que a afirmação falhe em algum lugar. Então há um **menor** lugar em que falha. Mostre que isso é impossível, em geral achando um menor ainda.

**A raiz de 2 não é fração.** Se fosse a/b, então b·raiz(2) = a seria inteiro: o conjunto dos naturais b, a partir de 1, com essa propriedade não seria vazio. Tome o menor deles. Olhe c = b·raiz(2) − b. É inteiro, é maior que 0 e é **menor** que b, porque raiz(2) − 1 está entre 0 e 1. E c·raiz(2) = 2b − b·raiz(2), que é inteiro. Achamos um menor. Impossível.

## Uma prova falsa
"Todos os cavalos têm a mesma cor. Com um cavalo, é claro. Se vale para k, tome k + 1: tire um, e os k restantes têm a mesma cor; tire outro, idem. Logo, todos."

O erro está em passar de **1 para 2**. Os dois grupos de um cavalo não têm nenhum em comum, e nada liga as cores. O passo tem de valer para **todo** k a partir do primeiro.

## Passo a passo: uma indução
1. Escreva a afirmação com n.
2. Prove o primeiro caso. Qual é ele: 0, 1 ou 12?
3. Suponha em k, ou em todos até k. Escreva o que isso dá.
4. Escreva o que se quer em k + 1.
5. Faça aparecer o caso anterior dentro do seguinte.
6. Quantas casas o passo volta? Prove tantos primeiros casos.
7. Teste o passo com o menor k.

## Para fazer hoje
Escolha outro par de selos e ache o maior valor que não dá para pagar.
