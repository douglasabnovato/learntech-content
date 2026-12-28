# Pilhas e filas em uso: exercícios resolvidos

Algumas respostas citam uma função, uma classe ou uma operação pelo nome. O código inteiro delas entra nesta página quando terminar de ser compilado e testado.

Achar o erro nos parênteses, a soma das últimas medidas e a sala de espera já estão nos [exercícios do capítulo 7 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/pilhas-e-filas#exercicios-resolvidos).

## Contas em texto

### 1. Calcular
**Enunciado.** Calcule 6 2 / 4 1 + *, mostrando a pilha.

**Resolução.** O topo fica à direita.

| Parte | Pilha |
|---|---|
| 6 | 6 |
| 2 | 6, 2 |
| / | 3 |
| 4 | 3, 4 |
| 1 | 3, 4, 1 |
| + | 3, 5 |
| * | 15 |

**Resposta:** **15**. Função `calcularPosfixa`.

### 2. Voltar para a forma comum
**Enunciado.** Escreva 6 2 / 4 1 + * na forma comum.

**Resolução.** Use a mesma pilha, mas guarde **textos**. Cada operação junta os dois de cima e põe parênteses em volta:

| Operação | Pilha |
|---|---|
| / | (6 / 2) |
| + | (6 / 2), (4 + 1) |
| * | ((6 / 2) * (4 + 1)) |

**Resposta:** 6 / 2 * (4 + 1), depois de tirar os parênteses que não fazem falta.

### 3. Traduzir com parênteses
**Enunciado.** Traduza 8 - (2 - 3) * 4 para a forma pós-fixada.

**Resolução.**

| Parte | Pilha | Saída |
|---|---|---|
| 8 | | 8 |
| - | - | 8 |
| ( | - ( | 8 |
| 2 | - ( | 8 2 |
| - | - ( - | 8 2 |
| 3 | - ( - | 8 2 3 |
| ) | - | 8 2 3 - |
| * | - * | 8 2 3 - |
| 4 | - * | 8 2 3 - 4 |
| fim | | 8 2 3 - 4 * - |

O `(` segura as operações de dentro. O `-` de fora só sai no fim.

**Resposta:** 8 2 3 - 4 * -, que vale 12. Função `paraPosfixa`.

### 4. Onde está o erro?
**Enunciado.** O que há de errado em cada uma? a) 3 + * 4; b) (3; c) 3 4, na forma comum.

**Resolução.** Enquanto lê, o programa sabe se espera um **valor** ou uma **operação**.
- **a)** Depois do `+`, ele espera um valor, e veio `*`.
- **b)** O texto acabou, e o `(` ainda está na pilha.
- **c)** Depois do 3, ele espera uma operação, e veio outro número.

As três são recusadas. Um número com sinal, como -3, também é: aqui, o `-` é sempre a conta de menos.

### 5. O espaço faz falta?
**Enunciado.** Na forma comum, `12-3` funciona sem espaço. E na pós-fixada, `123-`?

**Resposta:** não. Pode ser 12 3 - ou 1 23 -. Na forma comum, a operação separa os números. Na pós-fixada, dois números ficam vizinhos, e o espaço é obrigatório.

## Filas

### 6. Seguir a fila circular
**Enunciado.** A fila de uma impressora está vazia. Entram os trabalhos 4 e 8. O 1, que tinha saído, travou no papel e volta para a frente. Sai um, e entra o 9. Como a fila termina?

**Resolução.**

| Pedido | Fila | `ultimo` |
|---|---|---|
| entra 4 | 4 | 4 |
| entra 8 | 4, 8 | 8 |
| 1 volta para a frente | 1, 4, 8 | 8 |
| sai o 1 | 4, 8 | 8 |
| entra 9 | 4, 8, 9 | 9 |

**Resposta:** 4, 8, 9. Pôr na frente não muda o último, a não ser que a fila esteja vazia. Classe `Fila`.

