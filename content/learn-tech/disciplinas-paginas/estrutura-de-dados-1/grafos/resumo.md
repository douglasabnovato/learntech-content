# Grafos

## A ideia do capítulo em quatro linhas
- Um grafo guarda **coisas** e as **ligações** entre elas: cidades e estradas, pessoas e amizades.
- Diferente da árvore, ele não tem raiz e pode ter **ciclos**. Por isso, toda busca precisa **marcar** por onde passou.
- Há duas formas principais de guardar: matriz e listas de adjacência.
- Com uma **fila**, a busca vai aos mais próximos primeiro. Com uma **pilha**, vai fundo e volta.

## Definição
Um grafo G = (V, A) tem um conjunto de **vértices** e um de **arestas**. Cada aresta liga dois vértices.

O **grafo G** será o exemplo do capítulo. Ele tem 7 vértices e 6 arestas:

```
0 – 1    0 – 2    1 – 3    2 – 3    2 – 4    3 – 5        6 (sozinho)
```

A cena "Em largura", da [demonstração](/laboratorio/grafos), mostra o desenho.

| Palavra | Significado | Em G |
|---|---|---|
| **Vizinho** ou adjacente | ligado por uma aresta | os vizinhos do 2 são 0, 3 e 4 |
| **Grau** | quantas arestas tocam o vértice | o 2 tem grau 3 |
| **Isolado** | grau zero | o 6 |
| **Caminho** | sequência de vértices, cada um vizinho do anterior | 0, 1, 3, 5 |
| **Ciclo** | caminho que volta ao começo sem repetir aresta | 0, 1, 3, 2, 0 |

O desenho não faz parte do grafo. Mover os vértices no papel não muda nada.

### Tipos de grafo
| Tipo | Diferença | Exemplo |
|---|---|---|
| **Não orientado** | a ligação vale nos dois sentidos | amizade |
| **Orientado** | cada aresta é uma seta | rua de mão única |
| **Ponderado** | cada aresta tem um peso | distância entre cidades |
| **Bipartido** | os vértices se dividem em dois grupos, sem aresta dentro de um grupo | pessoas e vagas |

No grafo orientado há dois graus: o de **saída** e o de **entrada**. O grau é a soma dos dois.

## Representação de grafos
### Matriz de adjacência
Uma tabela n × n. A casa [u][v] vale 1 se existe a aresta de u para v.

- Sem orientação, a matriz é **simétrica**, e a diagonal é toda 0.
- Com pesos, a casa guarda o peso. Falta escolher um valor que signifique "não há aresta".

### Listas de adjacência
Para cada vértice, a lista dos vizinhos. Em G:

| Vértice | Lista |
|---|---|
| 0 | 1, 2 |
| 1 | 0, 3 |
| 2 | 0, 3, 4 |
| 3 | 1, 2, 5 |
| 4 | 2 |
| 5 | 3 |
| 6 | vazia |

Sem orientação, cada aresta aparece em duas listas.

### Matriz de incidência
Uma linha por vértice e uma **coluna por aresta**. A casa vale 1 se o vértice é uma ponta da aresta. Cada coluna tem exatamente dois 1. Ela é menos usada, porque costuma ocupar mais espaço.

### Qual escolher
Com n vértices e m arestas:

| \ | Matriz | Listas |
|---|---|---|
| Memória | O(n²) | O(n + m) |
| Existe a aresta (u, v)? | O(1) | O(grau de u) |
| Percorrer os vizinhos de u | O(n) | O(grau de u) |
| Percorrer o grafo inteiro | O(n²) | O(n + m) |

Se há poucas arestas para tantos vértices, use listas. É o caso mais comum. Se quase todos se ligam a quase todos, ou se a pergunta "existe esta aresta?" se repete muito, use a matriz.

## Percursos em grafos
### Percurso em largura
Usa uma **fila**, como o percurso em largura das árvores. A novidade é a **marca**:

```cpp
fila.push(s);  visto[s] = true;
while (!fila.empty()) {
    int u = fila.front();  fila.pop();
    for (int v : g.vizinhos(u)) {
        if (!visto[v]) { visto[v] = true;  fila.push(v); }
    }
}
```

A partir do 0, em G: 0, 1, 2, 3, 4, 5.

**Quando marcar?** Ao **entrar** na fila. Se a marca só vier na saída, o mesmo vértice entra mais de uma vez: é a cena "Erro: marcar só ao sair da fila", da [demonstração](/laboratorio/grafos).

