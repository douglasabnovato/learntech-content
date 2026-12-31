# Quatro desenhos, uma mentira

O desenho de classes foi revisado e está certo. O de sequência também. O de estados, idem. Cada um passou sozinho. Postos lado a lado, um diz que a Bicicleta pode ser condenada, e o outro nunca ouviu falar disso.

**Antes de começar:** os capítulos [2](/disciplinas/modelagem-de-sistemas/siga-o-dado), [5](/disciplinas/modelagem-de-sistemas/a-vida-inteira-de-um-objeto) e [6](/disciplinas/modelagem-de-sistemas/quem-faz-a-conta).

## A ideia central: a contradição mora entre os desenhos
Os desenhos falam da mesma loja. Então o que aparece em um precisa existir no outro. Isso dá uma lista curta de conferências, quase todas mecânicas:

| Se aqui há… | …ali tem de haver |
|---|---|
| uma mensagem para um objeto | a classe dele, com a operação |
| um acontecimento nos estados | uma operação que o provoque |
| um dado que sai num caso de uso | um campo ou uma conta |
| uma operação na classe | alguém que a chame |
| um caso de uso | uma sequência, ou um motivo para não ter |

## Exemplo completo: a loja, cruzada
Demos a um programa nosso 4 classes, 13 mensagens e os acontecimentos da bicicleta. Ele acusou quatro coisas:

| Achado | O que decidir |
|---|---|
| Bicicleta recebe `precoHora`, e a classe não tem | esqueceram na classe, ou o Aluguel já guarda o preço? |
| mensagem para `Recibo`, que não é classe | falta a classe, ou o Aluguel imprime? |
| Bicicleta muda com `condenar`, e a classe não tem | quem condena, e como? |
| `Aluguel.imprimir`, e ninguém chama | sobra, ou é o que o `Recibo` devia usar? |

O segundo e o quarto são o mesmo assunto visto dos dois lados: uma pessoa pensou em Recibo, e outra, em imprimir. Nenhum programa sabe quem tem razão. Ele só garante que a conversa aconteça **antes**.

A [demonstração](/laboratorio/quatro-desenhos-uma-mentira) compara as mensagens com a classe, conserta os achados um a um, conta os pares de desenhos e troca três nomes por um.

## O que a conferência não pega
- **O que falta em todos.** Se ninguém desenhou "cancelar", os desenhos concordam em estar incompletos.
- **O nome igual para coisas diferentes.** `valor` é o do aluguel ou o da bicicleta?
- **O errado repetido.** Quatro desenhos podem concordar numa regra que a loja não tem.

Para isso, só a leitura com quem trabalha lá. Leia uma história inteira em voz alta, com um dedo em cada desenho: "Ana aluga a B1 às 9…".

## Do modelo ao programa
Com os modelos de acordo, quase tudo tem para onde ir:

| No modelo | No programa |
|---|---|
| classe e quantidade | classe, tabela, chave estrangeira |
| regra ao lado | teste, e trava no banco |
| estado | um campo com valores nomeados e uma função que muda |
| mensagem | método |
| barra de espera | junção, com limite de tempo |
| foto absurda | teste que tem de falhar |

E daí em diante o programa muda, e o desenho envelhece. Guarde os que ainda ajudam alguém a entrar no projeto.

## Passo a passo: cruzar
1. Faça a lista de nomes: classes, operações, acontecimentos, dados.
2. Marque em que desenho cada um aparece.
3. Nome num desenho só é suspeito.
4. Dois nomes parecidos: é a mesma coisa? Escolha **um**.
5. Leve cada achado a quem decide.
6. Corrija o desenho errado, e não os dois.
7. Leia uma história em voz alta.

## Para fazer hoje
Escolha uma palavra importante do seu sistema. Quantos nomes ela tem no código, na tela e no banco?
