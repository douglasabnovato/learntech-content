# Nove armários, três de verdade

O Nando desenhou a parede do guarda-volumes: três fileiras, três armários em cada uma. Na tela, tudo certo. Nove vagas.

A Zuleide guardou uma mala no primeiro armário. A tela mostrou **três** armários ocupados, um embaixo do outro.

— Uma mala só — disse ela. — Quem são os outros dois?

— São o mesmo armário — respondeu o Nando, depois de um silêncio. — Eu desenhei a mesma fileira três vezes.

**Para quem é.** Para quem já viu que dois nomes podem apontar para a mesma lista e agora vai guardar uma tabela, um tabuleiro ou um mapa em listas. **Para ir mais fundo:** [Matrizes e matriz esparsa](/disciplinas/estrutura-de-dados-1/matriz-esparsa) mostra como a matriz fica na memória em C++.

## A ideia central: a lista guarda o caminho, e não a coisa

Uma lista de listas não tem as fileiras dentro dela. Tem o **caminho** até cada uma, a referência. Dois caminhos podem levar ao mesmo lugar.

| Escrita | Fileiras de verdade | Serve para |
|---|---|---|
| `[['livre'] * 3] * 3` | **1**, repetida três vezes | quase nada |
| `[['livre'] * 3 for _ in range(3)]` | 3 | uma tabela que vai mudar |
| `parede[:]` | fileiras compartilhadas com a original | ler sem mexer |
| `copy.deepcopy(parede)` | tudo novo | guardar uma foto de antes |

E por que o `['livre'] * 3` de dentro não dá problema? Porque um texto não muda. Trocar um armário põe outro texto no lugar, sem mexer no antigo.

## Exemplo completo: a parede errada e a certa

```python
errada = [['livre'] * 3] * 3
errada[0][0] = 'mala'
print('errada:', errada)
print('fileiras de verdade:', len({id(f) for f in errada}))

certa = [['livre'] * 3 for _ in range(3)]
certa[0][0] = 'mala'
print('certa:', certa)
print('fileiras de verdade:', len({id(f) for f in certa}))
```
```tela
errada: [['mala', 'livre', 'livre'], ['mala', 'livre', 'livre'], ['mala', 'livre', 'livre']]
fileiras de verdade: 1
certa: [['mala', 'livre', 'livre'], ['livre', 'livre', 'livre'], ['livre', 'livre', 'livre']]
fileiras de verdade: 3
```

O `for` faz a diferença: a cada volta, o Python **executa** `['livre'] * 3` de novo e cria outra fileira. O `* 3` de fora só repete o caminho já pronto. O engano é tão comum que está nas [perguntas frequentes do Python](https://docs.python.org/3/faq/programming.html#how-do-i-create-a-multidimensional-list).

### Andar pela parede

```python
parede = [['mala', 'livre', 'mala'],
          ['livre', 'livre', 'mala'],
          ['mala', 'livre', 'livre']]

vagas = [(f, c) for f, fileira in enumerate(parede)
                for c, estado in enumerate(fileira) if estado == 'livre']
print('vagas:', vagas)
print('por fileira:', [fileira.count('livre') for fileira in parede])
print('por coluna:', [coluna.count('livre') for coluna in zip(*parede)])
```
```tela
vagas: [(0, 1), (1, 0), (1, 1), (2, 1), (2, 2)]
por fileira: [1, 2, 2]
por coluna: [1, 3, 1]
```

`zip(*parede)` junta o primeiro de cada fileira, depois o segundo, depois o terceiro: vira a tabela de lado. Somar as vagas por fileira e por coluna dá o mesmo total, 5. É uma boa conferência.

### A foto de antes

```python
import copy
parede = [['livre', 'livre'], ['livre', 'livre']]
rasa = parede[:]
funda = copy.deepcopy(parede)
parede[1][0] = 'mala'
print('rasa:', rasa)
print('funda:', funda)
```
```tela
rasa: [['livre', 'livre'], ['mala', 'livre']]
funda: [['livre', 'livre'], ['livre', 'livre']]
```

A cópia rasa copiou os dois caminhos, e não as fileiras. Mudou lá, mudou aqui. O assunto dos nomes que apontam para a mesma coisa está no capítulo “Nomes, valores e escopo”, da disciplina Paradigmas em Python.

## Passo a passo: criar e testar uma tabela

1. Escreva o tamanho: quantas fileiras, quantas colunas.
2. Crie com `for`: `[[valor] * colunas for _ in range(fileiras)]`.
3. Mude **uma** casa e mostre a tabela inteira.
4. Mudou mais de uma? Há fileira repetida.
5. Combine a ordem e escreva num comentário: `[fileira][coluna]`.
6. Vai guardar uma foto de antes? Use `deepcopy`, e teste mudando a original.

## Para fazer hoje

- [ ] Crie uma tabela de 3 por 3 dos dois jeitos, mude uma casa e veja a diferença com os próprios olhos.
