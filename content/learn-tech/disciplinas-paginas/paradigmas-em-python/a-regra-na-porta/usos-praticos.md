# A regra na porta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A data que ninguém altera por dentro
No Python, os objetos de data e hora são imutáveis: não há comando que mude o dia de uma data que já existe. Quem quer outro dia recebe um objeto novo.

**O que fazer:** em dados que viajam por muitas partes do programa, faça o mesmo. Uma `dataclass` com `frozen=True` recusa mudanças depois de criada.

**Fonte:** [Python, módulo datetime (em inglês)](https://docs.python.org/3/library/datetime.html)
## 2. Primeiro as escolhas, depois os dados
No scikit-learn, o objeto do modelo nasce só com as escolhas de quem o cria. Os dados entram depois, pelo método `fit`. O guia pede que a criação só guarde os parâmetros, e que a conferência deles fique para o `fit`.

**O que fazer:** repare que esta é outra escolha, diferente da caixa d'água, que confere ao nascer. No seu projeto, decida em qual porta fica a regra e escreva isso na classe.

**Fonte:** [scikit-learn, como criar um modelo (em inglês)](https://scikit-learn.org/stable/developers/develop.html)
## 3. A sala com trinta lugares
O sistema de um curso guarda o número de inscritos num campo aberto. Três telas somam 1 nele, e só duas conferem se há vaga. Um dia, a sala tem 33 pessoas para 30 cadeiras.

**O que fazer:** crie um único pedido, `inscrever`, que confere a vaga e soma. Faça as três telas usarem esse pedido.

**Exemplo nosso, inventado:** o curso e a sala.
