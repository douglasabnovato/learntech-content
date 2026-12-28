# Buscar sem recarregar: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O 404 que parece sucesso
O MDN explica que, com uma resposta de erro como a 404, o `fetch` entrega a resposta do mesmo jeito. Quem precisa conferir o número é o seu programa. O `ok` só é verdadeiro na faixa dos 200.

**O que fazer:** procure cada `fetch` do projeto e veja se há um `if (!resposta.ok)` antes de ler o conteúdo.

**Fonte:** [MDN, como usar o Fetch](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
## 2. Um erro para o resto
O manual britânico lembra: se o navegador não conhece um comando usado no JavaScript, dá erro, e o resto daquele código não roda.

**O que fazer:** deixe a busca funcionar com o formulário comum. O pedido sem recarregar é um conforto a mais, por cima.

**Fonte:** [GOV.UK, melhoria progressiva](https://www.gov.uk/service-manual/technology/using-progressive-enhancement)
## 3. O balcão da farmácia
**Exemplo nosso:** a atendente digita o remédio, e a lista pisca com resultados de buscas antigas. Ela já entregou o preço errado uma vez. Dois consertos resolvem: esperar a pessoa parar e numerar os pedidos.

**O que fazer:** na aba Rede, escolha uma conexão lenta e digite depressa. Veja se a lista é a do que está escrito na caixa.
