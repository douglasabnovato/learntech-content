# A mesa, a gaveta e o depósito: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O banco de dados num servidor novo
Uma empresa compra um servidor com 32 GB de memória, e o banco de dados continua lento. Ninguém avisou o banco de que a mesa cresceu.

No PostgreSQL, um ajuste diz quanto da memória ele usa para guardar os dados mais pedidos: `shared_buffers`. O manual sugere começar com 25% da memória, num servidor só para o banco. Aqui, 8 GB. E avisa que passar de 40% dificilmente ajuda, porque o sistema também guarda dados na memória por conta própria.

**Fonte:** [PostgreSQL, uso de memória, em inglês](https://www.postgresql.org/docs/current/runtime-config-resource.html)

## 2. A página que o navegador já tem
Um site mostra o mesmo logotipo em todas as páginas. Buscar a imagem no servidor a cada clique é ir ao depósito sempre.

O servidor pode dizer por quanto tempo a cópia vale. Com `Cache-Control: max-age=604800`, o navegador usa a dele por uma semana, sem perguntar. O guia da MDN faz um alerta: o que é de uma pessoa só, como a página da conta, não pode ficar num lugar dividido por todos. Quem lê depois veria o que não é seu.

**Fonte:** [MDN, como o navegador guarda cópias, em inglês](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching)

## 3. Dez computadores e dinheiro para uma peça em cada
**Exemplo nosso.** Uma escola tem dez computadores lentos e verba para uma peça por máquina. A primeira ideia foi comprar memória para todos.

Alguém abriu o gerenciador de tarefas com a aula rodando. Em sete, a memória estava em 45%, e o HD, em 100%. Em três, a memória estava em 96%. A compra ficou assim: sete SSDs e três pentes de memória. Depois, mediram outra vez, com os mesmos programas abertos.
