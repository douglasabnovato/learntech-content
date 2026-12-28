# Achar um texto: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O Python escolhe a busca pelo tamanho
Quando você escreve `"ANA" in texto`, o Python não usa sempre o mesmo algoritmo. O código dele, em C, olha os dois tamanhos:
- se o padrão tem uma letra só, usa uma busca de uma letra;
- se o texto ou o padrão são curtos, usa uma mistura de Boyer-Moore com Horspool, como a deste capítulo;
- se os dois são longos, pode usar outro algoritmo, o Two-Way, que não tem o pior caso ruim do Horspool.

Há ainda um caminho do meio: começa com os saltos e troca de algoritmo se aparecerem muitas coincidências parciais.

**Fonte:** [fastsearch.h](https://github.com/python/cpython/blob/main/Objects/stringlib/fastsearch.h), no código do Python

## 2. O grep é rápido porque não lê tudo
O `grep` procura um texto dentro de arquivos. O primeiro autor da versão do GNU contou por que ela é rápida, e resumiu em duas ideias: **não olhar todas as letras** e fazer pouca coisa com as que olha.

Para isso, usa Boyer-Moore: procura primeiro a última letra do padrão e usa uma tabela para saltar. Ele também não separa o arquivo em linhas antes de procurar. Só acha o começo e o fim da linha depois de uma ocorrência.

**Fonte:** Mike Haertel, [why GNU grep is fast](https://lists.freebsd.org/pipermail/freebsd-current/2010-August/019310.html), de 2010

## 3. O C++ já traz o Horspool
Desde o C++17, a biblioteca padrão tem o `std::boyer_moore_horspool_searcher`, em `<functional>`. Ele prepara a tabela uma vez, e o `std::search` faz a busca:
```cpp
auto lugar = std::search(texto.begin(), texto.end(),
    std::boyer_moore_horspool_searcher(padrao.begin(), padrao.end()));
```
Se não achar, `lugar` é igual a `texto.end()`. Num programa de verdade, prefira o da biblioteca. O código deste capítulo é para entender como ele funciona.

**Fonte:** cppreference, [std::boyer_moore_horspool_searcher](https://en.cppreference.com/w/cpp/utility/functional/boyer_moore_horspool_searcher)
