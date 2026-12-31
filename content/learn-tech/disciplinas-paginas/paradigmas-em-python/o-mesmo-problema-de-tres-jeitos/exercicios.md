# O mesmo problema de três jeitos: exercícios resolvidos

Antes de escolher o estilo, pergunte o que costuma dar errado no seu problema.

## Escolher o estilo

### 1. O relatório do mês
**Enunciado.** Um programa lê um arquivo uma vez por mês, soma e imprime. Vale criar classes para isso?

**Resolução.** São passos em ordem, feitos uma vez, sem ninguém mexendo nos dados no meio do caminho.

**Resposta:** **não: uma ou duas funções, no estilo estruturado, bastam**.

### 2. Desconto de -500
**Enunciado.** Na caderneta da cantina, alguém registra uma compra de -500 para “dar um desconto”. O que acontece em cada um dos três jeitos?

**Resolução.** O jeito passo a passo e o funcional só somam, e a dívida baixa sem deixar motivo. A classe confere o valor antes.

**Resposta:** **os dois primeiros aceitam calados; a classe recusa**. Se desconto existe, ele merece um pedido próprio, com regra e motivo.

### 3. Mil cadernetas novas
**Enunciado.** No jeito funcional, cada movimento copia os saldos que já existiam. Se mil pessoas diferentes compram uma vez cada, quantos saldos são copiados?

**Resolução.** A primeira compra copia 0, a segunda copia 1, e assim até 999. Some de 0 a 999: 999 × 1.000 ÷ 2.

**Resposta:** **499.500 saldos copiados**. Para uma cantina, não se nota; para um milhão de linhas, sim.

## Surpresas da linguagem

### 4. A lista que lembra
**Enunciado.** As duas chamadas pedem uma lista com um item só. O que aparece na tela?

```python
def juntar(item, lista=[]):
    lista.append(item)
    return lista

print(juntar('pão'), juntar('suco'))
```

**Resolução.** A lista padrão é criada uma vez, quando o `def` roda. As duas chamadas usam a mesma.

**Resposta:** **`['pão', 'suco']` duas vezes**. O certo é `lista=None`, e criar a lista dentro da função.

### 5. O contador que não soma
**Enunciado.** Chamar `somar()` dá erro, e não 1. Por quê?

```python
total = 0

def somar():
    total = total + 1
```

**Resolução.** Como a função atribui um valor a `total`, o Python trata `total` como nome só dela. E ele é lido antes de ter valor.

**Resposta:** **`UnboundLocalError`: o `total` de dentro ainda não existe**. Melhor receber o valor e devolver o novo.

### 6. A segunda lista vazia
**Enunciado.** O que mostra este programa?

```python
dobros = map(lambda n: n * 2, [1, 2, 3])
print(list(dobros), list(dobros))
```

**Resolução.** O `map` entrega cada valor uma vez. A primeira lista leva os três.

**Resposta:** **`[2, 4, 6] []`: a segunda lista sai vazia**. Quem precisa dos valores de novo guarda a lista.

## Conversa com a pessoa e com o erro

### 7. Ler número com eval
**Enunciado.** Um exemplo de curso lê a idade com `eval(input())`. Qual é o perigo?

**Resolução.** O `eval` executa o que a pessoa digitar, e não só números. Digitar um comando roda o comando.

**Resposta:** **a pessoa pode rodar qualquer código no seu programa**. Use `int(input())` e trate o erro.

### 8. O sublinhado protege?
**Enunciado.** Na classe `Caderneta`, os saldos ficam em `_saldos`. O sublinhado impede alguém de mexer ali?

**Resolução.** Ele é um combinado entre pessoas. O Python não bloqueia nada.

**Resposta:** **não impede: só avisa “não use de fora”**. Com dois sublinhados, o nome é trocado, mas ainda se chega nele.

### 9. Sem fim
**Enunciado.** Uma função chama a si mesma e não tem caso de parada. O que o Python faz?

**Resolução.** Cada chamada espera a seguinte, e a pilha de chamadas em espera cresce. O Python tem um limite, por padrão perto de mil.

**Resposta:** **interrompe com `RecursionError`**. Toda recursão precisa de um caso que responda sem chamar de novo.
