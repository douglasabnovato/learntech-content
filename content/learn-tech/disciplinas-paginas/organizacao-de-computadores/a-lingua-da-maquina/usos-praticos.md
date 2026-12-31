# A língua da máquina: usos práticos

A fonte foi lida em 28/12/2026.

## 1. O limite que protege a pilha
O Python tem um limite para o tamanho da fila de chamadas. A documentação explica o motivo: uma função que chama a si mesma sem parar encheria a pilha e **derrubaria** o próprio Python. Com o limite, aparece um erro com nome, que dá para ler e tratar.

Dá para aumentar, mas ela pede cuidado: um limite alto demais também pode derrubar o programa. O espaço da pilha é do computador, e não do Python.

**Fonte:** [Python, setrecursionlimit](https://docs.python.org/3/library/sys.html#sys.setrecursionlimit), em inglês

## 2. A pasta dentro dela mesma
**Exemplo nosso.** Um programa somava o tamanho das pastas e chamava a si mesmo a cada pasta de dentro. Num computador, ele caía com "stack overflow". Havia ali um atalho que apontava para a pasta de cima: a descida não tinha fim. Passou a anotar as pastas já vistas.

## 3. O nome que faltou
**Exemplo nosso.** Um projeto parou de montar: "símbolo não encontrado: calcularFrete". A função existia, e o arquivo dela não tinha erro. Só não estava na lista do que juntar. Quem reclamou não foi o tradutor, e sim o **ligador**.
