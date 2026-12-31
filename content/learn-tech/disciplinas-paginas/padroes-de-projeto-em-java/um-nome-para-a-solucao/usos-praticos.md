# Um nome para a solução que volta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O manual fala pelo nome
O manual do Spring, muito usado em Java na web, apresenta o seu núcleo dizendo que ele é desenhado em torno do padrão *front controller*: um ponto central recebe, e outras peças fazem o trabalho.

**O que fazer:** achou o nome de um padrão num manual? Leia o problema dele antes de continuar. O resto do texto fica mais fácil.

**Fonte:** [Spring, DispatcherServlet (em inglês)](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet.html)
## 2. A linguagem pode já trazer pronto
Peter Norvig mostrou que 16 dos 23 padrões do livro clássico ficam mais simples, ou somem, com recursos das linguagens Lisp e Dylan.

**O que fazer:** antes de escrever as classes de um padrão, procure se a sua linguagem já resolve aquilo com uma função ou com uma peça da biblioteca.

**Fonte:** [Wikipédia, Design Patterns (em inglês)](https://en.wikipedia.org/wiki/Design_Patterns)
## 3. O comentário que virou uma frase
**Exemplo nosso, inventado:** numa revisão, alguém escreveu: “isto está virando uma fachada com regra dentro”. Quem fez o código entendeu na hora e levou a regra para outro lugar.

**O que fazer:** use o nome quando a equipe o conhece. Se alguém não conhece, diga o problema em uma frase e ponha o nome depois.
