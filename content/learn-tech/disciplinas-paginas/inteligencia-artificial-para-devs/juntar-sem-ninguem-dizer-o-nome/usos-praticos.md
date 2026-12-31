# Juntar sem ninguém dizer o nome: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Nasceu para mandar som
Stuart Lloyd, dos Laboratórios Bell, propôs o algoritmo do k-médias em 1957, como técnica para representar sinais por pulsos. Só saiu numa revista em 1982.

**O que fazer:** quando houver valores demais, experimente trocar cada um pelo centro mais próximo. É assim que se reduz a quantidade de cores de uma imagem.

**Fonte:** [Wikipédia, k-means (em inglês)](https://en.wikipedia.org/wiki/K-means_clustering)
## 2. A ferramenta avisa sobre o começo
O manual do scikit-learn diz que o k-médias sempre termina, mas pode parar num resultado que só é bom ali por perto, e que isso depende muito do começo. Por isso, é comum repetir a conta com outros começos. Há também um jeito de sortear centros afastados, o k-means++.

**O que fazer:** veja quantos começos a sua ferramenta testa por padrão. Se for um só, aumente e compare o aperto.

**Fonte:** [scikit-learn, agrupamento (em inglês)](https://scikit-learn.org/stable/modules/clustering.html)
## 3. Os clientes “tipo 2”
**Exemplo nosso, inventado:** uma loja agrupou os clientes e criou uma promoção para cada grupo. Meses depois, descobriu que o grupo 2 era só o de cadastro sem idade, preenchida com zero.

**O que fazer:** abra cinco itens de cada grupo antes de dar um nome a ele. Procure zeros e vazios.
