# O bilhete que aponta o próximo

Véspera de feriado, e a fila sai pela porta. A Zuleide dá a cada um um bilhete com o nome de quem está **na frente** e o de quem está **atrás**. Assim, as pessoas podem sentar onde quiserem.

O Beto desiste no meio. Ela risca dois nomes: o de trás do Beto passa a apontar para o da frente dele, e o da frente, para o de trás. Ninguém mais se mexe.

— Duzentas pessoas, dois riscos — diz ela.

**Para quem é.** Para quem quer entender a lista ligada e saber se ela ainda serve em Python. **Para ir mais fundo:** [Listas lineares](/disciplinas/estrutura-de-dados-1/listas) mostra a simples, a dupla e a circular, em C++.

## A ideia central: a ordem mora nos bilhetes, e não no lugar

Cada item é um **nó**: o dado e o caminho para os vizinhos. Os nós podem estar em qualquer canto da memória.

| Quero | Lista do Python | Lista ligada dupla |
|---|---|---|
| ir ao item 500 | direto | andar 500 bilhetes |
| tirar um do meio, **já com ele na mão** | os de trás andam | dois riscos |
| tirar um do meio, sem saber onde está | procurar e andar | procurar e riscar |
| memória por item | pouca | mais: dado e dois caminhos |

A segunda linha é a única grande vantagem. E ela só vale com o nó na mão. Por isso a lista ligada quase sempre anda junto com um dicionário, que leva direto ao nó.

## Exemplo completo: a fila em que se pode desistir

```python
class No:
    def __init__(self, nome=None):
        self.nome, self.antes, self.depois = nome, self, self

class Fila:
    def __init__(self):
        self.ponta = No()            # nó de apoio: liga o fim ao começo
        self.onde = {}               # nome -> nó

    def chegar(self, nome):
        if nome in self.onde:
            raise ValueError(f'{nome} já está na fila')
        novo, ultimo = No(nome), self.ponta.antes
        novo.antes, novo.depois = ultimo, self.ponta
        ultimo.depois = self.ponta.antes = novo
        self.onde[nome] = novo

    def desistir(self, nome):
        no = self.onde.pop(nome)
        no.antes.depois = no.depois  # os dois riscos
        no.depois.antes = no.antes

    def atender(self):
        if not self.onde:
            raise IndexError('fila vazia')
        nome = self.ponta.depois.nome
        self.desistir(nome)
        return nome

    def __iter__(self):
        no = self.ponta.depois
        while no is not self.ponta:
            yield no.nome
            no = no.depois

fila = Fila()
for nome in ['Ana', 'Beto', 'Caio', 'Dora']:
    fila.chegar(nome)
fila.desistir('Beto')
print(list(fila))
print('atendida:', fila.atender(), '| resta:', list(fila))
fila.desistir('Dora')
fila.desistir('Caio')
print('vazia:', list(fila))
```
```tela
['Ana', 'Caio', 'Dora']
atendida: Ana | resta: ['Caio', 'Dora']
vazia: []
```

O nó de apoio evita casos especiais. Sem ele, tirar o primeiro, o último e o único pediriam cada um o seu `if`, e é ali que moram os erros.

O exemplo usa o nome como chave para ficar curto, e por isso recusa uma segunda Ana. Num programa de verdade, use o número da senha, como no [capítulo 4](/disciplinas/estrutura-de-dados-em-python/a-etiqueta-que-leva-direto).

### Em Python, já vem pronta

O `OrderedDict` junta as duas coisas: acha pela chave e leva o item para uma das **pontas** da ordem, com [`move_to_end`](https://docs.python.org/3/library/collections.html#collections.OrderedDict.move_to_end). Com ele se faz a caixa que guarda os **usados por último** e joga fora o esquecido:

```python
from collections import OrderedDict

class Balcao:
    """Deixa à mão as fichas usadas por último."""
    def __init__(self, cabem):
        self.cabem, self.fichas, self.idas = cabem, OrderedDict(), 0

    def ficha(self, numero):
        if numero in self.fichas:
            self.fichas.move_to_end(numero)
        else:
            self.idas += 1                       # buscar no arquivo do fundo
            self.fichas[numero] = f'ficha {numero}'
            if len(self.fichas) > self.cabem:
                self.fichas.popitem(last=False)  # sai a mais esquecida
        return self.fichas[numero]

balcao = Balcao(3)
for numero in [1, 2, 3, 1, 4, 1, 2]:
    balcao.ficha(numero)
print('à mão:', list(balcao.fichas), '| idas ao fundo:', balcao.idas)
```
```tela
à mão: [4, 1, 2] | idas ao fundo: 5
```

Siga a conta: 1, 2 e 3 vão ao fundo. O 1 volta de graça. O 4 vai ao fundo e expulsa o 2, o mais esquecido. O 1 é de graça, e o 2, coitado, vai ao fundo outra vez.

## Passo a passo: preciso de uma lista ligada?

1. Tira ou muda itens do **meio**, muitas vezes? Se não, use lista ou `deque`.
2. Tem como chegar direto ao item, por uma chave? Se não, a procura já custa caro.
3. Os itens têm chave única, e basta tirar do meio ou levar a uma ponta? Use `OrderedDict`. Ele não põe um item entre dois outros.
4. Só guarda respostas de uma função? Use `lru_cache`.
5. Sobrou algum caso? Escreva os nós, com nó de apoio.
6. Teste quatro vezes: tirar o primeiro, o do meio, o último e o único.

## Para fazer hoje

- [ ] Desenhe a fila Ana, Beto, Caio em três papéis, com "antes" e "depois". Tire o Beto e conte os riscos.
