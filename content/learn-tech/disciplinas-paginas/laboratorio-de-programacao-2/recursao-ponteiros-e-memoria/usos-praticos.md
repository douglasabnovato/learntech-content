# Recursão, ponteiros e memória: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O SQLite limita a própria recursão
O SQLite transforma cada expressão de uma consulta, como `a + b * c`, numa árvore, e percorre essa árvore com recursão. Uma expressão funda demais gastaria pilha demais.

Por isso, existe um limite de altura: **1.000** níveis, por padrão. Quem compila o SQLite pode mudar esse número.

O nosso exercício 1 tem um cuidado parecido: recusar o passo 0 **antes** de começar, porque com ele a recursão não caberia em pilha nenhuma.

**Fonte:** [SQLite, limites](https://www.sqlite.org/limits.html)

## 2. O `std::vector` também muda de lugar
O `push_back` põe um valor no fim do vetor. Se não há mais espaço, o vetor passa para outro bloco. A documentação avisa que, nesse caso, as referências e os iteradores guardados antes **deixam de valer**. É a cena "Erro: endereço velho", da [demonstração](/laboratorio/recursao-ponteiros-e-memoria), com a biblioteca no lugar do nosso código.

Ela também diz que o custo é constante **em média**: quase toda inclusão é barata, e poucas pagam a mudança. O quanto o bloco cresce não está nessa página. Dobrar é a nossa escolha.

**Fonte:** [cppreference, vector::push_back](https://en.cppreference.com/w/cpp/container/vector/push_back)

## 3. O produto escalar acha textos parecidos
Programas de inteligência artificial representam um texto por uma lista de números. Textos de assunto parecido tendem a ficar com listas parecidas, e o produto escalar é uma forma de comparar duas delas.

O **pgvector** leva isso para o banco de dados PostgreSQL. Ele oferece várias distâncias. Quando as listas têm comprimento 1, a documentação recomenda o produto escalar como a mais rápida na busca exata.

Um detalhe curioso: o operador dele devolve o resultado com o **sinal trocado**. O índice do PostgreSQL só busca do menor para o maior, e assim o mais parecido vem primeiro.

**Fonte:** [pgvector, documentação do projeto](https://github.com/pgvector/pgvector)
