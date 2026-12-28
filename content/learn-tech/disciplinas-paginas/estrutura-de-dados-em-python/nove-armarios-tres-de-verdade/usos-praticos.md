# Nove armários, três de verdade: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A armadilha que tem até página
A documentação do Python diz que isto costuma perseguir quem está começando: em `[[]] * 3`, as três posições levam à mesma lista vazia. Mexer em uma aparece nas três.

**O que fazer:** procure `] *` no seu código, e veja se há uma lista dentro da outra, como em `[[None] * 8] * 5`. Troque o vezes de fora por um `for`: `[[] for _ in range(3)]`.

**Fonte:** [Python, operações de sequência](https://docs.python.org/3/library/stdtypes.html#common-sequence-operations)
## 2. A cópia que copia demais
O módulo `copy` explica as duas cópias. A rasa cria outra lista e aproveita as coisas que estavam dentro. A funda copia tudo, e por isso pode copiar demais, até o que devia ser dividido entre as duas.

**O que fazer:** antes de escolher, pergunte o que vai mudar. Só a lista de fora? Rasa. Também o que está dentro? Funda.

**Fonte:** [Python, cópia rasa e funda](https://docs.python.org/3/library/copy.html)
## 3. A semana inteira às nove
**Exemplo nosso:** a agenda de uma clínica foi criada com `[[None] * 8] * 5`, cinco dias de oito horários. A primeira pessoa marcou segunda, às 9h, e a semana toda ficou ocupada às 9h.

**O que fazer:** depois de criar uma tabela, mude uma casa e mostre a tabela inteira. Se mudar mais de uma, há fileira repetida.
