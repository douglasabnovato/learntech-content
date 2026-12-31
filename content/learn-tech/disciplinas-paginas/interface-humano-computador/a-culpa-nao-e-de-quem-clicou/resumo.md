# A culpa não é de quem clicou

Ela preencheu tudo, clicou em "Enviar", e a tela disse: "Erro 47: dados inválidos". Tudo sumiu. Ela pediu desculpas ao computador. Este curso começa por aí: quando muita gente erra no mesmo lugar, o erro é do lugar.

**Antes de começar:** nada.

## A ideia central: dois jeitos de errar
| \ | Deslize | Engano |
|---|---|---|
| O que houve | sabia o certo, e a mão foi noutro | entendeu errado o que ia acontecer |
| Exemplo | clicou em Apagar, ao lado de Salvar | achou que "Arquivar" apagava |
| O que ajuda | distância, tamanho, **desfazer** | nome melhor, mostrar o efeito antes |

Don Norman trata dos dois no livro [*The Design of Everyday Things*]{en}. "Treinar as pessoas" não resolve o deslize. Ele é comum em [quem tem prática](https://www.nngroup.com/articles/slips/), que faz no automático.

## Exemplo completo: um pedido de viagem
Uma empresa inventada tem uma tela para pedir viagem. A pessoa digita ida 10/03/2027 e volta 08/03/2027. Três telas possíveis:

| Tela | Mensagem |
|---|---|
| a primeira | "Erro 47: dados inválidos" |
| a segunda | "Data de volta inválida" |
| a terceira | "A volta (08/03/2027) está antes da ida (10/03/2027). Qual das duas está errada?" |

A terceira diz **onde**, **o que** e **como sair**. E não acusa a volta: o engano pode estar na ida. Um programa nosso faz essa conferência e devolve **todos** os erros de uma vez, e não um por tentativa.

E o que ela digitou continua lá. Apagar o formulário é castigo.

A [demonstração](/laboratorio/a-culpa-nao-e-de-quem-clicou) separa deslize de engano, conta os envios de um formulário, mostra as duas saídas das datas e escolhe o campo a consertar.

## Melhor que a boa mensagem
É o erro que não acontece:

1. **Impedir:** o campo do destino mostra a lista de cidades, e não aceita um nome que não existe.
2. **Avisar durante:** ao sair do campo, e não a cada tecla.
3. **Deixar voltar:** o pedido enviado ainda pode ser puxado de volta.
4. **Explicar:** só quando nada disso deu.

"Tem certeza?" quase não protege. Quem vê a pergunta todo dia responde sem ler. **Desfazer** protege, e não atrapalha quem acertou. Guarde a pergunta para o que não tem volta, e diga o que vai acontecer: "Apagar 12 pedidos".

## Passo a passo: um erro de verdade
1. Junte as mensagens de erro que mais aparecem.
2. Para cada uma: deslize ou engano?
3. Dá para impedir? Dá para desfazer?
4. Se sobrar mensagem: onde, o que, como sair.
5. Guarde o que a pessoa digitou.
6. Meça de novo daqui a um mês.

## Para fazer hoje
Provoque três erros num sistema que você usa. Reescreva a pior mensagem.
