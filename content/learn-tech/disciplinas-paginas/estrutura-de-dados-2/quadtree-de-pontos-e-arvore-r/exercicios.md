# Quadtree de pontos e árvore R: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Uma caixa é escrita pelos dois cantos: `(0, 0) a (10, 10)`. As bordas fazem parte dela.

Na quadtree, cada nó é escrito com os quatro filhos na ordem NO, NE, SO e SE, e `-` quer dizer vazio. Um nó sem filhos é só o ponto.

## Quadtree de pontos

### 1. Em que quadrante?
**Enunciado.** O centro é (30, 40). Onde ficam (10, 60), (50, 50), (30, 10) e (20, 40)?

**Resolução.** Empate no x é leste, e empate no y é norte.

**Resposta:** NO, NE, SE e NO.

### 2. Montar a árvore
**Enunciado.** Insira (50, 50), (20, 70), (80, 60), (30, 90) e (60, 20), nessa ordem.

**Resolução.**
1. O (50, 50) é a raiz. O (20, 70) é NO, e o (80, 60) é NE.
2. O (30, 90) é NO da raiz, onde está o (20, 70). Dele, é NE.
3. O (60, 20) é SE da raiz.

**Resposta:** `(50,50)[(20,70)[- (30,90) - -] (80,60) - (60,20)]`.

### 3. Buscar uma janela
**Enunciado.** Na árvore do exercício 2, quais pontos estão na janela de (10, 60) a (40, 95)? Quantos nós a busca visita?

**Resolução.** A janela está toda à esquerda e acima da raiz: só entra no NO. Lá, o (20, 70) está na janela. Ela também entra no NE dele, onde está o (30, 90). Nos outros quadrantes dele não há ninguém.

**Resposta:** (20, 70) e (30, 90), com 3 nós visitados.

### 4. Outra ordem
**Enunciado.** Insira os mesmos pontos nesta ordem: (30, 90), (20, 70), (50, 50), (60, 20), (80, 60).

**Resposta:** `(30,90)[- - (20,70) (50,50)[- (80,60) - (60,20)]]`. Os pontos são os mesmos, e a árvore é outra.

## Caixas

### 5. A caixa que envolve
**Enunciado.** Um triângulo tem os cantos (10, 30), (40, 20) e (25, 60). Qual é a caixa dele, e qual é a área dela?

**Resolução.** O menor e o maior x são 10 e 40. O menor e o maior y são 20 e 60.

**Resposta:** (10, 20) a (40, 60), com área 30 · 40 = 1.200.

### 6. Estas caixas se tocam?
**Enunciado.** Confira os três pares:
- a) (0, 0) a (10, 10) e (10, 10) a (20, 20);
- b) (0, 0) a (10, 10) e (11, 0) a (20, 10);
- c) (0, 10) a (30, 20) e (10, 0) a (20, 30).

**Resposta.**
- a) Sim, num canto. As bordas contam.
- b) Não: a primeira termina no x 10, e a outra começa no 11.
- c) Sim. Elas formam uma cruz.

### 7. Achar o erro
**Enunciado.** Esta função testa se a caixa `b` toca a caixa `a`. Quando ela erra?
```cpp
bool toca(const Caixa& a, const Caixa& b) {
    return a.contem({b.x1, b.y1}) || a.contem({b.x2, b.y2});
}
```

**Resposta.** Ela só olha dois cantos de `b`. No par c do exercício 6, nenhum canto de uma está dentro da outra, e as duas se tocam. O certo é comparar os intervalos: elas se tocam quando os dois x se cruzam **e** os dois y se cruzam.

### 8. Vale a pena filtrar?
**Enunciado.** Há 1.000 objetos. Comparar duas caixas custa 1, e comparar dois objetos custa 500. A caixa da pergunta toca 20 caixas. Quanto custa com o filtro e sem ele?

**Resolução.** Sem o filtro, 1.000 · 500 = 500.000. Com ele, 1.000 · 1 + 20 · 500 = 11.000.

