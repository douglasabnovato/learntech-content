# Só os k primeiros e o sorteio justo: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A primeira página de uma busca
Uma loja mostra os 10 produtos mais vendidos, entre milhares. No banco de dados, isso é um pedido em ordem com um limite: `ORDER BY` com `LIMIT`. O manual do PostgreSQL explica que, sem um índice, ele precisa passar por todos os dados para saber quais são os primeiros. Com um índice na mesma ordem, busca só esses e nem olha o resto.

O Python tem a função pronta: `heapq.nlargest`. A documentação dá o mesmo conselho deste capítulo. Ela serve para poucos. Para muitos, é melhor ordenar. Para um só, use `max`.

**Fontes:** manual do PostgreSQL, [Indexes and ORDER BY](https://www.postgresql.org/docs/current/indexes-ordering.html); documentação do Python, [heapq](https://docs.python.org/3/library/heapq.html)

## 2. A tela que deveria ser sorteada
Em 2010, a Microsoft passou a mostrar na Europa uma tela para escolher o navegador, com a ordem sorteada. Rob Weir repetiu o sorteio 10.000 vezes no Internet Explorer. Eram 5 lugares, e cada navegador deveria aparecer em cada um perto de 2.000 vezes. O próprio Internet Explorer caiu no último lugar 5.034 vezes.

O programa ordenava a lista com uma comparação sorteada, o terceiro erro da tabela do resumo. Trocado pelo Fisher-Yates, o desvio sumiu. Segundo o texto, o site foi corrigido em 6 de março de 2010.

**Fonte:** Rob Weir, [Doing the Microsoft Shuffle](https://www.robweir.com/blog/2010/02/microsoft-random-browser-ballot.html)

## 3. Embaralhar sem fazer a conta
O `random.shuffle` do Python embaralha uma lista, e o `random.sample` tira k valores sem repetir. A documentação traz dois avisos que valem para qualquer linguagem:
- esses geradores não servem para segurança. Para isso, há o módulo `secrets`;
- numa lista comprida, há mais ordens do que o gerador consegue produzir. A maioria delas nunca sai.

No C++, o `std::nth_element` acha o k-ésimo sem ordenar tudo, com custo médio proporcional a n. E o gerador deste capítulo está na biblioteca, com o nome `std::minstd_rand0`.

**Fontes:** documentação do Python, [random](https://docs.python.org/3/library/random.html); cppreference, [nth_element](https://en.cppreference.com/w/cpp/algorithm/nth_element) e [linear_congruential_engine](https://en.cppreference.com/w/cpp/numeric/random/linear_congruential_engine)
