# PHP e o banco: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Três páginas esquecidas
Em 2015, a operadora britânica TalkTalk perdeu dados de quase 157 mil clientes. Segundo a BBC, o ataque usou injeção de SQL em três páginas vulneráveis, ligadas a dados herdados de uma empresa comprada em 2009. A multa foi de 400 mil libras.

**O que fazer:** faça uma lista das páginas que ainda estão no ar, incluindo as que ninguém usa. Conserte ou desligue.

**Fonte:** [BBC, a multa da TalkTalk](https://www.bbc.com/news/business-37565367)
## 2. O prepare não cobre a emenda
O manual do PHP diz que, usando só comandos preparados, não há injeção. E avisa: se outra parte do comando for montada com texto de fora, ela volta a ser possível.

**O que fazer:** procure `prepare` com um ponto de emenda ou uma variável dentro do texto. O `ORDER BY` montado com o que a pessoa escolheu é o caso clássico.

**Fonte:** [Manual do PHP, comandos preparados](https://www.php.net/manual/en/pdo.prepared-statements.php)
## 3. A versão final 3
**Exemplo nosso:** a associação guarda os sócios numa planilha, e duas pessoas mexem ao mesmo tempo. Já existem “final”, “final 2” e “final 3”, e nenhuma está completa.

**O que fazer:** comece por uma tabela e uma página que lista e grava. Decida em que dia a planilha deixa de valer.
