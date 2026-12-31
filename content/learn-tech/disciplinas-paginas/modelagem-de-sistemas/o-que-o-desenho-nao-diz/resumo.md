# O que o desenho não diz

Um aluguel tem uma bicicleta. Uma bicicleta tem vários aluguéis. Está desenhado, e está certo. E o desenho aceita, sem reclamar, a mesma bicicleta na mão de duas pessoas ao mesmo tempo.

**Antes de começar:** as três classes do [capítulo 2](/disciplinas/modelagem-de-sistemas/siga-o-dado).

## A ideia central: quantidade não é regra
Os números nas pontas da ligação dizem **quantos**. Não dizem **quais**, nem **quando**. O que falta se escreve ao lado, em uma frase que se possa conferir.

Leia cada ligação nos dois sentidos, e pergunte pelo zero:

| Ligação | Um lado | Outro lado |
|---|---|---|
| Cliente e Aluguel | um cliente tem **0 ou mais** aluguéis | um aluguel é de **1** cliente |
| Bicicleta e Aluguel | uma bicicleta tem **0 ou mais** | um aluguel é de **1** bicicleta |

O zero diz que se pode cadastrar antes de usar. Se os dois lados pedissem pelo menos 1, ninguém conseguiria criar o primeiro: um esperaria o outro.

## Exemplo completo: a foto que passa e não devia
Um jeito de testar o desenho é tirar uma **foto**: alguns objetos, num instante. Na UML, é o **diagrama de objetos**. Aqui, a hora é o número do relógio.

| Aluguel | Cliente | Bicicleta | Saída | Volta |
|---|---|---|---|---|
| L1 | Ana | B1 | 9 | 11 |
| L2 | Beto | B1 | 10 | não voltou |
| L3 | Ana | B1 | 12 | não voltou |
| L4 | Caio | B2 | 15 | 14 |

**As quantidades:** cada aluguel tem um cliente e uma bicicleta. Tudo certo com o desenho.

**As regras,** escritas ao lado:

1. uma bicicleta tem no máximo um aluguel aberto: **quebrada** (L2 e L3);
2. a volta é depois da saída: **quebrada** (L4);
3. dois aluguéis da mesma bicicleta não se cruzam: **quebrada** (L1 e L2, das 10 às 11; e L2 e L3, das 12 em diante).

A regra 3 inclui a 1? Sim: dois abertos sempre se cruzam. Mesmo assim, a 1 é mais fácil de explicar e de conferir na hora de alugar. Um programa nosso conferiu a foto.

Existe uma linguagem para isso, a [OCL](https://en.wikipedia.org/wiki/Object_Constraint_Language). As três regras ficariam assim (não as executamos). `alugueis` é o nome da ligação de Bicicleta com Aluguel, e `saida` e `volta` são as horas do [capítulo 2](/disciplinas/modelagem-de-sistemas/siga-o-dado):

```text
context Bicicleta
inv umaPorVez: self.alugueis->select(a | a.volta = null)->size() <= 1

context Aluguel
inv voltaDepois: self.volta <> null implies self.volta > self.saida

context Bicicleta
inv semCruzar: self.alugueis->forAll(a, b | a <> b implies
  (a.volta <> null and a.volta <= b.saida) or
  (b.volta <> null and b.volta <= a.saida))
```

Uma frase em português, com teste, resolve na maioria das equipes.

A [demonstração](/laboratorio/o-que-o-desenho-nao-diz) confere as quantidades da foto, conta os aluguéis abertos, cruza os horários dois a dois e conserta com duas trocas.

## Quando a ligação tem dados
A loja muda: um aluguel pode levar **várias** bicicletas, e cada uma volta na sua hora. Onde guardar a volta? No aluguel não serve: há várias. Na bicicleta também não: ela terá muitas voltas na vida.

A volta é da **ligação** entre os dois. A ligação vira classe: **Item**, com bicicleta, hora de volta e preço combinado. Sempre que um dado não couber em nenhum dos dois lados, desconfie que falta algo no meio.

## Passo a passo: conferir um desenho de classes
1. Leia cada ligação nos dois sentidos, em voz alta.
2. Pergunte pelo zero e pelo "mais de um".
3. Tire uma foto com três ou quatro objetos.
4. Tente fazer uma foto **absurda** que o desenho aceite.
5. Achou? Escreva a regra ao lado.
6. Decida quem a confere: o objeto, o banco ou os dois.
7. Guarde a foto absurda. Ela é um teste pronto.

## Para fazer hoje
Escolha duas tabelas ligadas de um sistema seu. Invente uma foto absurda que o banco aceite.
