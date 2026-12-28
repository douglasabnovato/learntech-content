# Quicksort e Timsort: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. O navegador trocou um método pelo outro
O V8 é o motor de JavaScript do Chrome. Até 2018, o `sort` dele usava **Quicksort**, com inserção nos vetores curtos. O texto da equipe aponta os dois problemas deste capítulo: o método não é estável, e há um pior caso com custo n².

Na versão 7.0, do Chrome 70, o `sort` passou a usar o **Timsort**. A ordem entre iguais passou a se manter, e um vetor já em ordem custa só uma passada.

**Fonte:** V8, [Getting things sorted in V8](https://v8.dev/blog/array-sort)

## 2. Um defeito que se escondeu por anos
Em 2015, pesquisadores tentaram **provar**, com um programa chamado KeY, que o Timsort do Java estava certo. A prova não fechava, e o motivo era um defeito de verdade.

Era o caso do exercício 12: o programa conferia a regra só no topo da pilha. Com a regra quebrada mais abaixo, a pilha crescia além do previsto. Num vetor montado de propósito, com 67.108.864 posições, o programa parava com erro.

Os autores contam que os testes não tinham achado o defeito, porque ele só aparece em vetores enormes e com uma organização muito especial. Contam também que o código do Python tinha a mesma falha. O conserto é conferir um nível a mais, como faz a nossa função `arrumar`.

**Fonte:** de Gouw e outros, [OpenJDK's java.utils.Collection.sort() is broken: The good, the bad and the worst case](https://ir.cwi.nl/pub/23709), CAV 2015

## 3. O C++ oferece os dois tipos
A biblioteca do C++ separa as duas promessas:

| Função | Ordem entre iguais | Comparações |
|---|---|---|
| `std::sort` | não é garantida | da ordem de n log n |
| `std::stable_sort` | é mantida | da ordem de n log n, se houver memória extra; sem ela, mais: da ordem de n log² n |

Quem usa `std::sort` e espera que os empates fiquem no lugar pode ver tudo certo num teste pequeno e errado depois.

**Fontes:** cppreference, [std::sort](https://en.cppreference.com/w/cpp/algorithm/sort) e [std::stable_sort](https://en.cppreference.com/w/cpp/algorithm/stable_sort)
