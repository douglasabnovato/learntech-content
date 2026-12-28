# Pôr em ordem, em pedaços: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A troca de método no V8
O motor do Chrome e do Node.js usava um quicksort. Ele é rápido na média, mas não é estável e tem um pior caso ruim. A equipe trocou por um método baseado em **intercalação**, e contou os motivos.

São os dois pontos deste capítulo: o pior caso depende do pivô, e a intercalação mantém a ordem dos empates quando, no empate, sai a caixa da esquerda.

**A ideia que se leva:** "mais rápido" não é a única pergunta. Pergunte também o que acontece no pior caso e nos empates.

**Fonte:** [V8, Getting things sorted in V8](https://v8.dev/blog/array-sort)

## 2. Dados de verdade vêm quase em ordem
Muitas listas de verdade já chegam com trechos em ordem: as vendas, por hora; o cadastro, por nome, com meia dúzia de nomes novos no fim.

O método do Python aproveita isso: procura os trechos que já estão em ordem, completa os curtos com a inserção e junta tudo. Quanto mais pronta a lista chega, menos ele trabalha. A explicação do autor acompanha o código.

**O que fazer:** antes de escolher um método, olhe como os seus dados costumam chegar.

**Fonte:** [CPython, listsort.txt](https://github.com/python/cpython/blob/main/Objects/listsort.txt)

## 3. O fechamento de doze lojas
**Exemplo nosso**, com números inventados. Doze lojas mandavam as vendas do dia, cada uma já em ordem de hora. O programa jogava tudo numa lista só e ordenava de novo.

Passou a **juntar** as doze, olhando só a primeira venda de cada uma e tirando a mais antiga. Duas coisas melhoraram:

- a ordem que já vinha pronta deixou de ser jogada fora;
- bastava ter na memória a frente de cada lista, e não as doze inteiras.
