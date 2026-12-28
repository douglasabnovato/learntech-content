# Grafos: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Dois grafos aparecem em vários exercícios:

- **G**, não orientado, com vértices de 0 a 6: 0–1, 0–2, 1–3, 2–3, 2–4, 3–5.
- **H**, orientado, com vértices de 0 a 4: 0→2, 1→2, 1→3, 2→4, 3→4.

## Representar

### 1. Existe um grafo assim?
**Enunciado.** Um grafo não orientado tem 4 vértices, sem laço nem aresta repetida. Os graus podem ser estes? (a) 3, 3, 2, 1; (b) 4, 2, 1, 1; (c) 3, 3, 1, 1; (d) 2, 2, 2, 2.

**Resolução.**
- **(a) Não.** A soma é 9. Cada aresta conta duas vezes, então a soma precisa ser par.
- **(b) Não.** A soma é 8, mas um vértice só tem 3 outros para se ligar. O grau 4 não cabe.
- **(c) Não.** A soma é 8, e nenhum grau passa de 3. Mas quem tem grau 3 se liga a **todos**. Com dois assim, os outros dois já teriam grau 2.
- **(d) Sim.** É o quadrado: 0–1, 1–2, 2–3, 3–0.

**A lição.** Soma par é necessária, e não basta.

### 2. Quantas arestas cabem?
**Enunciado.** Um grafo tem 6 vértices, sem aresta repetida. Qual é o maior número de arestas sem orientação? E com orientação, com e sem laços? Quantos grafos não orientados diferentes existem com os vértices 0, 1, 2 e 3?

**Resolução.**
1. **Sem orientação:** cada um dos 6 se liga a 5, e cada aresta foi contada duas vezes: 6 · 5 / 2 = **15**.
2. **Com orientação, sem laços:** a ida e a volta são setas diferentes: 6 · 5 = **30**.
3. **Com laços:** mais uma seta por vértice: **36**, todas as casas da matriz.
4. **Quantos grafos?** Com 4 vértices cabem 6 arestas. Cada uma está ou não está: 2⁶ = **64**.

**Cresce depressa.** Com 7 vértices, já são 2²¹, mais de 2 milhões de grafos. Testar todos só serve para grafos muito pequenos.

### 3. Virar as setas
**Enunciado.** Faça o grafo H ao contrário: cada seta u→v vira v→u. Quanto custa, com listas?

**Resolução.** Comece com listas vazias. Para cada vizinho v na lista de u, ponha u na lista de v.

| Vértice | Lista em H | Lista no grafo virado |
|---|---|---|
| 0 | 2 | vazia |
| 1 | 2, 3 | vazia |
| 2 | 4 | 0, 1 |
| 3 | 4 | 1 |
| 4 | vazia | 2, 3 |

**Custo:** O(n + m), uma passada só.

**Para que serve?** Em H, saber quem chega ao 4 exigiria uma busca a partir de cada vértice. No grafo virado, basta **uma**, a partir do 4: ela alcança 2, 3, 0 e 1.

### 4. A partir de quantas arestas a matriz ganha?
**Enunciado.** Um grafo não orientado tem 1.000 vértices. A matriz gasta 1 byte por casa. As listas gastam 24 bytes por vértice, para o começo da lista, e 4 bytes por vizinho guardado. Com quantas arestas as duas ocupam o mesmo?

**Resolução.**
1. **Matriz:** 1.000 · 1.000 = 1.000.000 de bytes, com qualquer número de arestas.
2. **Listas:** 24.000 dos começos, mais 8 por aresta, porque ela entra em duas listas.
3. **Igualando:** 24.000 + 8m = 1.000.000, e m = **122.000**.

Cabem no máximo 499.500 arestas. O empate acontece com cerca de **24%** delas.

**Como ler o resultado.** Uma rede em que cada pessoa tem 50 amigos tem 25.000 arestas, e as listas ocupam 224.000 bytes: menos de um quarto da matriz. Só um grafo bem cheio pede a matriz por economia de memória.

