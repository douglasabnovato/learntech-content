# O roteiro fixo e a visita: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Dois métodos e uma lista inteira
Para criar uma lista que não muda, o manual da `AbstractList` pede só dois métodos: `get` e `size`. O resto da lista já vem escrito e se apoia nos dois.

**O que fazer:** ao herdar de uma classe assim, leia no manual quais passos são seus. Escreva só esses, e teste a lista percorrendo do começo ao fim.

**Fonte:** [Java 21, AbstractList (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/AbstractList.html)
## 2. A pasta sai por último
O manual do `FileVisitor` mostra como percorrer uma árvore de pastas para apagá-la: cada arquivo no caminho, e a pasta só na saída, quando já está vazia.

**O que fazer:** antes de apagar de verdade, rode a mesma visita só escrevendo os nomes. Leia a lista, confira a pasta de partida e só então troque o passo.

**Fonte:** [Java 21, FileVisitor (em inglês)](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/nio/file/FileVisitor.html)
## 3. A linguagem que ninguém precisava
**Exemplo nosso, inventado:** uma equipe criou uma pequena linguagem para filtrar pedidos. Em seis meses, todos usavam só três frases.

**O que fazer:** comece com caixinhas de marcar para os filtros mais pedidos. Crie a linguagem só quando as misturas não couberem na tela. E nunca execute como código o que a pessoa digitou.