**O bônus:** os vértices saem em ordem de distância. Por isso, a busca em largura acha o caminho com o **menor número de arestas**.

### Percurso em profundidade
Visita um vértice, passa para o primeiro vizinho novo e só volta quando não há mais para onde ir. A recursão faz o papel da **pilha**.

A partir do 0, em G: 0, 1, 3, 2, 4, 5.

Ele não serve para o menor caminho, mas é bom para achar ciclos.

### O que vale para os dois
- Custam O(n + m) com listas e O(n²) com matriz.
- Só alcançam quem está ligado ao começo. O 6 fica de fora. Para visitar todos, comece de novo em cada vértice que sobrar.
- A ordem depende da ordem dos vizinhos nas listas. Listas diferentes podem dar percursos diferentes, e todos estão certos.

## E quando as arestas têm peso?
O caminho com menos arestas pode não ser o mais curto em quilômetros. O **grafo P** tem 5 cidades, e o peso é a distância entre elas:

```
0 – 1: 4     0 – 2: 1
1 – 2: 2     1 – 3: 5
2 – 3: 8     3 – 4: 3
```

De 0 a 1, o caminho direto tem uma aresta e 4 quilômetros. Passando pelo 2, são duas arestas e só 3 quilômetros. A busca em largura escolheria o primeiro.

### O algoritmo de Dijkstra
Ele serve para pesos que **não são negativos**. Cada vértice guarda a menor distância conhecida até agora. No começo, é 0 para a partida e infinito para os outros. Repita:
1. entre os que ainda não estão prontos, tire o de **menor distância**: ele está pronto;
2. para cada vizinho dele, veja se passar por aqui encurta o caminho. Se encurtar, anote a distância nova e de onde ela veio.

A partir do 0, em P:

| Sai | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| começo | 0 | ∞ | ∞ | ∞ | ∞ |
| 0 | **0** | 4 | 1 | ∞ | ∞ |
| 2 | 0 | 3 | **1** | 9 | ∞ |
| 1 | 0 | **3** | 1 | 8 | ∞ |
| 3 | 0 | 3 | 1 | **8** | 11 |
| 4 | 0 | 3 | 1 | 8 | **11** |

O 1 começou com 4 e baixou para 3. O 3 começou com 9 e baixou para 8. Uma distância só é definitiva quando o vértice **sai**.

Para achar o caminho, volte por quem deu a última melhora: 4 veio do 3, que veio do 1, que veio do 2, que veio do 0. O caminho é 0, 2, 1, 3, 4.

### Por que quem sai está pronto?
Qualquer outro caminho até ele teria de passar por um vértice que ainda não saiu. Esse vértice já está mais longe, ou à mesma distância, e o resto do caminho só pode **somar**.

Com um peso negativo, o resto poderia diminuir a conta, e a garantia acaba. Para esse caso há outros algoritmos, como o de Bellman-Ford.

### Em C++
Para tirar sempre o mais próximo, troque a fila da busca em largura por uma **heap** de mínimo, a do [capítulo 9](/disciplinas/estrutura-de-dados-1/heaps):

```cpp
fila.push({0, s});                              // distância e vértice
while (!fila.empty()) {
    auto [d, u] = fila.top();
    fila.pop();
    if (d > dist[u]) continue;                  // anotação velha
    for (const Aresta& a : g.vizinhos(u)) {
        if (d + a.peso < dist[a.para]) {
            dist[a.para] = d + a.peso;
            anterior[a.para] = u;
            fila.push({dist[a.para], a.para});
        }
    }
}
```

**A anotação velha:** quando a distância melhora, a antiga continua na heap. Em vez de procurá-la, o programa a ignora quando ela sai.

**Quanto custa?** Cada aresta põe no máximo uma anotação na heap por sentido. São O((n + m) log n) passos com listas e heap.

## Para conferir se entendeu
1. Um grafo não orientado tem 10 arestas. Quanto dá a soma de todos os graus?
2. Uma árvore é um grafo? O que ela não pode ter?
3. Num grafo orientado, dá para ir de u até v. Dá sempre para voltar?

<details>
<summary>Respostas</summary>

1. 20. Cada aresta tem duas pontas e conta 1 para cada uma.
2. Sim, sem ciclos e em um pedaço só.
3. Não. Basta uma seta de u para v e nenhuma no sentido contrário.

</details>
