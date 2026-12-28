# Heaps: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

A **heap B** aparece em vários exercícios. É uma heap de máximo:

| Casa | 0 | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|---|
| Valor | 95 | 80 | 60 | 35 | 75 | 10 | 50 |

## Seguir a heap

### 1. Subir sem desenhar
**Enunciado.** Uma heap tem 40 casas. Por quais casas passa um valor que sobe da casa 22 até a raiz? A casa 22 tem filhos? Qual é a primeira folha?

**Resolução.**
- **Caminho.** O pai de i é (i − 1) / 2, sem a parte quebrada: 22 → **10** → **4** → **1** → **0**. São 4 trocas.
- **Filhos.** Estariam em 2 × 22 + 1 = 45 e 46. As casas vão até 39: a 22 é **folha**.
- **Primeira folha.** O último pai é o da casa 39: (39 − 1) / 2 = 19. A primeira folha é a casa **20**.

**Resposta:** 22, 10, 4, 1 e 0; não tem filhos; casa 20.

### 2. O número apagado
**Enunciado.** Este vetor é uma heap de máximo, mas um valor inteiro se apagou. Que valores podem estar na casa 1?

| Casa | 0 | 1 | 2 | 3 | 4 |
|---|---|---|---|---|---|
| Valor | 70 | ? | 40 | 25 | 30 |

**Resolução.** Só o pai e os filhos dela dão limites:
- o pai é o 70, na casa 0: o valor é no máximo 70;
- os filhos são o 25 e o 30, nas casas 3 e 4: o valor é no mínimo 30.

São os inteiros de **30 a 70**: 41 possibilidades.

**E o 40, da casa 2?** Não limita nada. Os dois são irmãos, e entre irmãos não há regra.

**Resposta:** de 30 a 70. A função `ehHeapDeMaximo` confirma as pontas.

### 3. Até onde o novo sobe
**Enunciado.** Um valor inteiro novo entra na heap B. Que valores não sobem nada? Quais chegam à raiz? O que acontece com o 85?

**Resolução.** Ele entra na casa 7. O caminho até a raiz passa pelas casas 3, 1 e 0, com os valores 35, 80 e 95.

| Valor novo | Trocas | Para na casa |
|---|---|---|
| até 35 | 0 | 7 |
| de 36 a 80 | 1 | 3 |
| de 81 a 95 | 2 | 1 |
| 96 ou mais | 3 | 0 |

O 85 troca com o 35 e com o 80 e para abaixo do 95: 95, **85**, 60, 80, 75, 10, 50, 35.

**Repare nas pontas.** Um valor igual ao pai não sobe: a troca só acontece se ele for **maior**.

**Resposta:** operação `inserir`.

### 4. Quando sai o 60?
**Enunciado.** Da heap B, quantas remoções são necessárias até sair o 60? Mostre o vetor depois da primeira.

**Resolução.** A heap entrega os valores do maior para o menor: 95, 80, 75 e **60**. O 60 é o quarto a sair, embora esteja na casa 2, antes do 75.

A primeira remoção:

| Passo | Vetor |
|---|---|
| sai o 95, e o 50 vai para a raiz | **50**, 80, 60, 35, 75, 10 |
| troca com o 80, o maior filho | 80, **50**, 60, 35, 75, 10 |
| troca com o 75, o maior filho | 80, 75, 60, 35, **50**, 10 |

**Resposta:** 4 remoções. Operação `remover`.

### 5. A leitura fora do vetor
**Enunciado.** Esta função de descer funciona em quase todos os testes. Em que caso ela lê uma casa que não existe?

```cpp
while (2 * i + 1 < n) {
    int filho = 2 * i + 1;
    if (v[filho + 1] > v[filho]) filho++;
    if (v[filho] <= v[i]) return;
    std::swap(v[i], v[filho]);
    i = filho;
}
```

**Resolução.** O laço garante o filho da esquerda, e mais nada. Se o nó só tem esse filho, a casa `filho + 1` é igual a n: está **fora** da heap.

**O menor exemplo:** n = 2 e i = 0. O filho está na casa 1, e a função lê a casa 2.

**Por que passa nos testes?** Isso só acontece quando n é **par**, e só no último pai. E o valor lido pode ser pequeno, sem mudar o resultado. Quando for grande, um valor estranho entra na heap.

**O conserto:** `if (filho + 1 < n && v[filho + 1] > v[filho]) filho++;`. É assim na função `descer`.

