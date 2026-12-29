# Uma caixa dentro da outra: exercícios resolvidos

A função é um contrato: o que recebe, o que devolve e o que muda.

## O contrato da função

### 1. Mostrou, não devolveu
**Enunciado.** O que aparece na segunda linha da tela?

```python
def dobro(n):
    print(n * 2)

resposta = dobro(4)
print(resposta)
```

**Resolução.** O `print` mostra o 8, mas não entrega nada a quem chamou. Sem `return`, a função devolve `None`.

**Resposta:** **`None`, porque a função não devolveu nada**. Troque o `print` por `return`.

### 2. A função que ainda não nasceu
**Enunciado.** O programa inteiro é este. O que acontece?

```python
print(fechar_conta())

def fechar_conta():
    return 'Conta fechada'
```

**Resolução.** O Python lê de cima para baixo. Na primeira linha, o `def` ainda não rodou, e o nome não existe.

**Resposta:** **`NameError`: a função ainda não foi criada**. Defina as funções primeiro, e chame no fim.

### 3. Três sins e um mistério
**Enunciado.** Uma chamada diz `cadastrar(nome, True, False, True)`. O que melhorar?

**Resolução.** Ninguém sabe o que cada `True` quer dizer sem abrir a função.

**Resposta:** **exija os nomes, com `*` nos parâmetros**: `cadastrar(nome, ativo=True, avisar=False, sorteio=True)`.

## Receber e devolver

### 4. Dois de uma vez
**Enunciado.** A função `extremos` recebe uma lista e termina com `return menor, maior`. Como receber os dois ao chamar `extremos([7, 2, 9, 4])`?

**Resolução.** A vírgula cria uma tupla com os dois valores. A chamada pode separá-los em dois nomes.

**Resposta:** **com dois nomes: `baixo, alto = extremos([7, 2, 9, 4])`**, que dá 2 e 9.

### 5. Média de nada
**Enunciado.** A função `media(*notas)` aceita qualquer quantidade de notas. O que ela deve devolver quando não vem nenhuma?

**Resolução.** Zero seria uma média de verdade, e muito ruim. Dividir por zero daria erro.

**Resposta:** **`None`, que quer dizer “não há média”**. Com 8, 6 e 10, ela devolve 8.0.

## Chamar a si mesma

### 6. Vinte e um mil
**Enunciado.** Na sequência de Fibonacci, cada número é a soma dos dois anteriores. Uma função que a calcula chamando a si mesma duas vezes, e que responde direto no 0 e no 1, faz 21.891 chamadas para o número 20. Por que tantas?

**Resolução.** Para achar o 20, ele calcula o 19 e o 18. Para o 19, calcula o 18 de novo, e assim por diante.

**Resposta:** **ele refaz as mesmas contas muitas vezes**.

### 7. Guardar a resposta
**Enunciado.** Com `@cache`, do módulo `functools`, a função do exercício anterior guarda cada resposta que já deu. Quantos valores diferentes ela calcula até o número 20?

**Resolução.** Cada número é calculado uma vez, e depois só consultado: 0, 1, 2, até 20.

**Resposta:** **21 valores, de 0 a 20, em vez de 21.891 chamadas**. Só vale para função que devolve sempre o mesmo para a mesma entrada.

### 8. O zero pulado
**Enunciado.** `semanas(dias)` responde 0 quando `dias` é 0, e senão `1 + semanas(dias - 7)`. Com 21, dá 3. E com 10?

**Resolução.** De 10 vai a 3 e a −4. O 0 nunca aparece.

**Resposta:** **nunca para, e o Python interrompe com `RecursionError`**. Pare com `dias < 7`, e então 10 dias dão 1 semana completa.

### 9. Lista comprida
**Enunciado.** Para somar uma lista com cem mil números, você usa recursão ou laço?

**Resolução.** O Python limita a profundidade, por padrão perto de mil chamadas. A lista não tem nada dentro de nada.

**Resposta:** **laço, ou a função pronta `sum`**. A recursão vale quando os dados têm a mesma forma por dentro, como pastas.
