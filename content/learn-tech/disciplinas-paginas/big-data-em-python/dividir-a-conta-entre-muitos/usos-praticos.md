# Dividir a conta entre muitos: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Contar as palavras de uma biblioteca
O exemplo clássico do MapReduce é contar palavras. Cada máquina lê as suas linhas e solta um par para cada palavra: a palavra e quantas vezes ela apareceu ali. Depois, uma conta final soma os números de cada palavra.

Contar é das contas que se juntam bem. Por isso cada máquina pode adiantar a sua parte.

**O que fazer:** antes de dividir um relatório, escreva que par cada máquina solta. Se você não conseguir dizer qual é a chave e qual é o valor, a conta ainda não está pronta para ser dividida.

**Fonte:** [Wikipédia em inglês, *MapReduce*](https://en.wikipedia.org/wiki/MapReduce)
## 2. Dez mil vezes mais rápido, onze por cento de ganho
A página sobre a lei de Amdahl conta o caso de um programador que acelera em dez mil vezes uma parte do programa. A parte respondia por 10% do tempo. O programa inteiro ficou só 1,11 vez mais rápido.

**O que fazer:** meça quanto tempo cada etapa leva antes de melhorar qualquer uma. Comece pela que mais demora, e não pela mais fácil.

**Fonte:** [Wikipédia em inglês, lei de Amdahl](https://en.wikipedia.org/wiki/Amdahl%27s_law)
## 3. A nota média das entregas
**Exemplo nosso:** cada cidade manda a nota média dos entregadores, e a central tira a média das médias. Uma cidade com 4 entregas e nota 5 pesa tanto quanto outra com 4 mil entregas e nota 4. A média das médias dá 4,5; a certa fica em 4,0.

**O que fazer:** peça a cada cidade a soma das notas e a quantidade de entregas. Com esses dois números, a central calcula a média certa, por cidade, por estado ou de tudo.
