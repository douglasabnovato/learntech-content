# Um pouco de sorte, de propósito: exercícios resolvidos

A folga vai de 0 a 1. O limite do sorteio é menor + folga × (maior − menor), como no resumo.

## Quem entra no sorteio

### 1. Folga 0,2
**Enunciado.** As distâncias são 5, 8, 9 e 25, e a folga é 0,2. Quem entra no sorteio?

**Resolução.** Limite: 5 + 0,2 × 20 = 9. Entram **5, 8 e 9**.

### 2. Folga 0,1
**Enunciado.** Com as mesmas distâncias, 5, 8, 9 e 25, quem entra se a folga for 0,1?

**Resolução.** O limite é 5 + 0,1 × 20 = 7. Só entra o **5**.

### 3. Tudo igual
**Enunciado.** Todos os pontos livres estão à mesma distância. Quem entra no sorteio?

**Resolução.** Todos, com qualquer folga: o menor e o maior são o mesmo número, e o limite é ele.

## Quantas tentativas

### 4. Vinte tentativas
**Enunciado.** Cada tentativa tem 10% de chance de achar a melhor rota. Qual é a chance em 20 tentativas?

**Resolução.** A chance de errar todas é 0,9²⁰, cerca de 12%. A de acertar ao menos uma é 1 − 0,9²⁰ = **88%**.

### 5. Quase com certeza
**Enunciado.** Com 10% de chance por tentativa, quantas são precisas para chegar a 99%?

**Resolução.** É preciso que 0,9ⁿ fique abaixo de 0,01. O primeiro n que serve é **44**.

### 6. A chance na tabela
**Enunciado.** Na tabela dos consertos, a folga 0,2 chegou à melhor em 61 de 300. Qual é a chance por tentativa?

**Resolução.** 61 ÷ 300 = cerca de **20%** por tentativa.

## Semente e repetição

### 7. Folga zero, trezentas vezes
**Enunciado.** Por que a folga 0 com conserto deu 0 em 300, e não um número pequeno?

**Resolução.** As 300 rotas são a mesma. O conserto leva todas ao mesmo lugar, que não é o melhor.

### 8. Duas rotas diferentes
**Enunciado.** O chefe rodou o programa duas vezes, recebeu rotas diferentes e reclamou. O que fazer?

**Resolução.** Fixe a semente do dia. E explique que as duas são boas, com os números.
