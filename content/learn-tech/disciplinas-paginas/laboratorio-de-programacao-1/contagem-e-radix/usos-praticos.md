# Contagem e radix: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O censo de 1890
Para contar a população dos Estados Unidos, os dados de cada pessoa viraram furos num cartão. A máquina de Herman Hollerith lia os furos e somava em 40 mostradores. Uma segunda máquina separava os cartões em até 24 grupos, de acordo com o lugar do furo, até 80 cartões por minuto.

Ninguém comparava um cartão com outro: o furo dizia o grupo. É a ideia da contagem, em que o valor já é o lugar.

**Fonte:** IBM, [The punched card tabulator](https://www.ibm.com/history/punched-card-tabulator)

## 2. A ordenação que escolhe sozinha
A biblioteca NumPy, do Python, tem uma ordenação estável, com `kind='stable'`. O manual diz que ela escolhe o método pelo tipo do dado: radix para inteiros e Timsort para o resto.

É a mesma pergunta deste capítulo: os valores são inteiros? Então dá para não comparar.

**Fonte:** manual do NumPy, [numpy.sort](https://numpy.org/doc/stable/reference/generated/numpy.sort.html)

## 3. Muito mais teste do que programa
O SQLite é um banco de dados. Segundo a página do projeto, há cerca de 590 linhas de teste para cada linha do programa. Um defeito relatado só é considerado resolvido depois que entram testes que o mostrariam.

Para testes dentro do próprio programa, o C tem o `assert`: se a condição for falsa, ele escreve o arquivo e a linha e encerra. Com `NDEBUG` definido, ele é desligado, e por isso não serve para conferir o que a pessoa digita. Para olhar um programa parado no meio, existe o GDB.

**Fontes:** SQLite, [How SQLite Is Tested](https://www.sqlite.org/testing.html); Microsoft, [assert](https://learn.microsoft.com/en-us/cpp/c-runtime-library/reference/assert-macro-assert-wassert); manual do GDB, [Summary](https://sourceware.org/gdb/current/onlinedocs/gdb.html/Summary.html)
