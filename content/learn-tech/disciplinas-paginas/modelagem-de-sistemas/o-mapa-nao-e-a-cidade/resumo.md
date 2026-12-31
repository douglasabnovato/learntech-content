# O mapa não é a cidade

O mapa do metrô é uma mentira. As linhas não são retas, e as distâncias estão erradas. Ele é ótimo mesmo assim, porque responde a uma pergunta só: em que estação eu troco? Um mapa com tudo teria o tamanho da cidade.

**Antes de começar:** casos de uso, classes e os três desenhos do movimento, em [Análise de Sistemas (IF)](/disciplinas/analise-de-sistemas-if). Aqui se aprende a **conferir** esses desenhos.

## A ideia central: escolher o que esquecer
Um **modelo** é uma versão menor de algo, feita para responder a uma pergunta. O que ele deixa de fora é a parte mais importante da escolha. Há uma frase conhecida, [atribuída ao estatístico George Box](https://en.wikipedia.org/wiki/All_models_are_wrong): todos os modelos estão errados, mas alguns são úteis.

Por isso, antes do desenho, escreva a pergunta. Sem ela, não dá para saber quando parar.

## Exemplo completo: uma loja, cinco perguntas
Uma loja inventada aluga bicicletas. Ela acompanha este conteúdo até o fim.

| A pergunta | O desenho | O que ele esquece |
|---|---|---|
| quem usa, e para quê? | casos de uso | como é por dentro |
| que coisas existem, e como se ligam? | classes | a ordem dos acontecimentos |
| o que pode acontecer com **uma** bicicleta? | estados | as outras bicicletas |
| quem chama quem para devolver? | sequência | os outros casos |
| que passos podem andar juntos? | atividades | quais objetos trabalham |

Nenhum responde sozinho a "o sistema está certo?". Cada um é um lado. A graça, e o perigo, está em eles falarem da **mesma** loja.

A [demonstração](/laboratorio/o-mapa-nao-e-a-cidade) mostra o que o mapa do metrô esquece, dá cinco perguntas a cinco desenhos, muda a distância e reparte 60 classes.

## Esboço, planta ou programa
O mesmo desenho pode ser usado de jeitos diferentes. Martin Fowler descreve o [esboço](https://martinfowler.com/bliki/UmlAsSketch.html), que é escolhido e incompleto de propósito, e a planta detalhada, para outro construir. O registro, na tabela abaixo, é acréscimo nosso.

| Uso | Dura | Cuidado |
|---|---|---|
| **esboço**, no quadro | uma conversa | não vira documento sozinho |
| **planta**, para outro construir | o projeto | envelhece a cada mudança |
| **registro** do que existe | enquanto alguém mantém | errado é pior que ausente |

A maior parte das equipes precisa de esboços bons e de poucas plantas.

## Três distâncias
A palavra "Aluguel" muda conforme a distância:

- **de longe** (o assunto): cliente leva bicicleta e devolve;
- **no meio** (o sistema): objeto que sabe calcular o valor;
- **de perto** (o programa): classe, com tipos, e tabela no banco.

John Daniels faz uma [divisão parecida, em inglês](https://martinfowler.com/ieeeSoftware/purpose.pdf): modelo conceitual, de especificação e de implementação. Os nomes e o exemplo daqui são nossos.

Misturar as três num desenho só é a causa mais comum de discussão sem fim. Uma pessoa fala do balcão, e a outra, da coluna `NOT NULL`.

## Passo a passo: antes de desenhar
1. Escreva a pergunta, em uma frase.
2. Quem vai ler? Dono da loja ou programador?
3. Escolha a distância.
4. Escolha **um** tipo de desenho.
5. Pare quando a pergunta estiver respondida.
6. Escreva ao lado o que ficou de fora de propósito.
7. Dê data. Combine quem atualiza, ou apague depois.

## Para fazer hoje
Ache um diagrama da sua empresa. Que pergunta ele responde? Que data tem?