**Resposta:** 11.000 contra 500.000, perto de 45 vezes menos. A árvore R ainda diminui o 1.000 da primeira parte.

## Árvore R

### 9. Dividir a raiz
**Enunciado.** Com `M` = 3, insira quatro caixas: 1, de (0, 0) a (10, 10); 2, de (80, 80) a (90, 90); 3, de (10, 20) a (20, 30); 4, de (60, 70) a (70, 80). Como fica a árvore?

**Resolução.** Com a quarta, a raiz passa de 3 entradas. Pela esquerda, a ordem é 1, 3, 4 e 2. Cada lado precisa de pelo menos 2, então só há um corte: 1 com 3, e 4 com 2. Por baixo, a ordem é a mesma.

**Resposta:** duas folhas, `[1 3]` e `[4 2]`. As caixas delas são (0, 0) a (20, 30) e (60, 70) a (90, 90).

### 10. Escolher o filho
**Enunciado.** Na árvore do exercício 9, entra a caixa 5, de (30, 40) a (40, 50). Para qual folha ela vai?

**Resolução.**
- A primeira tem área 20 · 30 = 600 e passaria a (0, 0) a (40, 50), com 2.000. Cresce 1.400.
- A segunda tem área 30 · 20 = 600 e passaria a (30, 40) a (90, 90), com 3.000. Cresce 2.400.

**Resposta:** para a primeira, que vira `[1 3 5]`.

### 11. Quantas caixas cabem
**Enunciado.** Uma árvore R tem `M` = 50, `m` = 25 e 3 níveis. Quantos objetos ela guarda, no máximo e no mínimo?

**Resolução.** O máximo é 50 · 50 · 50. No mínimo, a raiz tem 2 filhos, e os outros nós têm 25 entradas: 2 · 25 · 25.

**Resposta:** de 1.250 a 125.000.

### 12. Espaço vazio
**Enunciado.** Na árvore do exercício 10, busque a janela de (0, 40) a (20, 50). Quantos nós são visitados, e o que é achado?

**Resolução.** A caixa da primeira folha agora é (0, 0) a (40, 50), e ela toca a janela. A folha é aberta. Nenhuma das três caixas de lá toca a janela.

**Resposta:** 2 nós, e nada é achado. A caixa grande cobre muito espaço vazio. É por isso que a árvore tenta fazer cada caixa crescer pouco.

## Quadtree de polígonos

### 13. Dividir duas vezes
**Enunciado.** No mapa de 0 a 16, com limite de 2 lados e até 3 divisões, entra só um quadrado com cantos em (1,1), (3,1), (3,3) e (1,3). Quais partes se dividem?

**Resolução.**
1. O mapa todo tem 4 lados. Divide.
2. O quadrado inteiro está no quarto de baixo, à esquerda, de 0 a 8. São 4 lados. Divide.
3. Agora ele está na parte de 0 a 4, de novo com os 4 lados. Divide.
4. As partes têm lado 2, e cada uma fica com um canto do quadrado: 2 lados. Não passa do limite.

**Resposta:** `[0 0 [0 0 [2 2 2 2] 0] 0]`, na ordem noroeste, nordeste, sudoeste e sudeste. Os polígonos pequenos fazem a árvore descer mais.

### 14. O canto em comum
**Enunciado.** Dois triângulos dividem o canto (5,5). O primeiro tem os outros cantos em (7,5) e (7,7). O segundo, em (5,7) e (3,7). O limite é 2 lados. O que acontece perto de (5,5) se o máximo passa de 3 para 4 divisões?

**Resolução.** Em (5,5) se encontram 4 lados, dois de cada triângulo. Toda parte com esse ponto tem os 4, e 4 passa do limite.

Com 3 divisões, a menor parte tem lado 2, e a que tem o ponto fica com 4 lados. Com 4 divisões, ela se divide de novo. As partes de lado 1 que encostam no ponto **ainda** têm 4 lados.

**Resposta:** dividir mais não resolve. A árvore ganha nós, e as folhas em volta do canto continuam acima do limite. É para isso que o máximo existe.