### 5. De quantos jeitos, em dois passos?
**Enunciado.** Em G, de quantas maneiras dá para ir de um vértice a outro com exatamente duas arestas? Use a matriz de adjacência.

**Resolução.** Para ir de u a v em dois passos, é preciso um vértice do meio, k, vizinho dos dois. Conte os k em que as casas [u][k] e [k][v] valem 1:

caminhos(u, v) = soma, para cada k, de [u][k] · [k][v]

- **Do 0 ao 3:** pelo 1 e pelo 2. São **2**.
- **Do 0 ao 4:** só pelo 2. É **1**.
- **Do 0 ao 5:** nenhum vértice é vizinho dos dois. São **0**.
- **Do 2 ao 2:** ir a um vizinho e voltar. São **3**, o grau dele.

**Você já conhece essa conta:** é a matriz multiplicada por ela mesma. A diagonal do resultado mostra os graus.

**Custo:** O(n) para um par, e O(n³) para todos.

### 6. Um vértice vai embora
**Enunciado.** Tire o vértice 3 de G. Quantas arestas somem? Em quantos pedaços o grafo fica? O que muda na matriz e nas listas?

**Resolução.**
1. Somem as arestas que tocam o 3: 1–3, 2–3 e 3–5. São **3**, o grau dele.
2. Ficam 0–1, 0–2 e 2–4.
3. Os pedaços são {0, 1, 2, 4}, {5} e {6}: **3**. O 5 só se ligava ao resto pelo 3.

**Na matriz,** saem uma linha e uma coluna, e tudo o que vem depois anda uma casa: O(n²).

**Nas listas,** sai a lista do 3, e ele precisa ser procurado na lista de cada vizinho.

**O cuidado com os números.** Se o 4 virar 3, o 5 virar 4 e o 6 virar 5, **todas** as listas precisam ser corrigidas. Uma saída comum é manter os números e marcar o 3 como fora de uso.

### 7. Quem ainda não se conhece?
**Enunciado.** G mostra quem se conhece numa turma de 7 pessoas. Monte o grafo de quem **não** se conhece. Quantas arestas ele tem? Qual é o grau de cada pessoa?

**Resolução.** Uma aresta existe no grafo novo quando não existe em G.
1. Com 7 pessoas, cabem 7 · 6 / 2 = 21 pares. G tem 6. Sobram **15**.
2. Cada pessoa tem 6 outras. O grau novo é 6 menos o grau em G:

| Pessoa | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Em G | 2 | 2 | 3 | 3 | 1 | 1 | 0 |
| No grafo novo | 4 | 4 | 3 | 3 | 5 | 5 | 6 |

A soma da última linha é 30, o dobro de 15.

**Na matriz,** troque cada 0 por 1 e cada 1 por 0, **menos na diagonal**: ninguém deixa de conhecer a si mesmo.

**Atenção à representação.** Se G tem poucas arestas, este tem muitas. A melhor forma de guardar pode ser outra.

## Percorrer

### 8. Esta ordem pode sair?
**Enunciado.** Uma busca em largura em G começa no 2. A ordem dos vizinhos nas listas pode ser qualquer uma. Quais destas visitas são possíveis? (a) 2, 4, 0, 3, 5, 1; (b) 2, 3, 4, 0, 5, 1; (c) 2, 0, 1, 3, 4, 5.

**Resolução.** Separe os vértices pela distância até o 2:
- distância 1: 0, 3 e 4;
- distância 2: 1 e 5.

- **(c) Não.** O 1, a distância 2, saiu antes do 3 e do 4, a distância 1.
- **(a) Não.** As distâncias estão certas. Mas o 0 saiu antes do 3, e só ele traz o 1 para a fila antes de o 3 trazer o 5. O 1 teria de sair antes do 5.
- **(b) Sim.** O 3 sai primeiro e traz o 5 e o 1, nessa ordem, se a lista dele estiver assim. O 0 não traz ninguém novo.

**A lição.** Sair por distância é necessário. Também é preciso respeitar **quem chamou quem**.

