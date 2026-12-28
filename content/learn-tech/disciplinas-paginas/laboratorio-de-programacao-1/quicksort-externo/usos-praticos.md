# Quicksort externo: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O banco de dados que vai ao disco
No PostgreSQL, a configuração `work_mem` diz quanta memória uma ordenação pode usar. O valor de fábrica é 4 megabytes. Se não basta, o banco passa a usar arquivos temporários.

Dá para ver o que aconteceu. Com `EXPLAIN ANALYZE`, o banco mostra o método da ordenação, e se ela foi na memória ou no disco. Se uma consulta está lenta, vale olhar essa linha antes de mudar o código.

**Fontes:** manual do PostgreSQL, [Resource Consumption](https://www.postgresql.org/docs/current/runtime-config-resource.html) e [Using EXPLAIN](https://www.postgresql.org/docs/current/using-explain.html)

## 2. Ordenar um arquivo enorme no terminal
O comando `sort` do Linux ordena arquivos maiores que a memória. Três opções ajudam:

| Opção | O que muda |
|---|---|
| `-S 1G` | quanta memória ele usa |
| `-T /outro/disco` | onde ficam os arquivos temporários |
| `--batch-size=20` | quantos arquivos ele junta de cada vez |

Se o disco dos temporários enche no meio do trabalho, a opção `-T` resolve. É o espaço a mais que a intercalação pede, e o quicksort externo, não.

**Fonte:** manual do Linux, [sort](https://man7.org/linux/man-pages/man1/sort.1.html)

## 3. Uma fila que atende pelas duas pontas
A área do capítulo precisa entregar ora o menor, ora o maior. Uma estrutura assim se chama **fila de prioridade de duas pontas**. O quicksort externo é um dos usos conhecidos dela.

A nossa é um vetor em ordem: tirar o menor empurra todos os outros. Com poucos lugares, não faz diferença. Com milhares, há estruturas próprias, feitas com dois heaps ou com uma árvore equilibrada.

**Exemplo nosso:** uma central guarda na memória só as chamadas do meio da fila. A mais urgente sai para o atendimento, e a menos urgente, para uma lista de espera no disco.

**Fonte:** Wikipédia em inglês, [Double-ended priority queue](https://en.wikipedia.org/wiki/Double-ended_priority_queue)