### 6. Trocar os iguais também?
**Enunciado.** Na operação de subir, alguém usou `>=` no lugar de `>`. A heap continua correta? O que se perde?

**Resolução.** Continua correta: trocar dois valores iguais não muda o vetor. Mas o trabalho aumenta. Numa heap com 7 valores iguais a 5, insira mais um 5:

| Comparação | Trocas |
|---|---|
| `>` | 0 |
| `>=` | 3: das casas 7, 3 e 1 até a 0 |

**E se os itens tiverem nome?** Aí a diferença aparece: com `>=`, o último a chegar passa à frente de quem tem a mesma prioridade.

**Resposta:** use `>`. Na função `subir`, é a comparação `antes`, que responde não para valores iguais.

## Construir e ordenar

### 7. Dois jeitos, o mesmo resultado?
**Enunciado.** Monte uma heap de máximo com 1, 2 e 3, nessa ordem: (a) inserindo um por um; (b) arrumando o vetor de uma vez. As duas ficam iguais?

**Resolução.**

| (a) Um por um | (b) De uma vez |
|---|---|
| 1 | 1, 2, 3 |
| 2 sobe: 2, 1 | o único pai é a raiz |
| 3 sobe: 3, 1, 2 | ela troca com o 3: 3, 2, 1 |

**Resposta:** não. (a) dá 3, 1, 2, e (b) dá 3, 2, 1. As duas são heaps corretas: os mesmos valores podem formar várias.

**A consequência para os testes.** Não compare o vetor com um resultado fixo sem saber como ele foi montado. Confira a **regra**, com `ehHeapDeMaximo`, e a ordem em que os valores saem.

### 8. Empates na ordenação
**Enunciado.** Uma lista está em ordem de nome: Ana com nota 8 e Bia com nota 8. Ela vai ser ordenada pela nota, com a heap. A Ana continua antes da Bia?

**Resolução.** Siga os passos da cena "Ordenar com a heap", da [demonstração](/laboratorio/heaps), com dois itens:
1. construir: as notas são iguais, e nada muda: Ana, Bia;
2. trocar a raiz com a última casa: **Bia, Ana**;
3. sobrou um item, e acabou.

**Resposta:** não. A ordenação com heap não respeita a ordem de quem empatou. Diz-se que ela **não é estável**.

**A saída:** compare a nota e, no empate, o nome. Assim não há mais empates.

### 9. Emendar as cordas
**Enunciado.** Emendar duas cordas custa a soma dos comprimentos delas. Há cordas de 4, 3, 2 e 6 metros. Qual é o menor custo para fazer uma corda só?

**Resolução.** Cada corda entra na conta de novo a cada emenda de que participa. As curtas devem participar mais vezes: emende sempre as **duas menores**. Uma heap de mínimo as entrega.

| Emenda | Custo | Cordas depois |
|---|---|---|
| 2 e 3 | 5 | 4, 5, 6 |
| 4 e 5 | 9 | 6, 9 |
| 6 e 9 | 15 | 15 |

**Custo total:** 5 + 9 + 15 = **29**. Emendar na ordem dada custaria 7 + 9 + 15 = 31.

**Custo do programa:** O(n log n). São n − 1 emendas, cada uma com duas remoções e uma inserção.

**Resposta:** função `custoDeJuntar`. Com uma corda só, ou nenhuma, o custo é 0.

## Usar

### 10. Quem nunca é chamado
**Enunciado.** Numa oficina, sai primeiro o conserto de maior prioridade. Acontece isto: entra Nina (1), entra Otto (3), **sai um**, entra Pia (1), entra Raul (3), e **saem três**. Em que ordem eles saem? Que problema a Nina tem?

**Resolução.**

| Acontece | Esperando | Sai |
|---|---|---|
| Nina e Otto entram | Nina (1), Otto (3) | Otto |
| Pia e Raul entram | Nina (1), Pia (1), Raul (3) | Raul |
| | Nina (1), Pia (1) | Nina, que chegou antes |
| | Pia (1) | Pia |

**Resposta:** Otto, Raul, Nina e Pia. Classe `FilaPrioridade`.

**O problema.** Enquanto chegar alguém com prioridade 3, a Nina espera, sem limite. Uma saída é **aumentar a prioridade** de quem espera há muito tempo, com a operação `mudar`, da heap.

### 11. Os próximos compromissos de várias agendas
**Enunciado.** Há várias agendas, cada uma em ordem de horário. Mostre só os k próximos compromissos, sem juntar tudo.

