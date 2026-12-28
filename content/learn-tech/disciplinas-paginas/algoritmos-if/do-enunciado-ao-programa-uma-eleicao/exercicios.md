# Do enunciado ao programa: uma eleição: exercícios resolvidos

Os candidatos são os mesmos do texto: 1 é José, 2 é Ana, e 9 encerra.

## Antes do código

### 1. O que falta dizer?
**Enunciado.** O pedido é só este: "Calcule a média das notas da turma." O que falta perguntar?

**Resolução.** Quantas notas? Quem faltou conta como zero ou fica fora? Com quantas casas? E se não houver nenhuma?

### 2. Refine
**Enunciado.** Escreva em três linhas de português a solução deste pedido: "Mostre o aluno com a maior nota."

**Resolução.**
```
receba nomes e notas
ache a maior nota
mostre todos os que têm essa nota
```
A palavra "todos" resolve o empate.

## A apuração

### 3. Apure na mão
**Enunciado.** Os votos foram digitados nesta ordem: 2, 2, 7, 1, 9, 1. Qual é o resultado?

**Resolução.** Ana 2, José 1, 1 inválido. Venceu Ana. O último 1 veio depois do 9 e não conta.

### 4. O terceiro candidato
**Enunciado.** O que muda para incluir a Rita, com o número 3?

**Resolução.** Só o dado: `{ 1: "José", 2: "Ana", 3: "Rita" }`.

### 5. Empate de três
**Enunciado.** Votos 1, 2, 3 e 9, com os três candidatos. O que sai?

**Resolução.** "empate: José e Ana e Rita". Está certo, e o texto pode melhorar: "José, Ana e Rita". Mostrar bem é outra tarefa, separada da apuração.

## As regras

### 6. Maioria
**Enunciado.** Agora só vence quem tem **mais da metade** dos votos válidos. Votos: José 4, Ana 3, Rita 2. Quem vence?

**Resolução.** Ninguém: 4 em 9 é menos da metade, que seria 4,5. Vai para o segundo turno. "Mais votos" e "maioria" são regras diferentes, e o pedido precisa dizer qual.

### 7. O número do candidato
**Enunciado.** Alguém escolhe o número 9 para um candidato. O que acontece?

**Resolução.** Cada voto nele encerra a eleição. O sinal de fim não pode ser um valor válido. Recuse o cadastro, ou encerre de outro jeito.

### 8. Confira a soma
**Enunciado.** Que conta mostra que nenhum voto se perdeu?

**Resolução.** Votos de cada um + inválidos = votos recebidos antes do 9. No exercício 3: 2 + 1 + 1 = 4. Uma soma assim, no próprio programa, pega erros que ninguém procurou.
