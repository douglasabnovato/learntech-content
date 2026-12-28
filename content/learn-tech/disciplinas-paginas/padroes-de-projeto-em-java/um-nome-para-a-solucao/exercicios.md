# Um nome para a solução que volta: exercícios resolvidos

O cenário é a brinquedoteca do capítulo: o Davi programa, a Marta coordena, e cada brinquedo pode levar extras como pilha, capa e etiqueta.

## O que é um padrão

### 1. Repetição e condição
**Enunciado.** “Usei `if` e `for` no meu programa. Isso são padrões de projeto?” Responda ao colega.

**Resolução.** O `if` e o `for` são recursos da linguagem. O padrão descreve como classes e objetos se dividem e conversam.

**Resposta:** **não: são peças da linguagem, e não desenhos**. O padrão usa essas peças.

### 2. O que ficou de fora
**Enunciado.** Um colega copiou o código de um decorador da internet. No projeto dele não há extras que se misturam. O que ele esqueceu?

**Resolução.** Um padrão tem nome, problema, solução e preço. Ele trouxe a solução e o preço para um problema que não tem.

**Resposta:** **esqueceu o problema, e ficou só com o preço**. Sem o problema, o código simples é melhor.

### 3. O artigo pela metade
**Enunciado.** Um artigo diz: “use o composto, com um nó e uma lista de filhos, e o código melhora”. Que partes do padrão faltam?

**Resolução.** O nome está lá: composto. A solução também: o nó e a lista. Ninguém disse quando usar nem o que piora.

**Resposta:** **faltam o problema e o preço**. Pergunte pelos dois antes de adotar.

## Contar e classificar

### 4. Seis extras
**Enunciado.** Um brinquedo pode levar até 6 extras, em qualquer mistura. Quantas classes a herança pede? E quantas peças a composição?

**Resolução.** Cada extra pode estar ou não: 2 × 2 × 2 × 2 × 2 × 2 = 64. Na composição, uma peça para o brinquedo e uma para cada extra.

**Resposta:** **64 classes por herança; 7 peças por composição**. O sétimo extra levaria a 128 e 8.

### 5. O kit que combina
**Enunciado.** Em que família entra “montar um kit de festa em que tudo combina”: criação, estrutura ou comportamento?

**Resolução.** A dúvida é quem faz os objetos e como garantir que sejam do mesmo tema.

**Resposta:** **criação, e o padrão é a fábrica abstrata**. O próximo capítulo monta esse kit.

### 6. A impressora nova
**Enunciado.** Em que família entra “usar a impressora nova com o programa velho, que fala de outro jeito”?

**Resolução.** A dúvida é como encaixar duas peças que já existem.

**Resposta:** **estrutura, e o padrão é o adaptador**. Ele traduz de um jeito de falar para o outro.

## Decidir

### 7. Por que os 23?
**Enunciado.** Em algumas linguagens, 16 dos 23 padrões ficam mais simples ou somem. Por que estudar todos, então?

**Resolução.** A linguagem pode encurtar a solução, mas o problema continua a aparecer. E há muito código escrito em linguagens em que eles não encolhem.

**Resposta:** **porque o problema continua, e o nome ajuda a conversar**. Você também vai ler código dos outros.

### 8. Do urso para a forma
**Enunciado.** Troque por interface: “a função `limpar` recebe um `UrsoDePelucia`”. Escreva a frase nova.

**Resolução.** O que `limpar` precisa saber é como o brinquedo se lava, e não qual é a classe dele.

**Resposta:** **“recebe algo que saiba dizer como se lava”**. O urso serve, a fantasia serve, e o próximo também.

### 9. O nome que ninguém conhece
**Enunciado.** Na equipe, ninguém conhece o nome “memento”. Vale a pena chamar a classe de `FichaMemento`?

**Resolução.** O nome do padrão existe para as pessoas se entenderem. Aqui, ele não cumpre esse papel.

**Resposta:** **melhor `FotoDaFicha`, com o padrão citado num comentário**. Quem quiser estudar tem a pista.