**Resolução.** O próximo é sempre o primeiro de alguma agenda. Ponha o primeiro de cada uma numa heap de mínimo. Quando um sai, entra o seguinte **da mesma agenda**. Pare no k-ésimo.

**Exemplo.** Com {9, 14, 18}, {10, 11} e {8, 20} e k = 4:

| Sai | Entra | Na heap |
|---|---|---|
| 8 | 20 | 9, 10, 20 |
| 9 | 14 | 10, 14, 20 |
| 10 | 11 | 11, 14, 20 |
| 11 | ninguém | 14, 20 |

**Custo:** O(m + k log m) com a heap montada de uma vez, para m agendas. O tamanho delas não aparece na conta.

**E para juntar tudo?** Use k igual ao total de compromissos.

**Resposta:** 8, 9, 10 e 11. Funções `proximos` e `juntarOrdenadas`.

### 12. Tirar alguém do meio
**Enunciado.** A heap só remove a raiz. Tire o 80 da heap B, que está na casa 1, usando as operações que já existem.

**Resolução.** Faça com que ele vire a raiz:
1. **mude** a casa 1 para um valor maior que todos, como 96. Ele sobe: 96, 95, 60, 35, 75, 10, 50;
2. **remova** a raiz. Sai o 96, e o 50 desce: 95, 75, 60, 35, 50, 10.

Os outros seis continuam lá, e a regra vale.

**E se já houver o maior número possível na heap?** Não há um valor maior para usar. Nesse caso, escreva a operação direto: leve o último valor para a casa vaga e deixe-o subir ou descer.

**O que falta:** saber que o 80 está na casa 1. Procurar custa O(n).

**Resposta:** operações `mudar` e `remover`.

### 13. O valor do meio, a cada chegada
**Enunciado.** Chegam números, um a um. Depois de cada chegada, diga qual é o do **meio** na ordem crescente. Com uma quantidade par, use o menor dos dois do meio.

**Exemplo.** Chegam 5, 1, 8 e 3. As respostas são **5, 1, 5 e 3**.

**Resolução.** Divida os números em duas heaps:
- a metade de baixo, numa heap de **máximo**;
- a metade de cima, numa heap de **mínimo**.

As raízes são os dois vizinhos do meio. A de baixo pode ter no máximo um a mais. Se desequilibrar, a raiz de uma passa para a outra.

| Chega | Metade de baixo | Metade de cima | Meio |
|---|---|---|---|
| 5 | 5 | | 5 |
| 1 | 1 | 5 | 1 |
| 8 | 1, 5 | 8 | 5 |
| 3 | 1, 3 | 5, 8 | 3 |

**Custo:** O(log n) por chegada e O(1) para ver o meio. Ordenar tudo a cada vez custaria O(n log n).

**Resposta:** classe `Meio`.

## Pensar sobre a heap

### 14. Onde está o terceiro maior?
**Enunciado.** Numa heap de máximo com 1.000 valores diferentes, em que casas pode estar o terceiro maior?

**Resolução.** Todos os que estão no caminho dele até a raiz são maiores que ele. Só existem dois maiores: ele tem no máximo **dois** nós acima.

Isso dá os níveis 1 e 2, ou seja, as casas de **1 a 6**. A raiz fica fora, porque é do maior.

**As seis são mesmo possíveis?** São. Na casa 1 ou na 2, quando o segundo maior é o irmão. Nas casas 3 a 6, quando o segundo maior é o pai.

**Resposta:** nas casas 1 a 6. Para achá-lo, basta olhar 6 valores, qualquer que seja o tamanho da heap.

### 15. A estrutura certa para cada pergunta
**Enunciado.** Escolha entre pilha, heap e árvore de busca equilibrada: (a) mostrar os 10 produtos mais caros de um arquivo enorme; (b) desfazer a última ação de um editor; (c) um leilão que mostra o maior lance, mas em que qualquer lance pode ser retirado pelo valor.

**Resolução.**
- **(a) Heap** de mínimo com 10 lugares. A raiz é o mais barato dos dez, e quem for mais caro toma o lugar dele. O arquivo é lido uma vez, sem guardar tudo.
- **(b) Pilha.** Só interessa a ação mais recente, e todas as operações custam O(1).
- **(c) Árvore de busca.** O maior está descendo à direita, em O(log n), e retirar um lance pelo valor também. Na heap, seria preciso **procurar** o lance, em O(n).

**A pergunta que decide:** você só quer o primeiro, ou também precisa achar os outros?
