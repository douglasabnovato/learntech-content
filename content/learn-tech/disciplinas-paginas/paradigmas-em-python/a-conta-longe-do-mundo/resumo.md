# A conta longe do mundo

A mesma entrada, sempre a mesma saída, e nada mudou em volta. Código assim é o mais fácil de testar, e o Python permite escrever boa parte do programa desse jeito.

## A ideia central: separar a conta do mundo

| Ideia | O que quer dizer | Exemplo |
|---|---|---|
| função pura | só depende do que recebe, só devolve | `media(notas)` |
| efeito colateral | muda ou consulta algo de fora | gravar, imprimir, ler a hora |
| dado imutável | em vez de alterar, cria outro | `{**ficha, 'idade': 31}` |
| função de ordem superior | recebe ou devolve função | `sorted(itens, key=...)` |
| preguiça | calcula só quando pedem | gerador |

Um programa sem efeito nenhum não serve para nada: ninguém vê o resultado. O objetivo é juntar os efeitos nas **bordas** e deixar o miolo puro.

## Exemplo completo: o caderno de chuva
Um voluntário anota a chuva de cada dia, em milímetros. `None` é dia sem medida. Queremos o resumo por mês.

```python
from collections import namedtuple

Dia = namedtuple('Dia', 'mes chuva')
caderno = [Dia('jan', 12), Dia('jan', None), Dia('fev', 0), Dia('jan', 30), Dia('fev', 8)]

def medidos(dias):
    return [d for d in dias if d.chuva is not None]

def do_mes(dias, mes):
    return [d.chuva for d in dias if d.mes == mes]

def resumir(dias):
    validos = medidos(dias)
    meses = dict.fromkeys(d.mes for d in validos)
    return {mes: {'total': sum(do_mes(validos, mes)), 'dias': len(do_mes(validos, mes))} for mes in meses}

print(resumir(caderno))
print(resumir(caderno) == resumir(caderno), len(caderno))
```
```tela
{'jan': {'total': 42, 'dias': 2}, 'fev': {'total': 8, 'dias': 2}}
True 5
```

Cada função faz um passo, e nenhuma altera o caderno. Para testar `resumir`, basta uma lista escrita à mão, sem arquivo nem tela. Repare que fevereiro tem um dia de chuva 0, que **conta** como medido.

**`map` e `filter` ou compreensão?** As duas formas dão o mesmo. A compreensão costuma ser mais fácil de ler em Python:

```python
notas = [4, 7, 9]
print(list(map(lambda n: n + 1, filter(lambda n: n >= 5, notas))))
print([n + 1 for n in notas if n >= 5])
```
```tela
[8, 10]
[8, 10]
```

## Passo a passo: tornar um trecho puro
1. Sublinhe tudo o que o trecho lê e muda fora dele: arquivo, hora, tela, variável global.
2. Transforme o que ele **lê** em parâmetro.
3. Transforme o que ele **muda** em valor devolvido.
4. Deixe leitura e gravação numa função pequena, na borda.
5. Teste o miolo com três listas feitas à mão, uma delas vazia.

## Para fazer hoje
- [ ] Tirei a leitura da hora, ou de um arquivo, de dentro de uma conta e passei o valor como parâmetro.
