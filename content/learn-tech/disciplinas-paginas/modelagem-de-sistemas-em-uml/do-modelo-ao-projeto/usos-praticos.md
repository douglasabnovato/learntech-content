# Do modelo ao projeto: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Tudo ou nada, com ajuda do banco
O manual do PostgreSQL explica a transação: vários passos viram uma operação só. Se um erro impede o fim, nenhum dos passos muda o banco.

**O que fazer:** procure no seu sistema os casos em que se grava em duas tabelas do mesmo banco. Ponha as gravações numa transação só. O que sai do banco, como uma mensagem, fica fora dela. Perguntar antes continua útil, para dizer à pessoa qual item não pode sair.

**Fonte:** [PostgreSQL, transações (em inglês)](https://www.postgresql.org/docs/current/tutorial-transactions.html)
## 2. O desenho junto do código
O GitHub transforma em diagrama um texto escrito em Mermaid, dentro de um arquivo Markdown, de uma issue ou de um pull request. Entre os tipos que ele cita está o de sequência.

**O que fazer:** escreva a sequência do caso principal no próprio repositório. Quando o código mudar, mude o desenho no mesmo pull request. Quem revisa vê os dois.

**Fonte:** [GitHub, criar diagramas](https://docs.github.com/pt/get-started/writing-on-github/working-with-advanced-formatting/creating-diagrams)
## 3. A pergunta na revisão
**Exemplo nosso, inventado:** numa revisão, a tela calculava o desconto. A pergunta foi: “quem tem os dados do desconto?”. Era o pedido. A conta mudou de lugar, e o aplicativo passou a mostrar o mesmo valor.

**O que fazer:** em cada revisão, escolha uma conta e pergunte de quem é o dado. Se o dono for outro objeto, proponha a mudança com um exemplo.
