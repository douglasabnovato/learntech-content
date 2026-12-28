# Onde cabe?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A mensagem da pilha cheia
No navegador, uma função que chama a si mesma sem parar termina em erro: “Maximum call stack size exceeded”, no Chrome, ou “too much recursion”, no Firefox. O MDN aponta duas causas: chamadas demais ou a falta do caso que faz parar.

**O que fazer:** ao ver essa mensagem, não procure falta de memória. Olhe os nomes repetidos na lista de chamadas e confira qual caso deveria encerrar a função.

**Fonte:** [MDN, recursão demais (em inglês)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Too_much_recursion)
## 2. Apaguei linhas, e a tabela não encolheu
No PostgreSQL, a limpeza comum, o `VACUUM`, marca o espaço das linhas apagadas para ser usado de novo. Em geral, ela não devolve esse espaço ao sistema. O `VACUUM FULL` recupera mais, mas é bem mais lento, ninguém usa a tabela enquanto ele roda, e ele precisa de espaço para uma cópia nova dela.

**O que fazer:** depois de uma grande limpeza, não estranhe o tamanho do arquivo. Pergunte se a tabela vai voltar a crescer. Se vai, deixe o espaço lá. Não rode o `VACUUM FULL` em horário de uso nem com o disco já cheio.

**Fonte:** [PostgreSQL, limpeza de rotina (em inglês)](https://www.postgresql.org/docs/current/routine-vacuuming.html)
## 3. O armário do som
**Exemplo nosso, inventado:** sobravam quatro vãos no armário, e a caixa de som nova não entrava em nenhum. Trocaram as caixas soltas por caixotes do mesmo tamanho, e tudo passou a caber em qualquer vão.

**O que fazer:** quando o espaço existe mas não serve, pense em padronizar o tamanho antes de comprar outro armário.
