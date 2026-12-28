# Hashing: funções e colisões: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. Duas linguagens, duas respostas para a colisão
O dicionário do Python e o `HashMap` do Java são tabelas hash. Cada um escolheu um plano deste capítulo:

| \ | Python, `dict` | Java, `HashMap` |
|---|---|---|
| Colisão | endereçamento aberto | encadeamento |
| Cresce quando | 2/3 das casas estão em uso | a ocupação passa de 75% |
| Remoção | deixa uma marca, chamada *dummy* | tira da lista |

O Java tem um cuidado a mais. Se uma posição junta muitas chaves (o limite é 8), e a tabela já tem 64 posições ou mais, a lista vira uma **árvore**. Assim, uma posição cheia demais não deixa a busca tão lenta.

**Fontes:** o código do CPython, [dictobject.c](https://github.com/python/cpython/blob/main/Objects/dictobject.c), e o do OpenJDK, [HashMap.java](https://github.com/openjdk/jdk/blob/master/src/java.base/share/classes/java/util/HashMap.java)

## 2. Quando alguém escolhe as chaves de propósito
Um site guarda numa tabela os campos que chegam de um formulário. Quem conhece a função hash pode mandar milhares de nomes que caem na mesma posição. Cada inserção passa por todas as anteriores, e o servidor trava.

A defesa do Python é misturar um número **sorteado** ao cálculo do hash dos textos. O número muda a cada execução do programa, e quem ataca não sabe que nomes colidem. Isso é o padrão desde a versão 3.3.

Há um efeito que dá para ver: `hash("casa")` costuma dar um valor diferente cada vez que o programa roda.

**Fonte:** documentação do Python, [object.\_\_hash\_\_](https://docs.python.org/3/reference/datamodel.html#object.__hash__)

## 3. No Git, o nome vem do conteúdo
O Git guarda cada arquivo com um nome calculado a partir do que há nele. Ele junta um pequeno cabeçalho ao conteúdo e aplica uma função hash, a SHA-1. O resultado tem 40 caracteres:
- os 2 primeiros dão nome a uma pasta;
- os outros 38 dão nome ao arquivo.

Dois arquivos com o mesmo conteúdo têm o mesmo nome, e o Git guarda um só.

A função é de outro tipo. A SHA-1 não devolve uma posição numa tabela pequena, e sim um número de 160 bits. Colisões por acaso são tão raras que o Git usa o resultado como nome.

De propósito é outra história. Em 2017, pesquisadores mostraram duas entradas diferentes com a mesma SHA-1. O Git passou a usar uma versão reforçada, que resiste a esse ataque, e escolheu a SHA-256 para o lugar dela.

**Fontes:** Pro Git, [Git Internals: Git Objects](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects), e a documentação do Git, [hash-function-transition](https://git-scm.com/docs/hash-function-transition)
