# Não espere na porta: usos práticos

A fonte foi lida em 27/12/2026.

## 1. O navegador que parou de abrir a porta toda hora
No começo da web, cada arquivo pedia uma conexão nova, com a conversa de abertura inteira. A documentação da Mozilla conta a mudança: no HTTP/1.1, a conexão fica aberta e serve para vários pedidos.

Ainda assim, cada conexão atende um pedido por vez. Por isso os navegadores abrem várias, em geral **6** para cada site. O HTTP/2 mudou de ideia: numa conexão só, muitos pedidos andam juntos. É a janela, um andar acima.

**Fonte:** [MDN, conexões no HTTP/1.x](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Connection_management_in_HTTP_1.x), em inglês

## 2. A consulta dentro do laço
**Exemplo nosso.** Uma tela lista cem alunos e, para cada um, vai ao banco buscar a turma. São cem idas de 5 ms: meio segundo só de espera. Uma consulta que traz as cem turmas de uma vez leva 8 ms.

## 3. O servidor no outro continente
**Exemplo nosso.** A empresa contratou o dobro da velocidade, e a cópia continuou lenta. A ida e volta era de 200 ms, e o programa esperava resposta a cada arquivo. Juntar tudo num arquivo só resolveu, sem gastar nada.
