# Listas: partir e ordenar: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A lista pronta do C++ faz o mesmo
A `std::list` tem a própria função de ordenar. A `std::sort`, que serve para vetores, precisa saltar para qualquer posição, e uma lista não oferece isso.

A documentação da `list::sort` traz as três marcas do nosso método:
- faz cerca de **n log n** comparações;
- mantém a ordem dos valores iguais;
- não invalida quem guardava o lugar de um nó.

Outra função, a `splice`, passa nós de uma lista para outra **sem copiar nem mover** os valores. Só as setas mudam.

**Fontes:** cppreference, [list::sort](https://en.cppreference.com/w/cpp/container/list/sort) e [list::splice](https://en.cppreference.com/w/cpp/container/list/splice)

## 2. O núcleo do Linux avisa sobre a lista de origem
O [capítulo 6 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/listas#usos-praticos-e-fontes) mostra as listas do Linux. Elas têm uma função que despeja uma lista inteira dentro de outra, a `list_splice`.

A documentação faz um alerta: ela **não arruma a lista de origem**. Quem percorrer a lista antiga depois disso entra num laço sem fim. Para quem ainda vai usá-la, existe a `list_splice_init`, que também esvazia a origem.

É o parente da cena "Erro: esquecer de cortar a seta", da [demonstração](/laboratorio/listas-partir-e-ordenar): os nós mudaram de dono, e o antigo não ficou sabendo.

**Fonte:** [Linux, listas encadeadas](https://docs.kernel.org/core-api/list.html)

## 3. Listas dentro de um banco de dados
O Redis é um banco de dados que trabalha na memória. Um dos tipos dele é a lista encadeada de textos, usada para pilhas, filas e tarefas que outro programa vai executar depois.

O custo que a documentação informa é o das listas deste capítulo:

| Comando | O que faz | Custo |
|---|---|---|
| `LPUSH` e `RPUSH` | põem um valor numa das pontas | constante |
| `LINDEX` | lê pela posição | cresce com os nós percorridos |
| `LTRIM` | tira valores das pontas | cresce com os que saem |

**Fonte:** [Redis, listas](https://redis.io/docs/latest/develop/data-types/lists/)
