# Estruturas: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A ficha de um arquivo
No Linux, tudo o que o sistema sabe sobre um arquivo cabe numa estrutura chamada `stat`. Entre os campos estão o tamanho, em `st_size`, e a hora da última mudança, em `st_mtim`.

Esse segundo campo é, ele mesmo, uma estrutura: uma ficha dentro de outra, como o voo e a hora de saída.

Um programa que lista os arquivos do maior para o menor é um vetor de fichas ordenado por um campo. O exemplo é nosso.

**Fonte:** [manual do Linux, stat(3type)](https://man7.org/linux/man-pages/man3/stat.3type.html)

## 2. Latitude ou longitude primeiro?
O GeoJSON é um formato comum para trocar pontos de um mapa. Nele, a posição é uma lista de números, sem nomes: **primeiro a longitude, depois a latitude**. Um terceiro número, opcional, é a altura em metros.

Quem fala "latitude e longitude" tende a escrever ao contrário, e o ponto vai parar em outro lugar do mundo. É a cena "valores na ordem errada".

Dentro do programa, uma estrutura com os campos `longitude` e `latitude` deixa a troca visível. A sugestão é nossa.

**Fonte:** RFC 7946, [seção 3.1.1](https://datatracker.ietf.org/doc/html/rfc7946#section-3.1.1), a ordem, e [seção 4](https://datatracker.ietf.org/doc/html/rfc7946#section-4), a altura em metros

## 3. A data do Windows
O Windows entrega a data e a hora numa estrutura, a `SYSTEMTIME`, com oito campos: ano, mês, dia da semana, dia, hora, minuto, segundo e milésimos.

A documentação avisa que ela **não confere** se a data existe. Nada impede de guardar 31 de abril.

Descrever a ficha não basta: alguém precisa validar os campos. No programa `data.c`, é a função `valida`.

**Fonte:** [Microsoft, SYSTEMTIME](https://learn.microsoft.com/en-us/windows/win32/api/minwinbase/ns-minwinbase-systemtime)
