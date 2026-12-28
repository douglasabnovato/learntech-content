# Que caixa usar?

Fim do mês. O Nando mostra o programa novo, com orgulho.

— Troquei tudo por dicionário. É o mais rápido.

— Então me diga — pede a Zuleide — qual é o menor armário livre.

O programa olhou os quatrocentos. Ela apontou para o quadro: os livres ficam numa caixa só deles, com o menor em cima.

— Não existe a caixa mais rápida, menino. Existe a pergunta que você faz mais vezes.

**Para quem é.** Para quem leu os capítulos anteriores e quer decidir sem decorar. **Para ir mais fundo:** [Heaps](/disciplinas/estrutura-de-dados-1/heaps) mostra, em C++, a caixa que sempre sabe o maior, ou o menor.

## A ideia central: escolha pela pergunta mais repetida

| A pergunta que mais se repete | Caixa | Capítulo |
|---|---|---|
| qual está na posição 7? | `list` | [1](/disciplinas/estrutura-de-dados-em-python/a-fila-que-anda-inteira) |
| quem é o próximo da fila? | `deque` | [3](/disciplinas/estrutura-de-dados-em-python/entrar-e-sair-pelas-duas-pontas) |
| existe? de quem é? | `set`, `dict` | [4](/disciplinas/estrutura-de-dados-em-python/a-etiqueta-que-leva-direto) |
| qual foi usado há mais tempo? | `OrderedDict` | [5](/disciplinas/estrutura-de-dados-em-python/o-bilhete-que-aponta-o-proximo) |
| quem fica entre A e B? | lista em ordem e `bisect` | [6](/disciplinas/estrutura-de-dados-em-python/abrir-a-lista-no-meio) |
| qual é o menor agora? | `heapq` | este |

Duas perguntas muito repetidas? Use **duas caixas**, e um só lugar do programa que mexe nas duas juntas.

O [`heapq`](https://docs.python.org/3/library/heapq.html) usa uma lista comum, arrumada de um jeito em que o menor está sempre na posição 0. Pôr e tirar custa poucos passos, mesmo com muitos itens. O resto da lista **não** está em ordem.

## Exemplo completo: o guarda-volumes inteiro

Três perguntas mandam aqui: qual é o menor armário livre, de quem é esta etiqueta e quais foram os últimos movimentos.

```python
import heapq
from collections import deque

class GuardaVolumes:
    def __init__(self, armarios):
        self.livres = list(range(1, armarios + 1))  # em ordem crescente, já serve ao heapq
        self.onde = {}                              # etiqueta -> armário
        self.ultimos = deque(maxlen=3)

    def guardar(self, etiqueta):
        if etiqueta in self.onde:
            raise ValueError('etiqueta em uso')
        if not self.livres:
            raise ValueError('lotado')
        armario = heapq.heappop(self.livres)
        self.onde[etiqueta] = armario
        self.ultimos.append(f'{etiqueta} no {armario}')
        return armario

    def retirar(self, etiqueta):
        if etiqueta not in self.onde:
            raise ValueError('etiqueta desconhecida')
        armario = self.onde.pop(etiqueta)
        heapq.heappush(self.livres, armario)
        self.ultimos.append(f'{etiqueta} saiu')
        return armario

g = GuardaVolumes(4)
print([g.guardar(e) for e in ('A', 'B', 'C')])
g.retirar('A')
g.retirar('B')
print('D fica no', g.guardar('D'))
print('últimos:', list(g.ultimos))
for acao, etiqueta in ((g.guardar, 'D'), (g.retirar, 'Z')):
    try:
        acao(etiqueta)
    except ValueError as erro:
        print('recusado:', erro)
print('conta fecha:', len(g.livres) + len(g.onde) == 4)
```
```tela
[1, 2, 3]
D fica no 1
últimos: ['A saiu', 'B saiu', 'D no 1']
recusado: etiqueta em uso
recusado: etiqueta desconhecida
conta fecha: True
```

Repare em duas coisas. As recusas vêm **antes** de mexer em qualquer caixa: se viessem no meio, um armário sairia dos livres sem ir para ninguém. E a última linha é a regra que nunca pode falhar: livres mais ocupados dá o total. Vale conferi-la nos testes, depois de cada operação.

### Empate e prioridade

```python
import heapq
espera, chegada = [], 0
for prioridade, nome in [(2, 'Ana'), (1, 'Seu Gil'), (2, 'Beto'), (1, 'Dona Lia')]:
    heapq.heappush(espera, (prioridade, chegada, nome))
    chegada += 1
print([heapq.heappop(espera)[2] for _ in range(4)])
```
```tela
['Seu Gil', 'Dona Lia', 'Ana', 'Beto']
```

A tupla compara primeiro a prioridade e, no empate, a chegada. Sem o número do meio, o desempate seria pelo nome, e a Dona Lia passaria na frente do Seu Gil, que chegou antes.

## Passo a passo: escolher a caixa

1. Liste as operações do programa, em português: "achar pela etiqueta", "pegar o menor livre".
2. Ao lado de cada uma, anote quantas vezes por dia ela acontece.
3. Ache na tabela a caixa da mais repetida.
4. A segunda ficou lenta? Some outra caixa para ela.
5. Duas caixas? Só uma classe mexe nas duas, e uma regra confere se batem.
6. Poucos dados? Fique com a lista. Troque quando **medir** um problema.

## Para fazer hoje

- [ ] Pegue um programa seu, liste as três operações mais repetidas e confira na tabela se a caixa combina com elas.
