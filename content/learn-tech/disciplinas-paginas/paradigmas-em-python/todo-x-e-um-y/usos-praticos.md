# Todo X é um Y?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A herança que muda o banco
No Django, há mais de um jeito de herdar. Com a classe mãe abstrata, só as filhas viram tabela, com os campos da mãe dentro. Com a herança de várias tabelas, cada classe tem a sua.

**O que fazer:** antes de herdar um modelo, responda: a mãe existe sozinha no cadastro? Se não existe, faça-a abstrata.

**Fonte:** [Django, herança entre modelos (em inglês)](https://docs.djangoproject.com/en/stable/topics/db/models/#model-inheritance)
## 2. Escreva dois métodos e ganhe o resto
O Python traz classes abstratas prontas para coleções. Quem herda de `Sequence` precisa escrever só dois métodos: pegar um item e dizer o tamanho. A busca, a repetição e a ordem inversa vêm da mãe.

**O que fazer:** se a sua classe se comporta como uma lista que não muda, herde de `collections.abc.Sequence`. Se esquecer um dos dois métodos, o erro aparece ao criar o objeto.

**Fonte:** [Python, classes abstratas para coleções (em inglês)](https://docs.python.org/3/library/collections.abc.html)
## 3. O aviso que vai por três caminhos
Um posto de saúde avisa a consulta por mensagem, por e-mail ou por ligação. O programa tem um `if` para cada caminho em cinco lugares diferentes, e alguém quer acrescentar o quarto.

**O que fazer:** crie uma classe por caminho, todas com o método `enviar`. Quem avisa chama `enviar`, sem perguntar qual é.

**Exemplo nosso, inventado:** o posto e os avisos.
