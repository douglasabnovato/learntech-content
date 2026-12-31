# Errar no papel é barato

Depois de três semanas de código, ninguém quer ouvir que a tela está errada. Depois de dez minutos de lápis, todo mundo quer. O esboço feio tem um poder que o bonito perde: as pessoas criticam.

**Antes de começar:** a tarefa desmontada, no [capítulo 2](/disciplinas/interface-humano-computador/antes-de-desenhar-olhe).

## A ideia central: protótipo é pergunta
Um protótipo não é uma versão ruim do produto. É uma **pergunta** com desenho. Escolha a pergunta e faça só o que ela exige.

| Pergunta | Basta |
|---|---|
| a ordem das telas faz sentido? | papel |
| entendem este nome? | uma folha com o botão |
| cabe no celular? | uma tela no tamanho real |
| a lista de mil itens fica lenta? | código, sem beleza |

## Exemplo completo: o pedido de viagem em cinco folhas
1. **Meus pedidos:** uma lista com a situação de cada um, "com o financeiro desde terça".
2. **Novo:** destino, ida, volta, motivo.
3. **Conferir:** o resumo, e o botão "Enviar para a chefia".
4. **Enviado:** "Falta a aprovação da chefia. Você ainda pode voltar."
5. **Recusado:** o motivo, e o botão "Corrigir".

Uma pessoa faz o papel do computador. Quem testa aponta com o dedo, e o "computador" troca a folha. Em quinze minutos aparece a pergunta que ninguém fez: "e se eu for para duas cidades?".

A folha 5 é a que mais falta nos projetos. Desenhe também o caminho triste: vazio, erro, demora, recusa.

## O desenho por baixo das folhas
Os estados do pedido:

```text
em preparo → enviar, apagar
enviado    → voltar, aprovar, recusar
recusado   → corrigir
aprovado   → cancelar
apagado    → voltar
cancelado  → (fim)
```

"Voltar" e "corrigir" levam o pedido de novo a "em preparo". Com a lista, as perguntas ficam fáceis: de cada estado dá para sair? O que a pessoa vê em cada um? Que botão **não** deve aparecer?

A [demonstração](/laboratorio/errar-no-papel-e-barato) escolhe o protótipo de quatro perguntas, passa o pedido pelos estados, procura o que não tem volta e soma uma tarde de papel.

## Duas versões, e não uma
Mostre um desenho, e ouvirá "ficou bom". Mostre dois, e ouvirá o motivo. Faça-os **diferentes** de verdade: um formulário de uma página, e outro com uma pergunta por vez.

## Passo a passo: uma tarde de papel
1. Escreva a pergunta no alto da folha.
2. Oito quadradinhos, oito ideias, oito minutos.
3. Escolha duas e desenhe em folhas inteiras.
4. Use textos **de verdade**. "Texto aqui" esconde o problema.
5. Teste com três pessoas. Mude entre uma e outra.
6. Anote o que descobriu. Pode jogar o desenho fora. Se o protótipo for de código, combine isso antes: ele não vira produto, como em [Do pedido ao desenho](/disciplinas/engenharia-de-software-ads/do-pedido-ao-desenho).

## Para fazer hoje
Desenhe a tela de erro e a tela vazia de algo que você já fez.
