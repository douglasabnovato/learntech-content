# Dois usuários ao mesmo tempo: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A transferência que o saldo esqueceu
A CWE, uma lista pública de fraquezas em programas, explica a condição de corrida com uma transferência entre contas. O programa lê o saldo, faz a conta e grava. Dois pedidos ao mesmo tempo leem o mesmo saldo, e a segunda gravação apaga a primeira: o dinheiro saiu duas vezes, e o saldo só mostra uma.

É o caso do ingresso, com dinheiro.

**O que fazer:** no seu código, procure o trio ler, decidir e gravar. Em cada um, pergunte o que acontece se outro pedido passar no meio.

**Fonte:** [CWE-362, condição de corrida](https://cwe.mitre.org/data/definitions/362.html)
## 2. Reservar a linha em Python
No Django, `select_for_update()` faz a consulta e trava as linhas até o fim da transação. É o `SELECT ... FOR UPDATE` deste capítulo, escrito em Python.

**O que fazer:** use a trava só quando a decisão não couber num `UPDATE` com condição. E solte logo: nada de esperar e-mail, rede ou pessoa com a linha presa.

**Fonte:** [Django, travar linhas](https://docs.djangoproject.com/en/stable/ref/models/querysets/#select-for-update)
## 3. Quando um arquivo só basta
O SQLite aceita quantos leitores vierem, mas só um gravando por vez. A própria documentação diz que, em muitos casos, isso não é problema: cada gravação é rápida, e as outras fazem fila.

Ela também diz quando sair: se muita gente grava ao mesmo tempo, é hora de um banco com servidor.

**O que fazer:** conte quantas pessoas gravam no mesmo segundo, e não quantas usam o sistema. O segundo número costuma ser muito maior.

**Fonte:** [SQLite, quando usar](https://www.sqlite.org/whentouse.html)
