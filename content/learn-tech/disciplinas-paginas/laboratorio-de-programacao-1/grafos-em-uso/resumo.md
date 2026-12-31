# Grafos em uso

Antes deste capítulo, leia [Grafos](/disciplinas/estrutura-de-dados-1/grafos), que explica vértices, arestas, listas, matriz e os dois percursos. Aqui, o assunto é reconhecer um grafo num problema comum e escrever o programa.

## A ideia do capítulo em quatro linhas
- Tarefas, amizades, cabos, casas de um labirinto e ruas: tudo isso são coisas ligadas entre si.
- O primeiro passo é decidir **o que é vértice e o que é aresta**.
- Às vezes, nem é preciso guardar o grafo. No labirinto, os vizinhos saem de uma conta.
- Cada pergunta tem o seu método. Muitos deles são uma fila e um vetor de marcas.

## Que grafo é este?

| Problema | Vértice | Aresta | Pergunta |
|---|---|---|---|
| tarefas | tarefa | "vem antes de" | em que ordem fazer? |
| amizades | pessoa | "é do mesmo grupo" | estes dois estão juntos? |
| rede de cabos | ponto | cabo possível, com preço | como ligar tudo gastando menos? |
| labirinto | casa livre | casa ao lado | qual é o menor caminho? |
| mão única | esquina | rua, com sentido | dá para ir e voltar? |

## Pôr tarefas em ordem
Para fazer um bolo, bata a massa antes de assar, e asse antes de rechear. Cada regra é uma seta.

1. Conte quantas setas **chegam** em cada tarefa. É quanto ela ainda espera.
2. Ponha na fila quem não espera ninguém.
3. Tire uma tarefa da fila. Ela está feita: quem dependia dela espera uma a menos.
4. Quem chegou a zero entra na fila.

É a **ordem topológica**. Pode haver mais de uma ordem certa.

**E se sobrar alguém?** Então há um **ciclo**: a tarefa 2 espera a 3, e a 3 espera a 2. Nenhuma das duas sai, nem quem depende delas. Por isso, compare sempre quantas saíram com quantas existem. O programa `tarefas.c` faz isso.

## Juntar grupos
As amizades chegam uma a uma, e as perguntas também: "a 1 e a 4 estão no mesmo grupo?". Percorrer o grafo a cada pergunta seria lento.

A saída é guardar, para cada pessoa, uma seta para alguém do grupo dela:
- quem aponta para si mesmo **representa** o grupo;
- para saber o grupo de alguém, suba pelas setas até quem representa;
- duas pessoas estão juntas se chegam ao mesmo lugar;
- para juntar dois grupos, a seta de **um representante** passa a apontar para o outro.

Dois cuidados deixam as subidas curtas:

| Cuidado | O que faz |
|---|---|
| o menor entra no maior | cada subida tem no máximo log₂ n setas |
| encurtar enquanto sobe | cada pessoa visitada passa a apontar para mais perto do topo |

Com 100 pessoas, são no máximo 6 setas. O programa `grupos.c` usa os dois. Esse método se chama *union-find*, e não sabe separar um grupo depois de juntar.

## Ligar tudo gastando menos
Há vários cabos possíveis, cada um com um preço. Queremos todos os pontos ligados, com a menor soma.

1. Ponha os cabos em ordem, do mais barato para o mais caro.
2. Para cada cabo: se as pontas estão em grupos **diferentes**, compre e junte os grupos.
3. Se já estão no mesmo grupo, pule. Ele só fecharia um ciclo.

Pare com n − 1 cabos: é o bastante para n pontos. O resultado é uma **árvore geradora mínima**, e o método é o de Kruskal.

**Por que o mais barato pode ser comprado sem medo?** Quando chega a vez dele, os dois grupos ainda estão separados, e algum cabo terá de ligar um deles ao resto. Nenhum outro que saia do grupo é mais barato, porque os mais baratos já foram olhados. E, numa rede mínima sem ele, bastaria trocar um cabo por ele: o total não subiria.

