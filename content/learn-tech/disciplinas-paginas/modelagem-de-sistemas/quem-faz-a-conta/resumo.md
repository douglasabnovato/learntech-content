# Quem faz a conta?

Para mostrar o valor, a tela pediu a hora de saída, pediu a de volta, pediu a bicicleta, pediu o preço e fez a conta. Funcionou. Aí o recibo precisou do valor e fez a conta de novo. O histórico também. No dia do desconto, mudaram duas das três.

**Antes de começar:** o desenho de sequência, em [O sistema em movimento](/disciplinas/analise-de-sistemas-if/o-sistema-em-movimento).

## A ideia central: peça o resultado, e não os ingredientes
O desenho de sequência serve para decidir **quem faz**. A regra que mais ajuda: a conta fica com quem **já tem os dados**. Quem precisa do resultado pede o resultado.

## Exemplo completo: o valor do aluguel
**Desenho A: a tela faz.**

```text
Tela -> Aluguel    : saída?
Tela -> Aluguel    : volta?
Tela -> Aluguel    : bicicleta?
Tela -> Bicicleta  : preço por hora?
Tela               : (calcula)
```

**Desenho B: o aluguel faz.**

```text
Tela    -> Aluguel   : valor?
Aluguel -> Bicicleta : preço por hora?
Aluguel              : (calcula)
```

| \ | A | B |
|---|---|---|
| mensagens da tela | 4 | **1** |
| classes que a tela conhece | 2 | **1** |
| lugares com a conta, se três telas a usam | 3 | **1** |
| mensagens ao todo, por valor | 4 | 2 |

E, como o [capítulo 2](/disciplinas/modelagem-de-sistemas/siga-o-dado) mostrou, o Aluguel deve guardar o preço combinado. Aí nem a segunda mensagem existe.

Dar a conta a quem tem os dados é um princípio conhecido, o do [especialista na informação](https://en.wikipedia.org/wiki/GRASP_%28object-oriented_design%29), um dos que Craig Larman publicou. Martin Fowler também [compara os dois desenhos](https://www.informit.com/articles/article.aspx?p=169507): a conta concentrada e a conta repartida. O caso da loja é nosso.

A [demonstração](/laboratorio/quem-faz-a-conta) segue as mensagens dos dois desenhos, dá um desconto que só duas telas aprendem e conta as idas ao banco numa lista.

## Por fora e por dentro
Há duas sequências, e misturá-las confunde:

- **por fora:** só a pessoa e o sistema, como uma caixa fechada. Serve para combinar com o dono o que se pede e o que se responde;
- **por dentro:** abre a caixa e mostra os objetos. Serve à equipe.

Faça a de fora primeiro. Cada mensagem que chega à caixa vira o começo de uma sequência de dentro.

## Nem tudo num só
O exagero contrário: uma classe `Sistema` que recebe tudo e manda em todos. O desenho vira um pente, com todas as setas saindo de uma linha. As outras classes só respondem perguntas. Um pente é aceitável para **coordenar** ("alugue, depois imprima"). Não é para **calcular**.

## A volta escondida
O histórico de um cliente com 50 aluguéis mostra modelo e valor. O bloco de repetição no desenho parece inocente:

- 1 mensagem para pegar a lista;
- em **cada** aluguel, 1 para o modelo da bicicleta.

São **51**. Dentro da memória, não custa nada. Se cada uma for uma ida ao banco, a tela demora. Escreva o número ao lado do bloco. É o jeito mais barato de achar lentidão antes de programar.

## Sequência ou comunicação?
O desenho de **comunicação** mostra as mesmas mensagens, numeradas, sobre um mapa de objetos. A sequência deixa ver a **ordem**. A comunicação deixa ver **quem conhece quem**. Se um objeto tem linhas para todos os outros, ele sabe demais.

## Passo a passo: distribuir
1. Desenhe por fora: o que se pede, o que se responde.
2. Para cada pedido: quem tem os dados?
3. Dê a conta a ele.
4. Falta um dado? Peça ao vizinho direto, e não ao vizinho do vizinho.
5. Conte: quantas classes cada um conhece?
6. Marque as repetições com o número provável.
7. Alguém só pergunta e calcula sobre os outros? Mude a conta de lugar.

## Para fazer hoje
Procure uma conta que aparece em dois lugares de um código. Quem tem os dados?
