# Uma porta só: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O primeiro dia num projeto que já existe
Você entra numa equipe, e o sistema tem 300 arquivos. Por onde começar a ler?

Pela porta. No Laravel, `php artisan route:list` mostra todas as rotas, com o método, o endereço e quem atende cada uma. Escolha uma tela que você conhece, ache a rota dela na lista e siga: controlador, modelo, tela. Em meia hora, você leu quatro arquivos, e não trezentos, e entendeu um pedido inteiro.

**Fonte:** [Laravel, rotas, em inglês](https://laravel.com/docs/12.x/routing)

## 2. Um `:id` que só aceita número
Numa loja, `/pedidos/{id}` vem antes de `/pedidos/hoje`. O sistema procura o pedido de número "hoje" e responde 404.

Trocar a ordem resolve. Há também outra proteção: dizer que o `id` é um número. No Laravel, isso é `->whereNumber('id')` no fim da rota. Com ela, "hoje" não combina com `/pedidos/{id}`, e o sistema passa para a rota seguinte. A ordem deixa de ser uma armadilha para quem mexer depois.

**Fonte:** [Laravel, rotas com regra para os valores, em inglês](https://laravel.com/docs/12.x/routing#parameters-regular-expression-constraints)

## 3. O desconto que só valia no computador
**Exemplo nosso.** Uma loja de tintas dá 10% de desconto acima de R$ 100,00. A conta estava na tela do site. Quando saiu o aplicativo de celular, o desconto não apareceu, e os clientes reclamaram.

A conta foi para o modelo, numa função `comDesconto(total)`. O site e o aplicativo chamam a mesma função. O teste dela tem três linhas: 99,99, 100,00 e 100,01. Ele roda sem abrir página nenhuma.