### 9. Fila ou pilha?
**Enunciado.** Estas visitas a G começam no 0, com os vizinhos em qualquer ordem. Diga se cada uma é em largura, em profundidade ou nenhuma das duas: (a) 0, 2, 4, 3, 1, 5; (b) 0, 2, 1, 4, 3, 5; (c) 0, 1, 2, 5, 3, 4.

**Resolução.**
- **(a) Em profundidade.** Do 2, a busca vai ao 4, que não tem saída. Ela volta ao 2, segue para o 3, dele para o 1, volta e vai ao 5. Não é em largura: o 1 é vizinho do 0 e saiu depois do 4.
- **(b) Em largura.** Primeiro os vizinhos do 0, que são 2 e 1. Depois os do 2, que são 4 e 3. Por fim, o 5. Não é em profundidade: o 1 não é vizinho do 2, e o 2 ainda tinha para onde ir.
- **(c) Nenhuma.** O 5 só se liga ao 3, e o 3 ainda não tinha saído.

**Como começar a análise?** Olhe se cada vértice novo tem algum vizinho já visitado. Se não tem, a visita é impossível.

### 10. Quanta memória a busca usa?
**Enunciado.** Compare dois grafos de 9 vértices. Na **estrela**, o 0 se liga a todos os outros. Na **linha**, cada um se liga ao seguinte: 0–1, 1–2, até 7–8. A partir do 0, quantos vértices a fila chega a ter? E quantas chamadas ficam abertas na busca em profundidade?

**Resolução.**

| Grafo | Maior fila, em largura | Chamadas abertas, em profundidade |
|---|---|---|
| estrela | 8 | 2 |
| linha | 1 | 9 |

- **Na estrela,** o 0 põe os 8 na fila de uma vez. Na profundidade, cada visita vai a uma ponta e volta.
- **Na linha,** a fila só tem o próximo. Na profundidade, cada chamada espera a seguinte.

**A lição.** Nenhuma das duas gasta sempre menos. Num mapa comprido, a recursão pode estourar a pilha. Num grafo em que alguém tem milhões de vizinhos, a fila é que cresce.

### 11. O melhor lugar para a farmácia
**Enunciado.** Os vértices de 0 a 5 de G são bairros, e cada aresta é uma viagem de ônibus. Onde pôr uma farmácia para que o bairro mais distante fique o mais perto possível?

**Resolução.** Faça uma busca em largura a partir de cada bairro e anote a **maior** distância:

| Bairro | Distâncias até 0, 1, 2, 3, 4, 5 | Maior |
|---|---|---|
| 0 | 0, 1, 1, 2, 2, 3 | 3 |
| 1 | 1, 0, 2, 1, 3, 2 | 3 |
| 2 | 1, 2, 0, 1, 1, 2 | **2** |
| 3 | 2, 1, 1, 0, 2, 1 | **2** |
| 4 | 2, 3, 1, 2, 0, 3 | 3 |
| 5 | 3, 2, 2, 1, 3, 0 | 3 |

**Resposta:** no **2** ou no **3**. Ninguém precisa de mais de duas viagens.

**Desempate.** Some as distâncias: as dos dois dão 7. Continua empatado, e a escolha depende de outra coisa, como o número de moradores.

**Custo:** n buscas, O(n(n + m)). A função `distancias` faz cada uma.

### 12. Sem a marca
**Enunciado.** Alguém tirou o vetor `visto` da busca em largura. O que acontece (a) em H, a partir do 1; (b) num grafo não orientado com uma única aresta, 0–1, a partir do 0?

**Resolução.**
- **(a)** O 1 põe o 2 e o 3 na fila. O 2 põe o 4, e o 3 põe o 4 **de novo**. A saída é 1, 2, 3, 4, 4: cinco visitas para quatro vértices.
- **(b)** O 0 põe o 1. O 1 põe o 0, que é vizinho dele. A busca vai e volta para sempre, sem nenhum ciclo no grafo.

