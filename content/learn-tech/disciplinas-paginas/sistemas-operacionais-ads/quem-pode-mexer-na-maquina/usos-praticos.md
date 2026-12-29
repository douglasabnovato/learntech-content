# Quem pode mexer na máquina: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Ver os pedidos no balcão
No Linux, o comando `strace` roda um programa e anota cada chamada de sistema que ele faz: o nome, o que foi pedido e a resposta. O manual o indica para problemas em programas de que não se tem o código.

**O que fazer:** um programa diz só “não consegui abrir”? Rode-o com o `strace` e procure a última chamada que voltou com erro. Ela mostra o arquivo que ele tentou abrir.

**Fonte:** [strace(1), manual do Linux (em inglês)](https://man7.org/linux/man-pages/man1/strace.1.html)
## 2. Um poder de cada vez
Desde a versão 2.2, o Linux divide os poderes do administrador em pedaços, as *capabilities*. Uma delas, por exemplo, só deixa atender em portas de rede abaixo de 1024.

**O que fazer:** antes de rodar um serviço como administrador, descubra para que ele quer esse poder. Se for só para a porta, dê só esse pedaço.

**Fonte:** [capabilities(7), manual do Linux (em inglês)](https://man7.org/linux/man-pages/man7/capabilities.7.html)
## 3. O pedido de senha no meio da aula
**Exemplo nosso, inventado:** um aluno baixou um programa de desenho, e o computador pediu a senha de administrador. A professora perguntou o que um programa de desenho faria com esse poder. Ninguém soube, e a turma usou a versão que não pedia nada.

**O que fazer:** quando a senha for pedida, leia o nome de quem pede e responda em voz alta para quê. Sem resposta, cancele.
