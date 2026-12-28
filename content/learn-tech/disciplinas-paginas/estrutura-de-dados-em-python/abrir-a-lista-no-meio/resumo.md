# Abrir a lista no meio

— Quanto é por cinco horas? — perguntou o rapaz da mochila.

A tabela na parede tinha faixas: até 1 hora, até 4, até 12, até 24. O Nando correu o dedo desde cima. A Zuleide olhou o meio, desceu um e respondeu.

— Doze reais? — arriscou o Nando.

— Vinte. Cinco já passou de quatro.

**Para quem é.** Para quem tem dados em ordem e quer achar depressa, sem errar a borda. **Para ir mais fundo:** [Jogar metade fora](/disciplinas/algoritmos-e-complexidade/jogar-metade-fora) escreve essa busca à mão; [Árvores](/disciplinas/estrutura-de-dados-1/arvores) mostra a árvore de busca em C++.

## A ideia central: a ordem responde "onde caberia?"

O dicionário responde "tem ou não tem". A lista em ordem responde mais: quem vem antes, quem vem depois, quantos ficam entre dois valores. O módulo [`bisect`](https://docs.python.org/3/library/bisect.html) abre a lista no meio, joga metade fora e repete. Em um milhão de itens, bastam cerca de 20 olhadas.

Ele não diz se achou. Diz **em que posição o valor caberia**. E, se o valor já está lá, há duas respostas:

| Função | Onde põe o repetido | Em `[1, 4, 4, 12]`, para o 4 |
|---|---|---|
| `bisect_left` | antes dos iguais | 1 |
| `bisect_right` | depois dos iguais | 3 |

A diferença entre as duas é a quantidade de iguais: 3 − 1 = 2. Escolher a errada é cobrar a faixa errada de quem chegou bem na hora.

## Exemplo completo: a tabela de preços

"Até 4 horas" **inclui** as 4 horas. Logo, 4 cabe na faixa do próprio 4: é `bisect_left`.

```python
from bisect import bisect_left

limites = [1, 4, 12, 24]
precos = [5, 12, 20, 30]

def preco(horas):
    faixa = bisect_left(limites, horas)
    if faixa == len(limites):
        return 'falar no balcão'
    return precos[faixa]

for horas in (0.5, 1, 4, 5, 12, 24, 25):
    print(horas, 'h:', preco(horas))
```
```tela
0.5 h: 5
1 h: 5
4 h: 12
5 h: 20
12 h: 20
24 h: 30
25 h: falar no balcão
```

Teste sempre **a borda**: 1, 4, 12 e 24. Um valor no meio da faixa passa até com a função errada. E teste depois da última faixa. Sem o `if`, o 25 daria erro de posição. E uma hora negativa ainda passaria como 5 reais: recuse antes de procurar.

### Perguntas de faixa

```python
from bisect import bisect_left, bisect_right, insort

chegadas = [605, 610, 642, 700, 700, 731, 815]   # 6h05, 6h10, …
entre = chegadas[bisect_left(chegadas, 610):bisect_right(chegadas, 700)]
print('das 6h10 às 7h:', entre)

insort(chegadas, 655)
print('com a nova:', chegadas)

i = bisect_left(chegadas, 720)
print('a primeira a partir das 7h20:', chegadas[i] if i < len(chegadas) else 'nenhuma')
```
```tela
das 6h10 às 7h: [610, 642, 700, 700]
com a nova: [605, 610, 642, 655, 700, 700, 731, 815]
a primeira a partir das 7h20: 731
```

`insort` acha o lugar em poucas olhadas, mas depois **empurra** os de trás. A documentação avisa: a procura é rápida, e [a entrada é que pesa](https://docs.python.org/3/library/bisect.html#bisect.insort_right).

### E quando a lista não para de mudar?

Vamos contar os empurrões do `insort` e, ao lado, as descidas numa árvore de busca simples. As etiquetas chegam embaralhadas e sem repetir.

```python
from bisect import bisect_left, insort

def chegadas(n):
    valor = 0
    for _ in range(n):
        valor = (valor * 1229 + 351) % n    # passa por todos, fora de ordem
        yield valor

def empurroes(n):
    ordem, total = [], 0
    for valor in chegadas(n):
        total += len(ordem) - bisect_left(ordem, valor)
        insort(ordem, valor)
    return total

def descidas(n):
    raiz, total = None, 0
    for valor in chegadas(n):
        novo = [valor, None, None]          # valor, menores, maiores
        if raiz is None:
            raiz = novo
            continue
        no = raiz
        while True:
            total += 1
            lado = 1 if valor < no[0] else 2
            if no[lado] is None:
                no[lado] = novo
                break
            no = no[lado]
    return total

for n in (1024, 2048, 4096):
    print(n, 'etiquetas:', empurroes(n), 'empurrões,', descidas(n), 'descidas')
```
```tela
1024 etiquetas: 270404 empurrões, 11107 descidas
2048 etiquetas: 1060420 empurrões, 25855 descidas
4096 etiquetas: 4196932 empurrões, 59207 descidas
```

A quantidade dobra, os empurrões quadruplicam, e as descidas crescem pouco mais que o dobro. Mas um empurrão é muito mais barato que uma descida: o Python move o bloco inteiro de uma vez. Por isso a lista em ordem ainda ganha por bastante tempo, e a hora de trocar se descobre **medindo**.

| Como os dados mudam | Boa escolha |
|---|---|
| chegam todos, depois só perguntas | ordenar uma vez e usar `bisect` |
| chega um, pergunta-se, chega outro, às centenas | `insort`, sem culpa |
| o mesmo, aos milhões | uma árvore que se equilibra, ou um banco com índice |
| só interessa o **menor** a cada vez | `heapq`, no [capítulo 7](/disciplinas/estrutura-de-dados-em-python/que-caixa-usar) |

A árvore de busca aceita entradas sem empurrar ninguém. Mas precisa se manter equilibrada, senão vira uma fila: é a história de [A árvore que não entorta](/disciplinas/algoritmos-e-complexidade/a-arvore-que-nao-entorta). O Python não traz uma pronta na biblioteca padrão. Quando os dados moram em disco, a dona do assunto é a [árvore B](/disciplinas/estrutura-de-dados-2/arvore-b-e-intercalacao-de-arquivos).

## Passo a passo: uma tabela de faixas sem erro de borda

1. Escreva cada faixa com palavras: "até 4, **incluindo** o 4".
2. Inclui o limite de cima? `bisect_left`. Não inclui? `bisect_right`.
3. Ponha os limites em ordem crescente e confira com `limites == sorted(limites)`.
4. Decida o que há depois da última faixa.
5. Teste cada limite, um pouco abaixo e um pouco acima.
6. Mostre a tabela de testes a quem criou a regra.

## Para fazer hoje

- [ ] Ache uma corrente de `if`, `elif`, `elif` com faixas de números. Troque por duas listas e um `bisect`: `bisect_left` se os testes usam `<=`, `bisect_right` se usam `<`. Numa corrente ao contrário, do maior para o menor, `>=` pede `bisect_right`, e `>` pede `bisect_left`. Teste as bordas.
