# Árvore B e intercalação de arquivos: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Uma árvore B é escrita assim: as chaves de cada nó entre colchetes e, depois, os filhos entre parênteses. `[50]([10 20] [60 70])` tem o 50 na raiz e duas folhas.

## Árvore B

### 1. É uma árvore B?
**Enunciado.** A ordem é 2. O que há de errado em `[50]([10] [60 70])` e em `[50 80]([10 20] [60 70])`?

**Resposta.**
- Na primeira, a folha `[10]` tem 1 chave, e o mínimo é 2.
- Na segunda, a raiz tem 2 chaves e só 2 filhos. Deveria ter 3.

### 2. O caminho da busca
**Enunciado.** Em `[20 50]([10 15] [30 40] [60 70])`, que nós a busca do 45 visita?

**Resolução.** O 45 está entre o 20 e o 50: filho do meio. Em `[30 40]`, ele seria o último, e o nó é folha.

**Resposta:** a raiz e `[30 40]`. O 45 não está na árvore.

### 3. Inserir até dividir
**Enunciado.** Insira 50, 20, 70, 10 e 60 numa árvore vazia de ordem 2.

**Resolução.** Os quatro primeiros cabem na raiz: `[10 20 50 70]`. Com o 60, são 5 chaves: `[10 20 50 60 70]`. A do meio é o 50.

**Resposta:** `[50]([10 20] [60 70])`.

### 4. Dividir uma folha
**Enunciado.** Insira o 15 em `[50]([10 20 30 40] [60 70 80 90])`, de ordem 2.

**Resolução.** A folha vira `[10 15 20 30 40]`. O 20 sobe.

**Resposta:** `[20 50]([10 15] [30 40] [60 70 80 90])`.

### 5. Remover e juntar
**Enunciado.** Do resultado do exercício 4, remova o 30.

**Resolução.** A folha fica com `[40]`, e o mínimo é 2. O irmão da esquerda é `[10 15]`, e quem separa os dois é o 20. Juntos, são 10, 15, 20 e 40: cabem.

**Resposta:** `[50]([10 15 20 40] [60 70 80 90])`.

### 6. Remover da raiz e repartir
**Enunciado.** Do resultado do exercício 5, remova 50, 90 e 80, nessa ordem.

**Resolução.**
1. O 50 não está numa folha. O seguinte, o 60, entra no lugar dele: `[60]([10 15 20 40] [70 80 90])`.
2. Sem o 90, a folha da direita tem 2 chaves: pode.
3. Sem o 80, fica `[70]`. Juntando com o irmão e com o 60, são 10, 15, 20, 40, 60 e 70: não cabe. Com 6 chaves, o programa corta na quarta, e o 40 sobe.

**Resposta:** `[40]([10 15 20] [60 70])`.

### 7. Quantas chaves cabem
**Enunciado.** Uma árvore B de ordem 100 tem 3 níveis. Quantas chaves ela tem, no máximo e no mínimo?

**Resolução.** Um nó cheio tem 200 chaves e 201 filhos.
- **Máximo:** 1 + 201 + 201² = 40.603 nós, com 200 chaves cada um: 8.120.600.
- **Mínimo:** a raiz tem 1 chave e 2 filhos. Os outros têm 100 chaves e, fora das folhas, 101 filhos. São 1 + 2 · 100 + 2 · 101 · 100 = 20.401.

**Resposta:** de 20.401 a 8.120.600 chaves.

### 8. O tamanho do nó
**Enunciado.** Um bloco tem 4.096 bytes. Cada chave ocupa 8 bytes, e cada endereço de filho, também. Qual é a maior ordem possível, sem contar outros dados do nó?

**Resolução.** Um nó cheio tem 2d chaves e 2d + 1 endereços: 8 · (4d + 1) bytes. Para caber em 4.096, 4d + 1 ≤ 512, e d ≤ 127,75.

**Resposta:** 127. São até 254 chaves e 255 filhos em cada nó.

## Intercalação

### 9. Montar as disputas
**Enunciado.** Quatro arquivos têm `4 10`, `1 12`, `6 7` e `3 5`. Monte a árvore de perdedores.

**Resolução.** Entre os arquivos 1 e 2, o 1 vence o 4. Entre os arquivos 3 e 4, o 3 vence o 6. Na final, o 1 vence o 3.

**Resposta:** o vencedor é o 1. Ficam guardados o 3 na final, o 4 na primeira disputa e o 6 na outra.

### 10. Refazer o caminho
**Enunciado.** No exercício 9, o 1 vai para a saída. O que muda?

**Resolução.** O arquivo 2 lê o 12.
1. Na disputa dele estava o 4. O 4 vence, e o 12 fica guardado.
2. Na final estava o 3. O 3 vence, e o 4 fica guardado.

**Resposta:** o vencedor é o 3. A disputa dos arquivos 3 e 4 não foi refeita.

### 11. Contar as passadas
**Enunciado.** São 100 pedaços em ordem. Quantas passadas faz quem junta de 2 em 2? E de 10 em 10?

**Resolução.** De 2 em 2, sobram 50, 25, 13, 7, 4, 2 e 1. De 10 em 10, sobram 10 e 1.

**Resposta:** 7 e 2.

### 12. Achar o erro
**Enunciado.** O que acontece com este trecho quando o arquivo acaba?
```cpp
int lido = 0;
arquivo >> lido;
topo = lido;
```

**Resposta.** A leitura falha, e `topo` fica 0, como se o arquivo tivesse um zero. Se os outros números são positivos, esse 0 vence para sempre. O certo é testar a leitura: `if (!(arquivo >> lido)) acabou = true;`.

## Árvore B+

### 13. Inserir na B+
**Enunciado.** Numa árvore B+ de ordem 1, insira 10, 20, 30, 40 e 50, nessa ordem. Desenhe a árvore depois do 40 e depois do 50.

**Resolução.** Com o 30, a folha se divide, e uma cópia do 20 sobe. Com o 40, a folha `[20 30 40]` se divide, e sobe uma cópia do 30:

```
      [20 30]
     /   |   \
[10] → [20] → [30 40]
```

Com o 50, a folha `[30 40 50]` se divide, e uma cópia do 40 sobe. A raiz fica com 20, 30 e 40, que é demais. Ela não é folha: o 30 **sai** dela e vira a nova raiz.

```
             [30]
          /        \
      [20]          [40]
     /    \        /    \
  [10] → [20] → [30] → [40 50]
```

**Confira:** as cinco chaves estão nas folhas. O 30 não ficou no nó `[40]`, só na raiz e na folha dele.

### 14. Ler um intervalo
**Enunciado.** Na árvore final do exercício 13, quais nós são lidos para achar as chaves de 20 a 40?

**Resolução.** Na raiz, 20 é menor que 30: esquerda. No nó `[20]`, 20 é igual: direita. A folha é `[20]`. Depois, pelas folhas: `[30]` e `[40 50]`. O 50 passa do fim, e a leitura para.

**Resposta:** 5 nós, que são `[30]`, `[20]` e as folhas `[20]`, `[30]` e `[40 50]`. O nó `[40]` nem foi lido: a ligação entre as folhas passou por baixo dele.
