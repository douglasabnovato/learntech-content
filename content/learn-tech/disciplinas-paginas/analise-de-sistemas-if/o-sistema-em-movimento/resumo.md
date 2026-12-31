# O sistema em movimento

O desenho de classes mostra as peças paradas. Faltam duas perguntas: **quem fala com quem, e em que ordem?** E **o que ainda pode acontecer com esta encomenda?** A segunda evita um erro caro: entregar o que foi cancelado.

**Antes de começar:** use as classes do [capítulo 3](/disciplinas/analise-de-sistemas-if/classes-quem-sabe-e-quem-faz).

## A ideia central: cada desenho responde a uma pergunta
| Pergunta | Desenho |
|---|---|
| quem chama quem, em que ordem? | sequência |
| em que situação está, e para onde pode ir? | estados |
| quais passos, e quais podem ser ao mesmo tempo? | atividades |

Se você não sabe qual pergunta está respondendo, ainda não é hora de desenhar.

## Exemplo completo: confirmar, mensagem por mensagem
No desenho de sequência, cada participante é uma coluna: aqui, quem atende, a Encomenda e a Agenda. As setas vão de uma coluna para a outra. Em tabela, de cima para baixo:

| Quando | De | Para | Mensagem |
|---|---|---|---|
| sempre | quem atende | Encomenda | pede: `confirmar(sinal)` |
| sinal menor que a metade | Encomenda | quem atende | responde: recusa e diz o mínimo |
| sinal suficiente | Encomenda | Agenda | pede: `reservar(hoje)` |
| sinal suficiente | Agenda | Encomenda | responde: primeiro dia livre |
| sinal suficiente | Encomenda | quem atende | responde: confirmada, com a data |

O tempo desce. No desenho, a seta cheia pede, e a tracejada responde. As duas saídas ficam num quadro chamado `alt`, de alternativa. A primeira é o desvio 5a do [capítulo 2](/disciplinas/analise-de-sistemas-if/casos-de-uso-a-historia-de-cada-objetivo).

O desenho mostra uma decisão que o texto escondia: a Agenda só é chamada **depois** de o sinal ser aceito. Na ordem contrária, cada sinal recusado deixaria uma vaga presa na fila. O código segue a mesma ordem:

```js
    if (sinal < this.sinalMinimo) throw new Error('O sinal é menor que a metade.');
    if (sinal > this.preco) throw new Error('O sinal é maior que o preço.');
    this.#mudar(['orçada'], 'confirmada');
    this.#pago = sinal;
    this.entrega = agenda.reservar(hoje);
```

## Os estados de uma encomenda
No desenho de estados, cada situação é uma caixa, e cada seta diz o que faz passar de uma para a outra. São estas:

| De | O que acontece | Para |
|---|---|---|
| começo | a encomenda nasce | orçada |
| orçada | sinal aceito | confirmada |
| confirmada | placa concluída | pronta |
| pronta | saldo pago | entregue |
| orçada | desistência | cancelada |
| confirmada | desistência, e a vaga volta | cancelada |

Entregue e cancelada são o fim: delas não sai nenhuma seta.

O valor deste desenho está nas setas que **não existem**. Agora a tabela completa:

| De \ para | confirmada | pronta | entregue | cancelada |
|---|---|---|---|---|
| orçada | sim | não | não | sim |
| confirmada | não | sim | não | sim |
| pronta | não | não | sim | **não** |
| entregue | não | não | não | não |
| cancelada | não | não | não | não |

O "não" em negrito, na linha "pronta" e na coluna "cancelada", é uma decisão da oficina: placa pronta, com o nome do cliente, não se desfaz. Quem desenha descobre a pergunta, e quem é dono responde.

No código, um lugar só cuida disso:

```js
  #mudar(de, para) {
    if (!de.includes(this.#estado)) throw new Error(`Encomenda ${this.#estado} não pode ficar ${para}.`);
    this.#estado = para;
  }
```

## Três caixinhas de sim ou não
Muita gente guarda a situação em três campos: `paga`, `pronta` e `cancelada`. Três campos de sim ou não formam **oito** combinações. Algumas são absurdas, como pronta e cancelada ao mesmo tempo, e um dia elas aparecem no banco. Um campo só, com cinco valores, não tem como guardar o absurdo.

## Atividades: o que pode andar junto
Com a encomenda confirmada, cortar a chapa e preparar a arte da frase não dependem uma da outra. Pintar depende das duas. O desenho de atividades mostra isso com uma barra que divide o caminho e outra que espera os dois. A regra para ler: **depois da segunda barra, só se passa quando todos chegaram**. O tempo até pintar é o do caminho mais demorado, e não a soma.

Quando importa **quem** faz cada passo, divida o desenho em **raias**, como numa piscina: uma faixa para o balcão, outra para a oficina. Cada passo fica na faixa de quem o faz, e a seta que troca de faixa é uma entrega. É ali que as coisas se perdem. Na oficina, "placa pronta" troca de faixa: se ninguém avisa o balcão, o cliente não é chamado. O que mais dá errado nesse desenho está em [Modelagem de Sistemas, capítulo 7](/disciplinas/modelagem-de-sistemas/a-barra-que-esperou-para-sempre).

## Passo a passo
1. Escolha o caso de uso com mais desvios.
2. Escreva as mensagens em ordem. Para cada uma: quem recebe tem os dados para responder?
3. Escolha o objeto que mais muda e liste as situações dele, com nomes que o dono usaria.
4. Monte a tabela completa, com os "não".
5. Leve os "não" duvidosos para quem conhece o trabalho.
6. Faça um teste para cada casa da tabela.

## Para fazer hoje
Escolha algo com etapas: um pedido de entrega, uma matrícula. Monte a tabela completa e circule o "não" em que você tem mais dúvida.
