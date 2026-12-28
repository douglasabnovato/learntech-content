# Todos esperando todos: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O banco escolhe quem perde
O SQL Server percebe sozinho o círculo de espera. Ele escolhe uma das transações, a vítima, e a encerra com erro, para as outras andarem. O guia recomenda pegar os objetos sempre na mesma ordem e fazer transações curtas.

**O que fazer:** no seu programa, trate esse erro repetindo a transação inteira, e não só o último comando. Se ele se repete, compare a ordem em que cada parte do sistema pega as tabelas.

**Fonte:** [Microsoft, guia de impasses do SQL Server (em inglês)](https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-deadlocks-guide)
## 2. O aplicativo que não responde
No Android, se o aplicativo não reage a um toque em 5 segundos, o sistema o considera parado. Entre as causas que o guia lista está a linha principal presa num impasse com outra.

**O que fazer:** não espere tranca, rede nem disco na linha que cuida da tela. Leve o trabalho para outra linha e mostre que ele está em andamento.

**Fonte:** [Android, quando o aplicativo não responde (em inglês)](https://developer.android.com/topic/performance/vitals/anr)
## 3. A chave e a assinatura
**Exemplo nosso, inventado:** o depósito só entregava a chave com o recibo assinado. A tesoureira só assinava o recibo depois de ver o material, que estava trancado no depósito. A festa quase ficou sem som.

**O que fazer:** quando dois setores se esperam, desenhe as setas de quem precisa de quem. Se fecharem um círculo, escolha qual regra cede primeiro e escreva isso.
