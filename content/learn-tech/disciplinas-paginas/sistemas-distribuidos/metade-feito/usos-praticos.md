# Metade feito: usos práticos

A fonte foi lida em 27/12/2026.

## 1. A chave que lembra a resposta por um dia
Na Stripe, quem cobra manda junto uma chave de até 255 letras. O servidor guarda a **primeira** resposta daquela chave, até se foi um erro interno, e a devolve a quem repetir. Nenhuma cobrança nova sai.

Dois detalhes ensinam bem. A mesma chave com outro valor dá **erro**: é defeito de quem chamou. E, depois de ao menos **24 horas**, a chave pode ser apagada. Quem repetir dois dias depois faz uma cobrança nova. O prazo está escrito, como pede o exercício 7.

**Fonte:** [Stripe, pedidos que podem se repetir](https://docs.stripe.com/api/idempotent_requests), em inglês

## 2. "Processando", há três semanas
**Exemplo nosso.** Uma loja achou 41 pedidos parados em "processando". O programa caía depois de cobrar e antes de avisar o estoque. Hoje cada pedido guarda a etapa em que está. A cada cinco minutos, outro programa pega os parados e continua, ou devolve o dinheiro.

## 3. A matrícula em dois sistemas
**Exemplo nosso.** A escola grava a matrícula num sistema e cria a conta em outro. Às vezes a conta não nascia. Passaram a gravar "criar conta" numa tabela, junto da matrícula. Um programa lê a tabela e insiste até a conta existir.