**No caso (a), é só um desperdício?** É, e ele cresce depressa. Emende 10 losangos como esse, um no fim do outro. Em cada um, o número de visitas dobra, e o último vértice é visitado 2¹⁰ = **1.024** vezes.

**A lição.** Um teste numa árvore com setas para baixo passaria sem a marca. O teste bom tem dois caminhos para o mesmo lugar.

## Usar

### 13. A ligação que não pode cair
**Enunciado.** Em G, quais arestas, se caírem, deixam alguém sem caminho que antes existia?

**Resolução.** G tem 2 pedaços: os vértices de 0 a 5, e o 6. Tire uma aresta de cada vez, conte os pedaços e ponha a aresta de volta.

| Aresta | Pedaços sem ela | Faz falta? |
|---|---|---|
| 0–1, 0–2, 1–3 ou 2–3 | 2 | não: sobra o outro lado do ciclo 0, 1, 3, 2 |
| 2–4 | 3 | **sim**: o 4 fica sozinho |
| 3–5 | 3 | **sim**: o 5 fica sozinho |

**O que as duas têm em comum?** Nenhuma está num ciclo. Uma aresta de um ciclo sempre tem um desvio.

**Custo:** uma contagem de pedaços por aresta, O(m(n + m)). Existe um método com uma busca só, que não faz parte deste capítulo.

**Resposta:** 2–4 e 3–5. A função `componentes` faz cada contagem.

### 14. Quantas ruas faltam?
**Enunciado.** Um parque tem 10 pontos e estas trilhas: 0–1, 1–2, 3–4, 5–6, 6–7 e 7–5. Quantas trilhas novas, no mínimo, ligam todos? Dá para aproveitar alguma que já existe?

**Resolução.**
1. Os pedaços são {0, 1, 2}, {3, 4}, {5, 6, 7}, {8} e {9}. São **5**.
2. Cada trilha nova junta no máximo dois pedaços. Para passar de 5 a 1, são **4**.
3. O 5, o 6 e o 7 formam um ciclo. Uma dessas três trilhas pode ser fechada e refeita em outro lugar, sem separar ninguém.

**Quantas sobram, em geral?** Um pedaço com k pontos precisa de k − 1 trilhas. Somando todos, são n − p, com p pedaços. Aqui, 10 − 5 = 5. Existem 6 trilhas, e sobra **1**.

**Resposta:** 4 trilhas novas, ou 3 novas e 1 mudada de lugar.

### 15. O prazo mais curto
**Enunciado.** Em H, a seta u→v diz que u termina antes de v começar. As tarefas de 0 a 4 levam 2, 3, 1, 4 e 2 dias. Com gente suficiente para fazer várias ao mesmo tempo, em quantos dias tudo fica pronto?

**Resolução.** Siga uma ordem em que ninguém passa na frente de quem precisa. Cada tarefa começa quando a **última** das anteriores termina.

| Tarefa | Espera por | Começa em | Dura | Termina em |
|---|---|---|---|---|
| 0 | ninguém | 0 | 2 | 2 |
| 1 | ninguém | 0 | 3 | 3 |
| 2 | 0 e 1 | 3 | 1 | 4 |
| 3 | 1 | 3 | 4 | 7 |
| 4 | 2 e 3 | 7 | 2 | **9** |

**Resposta:** **9** dias. Uma pessoa sozinha levaria 2 + 3 + 1 + 4 + 2 = 12.

**Onde vale a pena apressar?** O prazo vem do caminho 1, 3, 4. Se a tarefa 2 durasse 4 dias, o prazo seria o mesmo. Se a 3 durasse 2, tudo terminaria em 7.

**Custo:** O(n + m), com a função `ordemTopologica`.

### 16. O quebra-cabeça sem saída
**Enunciado.** Três lâmpadas estão apagadas. O botão A muda a primeira e a segunda. O botão B muda a segunda e a terceira. Dá para acender as três?

**Resolução.** Cada **situação** das lâmpadas é um vértice, e cada botão é uma aresta. Escreva 1 para acesa e 0 para apagada. São 2³ = 8 vértices.

