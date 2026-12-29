# O contador que perde visitas: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Quantas tarefas ao mesmo tempo?
O `ThreadPoolExecutor`, que reparte tarefas entre *threads*, usa por padrão o número de núcleos mais 4, com teto de 32. A documentação conta que ele costuma servir para tarefas que esperam rede ou disco.

**O que fazer:** comece com o padrão. Só aumente depois de medir, e confira se o site do outro lado aceita tantos pedidos juntos.

**Fonte:** [Python, módulo concurrent.futures (em inglês)](https://docs.python.org/3/library/concurrent.futures.html)
## 2. Saldo lido duas vezes
A lista de fraquezas CWE traz o caso de uma transferência: o programa lê o saldo, faz a conta e só depois grava. Dois pedidos ao mesmo tempo leem o mesmo saldo, e um dos descontos se perde.

**O que fazer:** onde há dinheiro ou vaga, só abrir uma transação não basta: no nível padrão de muitos bancos, duas podem ler o mesmo saldo. Confira e desconte num comando só, como `UPDATE conta SET saldo = saldo - 80 WHERE id = 1 AND saldo >= 80`, e veja se ele mudou uma linha. Ou trave a linha ao ler, com `SELECT ... FOR UPDATE`, nos bancos que têm esse comando. Teste mandando dois pedidos juntos, num ambiente de teste.

**Fontes:** [CWE-362, condição de corrida (em inglês)](https://cwe.mitre.org/data/definitions/362.html) e [PostgreSQL, níveis de isolamento (em inglês)](https://www.postgresql.org/docs/current/transaction-iso.html)
## 3. A rifa com dois números iguais
Uma rifa on-line mostra os números livres e grava a escolha. Duas pessoas escolhem o 17 no mesmo segundo, e as duas recebem a confirmação.

**O que fazer:** no banco, marque o número como único. Quem gravar em segundo lugar recebe um erro, e a tela pede outro número.

**Exemplo nosso, inventado:** a rifa.
