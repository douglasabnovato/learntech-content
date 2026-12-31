# Infinitos de tamanhos diferentes: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Onze linhas no fundo da pilha
Em 22 de março de 2016, um programador retirou do npm os seus pacotes. Um deles, o left-pad, tinha 11 linhas: completava um texto com espaços à esquerda. Projetos no mundo todo pararam de instalar.

Quase ninguém tinha escolhido o left-pad. Babel, Webpack e React dependiam dele, de forma direta ou por meio de outros. É o **fecho transitivo**: a lista do que você usa é maior do que a que você escreveu. O pacote voltou cerca de duas horas depois. Depois disso, o npm passou a impedir que se apagasse um pacote com mais de 24 horas do qual outro projeto dependesse.

**Fonte:** [Incidente do left-pad, Wikipédia](https://en.wikipedia.org/wiki/Npm_left-pad_incident), em inglês

## 2. O cadastro que juntou a cidade
**Exemplo nosso.** Um sistema juntava clientes com nomes "parecidos". Cada junção parecia certa. No fim, havia um grupo com 340 pessoas, ligadas de parecido em parecido. Trocaram a regra por igualdade de documento, que é transitiva, e deixaram os parecidos para uma pessoa conferir.

## 3. Quem mais quebra?
**Exemplo nosso.** Antes de mudar uma função, uma equipe olhava quem a chamava: três lugares. Um script passou a seguir as setas até o fim: vinte e sete. A mudança não deixou de ser feita. Foi testada em outros lugares.
