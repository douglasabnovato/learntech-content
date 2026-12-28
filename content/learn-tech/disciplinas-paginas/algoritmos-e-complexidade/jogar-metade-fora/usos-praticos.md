# Jogar metade fora: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Em que versão o erro entrou?
Um programa funcionava há meses e hoje falha. Entre a versão boa e a ruim, há centenas de outras. Testar uma a uma leva dias.

O comando `git bisect` faz a busca deste capítulo. Você diz uma versão boa e uma ruim. Ele mostra a do meio, você testa e responde, e metade sai de cena. No exemplo do manual, são 675 versões por testar e cerca de 10 passos.

A conta bate: 2¹⁰ = 1.024, que cobre as 675. Só funciona porque há uma fronteira: antes dela, tudo bom; depois, tudo ruim.

**Fonte:** [Git, manual do git bisect](https://git-scm.com/docs/git-bisect)

## 2. O erro que esperou nove anos
Em 2006, Joshua Bloch contou que a busca binária que ele tinha escrito para a biblioteca do Java falhava com listas enormes. O problema estava numa conta inocente: `(ini + fim) / 2`. Com números muito grandes, a soma passava do maior inteiro e ficava negativa.

O conserto é somar menos: `ini + (fim - ini) / 2` dá o mesmo meio, sem passar do limite. Em Java, a divisão entre inteiros já descarta a parte quebrada.

E o código do capítulo? O JavaScript guarda inteiros muito maiores do que qualquer lista possível, e a soma não passa do limite. Mas ele não descarta a parte quebrada sozinho: por isso, o `Math.floor`.

O relato é uma aula sobre confiar demais em código famoso. O teste com listas pequenas nunca mostraria o erro.

**Fonte:** [Google Research, relato de Joshua Bloch](https://research.google/blog/extra-extra-read-all-about-it-nearly-all-binary-searches-and-mergesorts-are-broken/)

## 3. A linguagem já traz pronta
Antes de escrever a sua, veja se a linguagem tem uma. O Python traz o módulo `bisect`, que devolve justamente a **fronteira**: o lugar em que um valor novo entraria sem estragar a ordem.

Há duas versões, e a diferença só aparece quando o valor se repete. `bisect_left` responde o lugar **antes** dos iguais; `bisect_right`, o lugar **depois** deles. Na prateleira do capítulo, para o 91, seriam as posições 6 e 8. A diferença entre as duas é a quantidade de repetidos: 2.

**Fonte:** [Python, módulo bisect](https://docs.python.org/3/library/bisect.html)
