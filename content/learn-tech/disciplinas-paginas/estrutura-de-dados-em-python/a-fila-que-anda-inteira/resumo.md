# A fila que anda inteira

Seis da tarde de sexta, e o guarda-volumes da rodoviária tem fila até a porta. A Zuleide atende o primeiro, e todos dão um passo à frente.

O Nando, que escreveu o programa do balcão, está testando com uma fila de mentira, de cem mil pessoas. O programa também se arrasta.

— Ué. Tirar uma pessoa da lista não é uma conta só?

— Para quem saiu, é — diz a Zuleide. — Para os outros duzentos, é um passo cada um.

**Para quem é.** Para quem já escreve listas em Python e nunca pensou no que elas custam. **Para ir mais fundo:** [Listas lineares](/disciplinas/estrutura-de-dados-1/listas), na trilha de Estrutura de Dados em C++, constrói a lista por dentro.

## A ideia central: a lista do Python é uma fileira de lugares colados

O Python guarda a lista como [uma fileira contínua de referências](https://docs.python.org/3/faq/design.html#how-are-lists-implemented-in-cpython). Isso explica o custo de tudo:

| Operação | O que acontece | Custo |
|---|---|---|
| `fila[7]` | vai direto ao lugar 7 | não depende do tamanho |
| `fila.append(x)` | usa o próximo lugar vago | quase nunca depende do tamanho |
| `fila.pop()` | esvazia o último lugar | não depende do tamanho |
| `fila.pop(0)` | tira o primeiro, e todos andam | cresce com o tamanho |
| `fila.insert(0, x)` | todos andam para trás | cresce com o tamanho |
| `x in fila` | olha um por um | cresce com o tamanho |

O fim da lista é barato. O começo e o meio são caros.

## Exemplo completo: contar os passos da fila

Medir em segundos muda de um computador para outro. Contar passos, não.

```python
def atender_pela_frente(n):
    fila = list(range(n))
    passos = 0
    while fila:
        fila.pop(0)
        passos += len(fila)      # quem ficou anda uma casa
    return passos

for n in (100, 200, 400):
    print(n, 'pessoas:', atender_pela_frente(n), 'passos')
```
```tela
100 pessoas: 4950 passos
200 pessoas: 19900 passos
400 pessoas: 79800 passos
```

A fila dobrou, e os passos ficaram **quatro vezes** maiores. É o que o capítulo [O que acontece quando dobra](/disciplinas/algoritmos-e-complexidade/o-que-acontece-quando-dobra) chama de crescimento ao quadrado. Com 100 pessoas, ninguém nota. Com 100 mil, são cerca de 5 bilhões de passos.

### E quando acaba o lugar?

`append` é barato porque o Python deixa uma folga no fim. Quando ela acaba, ele reserva uma fileira maior e copia tudo. Compare dois jeitos de crescer:

```python
def copias(n, crescer):
    lugares, usados, copiados = 1, 0, 0
    for _ in range(n):
        if usados == lugares:
            copiados += usados          # muda todo mundo de fileira
            lugares = crescer(lugares)
        usados += 1
    return copiados

print('um lugar a mais por vez:', copias(1000, lambda c: c + 1))
print('dobrando:', copias(1000, lambda c: c * 2))
```
```tela
um lugar a mais por vez: 499500
dobrando: 1023
```

Dobrando, cada item foi copiado, em média, cerca de uma vez. A folga do Python é menor que o dobro, mas a ideia é a mesma: crescer **em proporção**, e não de um em um. Por isso o `append` é barato em média, embora um deles, de vez em quando, seja caro.

## Passo a passo: achar a operação cara

1. Marque cada linha que mexe na lista **dentro de uma repetição**.
2. Pergunte: mexe no fim, no começo ou no meio?
3. Começo ou meio, dentro de repetição: suspeite.
4. Dobre a quantidade e conte os passos. Quadruplicou? Achou.
5. Veja se dá para mexer só no fim. Se der, troque.
6. Se não der, a caixa é outra: vá ao [capítulo 7](/disciplinas/estrutura-de-dados-em-python/que-caixa-usar).

## Para fazer hoje

- [ ] Procure `pop(0)` e `insert(0` nos seus programas. Para cada um, escreva quantos itens a lista pode ter.
