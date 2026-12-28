# O sistema em movimento: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Um pagamento também tem estados
A Stripe, uma empresa de pagamentos, publica a lista dos estados por que um pagamento passa. É a tabela deste capítulo, aplicada a dinheiro.

Um detalhe importa para quem programa: o cancelamento não pode ser desfeito. Um botão "Descancelar" na tela prometeria uma seta que não existe.

**Fonte:** [Stripe, o ciclo de vida de um pagamento, em inglês](https://docs.stripe.com/payments/paymentintents/lifecycle)

## 2. O código que ninguém junta por engano
No GitHub, um pull request é um pedido para juntar o seu código ao da equipe. Quem ainda está trabalhando pode abri-lo no estado `draft`, que quer dizer "ainda em preparo". Nesse estado, ele não pode ser juntado.

É uma seta que falta de propósito. Em vez de pedir "por favor, não juntem ainda" e torcer, a equipe usa um estado em que o erro é impossível.

**Fonte:** [GitHub, pull requests, em inglês](https://docs.github.com/en/pull-requests/reference/pull-requests)

## 3. A matrícula com três caixinhas
**Exemplo nosso.** Uma escola guarda cada matrícula com três campos de sim ou não: ativa, trancada e concluída. Um dia, o relatório mostra alunos com a matrícula trancada **e** concluída.

Ninguém fez nada de errado: uma tela marcou um campo, e outra tela marcou o outro. Com um campo só, "situação", a segunda tela teria de trocar o valor, e a dúvida apareceria na hora, para quem pode responder.
