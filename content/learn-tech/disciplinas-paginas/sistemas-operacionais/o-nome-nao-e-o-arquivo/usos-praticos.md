# O nome não é o arquivo: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O diário de um banco num arquivo só
O SQLite quer que uma gravação valha inteira ou não valha. Antes de mudar o banco, ele copia o conteúdo **antigo** das páginas para um segundo arquivo, o diário, e pede ao sistema para levá-lo ao disco. Só então mexe no banco.

A luz caiu no meio? Quem abrir o banco depois encontra o diário, põe de volta o conteúdo antigo, e a gravação pela metade some. No modo padrão, o instante em que a mudança passa a valer é aquele em que o diário é **apagado**.

**Fonte:** [SQLite, gravação inteira ou nenhuma](https://www.sqlite.org/atomiccommit.html), em inglês

## 2. O computador doado
**Exemplo nosso.** Uma escola apagou os arquivos de dez computadores antes de doá-los. Na primeira aula, a turma recuperou fotos com um programa gratuito. Só os nomes tinham sumido. Nos seguintes, o disco foi cifrado desde o primeiro dia, e a doação começa por destruir a chave.

## 3. Quarenta mil fotos numa pasta
**Exemplo nosso.** Um clube guardava todas as fotos numa pasta só. Abrir a pasta levava um minuto. Dividiram por ano e mês. Nenhuma foto mudou de lugar no disco: na mesma partição, só os nomes mudaram, e a troca levou segundos.
