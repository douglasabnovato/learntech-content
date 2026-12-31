# Pilhas e filas em uso

**Antes de começar:** empilhar, desempilhar, entrar e sair estão no [capítulo 7 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/pilhas-e-filas). Este capítulo não repete essa parte.

## A ideia do capítulo em quatro linhas
- Uma pilha guarda o que ainda **espera a sua vez** de ser usado.
- Com a forma pós-fixada, uma conta não precisa de parênteses.
- Numa fila circular, um ponteiro só alcança as duas pontas.
- Com poucos graus de pressa, uma fila para cada grau resolve a prioridade.

## Contas em texto

### A forma pós-fixada
Na forma comum, a operação fica entre os números, e os parênteses mudam a ordem. Na forma **pós-fixada**, ela vem depois dos dois:

| Comum | Pós-fixada |
|---|---|
| 8 - 2 | 8 2 - |
| 8 - 2 - 3 * 4 | 8 2 - 3 4 * - |
| (5 - 3) * (4 + 2) | 5 3 - 4 2 + * |

Os números aparecem na mesma ordem nas duas. Só as operações mudam de lugar.

### Calcular
Leia da esquerda para a direita, com uma pilha de números:
1. número: empilhe;
2. operação: desempilhe dois, faça a conta e empilhe o resultado;
3. no fim, o único número da pilha é a resposta.

**Cuidado com a ordem.** O primeiro que sai é o **segundo** número da conta. Em 8 2 -, sai primeiro o 2. Trocar os dois não muda a soma nem a multiplicação, e por isso o erro pode passar sem ninguém ver.

**Quando a conta está errada:**

| Sinal | Exemplo |
|---|---|
| falta número na pilha | 3 + |
| sobra número no fim | 3 4 |
| divisão por zero | 4 0 / |

### Traduzir
Agora a pilha guarda **operações** que esperam. Cada uma tem uma força: `*` e `/` valem 2, e `+` e `-` valem 1.

| O que aparece | O que fazer |
|---|---|
| número | vai direto para a saída |
| operação | passe para a saída as do topo com força **igual ou maior**; depois, empilhe a nova |
| `(` | empilhe |
| `)` | passe para a saída até achar o `(`, e jogue os dois parênteses fora |
| fim do texto | passe o resto da pilha para a saída |

**Por que "igual ou maior"?** Em 8 - 2 - 3, a conta da esquerda vem primeiro. Se o segundo `-` não tirasse o primeiro da pilha, o resultado seria 8 - (2 - 3), que é 9, e não 3.

As duas partes juntas são uma calculadora. Cada uma lê o texto uma vez só.

## A fila circular

### Um ponteiro para as duas pontas
Em Estrutura de Dados I, a fila encadeada guarda dois ponteiros: início e fim. Aqui, a seta do último nó volta para o primeiro. Basta guardar `ultimo`:
- o último é `ultimo`;
- o primeiro é `ultimo->prox`.

Guardar só o primeiro não serviria: para chegar ao último, seria preciso andar a fila inteira.

### Pôr na frente
Entrar **na frente de todos** quebra a regra da fila, mas é útil. O papel travou no meio de uma impressão: o trabalho volta para a frente, e não para o fim.

```cpp
novo->prox = ultimo->prox;
ultimo->prox = novo;
```

São duas setas, com qualquer fila que já tenha alguém. **O(1)**. Na fila vazia, o nó novo aponta para ele mesmo e vira o `ultimo`.

### Entrar no fim
O nó novo ficou entre o último e o primeiro. Esse lugar é, ao mesmo tempo, a frente e o fim. Quem decide é o ponteiro:

```cpp
porNaFrente(valor);
ultimo = ultimo->prox;
```

Uma linha a mais, e quem entrou na frente passa a ser o último.

### O caso do nó único
Quando só há um nó, ele é o primeiro e o último, e a seta volta para ele mesmo. Ao tirá-lo, `ultimo` precisa virar `nullptr`. Quem esquece fica com o endereço de um nó já devolvido, e a fila parece ter alguém.

## Prioridade com poucos graus

Uma impressora recebe trabalhos com três graus de pressa. Sai sempre o de maior grau e, no empate, o que chegou antes.

A solução é ter **uma fila para cada grau**:
- quem chega entra no fim da fila do seu grau;
- a impressora procura, do maior para o menor, a primeira fila com trabalho.

O empate se resolve sozinho, porque cada fila já respeita a chegada.

| \ | Uma fila por grau | Heap ([capítulo 9 de Estrutura de Dados I](/disciplinas/estrutura-de-dados-1/heaps)) |
|---|---|---|
| Entrar | O(1) | O(log n) |
| Sair | no máximo uma olhada por grau | O(log n) |
| Empate | respeita a chegada | precisa de um número de chegada |
| Serve quando | os graus são **poucos e conhecidos** | a prioridade pode ser qualquer número |

**O problema dos dois:** se sempre chega trabalho urgente, o grau 1 nunca sai. Uma saída comum é subir o grau de quem espera há muito tempo.

## Mexer no meio da pilha

A pilha só mostra o topo. Para mexer num valor do meio:
1. passe para uma pilha auxiliar quem está em cima;
2. mexa no valor, que agora é o topo;
3. devolva os outros.

Passar para a auxiliar inverte a ordem, e devolver **desinverte**. Por isso, a auxiliar também é uma pilha. Com uma fila no lugar dela, os de cima voltariam ao contrário.

Para levar um valor até a base, passe também os de baixo antes de devolver.

Se o valor não existe, a pilha inteira vai e volta, e nada muda.

A [demonstração](/laboratorio/pilhas-e-filas-em-uso) mostra cada uma dessas operações, passo a passo.

## Para conferir se entendeu
1. Quanto vale 9 3 / 2 -?
2. Por que a fila circular guarda o último, e não o primeiro?
3. Um programa tem 1 milhão de prioridades possíveis. Uma fila por grau é boa ideia?

<details>
<summary>Respostas</summary>

1. 1. A divisão dá 3, e 3 - 2 = 1.
2. Porque o primeiro está a uma seta do último. Do primeiro até o último, seria preciso andar a fila toda.
3. Não. Para achar o próximo, seria preciso olhar até 1 milhão de filas. A heap é melhor.

</details>
