# Servir uma página: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O primeiro site da lista
O guia do Apache explica como vários sites dividem o mesmo endereço IP: o navegador diz o nome no pedido. Se nenhum nome serve, responde o primeiro da configuração.

**O que fazer:** decida qual é o seu primeiro site. Uma página neutra é melhor do que mostrar, por engano, o site de outro cliente.

**Fonte:** [Apache, sites por nome](https://httpd.apache.org/docs/2.4/vhosts/name-based.html)
## 2. Ler o registro antes do problema
As dicas de segurança do Apache recomendam olhar os registros com regularidade. Eles só contam o que já passou, mas mostram que ataques foram tentados e se a configuração segurou.

**O que fazer:** abra o registro num dia calmo. Só reconhece o estranho quem já viu o normal.

**Fonte:** [Apache, dicas de segurança](https://httpd.apache.org/docs/2.4/misc/security_tips.html)
## 3. A encomenda no condomínio
**Exemplo nosso:** o entregador tem o número do apartamento, e a portaria não o deixa subir. O endereço está certo, e falta passagem. Noutro dia, ele passa pela portaria e o apartamento não existe.

**O que fazer:** diante do erro, separe as duas perguntas: o lugar existe? Posso chegar até ele? É a diferença entre o 404 e o 403.
