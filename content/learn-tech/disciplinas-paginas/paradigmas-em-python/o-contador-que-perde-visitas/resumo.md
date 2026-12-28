# O contador que perde visitas

Um programa que espera a rede pode atender outra pessoa enquanto isso. Um que faz contas pesadas pode dividir o trabalho. São problemas diferentes, com soluções diferentes.

## A ideia central: revezar não é fazer junto

| Palavra | O que é | Comparação |
|---|---|---|
| concorrência | várias tarefas em andamento, revezando | uma pessoa com três panelas |
| paralelismo | várias tarefas no mesmo instante | três pessoas, cada uma com uma panela |
| processo | um programa rodando, com memória própria | cada cozinha com seus ingredientes |
| *thread* | uma linha de execução dentro do processo | pessoas na mesma cozinha |
| condição de corrida | o resultado depende de quem chegou antes | dois salgando a mesma panela |
| trava | um por vez neste trecho | só mexe na panela quem está com a colher |

**Qual usar?**

| O programa passa o tempo… | Em geral |
|---|---|
| esperando rede, disco ou pessoa | *threads* ou `asyncio` |
| fazendo contas | processos |
| fazendo pouca coisa | nada disso: uma tarefa por vez |

## Exemplo completo: o contador que perde visitas
Somar 1 parece um passo só. São dois: **ler** o valor e **gravar** o novo. Se outra tarefa entra no meio, uma soma se perde.

Com *threads* de verdade, o erro aparece às vezes, e é difícil de estudar. Aqui, cada `yield` marca um ponto em que a tarefa pode ser interrompida, e nós escolhemos a ordem:

```python
def somar(caixa):
    lido = caixa['total']
    yield
    caixa['total'] = lido + 1

def executar(ordem):
    caixa = {'total': 0}
    tarefas = {'A': somar(caixa), 'B': somar(caixa)}
    for nome in ordem:
        next(tarefas[nome], None)
    return caixa['total']

print('uma de cada vez:', executar('AABB'))
print('misturadas:', executar('ABAB'))
```
```tela
uma de cada vez: 2
misturadas: 1
```

Na segunda, A leu 0, B leu 0, A gravou 1 e B gravou 1. Duas visitas, e o contador diz 1.

De quantas ordens possíveis dá certo?

```python
from itertools import permutations

def somar(caixa):
    lido = caixa['total']
    yield
    caixa['total'] = lido + 1

def executar(ordem):
    caixa = {'total': 0}
    tarefas = {'A': somar(caixa), 'B': somar(caixa)}
    for nome in ordem:
        next(tarefas[nome], None)
    return caixa['total']

ordens = sorted(set(permutations('AABB')))
print(len(ordens), [''.join(o) for o in ordens if executar(o) == 2])
```
```tela
6 ['AABB', 'BBAA']
```

Só 2 de 6. Um teste que passou uma vez não prova nada aqui.

**O conserto** é fazer ler e gravar valerem como um passo só, com uma trava. Com *threads* de verdade fica assim. **Este trecho não foi executado por nós**, porque o Python do navegador, usado nos testes, não cria *threads*:

```py
import threading

total = 0
trava = threading.Lock()

def visitar(vezes):
    global total
    for _ in range(vezes):
        with trava:
            total += 1

tarefas = [threading.Thread(target=visitar, args=(100_000,)) for _ in range(4)]
for t in tarefas:
    t.start()
for t in tarefas:
    t.join()
print(total)
```

O `with trava:` pega a trava e a devolve mesmo se houver erro. O `join` espera cada uma terminar. O esperado é 400.000.

## O que está mudando no Python
Muito texto explica a **GIL**, a trava geral que deixa só uma *thread* por vez executar código Python. Ela segue no Python comum. Desde a versão 3.13, existe também uma [montagem sem a GIL](https://docs.python.org/3/howto/free-threading-python.html). Não conte com a GIL para proteger seus dados: ela nunca protegeu o "ler e depois gravar".

## Passo a passo
1. Meça: o programa espera ou calcula?
2. Tente antes o simples: um índice no banco, um lote maior, uma resposta guardada.
3. Divida em tarefas que **não** dividem dados. Cada uma devolve a sua parte, e uma só junta.
4. Se precisar dividir um dado, ponha a trava em volta de ler **e** gravar.
5. Segure a trava o menor tempo possível. Nunca espere a rede com ela na mão.
6. Limite quantas tarefas rodam juntas e o tempo de cada espera.

## Para fazer hoje
- [ ] Olhei um programa meu que demora e anotei se ele espera ou calcula.
