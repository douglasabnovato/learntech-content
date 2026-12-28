# Do toque à lista: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O branco na rolagem
O manual do React Native avisa: a pessoa pode rolar mais depressa do que a lista desenha, e ver um pedaço em branco. Uma folga maior reduz o branco e gasta mais memória. Uma menor faz o contrário.

**O que fazer:** meça no aparelho mais fraco que as pessoas usam, e só então mexa na folga.

**Fonte:** [React Native, ajustes da FlatList](https://reactnative.dev/docs/optimizing-flatlist-configuration)
## 2. A marca que some
Segundo o manual, o que a linha guarda dentro dela se perde quando ela sai da área desenhada. Por isso ele pede que o dado more no item ou num lugar fora da lista.

**O que fazer:** marque um item, role até longe e volte. Se a marca sumiu, ela mora no lugar errado. Se mora fora da lista, passe-a também em `extraData`.

**Fonte:** [React Native, FlatList](https://reactnative.dev/docs/flatlist)
## 3. Trinta itens de teste
**Exemplo nosso:** a tela de clientes voa na mesa da equipe, com 30 nomes inventados. Na distribuidora, com 5.000, ela trava. Ninguém tinha testado com a quantidade de verdade.

**O que fazer:** gere dados falsos na quantidade real antes de mostrar a primeira versão.
