# Sem tirar o lápis: usos práticos

A fonte foi lida em 29/12/2026.

## 1. Dez perguntas para 675 suspeitos
Um defeito apareceu, e há centenas de versões entre a última boa e a primeira ruim. O `git bisect` faz a caça deste capítulo: testa a do meio, fica com a metade em que o resultado troca e repete. No exemplo do manual, com 675 versões por testar, ele avisa que faltam cerca de 10 passos.

Um roteiro pode responder sozinho, com `git bisect run`: sair com 0 quer dizer boa. A hipótese é a mesma daqui: que haja **uma** troca, de boa para ruim. Se o defeito entrou, saiu e voltou, a caça acha uma das trocas, e não todas.

**Fonte:** manual do Git, [git-bisect](https://git-scm.com/docs/git-bisect), em inglês. O último parágrafo, na parte da hipótese, é nosso.

## 2. A porta que pulava
**Exemplo nosso.** Num jogo, uma porta sobe em dois trechos de animação. O primeiro acaba na altura 200, e o segundo começa em 210. No meio do movimento, a porta dá um tranco.

A posição tem um salto na emenda. Quem programou mudou a duração, trocou a curva, e nada. Bastava comparar os dois lados: o fim de um trecho tem de ser o começo do outro.

## 3. O volume que não acorda o bebê
**Exemplo nosso.** O som vai de 0 a 100. Qual é o maior volume que não acorda o bebê? Testar de um em um levaria a noite toda. Pela metade, 7 tentativas bastam, porque 2⁷ = 128.

Funciona se mais volume nunca acorda menos. Num dia de porta batendo, a resposta muda sozinha, e a caça se perde.
