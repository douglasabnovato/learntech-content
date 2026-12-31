# A conta longe do mundo: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Uma planilha maior que a memória
O leitor do módulo `csv` trata as linhas do arquivo conforme elas são pedidas, e devolve cada uma como uma lista de textos. Os números também chegam como texto, porque ele não converte nada sozinho.

**O que fazer:** use o leitor dentro de um `for` e some enquanto lê. Não faça `list(leitor)` com um arquivo enorme: isso traz tudo para a memória. E converta os números você mesmo.

**Fonte:** [Python, módulo csv (em inglês)](https://docs.python.org/3/library/csv.html)
## 2. Preparar, entregar e limpar
No pytest, uma função de preparo com `yield` cria o que o teste precisa e entrega. Quando o teste acaba, ela continua da linha seguinte e limpa. A documentação recomenda esse jeito.

**O que fazer:** se o teste cria um arquivo, ponha a criação antes do `yield` e a remoção depois. E veja se a conta testada não poderia ser pura, sem arquivo nenhum.

**Fonte:** [pytest, funções de preparo (em inglês)](https://docs.pytest.org/en/stable/how-to/fixtures.html)
## 3. O relatório que só funciona hoje
Um relatório de atrasos lê a data de hoje dentro da conta. Na segunda-feira, alguém quer refazer o de sexta e não consegue: o resultado sempre usa a data do dia.

**O que fazer:** receba a data como parâmetro. Quem chama passa a de hoje; quem confere passa a que quiser.

**Exemplo nosso, inventado:** o relatório de atrasos.
