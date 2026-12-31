# A fila não avisa antes de explodir: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A cópia que falhava em silêncio
Em 31 de janeiro de 2017, dados do GitLab foram apagados por engano. Na hora de voltar, a cópia diária não existia: a pasta onde ela deveria estar estava **vazia**. O programa que copiava era de uma versão diferente da do banco, e falhava. O aviso de falha ia por e-mail, e o e-mail era recusado no caminho.

Salvou uma cópia do disco, de 6 horas antes. Perderam-se mais de **6 horas** de mudanças, e o site ficou fora cerca de **18 horas**, quase todas copiando dados de um disco lento. A empresa contou tudo em público. Uma das causas que listou: ninguém era responsável por **testar** a volta.

**Fonte:** [GitLab, relato da queda de 31 de janeiro](https://about.gitlab.com/blog/postmortem-of-database-outage-of-january-31/), em inglês

## 2. A equipe sem folga
**Exemplo nosso.** Uma equipe de quatro pessoas tinha a agenda 100% cheia. Uma ficou dois dias doente, e o atraso durou cinco semanas. No mês seguinte, planejaram 80%. Entregaram a mesma quantidade, e pararam de avisar atraso.

## 3. A matrícula tem data
**Exemplo nosso.** O sistema de uma escola usava 10% da máquina o ano todo e caía no dia da matrícula. Em vez de um servidor maior, dividiram: cada turma tem a sua hora, e os relatórios ficam desligados naquele dia.