### 7. Duas filas, um balcão
**Enunciado.** Na fila do balcão estão as senhas 4, 7, 2. Na da internet, 7, 6, 4, 9. O atendente chama uma de cada, começando pelo balcão. Quem está nas duas é atendido uma vez só: na segunda vez, a senha é descartada, e a vez passa para a outra fila. Em que ordem as pessoas são atendidas?

**Resolução.** Tire uma senha de cada fila por volta. Um conjunto lembra as que já passaram.

| Volta | Balcão | Internet |
|---|---|---|
| 1 | 4 | 7 |
| 2 | 7, repetida | 6 |
| 3 | 2 | 4, repetida |
| 4 | vazia | 9 |

**Resposta:** 4, 7, 6, 2, 9. Função `alternar`.

Sem o conjunto, seria preciso procurar entre os atendidos a cada senha, e o custo cresceria com o quadrado da quantidade.

### 8. O que imprime primeiro?
**Enunciado.** Cinco arquivos chegam à impressora, com graus de pressa de 1 a 3. Na ordem: A com grau 1, B com 3, C com 1, D com 3 e E com 2. Em que ordem saem?

**Resolução.** A fila 3 tem B e D. A fila 2 tem E. A fila 1 tem A e C.

**Resposta:** B, D, E, A, C. Classe `FilaPorGrau`.

### 9. Desistir da espera
**Enunciado.** Alguém do meio da fila vai embora. Como tirá-lo só com `entrar` e `sair`?

**Resolução.** Dê **uma volta completa**. Para saber quando ela acaba, use um **marcador**, um valor que ninguém tem:
1. ponha o marcador no fim;
2. tire um por um e ponha de novo no fim, menos quem desistiu;
3. quando o marcador sair, a volta acabou, e ele não entra de novo.

**Exemplo.** Em 4, 8, 1, quem desiste é o 8. A fila termina 4, 1: a ordem dos outros se mantém.

O [exercício 15 do capítulo 7 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/pilhas-e-filas#exercicios-resolvidos) também dá uma volta completa.

## Pilhas

### 10. Do meio para a base
**Enunciado.** Da base para o topo, a pilha é 3, 8, 1, 8, 4. Leve o 1 para a base, sem mudar a ordem dos outros.

**Resolução.** Use uma pilha auxiliar:
1. O 4 e o 8 vão para a auxiliar. O 1 chega ao topo, sai e fica guardado.
2. O outro 8 e o 3 também vão para a auxiliar. A pilha está vazia.
3. O 1 entra: agora ele é a base.
4. Os outros voltam: 3, 8, 8 e 4.

**Resposta:** fica **1, 3, 8, 8, 4**. Função `levarParaBase`.

### 11. Desfazer e refazer
**Enunciado.** Um editor de texto tem os botões desfazer e refazer. Que estruturas usar?

**Resolução.** Duas pilhas: **feitas** e **desfeitas**.

| Ação | Feitas | Desfeitas |
|---|---|---|
| escreve a, b, c | a, b, c | |
| desfaz | a, b | c |
| desfaz | a | c, b |
| refaz | a, b | c |
| escreve d | a, b, d | **vazia** |

Uma ação nova esvazia as desfeitas: depois do d, refazer o c não faz mais sentido.

### 12. Uma fila feita de duas pilhas
**Enunciado.** Faça uma fila usando só duas pilhas.

**Resolução.** Uma pilha recebe, e a outra entrega:
- **entrar:** empilhe na que recebe;
- **sair:** se a que entrega está vazia, passe tudo da outra para ela. Depois, desempilhe.

Passar de uma pilha para outra inverte a ordem, e o mais antigo fica no topo.

**Exemplo.** Entram 1, 2, 3. Na primeira saída, os três passam, e sai o 1. A segunda saída já encontra o 2 no topo.

**Quanto custa?** Uma saída pode mover todos. Mas cada valor passa uma vez só. Em n entradas e n saídas, o total é O(n).
