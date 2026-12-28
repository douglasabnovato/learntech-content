# A etiqueta que leva direto

— Etiqueta 8-J-4 — disse a moça, com pressa.

O programa do Nando leu a lista desde o começo. Armário 1, não. Armário 2, não. No 173, achou.

A Zuleide já tinha entregado a mala. No quadro dela, cada etiqueta fica pendurada num gancho, e o gancho sai da própria etiqueta: fileira 8, coluna J.

— Eu não procuro — explicou. — Eu leio onde está.

**Para quem é.** Para quem usa `dict` e `set` e quer saber por que são rápidos, e quando não servem. **Para ir mais fundo:** [Hashing: funções e colisões](/disciplinas/estrutura-de-dados-2/hashing-funcoes-e-colisoes) constrói a tabela por dentro.

## A ideia central: a chave diz o lugar

O dicionário do Python é uma [tabela de espalhamento](https://docs.python.org/3/faq/design.html#how-are-dictionaries-implemented-in-cpython). Uma função, `hash`, transforma a chave num número, e o número indica o lugar.

| Pergunta | Lista | `dict` ou `set` |
|---|---|---|
| esta etiqueta existe? | olha uma por uma | vai direto, na média |
| qual é a terceira? | vai direto | não é para isso |
| quais ficam entre A e F? | olha todas | olha todas |
| pode repetir? | pode | a chave, não |

O `dict` guarda um valor para cada chave. O `set` guarda só as chaves: serve para "tem ou não tem".

## Exemplo completo: contar as olhadas

Vamos espiar o Python. A classe abaixo conta quantas vezes uma etiqueta é comparada com outra.

```python
class Etiqueta:
    olhadas = 0
    def __init__(self, numero, espalha):
        self.numero, self.espalha = numero, espalha
    def __eq__(self, outra):
        Etiqueta.olhadas += 1
        return self.numero == outra.numero
    def __hash__(self):
        return hash(self.numero) if self.espalha else 1

def procurar(n, caixa, espalha):
    guardadas = caixa(Etiqueta(i, espalha) for i in range(n))
    Etiqueta.olhadas = 0
    achou = Etiqueta(n - 1, espalha) in guardadas
    return achou, Etiqueta.olhadas

print('lista:', procurar(1000, list, True))
print('conjunto:', procurar(1000, set, True))
print('conjunto, todas no mesmo gancho:', procurar(1000, set, False)[1] >= 1000)
```
```tela
lista: (True, 1000)
conjunto: (True, 1)
conjunto, todas no mesmo gancho: True
```

Na lista, mil olhadas. No conjunto, uma. A terceira linha é o desastre: se a função manda todo mundo para o mesmo gancho, o conjunto volta a olhar um por um. A rapidez vem de **espalhar bem**, e não da palavra `set`.

### Só entra o que não muda

```python
donos = {('8J', 4): 'Ana'}
print(donos[('8J', 4)])
try:
    donos[['8J', 4]] = 'Beto'
except TypeError as erro:
    print(type(erro).__name__)
print({1: 'um', 1.0: 'outro', True: 'mais um'})
```
```tela
Ana
TypeError
{1: 'mais um'}
```

A lista foi recusada como chave. Se ela mudasse depois de guardada, o `hash` apontaria para outro gancho, e ninguém mais a acharia. A tupla serve, se o que está dentro dela também servir.

A última linha surpreende: 1, 1.0 e `True` são iguais para o Python, logo são **a mesma chave**. Ficou a primeira chave com o último valor.

### Agrupar em uma passada

```python
from collections import defaultdict
guardados = [('Ana', 12), ('Beto', 7), ('Ana', 30), ('Caio', 5), ('Beto', 9)]
por_dono = defaultdict(list)
for dono, armario in guardados:
    por_dono[dono].append(armario)
print(dict(por_dono))
print('com mais de um:', [d for d, a in por_dono.items() if len(a) > 1])
```
```tela
{'Ana': [12, 30], 'Beto': [7, 9], 'Caio': [5]}
com mais de um: ['Ana', 'Beto']
```

Cuidado: num `defaultdict`, só **ler** `por_dono['Zé']` já cria a chave, com uma lista vazia. Para perguntar sem criar, use `get` ou `in`.

O dicionário [mantém a ordem de chegada](https://docs.python.org/3/library/stdtypes.html#typesmapping) das chaves, garantida desde o Python 3.7. Ordem de chegada não é ordem alfabética.

## Passo a passo: trocar a procura por um dicionário

1. Ache um `in lista`, ou um `for` com `if`, dentro de outra repetição.
2. Pergunte qual campo identifica o item. Ele é a chave.
3. Confira se a chave não muda e não se repete.
4. Repete? Guarde uma lista em cada chave, com `defaultdict(list)`.
5. Monte o dicionário **uma vez**, antes da repetição.
6. Decida o que fazer se a chave não existir: `get` com um padrão, ou erro claro.

## Para fazer hoje

- [ ] Ache no seu código uma procura em lista dentro de uma repetição. Monte o dicionário antes e conte as olhadas dos dois jeitos.
