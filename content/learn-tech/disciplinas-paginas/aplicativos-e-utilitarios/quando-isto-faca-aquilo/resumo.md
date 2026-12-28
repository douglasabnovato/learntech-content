# Quando isto, faça aquilo

No curso, um dos programas estudados fazia jogos sem escrever código. Em vez de linhas, havia uma folha de **eventos**: "quando o herói encosta na moeda, some a moeda e ganhe 10 pontos". Por trás de quase todo jogo há essa mesma folha.

**Antes de começar:** [Decidir e repetir](/disciplinas/algoritmos/decidir-e-repetir) ajuda, mas não é obrigatório.

## A ideia central: um filme que pergunta
Um jogo desenha a tela muitas vezes por segundo, em geral 60. A cada **quadro**, faz sempre o mesmo:

1. **Lê** o que a pessoa apertou.
2. **Muda** o mundo: anda, cai, bate.
3. **Confere** as regras de "quando… faça…".
4. **Desenha.**

E recomeça. Parado na tela inicial, ele também está fazendo isso.

## Exemplo completo: andar, pular e pegar a moeda
**1. Andar no mesmo ritmo em todo computador.** Se o herói anda 5 pontos por **quadro**, ele corre mais num computador de 120 quadros por segundo do que num de 60.

| Regra \ ritmo | A 60 quadros | A 120 quadros |
|---|---|---|
| 5 pontos por quadro | 300 por segundo | **600** por segundo |
| 300 pontos por **segundo** | 300 | 300 |

Multiplique a velocidade pelo tempo que passou desde o último quadro. O jogo fica igual para todos.

**2. Pular.** Pular é ganhar velocidade para cima. A gravidade tira um pouco dela a cada instante, até o herói parar no alto e cair. Com pulo de 600 e gravidade de 1.200:

| Conta | Resultado |
|---|---|
| altura: 600² ÷ (2 × 1.200) | 150 pontos |
| tempo no ar: 2 × 600 ÷ 1.200 | 1 segundo |

Assim se desenha a fase com números: uma plataforma a 140 pontos dá para alcançar; a 160, não.

**3. Só do chão.** "Quando apertar, pule" deixa pular no ar, sem fim. A regra completa: quando apertar **e** estiver no chão.

**4. Bater.** Imagine um retângulo em volta de cada coisa. Dois retângulos se tocam quando se cruzam **na largura e na altura**, ao mesmo tempo. Cruzar só numa não basta: a moeda pode estar bem acima da cabeça.

```js
const bateu = (a, b) =>
  a.x < b.x + b.largura && a.x + a.largura > b.x &&
  a.y < b.y + b.altura && a.y + a.altura > b.y;
```

**5. A folha de eventos:**

| Quando | Faça |
|---|---|
| o herói bate na moeda | tire a moeda, some 10 |
| o herói bate no inimigo | tire uma vida |
| as vidas chegam a 0 | mostre o fim |

**6. O defeito escondido.** O herói encosta no inimigo por meio segundo. São 30 quadros: a regra roda **30 vezes**, e as três vidas somem num instante. O conserto: depois de apanhar, um segundo sem poder apanhar de novo.

## A ordem das regras importa
As regras são conferidas de cima para baixo. Se "vidas chegam a 0" vier **antes** de "bate no inimigo", o fim só aparece no quadro seguinte. Quase não se vê. Mas imagine uma terceira regra, depois das duas: "quando pegar o coração, ganhe uma vida". No mesmo quadro, o herói perde a última vida e pega o coração. As vidas voltam a 1 antes da próxima conferência, e o fim não aparece. Quando algo estranho acontece, leia a folha na ordem.

## Passo a passo: do nada ao primeiro jogo
1. Uma frase: "pule sobre os buracos e chegue à bandeira".
2. Só um retângulo que anda. Sem desenho nenhum.
3. O pulo, com a regra do chão.
4. **Uma** coisa para pegar e **uma** para evitar.
5. Começo, fim e "jogar de novo".
6. Só agora, os desenhos e o som.

## Para fazer hoje
Escolha um jogo que você conhece e escreva cinco linhas da folha de eventos dele.
