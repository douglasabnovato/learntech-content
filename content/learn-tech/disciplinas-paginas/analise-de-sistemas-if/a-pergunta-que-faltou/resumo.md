# A pergunta que faltou

Uma oficina de placas quer um programa. A pessoa dona dela explica em uma frase: "anoto o pedido, calculo o preço e digo quando fica pronto". Parece completo. Antes de desenhar qualquer coisa, este capítulo acha **seis buracos** nessa frase.

**Antes de começar:** nada. Este é o começo de todo projeto.

## A ideia central: o pedido descreve a solução, não o problema
Quem pede conta o que imagina ver na tela. O trabalho da análise é descobrir a **regra** que está na cabeça da pessoa, e que ela nem percebe que sabe.

| Tipo | Pergunta que responde | Na oficina |
|---|---|---|
| requisito funcional | o que o sistema faz? | calcular o preço de uma placa |
| requisito não funcional | como ele precisa ser? | abrir no celular, no balcão, com a mão suja de tinta |
| regra de negócio | o que vale mesmo sem computador? | sem metade do valor, a placa não entra na fila |

A terceira é a mais valiosa. A regra existia no caderno, e vai existir quando o programa for trocado.

## Exemplo completo: o que o caderno não dizia
Depois da conversa, a anotação ficou assim: "Preço: R$ 150,00 por metro quadrado, mais R$ 0,40 por letra. Sinal de no mínimo metade. Faço quatro placas por dia."

Agora, um pedido real: placa de 60 cm por 40 cm, com a frase "Pão quente às 6h".

| Se a letra for contada assim | Quantas | Preço |
|---|---|---|
| só letras e números | 13 | **R$ 41,20** |
| tudo, com os espaços | 16 | **R$ 42,40** |

Duas pessoas programando a mesma frase chegariam a dois preços, e as duas estariam certas. Faltou uma pergunta. Estas são as seis:

1. **O que é uma letra?** Espaço conta? Número conta? Exclamação conta?
2. **Quatro por dia a partir de quando?** Se há nove placas na fila, a décima não sai amanhã.
3. **Sábado e domingo contam?**
4. **A data de entrega é digitada ou calculada?** Se for as duas coisas, qual vence?
5. **Se o preço do material subir**, a placa já encomendada muda de preço?
6. **Desistiu depois do sinal?** A vaga volta para a fila? E o dinheiro?

As respostas da oficina, que valem até o fim do módulo: só letras e números; depois da fila; não contam; calculada; não muda; a vaga volta, e a devolução é conversada caso a caso.

Repare na última. "Conversado caso a caso" também é resposta: diz que o programa **não** deve decidir isso.

## Passo a passo: uma conversa que rende
**1. Peça uma história, e não uma lista.** "Me conte o último pedido que deu errado" vale mais que "o que o sistema precisa ter?".

**2. Pergunte aberto e sem empurrar.** O guia do governo britânico sugere começos como ["como você faz…?" e "o que você acha de…?"](https://www.gov.uk/service-manual/user-research/using-in-depth-interviews), seguidos de "pode me contar mais?". "Você quer um botão de busca, não é?" já traz a resposta dentro.

**3. Peça para ver o papel.** O caderno, o recibo, a planilha. O que está rabiscado na margem costuma ser a regra que ninguém contou.

**4. Teste a regra com um caso.** Leve o "Pão quente às 6h" e peça a conta. A pessoa faz na sua frente, e você vê o que ela ignora.

**5. Procure as pontas.** Zero, um, muitos, igual, atrasado, cancelado.

**6. Escreva e devolva.** Leia as regras em voz alta para quem contou. O "não é bem assim" é o melhor momento da conversa.

| Jeito de descobrir | Bom para | Cuidado |
|---|---|---|
| entrevista | entender o porquê | a pessoa conta o ideal, não o real |
| observar o trabalho | o que ninguém lembra de dizer | quem é olhado capricha |
| documentos | formatos, contas e exceções | podem estar abandonados |
| questionário | confirmar com muita gente | só responde ao que você já sabia perguntar |

## Para fazer hoje
Escolha uma regra do seu dia: a divisão de uma conta, a fila de um serviço. Escreva em uma frase. Depois, ache três casos em que a frase não responde.
