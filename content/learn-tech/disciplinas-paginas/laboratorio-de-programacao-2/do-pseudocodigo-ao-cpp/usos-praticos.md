# Do pseudocódigo ao C++: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O `break` esquecido no kernel do Linux
Num `switch`, a falta de um `break` pode ser de propósito ou engano, e o código não diz qual dos dois é. As regras do kernel contam que esse descuido já causou uma longa lista de falhas.

Por isso, o kernel não aceita mais a passagem silenciosa de um caso para outro. Cada bloco precisa terminar com uma palavra que mostre a intenção, como `break`, `return` ou `fallthrough`, que quer dizer "é para seguir mesmo".

Em C++17, o mesmo aviso se escreve `[[fallthrough]];`. O `g++` ajuda: a opção `-Wextra` liga o alerta para os casos sem marca.

**Fontes:** [Linux, recursos em desuso](https://docs.kernel.org/process/deprecated.html) e [GCC, opções de aviso](https://gcc.gnu.org/onlinedocs/gcc/Warning-Options.html)

## 2. O `\0` que podia faltar
A função `strncpy`, de C, copia um texto com um limite de tamanho. Se o texto não cabe, ela enche o destino e **não põe o `\0`**. Quem lê depois passa do fim, como na cena "Erro: texto em C sem o fim", da [demonstração](/laboratorio/do-pseudocodigo-ao-cpp).

O kernel do Linux tirou a `strncpy` do próprio código e trocou todos os usos. Para textos comuns, a indicada é a `strscpy`, que sempre fecha o destino com o `\0`.

Em C++, o `std::string` evita esse problema no dia a dia.

**Fonte:** [Linux, recursos em desuso](https://docs.kernel.org/process/deprecated.html)

## 3. O SQLite faz o caminho contrário
O SQLite é um banco de dados escrito em mais de 100 arquivos em C. Quem desenvolve trabalha neles separados. Quem usa recebe um arquivo só, o `sqlite3.c`, com todos juntos.

| \ | Vários arquivos | Um arquivo só |
|---|---|---|
| Mudar uma parte | recompila pouco | recompila tudo |
| Velocidade do programa | a normal | 5% a 10% maior, segundo o projeto |

O ganho vem de o compilador enxergar todas as funções de uma vez. O preço é um arquivo de uns 238 mil linhas, que alguns depuradores não conseguem acompanhar.

A primeira linha da tabela é a regra deste capítulo, e não uma medida do projeto.

**Fonte:** [SQLite, The Amalgamation](https://sqlite.org/amalgamation.html)
