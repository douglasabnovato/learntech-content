# A etiqueta que leva direto: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O número que muda a cada vez
O dicionário do Python transforma a chave num número e, com ele, acha o lugar. As perguntas frequentes avisam que esse número depende também de uma semente do processo: de um dia para o outro, o `hash` do mesmo texto pode mudar.

**O que fazer:** nunca grave num arquivo o resultado de `hash()` para usar depois. Para isso, há funções do módulo `hashlib`.

**Fonte:** [Python, como os dicionários são feitos](https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented-in-cpython)
## 2. O índice que só sabe dizer “igual”
O PostgreSQL oferece um índice do tipo hash, que guarda um número calculado a partir do valor. O manual avisa: ele só serve para comparações de igualdade.

**O que fazer:** antes de criar um índice, escreva a pergunta. “Qual é o pedido 812?” é igualdade. “Pedidos de maio” é faixa, e pede outro tipo.

**Fonte:** [PostgreSQL, tipos de índice](https://www.postgresql.org/docs/current/indexes-types.html)
## 3. Duas planilhas que se cruzam
**Exemplo nosso:** para cada venda, um programa procurava o cliente numa lista de 50 mil. Montado uma vez um dicionário por código, cada venda passou a custar uma consulta, em vez de até 50 mil olhadas.

**O que fazer:** ache uma procura em lista dentro de uma repetição. Monte o dicionário antes dela.
