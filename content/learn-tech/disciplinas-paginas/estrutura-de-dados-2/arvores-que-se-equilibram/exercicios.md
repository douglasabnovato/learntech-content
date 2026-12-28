# Árvores que se equilibram: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Uma árvore é escrita assim: a raiz e, entre parênteses, a esquerda e a direita. `20(10 30)` tem o 20 na raiz, o 10 à esquerda e o 30 à direita. Um lado vazio é `-`. Na rubro-negra, o `v` marca os vermelhos.

## Giros e AVL

### 1. Girar
**Enunciado.** Em `40(20(10 30) 50)`, faça o 20 subir.

**Resolução.** O 40 desce para a direita do 20. O 30, que estava lá, vai para a esquerda do 40.

**Resposta:** `20(10 40(30 50))`.

### 2. É AVL?
**Enunciado.** Quais são AVL: `20(10 30(- 40))`, `20(- 30(- 40))` e `30(10(- 20) -)`?

**Resolução.** Olhe a raiz de cada uma. As alturas dos lados são 0 e 1 na primeira, −1 e 1 na segunda e 1 e −1 na terceira.

**Resposta:** só a primeira. Nas outras, a diferença é −2 e 2.

### 3. Inserir
**Enunciado.** Insira 60, 20, 80, 10, 40 e 30 numa AVL vazia.

**Resolução.** Até o 40, nada gira: `60(20(10 40) 80)`. O 30 entra à esquerda do 40, e a diferença no 60 vira 2. O caminho do 60 até lá vai para a esquerda, no 20, e depois para a direita, no 40: é um joelho.
1. O 40 sobe no lugar do 20: `60(40(20(10 30) -) 80)`.
2. O 40 sobe no lugar do 60, que fica com o lado esquerdo vazio.

**Resposta:** `40(20(10 30) 60(- 80))`.

### 4. Remover
**Enunciado.** Remova o 20 de `50(30(20 -) 70(60 80(- 90)))`.

**Resolução.** Sem o 20, o 30 vira folha. No 50, os lados têm altura 0 e 2: diferença −2. No 70, a diferença é −1: não há joelho. Um giro, e o 70 sobe. O 60 passa para o 50.

**Resposta:** `70(50(30 60) 80(- 90))`.

### 5. Remover com dois filhos
**Enunciado.** Do resultado do exercício 4, remova o 70.

**Resolução.** O 70 tem dois filhos. Entra no lugar dele a menor chave da direita, o 80. O 90 sobe para onde o 80 estava. A diferença na raiz é 1 − 0 = 1: pode.

**Resposta:** `80(50(30 60) 90)`.

### 6. A AVL com menos nós
**Enunciado.** Qual é o menor número de nós de uma AVL de altura 4?

**Resolução.** Para ter altura h com poucos nós, um lado tem altura h − 1, e o outro, h − 2. O total é 1 mais os dois.

| Altura | Menor número de nós |
|---|---|
| 0 | 1 |
| 1 | 2 |
| 2 | 1 + 2 + 1 = 4 |
| 3 | 1 + 4 + 2 = 7 |
| 4 | 1 + 7 + 4 = 12 |

**Resposta:** 12 nós.

## Rubro-negra

### 7. Qual regra falha
**Enunciado.** O que há de errado em cada uma: `20(10 30v)`, `20(10v(5v -) 30v)` e `20v(10 30)`?

**Resolução.**
- `20(10 30v)`: pelo 10 há 2 pretos, e pelo 30, 1. Falha a regra 3.
- `20(10v(5v -) 30v)`: o 10 e o 5 são vermelhos, e um é filho do outro. Falha a regra 2.
- `20v(10 30)`: a raiz é vermelha. Falha a regra 1. Basta pintá-la de preto.

### 8. Inserir
**Enunciado.** Insira 10, 20, 30, 40, 50 e 60 numa rubro-negra vazia.

**Resolução.**

| Chave | O que acontece | Árvore |
|---|---|---|
| 10 | é a raiz: fica preta | `10` |
| 20 | o pai é preto: nada a fazer | `10(- 20v)` |
| 30 | pai vermelho, sem tio: um giro | `20(10v 30v)` |
| 40 | pai e tio vermelhos: pintar | `20(10 30(- 40v))` |
| 50 | pai vermelho, sem tio: um giro | `20(10 40(30v 50v))` |
| 60 | pai e tio vermelhos: pintar. O 40 fica vermelho, e o pai dele é preto | `20(10 40v(30 50(- 60v)))` |

**Resposta:** `20(10 40v(30 50(- 60v)))`.

## Splay

### 9. Inserir
**Enunciado.** Insira 30, 10, 20 e 40 numa splay vazia.

**Resolução.**

| Chave | O que acontece | Árvore |
|---|---|---|
| 30 | é a raiz | `30` |
| 10 | o 30 é a raiz e é maior: vai para a direita do 10 | `10(- 30)` |
| 20 | a busca para no 30, que sobe. O 20 entra em cima | `20(10 30)` |
| 40 | a busca para no 30, que sobe. O 40 entra em cima | `40(30(20(10 -) -) -)` |

### 10. Buscar
**Enunciado.** Na árvore do exercício 9, busque o 10.

**Resolução.** O 10, o 20 e o 30 estão em linha. Sobe o 20, e depois o 10: `40(10(- 20(- 30)) -)`. Agora o pai é o 40, e não há avô: o 10 sobe mais uma vez.

**Resposta:** `10(- 40(20(- 30) -))`.

### 11. Buscar o que não existe, e remover
**Enunciado.** Na árvore do exercício 10, busque o 25. Depois, remova o 30.

**Resolução.** A busca do 25 passa por 10, 40, 20 e 30, e para ali. O 30 sobe.
1. O 30, o 20 e o 40 fazem um joelho: o 30 sobe duas vezes. Fica `10(- 30(20 40))`.
2. O pai é o 10, sem avô: sobe mais uma vez. Fica `30(10(- 20) 40)`.

Para remover o 30, que já está na raiz, sobram `10(- 20)` e o 40. A maior da esquerda, o 20, sobe: `20(10 -)`. O 40 entra à direita.

**Resposta:** `20(10 40)`.

## Escolher

### 12. Qual árvore
**Enunciado.** Que árvore serve melhor em cada caso?
- a) um dicionário montado uma vez e consultado o dia todo;
- b) uma lista de tarefas que entram e saem o tempo todo;
- c) um cadastro em que poucos clientes fazem quase todas as consultas.

**Resposta.**
- **a)** AVL: é a mais baixa das três, e as mudanças são raras.
- **b)** Rubro-negra: cada mudança pede pouco conserto.
- **c)** Splay: os clientes mais ativos ficam perto da raiz.