Busca em largura a partir de 000:
- 000: o A leva a 110, e o B leva a 011;
- 110: o A volta, e o B leva a 101;
- 011: o A leva a 101, que já foi visto, e o B volta;
- 101: não há ninguém novo.

A busca alcança **4** situações: 000, 110, 011 e 101. A 111 não está entre elas.

**Resposta:** não dá.

**Por quê?** Cada botão muda duas lâmpadas de uma vez. O número de acesas começa em 0 e é sempre par, e três é ímpar.

**A ideia que fica.** O grafo não precisa estar desenhado em lugar nenhum. Basta saber, de cada situação, para onde dá para ir.

### 17. Provas sem choque
**Enunciado.** Cinco disciplinas, A, B, C, D e E, terão prova. Estes pares têm alunos em comum: A–B, A–C, B–C, C–D e D–E. Quantos horários são necessários, no mínimo?

**Resolução.** Cada disciplina é um vértice, e cada par em conflito é uma aresta. Dois vizinhos não podem ter o mesmo horário.

1. A, B e C são vizinhas entre si. Só elas já pedem **3** horários.
2. Três bastam? Dê a cada disciplina o primeiro horário livre: A no 1, B no 2, C no 3. D é vizinha de C, e recebe o 1. E é vizinha de D, e recebe o 2.

| Horário | Provas |
|---|---|
| 1 | A e D |
| 2 | B e E |
| 3 | C |

**Resposta:** **3** horários.

**Cuidado.** Dar o primeiro horário livre sempre produz uma tabela sem choque, mas pode gastar mais horários que o mínimo, conforme a ordem das disciplinas. Aqui, o passo 1 garante que 3 é o menor.

**E com 2 horários?** Só quando os vértices se dividem em dois lados, sem aresta dentro de um lado. O triângulo A, B, C impede. A função `ehBipartido` responde isso.

## Com pesos

### 18. O caminho mais leve
**Enunciado.** No grafo P do resumo, ache as distâncias a partir do 4, a ordem em que os vértices saem e o caminho até o 0. As arestas são 0 – 1 (4), 0 – 2 (1), 1 – 2 (2), 1 – 3 (5), 2 – 3 (8) e 3 – 4 (3).

**Resolução.**

| Sai | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| 4 | ∞ | ∞ | ∞ | 3 | **0** |
| 3 | ∞ | 8 | 11 | **3** | 0 |
| 1 | 12 | **8** | 10 | 3 | 0 |
| 2 | 11 | 8 | **10** | 3 | 0 |
| 0 | **11** | 8 | 10 | 3 | 0 |

A ordem de saída é 4, 3, 1, 2, 0. O caminho é 4, 3, 1, 2, 0, com 3 + 5 + 2 + 1 = 11.

**Confira:** do 0 ao 4, no resumo, também deu 11. Sem orientação, a ida e a volta têm o mesmo peso.

**Resposta:** funções `distanciasComPeso` e `caminhoMaisLeve`.

### 19. Somar para tirar o negativo
**Enunciado.** Num grafo orientado, as setas são 0 → 1 (2), 0 → 2 (3) e 2 → 1 (−2). Alguém propõe somar 2 a todos os pesos, para não haver negativo, e usar Dijkstra. Funciona?

**Resolução.** Não. Compare os dois caminhos de 0 a 1:

| Caminho | Peso de verdade | Depois de somar 2 |
|---|---|---|
| 0, 1 | 2 | 4 |
| 0, 2, 1 | 3 − 2 = **1** | 5 + 0 = 5 |

O mais leve é o que passa pelo 2. Depois da soma, ganhou o direto.

**Por quê?** A soma entra uma vez **por aresta**. O caminho com mais arestas paga mais, e a comparação muda.

**E usar Dijkstra direto?** No algoritmo do resumo, o 1 sairia primeiro, com 2, e seria dado como pronto antes de o caminho pelo 2 aparecer. Com peso negativo, não conte com ele.
