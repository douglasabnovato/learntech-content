# Sacudir sem estragar: exercícios resolvidos

VND, ILS e VNS são os métodos do resumo.

## VND

### 1. A segunda troca melhorou
**Enunciado.** O VND tem três trocas, em ordem. A segunda acabou de melhorar a rota. Qual vem agora?

**Resolução.** A **primeira** de novo. A rota mudou, e ela pode ter voltado a servir.

### 2. A mais barata primeiro
**Enunciado.** No VND, por que pôr a troca mais barata em primeiro lugar?

**Resolução.** É a que mais roda. As caras só entram quando ela trava.

## A sacudida

### 3. Três cortes
**Enunciado.** Sacuda a rota `0 1 2 3 4 5`, cortando antes do 1, do 3 e do 5.

**Resolução.** Pedaços 0, 1 2, 3 4, 5. Fica `0 3 4 1 2 5`.

### 4. Ligações trocadas
**Enunciado.** A rota `0 1 2 3 4 5` virou `0 3 4 1 2 5`. Que ligações saíram e quais entraram?

**Resolução.** Saíram 0–1, 2–3 e 4–5. Entraram 0–3, 4–1 e 2–5. São três.

### 5. Um pouco pior
**Enunciado.** O ILS achou uma rota um pouco pior que a melhor. Deve continuar a partir dela?

**Resolução.** Na versão simples, não. Aceitar às vezes ajuda a explorar, e é a ideia do [capítulo 6](/disciplinas/inteligencia-computacional/esfriar-lembrar-e-seguir-o-rastro). Mas nunca perca a melhor.

## Força e memória

### 6. Força três
**Enunciado.** No VNS, a força da sacudida está em 3, e a rota melhorou. Qual é a próxima força?

**Resolução.** Volta a **1**. Perto de uma solução boa costuma haver outras.

### 7. Noventa e cinco vezes
**Enunciado.** De 100 sacudidas, 95 voltaram à mesma rota. O que isso diz?

**Resolução.** Está fraca. Ou a rota é a melhor mesmo: confira com um caso de que você saiba a resposta.

### 8. ILS ou GRASP
**Enunciado.** ILS e GRASP: qual é a diferença entre eles, em uma frase?

**Resolução.** O GRASP recomeça do zero e não lembra de nada. O ILS continua da melhor.
