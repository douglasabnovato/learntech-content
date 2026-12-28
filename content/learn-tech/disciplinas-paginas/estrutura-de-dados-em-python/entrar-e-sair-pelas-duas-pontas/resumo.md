# Entrar e sair pelas duas pontas

A fila andava bem até chegar o Seu Gil, com a etiqueta esquecida no ônibus.

— Vá buscar — disse a Zuleide. — Quando voltar, o senhor é o próximo.

O Nando coçou a cabeça. A fila dele só deixava entrar por trás.

— E agora, como alguém entra pela frente sem empurrar todo mundo?

**Para quem é.** Para quem viu, no [capítulo 1](/disciplinas/estrutura-de-dados-em-python/a-fila-que-anda-inteira), que o começo da lista é caro. **Para ir mais fundo:** [Pilhas e Filas](/disciplinas/estrutura-de-dados-1/pilhas-e-filas) constrói as duas em C++, incluindo a fila circular.

## A ideia central: uma caixa barata nas duas pontas

O `deque` (diz-se "déque") é uma fila de duas pontas. Entrar e sair custa [quase o mesmo dos dois lados](https://docs.python.org/3/library/collections.html#collections.deque), seja qual for o tamanho.

| Quero | Com `deque` | Vira uma |
|---|---|---|
| chegar no fim, sair da frente | `append` e `popleft` | fila |
| chegar e sair pelo mesmo lado | `append` e `pop` | pilha |
| devolver alguém à frente | `appendleft` | fila com volta |
| guardar só os últimos | `deque(maxlen=3)` | memória curta |

O preço está no meio: `d[500]`, num `deque` grande, precisa andar até lá. Para pular direto a uma posição, a lista é melhor.

```python
from collections import deque

fila = deque(['Seu Gil', 'Ana', 'Beto'])
atual = fila.popleft()
print('sem etiqueta:', atual, '| fila:', list(fila))
print('atendida:', fila.popleft())
fila.appendleft(atual)
print('voltou:', list(fila))

ultimos = deque(maxlen=3)
for movimento in ['guardou 12', 'retirou 7', 'guardou 7', 'retirou 12']:
    ultimos.append(movimento)
print('últimos:', list(ultimos))
```
```tela
sem etiqueta: Seu Gil | fila: ['Ana', 'Beto']
atendida: Ana
voltou: ['Seu Gil', 'Beto']
últimos: ['retirou 7', 'guardou 7', 'retirou 12']
```

Com `maxlen`, a caixa cheia joga fora o mais antigo, sem ninguém pedir. É o uso que aparece também em [Listas lineares](/disciplinas/estrutura-de-dados-1/listas).

## Exemplo completo: o maior movimento das últimas três horas

A Zuleide quer saber, a cada hora, qual foi o maior movimento entre as três últimas. O jeito direto olha as três sempre. Com janelas de mil horas, olharia mil por vez.

A saída é jogar fora quem **não tem mais chance**. Se às 15h entraram 5 malas, as 2 das 14h nunca mais serão o maior: são menos e vencem antes.

```python
from collections import deque

def maiores(movimento, janela):
    chance = deque()                 # posições; os valores vão do maior para o menor
    resposta = []
    for i, valor in enumerate(movimento):
        while chance and movimento[chance[-1]] <= valor:
            chance.pop()             # perdeu a chance: sai por trás
        chance.append(i)
        if chance[0] <= i - janela:
            chance.popleft()         # venceu o prazo: sai pela frente
        if i >= janela - 1:
            resposta.append(movimento[chance[0]])
    return resposta

malas = [4, 2, 5, 1, 3, 2, 6]
print(maiores(malas, 3))
print([max(malas[i:i + 3]) for i in range(len(malas) - 2)])
```
```tela
[5, 5, 5, 3, 6]
[5, 5, 5, 3, 6]
```

As duas linhas são iguais: a segunda é o jeito direto, usado como prova. Cada hora entra uma vez e sai no máximo uma vez. Por isso o trabalho cresce com o número de horas, e não com o tamanho da janela.

## Passo a passo: escolher entre lista e deque

1. Escreva por onde os itens entram e por onde saem.
2. Tudo pelo fim? Lista.
3. Alguma coisa pela frente? `deque`.
4. Precisa pular para o meio, por posição? Lista.
5. Precisa guardar só os últimos? `deque` com `maxlen`.
6. Teste a caixa vazia: `popleft` numa fila vazia dá erro.

## Para fazer hoje

- [ ] Troque um `pop(0)` seu por `popleft`. A lista também precisa virar `deque(lista)`. Confira se o resto do programa ainda funciona.
