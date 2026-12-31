# Seguir todos os caminhos ao mesmo tempo: exercícios resolvidos

A máquina que termina em `110` é a do resumo.

## Máquinas com apostas

### 1. Duas vezes a mesma senha
**Enunciado.** Percorra `110110` na máquina que termina em `110`, com todos os caminhos juntos.

**Resolução.** {a}, {a, b}, {a, b, c}, {a, d}, {a, b}, {a, b, c}, {a, d}. Aceita. No meio, também havia um final, mas só conta onde o texto acaba.

### 2. Contém 010
**Enunciado.** Faça uma máquina com apostas que aceite os textos que contêm `010`.

**Resolução.** No a: com `1`, fica em a; com `0`, a ou b. No b: com `1`, vai para c. No c: com `0`, vai para d. O d é final, e nele tudo fica.

### 3. Sem apostas
**Enunciado.** Tire as apostas da máquina do exercício 2. Quantos estados bastam?

**Resolução.** A transformação dá seis listas: {a}, {a, b}, {a, c}, {a, b, d}, {a, c, d} e {a, d}. As três últimas se comportam igual, porque todas têm o d. Bastam **quatro**.

### 4. A vigésima antes do fim
**Enunciado.** Uma máquina com apostas confere se a vigésima letra antes do fim é `1`. Vale tirar as apostas?

**Resolução.** Não: seriam 1.048.576 estados. Ande com todos juntos. A lista tem no máximo 21 itens.

## Expressões regulares

### 5. Uma expressão para preço
**Enunciado.** A expressão `^\d+\.?\d*$` faz o mesmo que a máquina de preço do capítulo 1?

**Resolução.** Não: aceita `3.`. O ponto e as casas têm de vir juntos: `^\d+(\.\d+)?$`.

### 6. Repetição na repetição
**Enunciado.** Conserte a expressão `^(\d+)*$`, para que cada texto só se leia de um jeito.

**Resolução.** Fica `^\d*$`. Aceita os mesmos textos, e só há um jeito de ler cada um.

## Contrário e fim

### 7. O contrário com apostas
**Enunciado.** Trocar os finais dá o contrário na máquina com apostas que termina em `110`?

**Resolução.** Não dá. Com os finais trocados, a, b e c aceitam, e o a está sempre na lista: a máquina aceita **tudo**, até `110`. Primeiro tire as apostas, depois troque.

### 8. A lista vazia
**Enunciado.** Andando com todos juntos, a lista de estados ficou vazia. O que isso quer dizer?

**Resolução.** Todos os caminhos morreram. É o estado "erro" do capítulo 1: pode parar de ler.