O programa `rede.c` reaproveita a ideia dos grupos.

## O labirinto
Ninguém precisa escrever as arestas. Os vizinhos da casa (l, c) saem de dois vetores pequenos:
```c
const int dl[4] = {-1, 0, 1, 0};
const int dc[4] = {0, 1, 0, -1};
```

A busca é a em largura, com uma fila de casas. Cada casa nova guarda **um passo a mais** que a anterior. A primeira vez que a saída aparece é pelo menor caminho.

Para mostrar o caminho, volte da saída: ande sempre para uma casa com um passo a menos.

> **Cuidado:** confira se a casa existe **antes** de olhar o que há nela. Em C, `p[-1][0]` pode passar sem aviso, e o programa faz qualquer coisa: lê outro lugar da memória ou para.

O programa `labirinto.c` desenha o caminho com asteriscos.

## Mão única: ir e voltar
Com setas, chegar de 1 a 4 não garante a volta. Uma cidade boa para dirigir permite ir de **qualquer** esquina a qualquer outra: o grafo é **fortemente conexo**.

Testar todos os pares seria caro. Bastam duas buscas, a partir de uma esquina só:
1. seguindo as setas: quem a 1 alcança;
2. seguindo as setas ao contrário: quem alcança a 1.

Se as duas chegam a todos, está provado: para ir de x a y, passe pela 1. O programa `ruas.c` faz isso.

Quais bairros aceitam só ruas de mão única, sem ninguém ficar preso? Herbert Robbins respondeu em 1939: os que são ligados e não têm nenhuma **ponte**, isto é, nenhuma rua que, fechada, separe o bairro em dois. A fonte é a Wikipédia em inglês, [Robbins' theorem](https://en.wikipedia.org/wiki/Robbins%27_theorem).

## Quando a ligação tem mais de duas pontas
Uma aresta liga duas coisas. Mas uma turma liga dez alunos de uma vez. Isso é um **hipergrafo**, e cada ligação é uma **hiperaresta**.

Para guardar, use uma linha por aluno e uma coluna por turma, com 1 em quem participa:

| \ | Turma A | Turma B |
|---|---|---|
| Ana | 1 | 0 |
| Bia | 1 | 1 |
| Caio | 1 | 0 |
| Davi | 0 | 1 |

Num grafo comum, cada coluna dessa matriz de incidência teria exatamente dois 1. Aqui, pode ter quantos quiser.

Outra saída é um grafo bipartido: alunos de um lado, turmas do outro. É a mesma informação, e os percursos funcionam sem mudar nada.

## Quanto custa
Com n vértices e m arestas:

| Programa | Do jeito que está | Com listas de vizinhos |
|---|---|---|
| `tarefas.c` | n × m: olha todas as regras para cada tarefa | n + m |
| `ruas.c` | n × m | n + m |
| `labirinto.c` | 4 olhadas por casa | já é o melhor |
| `rede.c` | m² no pior caso, por causa da ordenação simples | m × log₂ m, com uma ordenação rápida |

Os programas guardam as arestas em vetores simples, para o método aparecer. Com dezenas de vértices, tanto faz. Com milhares, use listas.

A [demonstração](/laboratorio/grafos-em-uso) mostra a fila de tarefas, os grupos, os cabos, os vizinhos de uma casa e três erros.

## Para conferir se entendeu
1. Vinte tarefas entraram, e o programa pôs 17 em ordem. O que se sabe?
2. Uma rede tem 50 pontos. Quantos cabos a árvore geradora mínima usa?
3. Por que a busca em largura acha o menor caminho no labirinto, e não a em profundidade?

<details>
<summary>Respostas</summary>

1. Há pelo menos um ciclo. As 3 que faltam estão nele ou dependem dele.
2. 49.
3. A em largura visita as casas em ordem de distância. A em profundidade segue por um lado até o fim e pode chegar à saída dando voltas.

</details>
