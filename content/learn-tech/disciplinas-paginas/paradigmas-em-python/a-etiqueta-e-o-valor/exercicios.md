# A etiqueta e o valor: exercícios resolvidos

Um nome é uma etiqueta amarrada a um valor. Dois nomes podem estar no mesmo valor.

## Mesmo valor ou cópia

### 1. A cópia que não separou
**Enunciado.** `semana` foi copiada antes da mudança. Mesmo assim, o que aparece?

```python
semana = [['arroz'], ['pão']]
outra = semana.copy()
outra[0].append('ovo')
print(semana)
```

**Resolução.** A cópia fez uma lista de fora nova. As listas de dentro são as mesmas, com duas etiquetas cada.

**Resposta:** **`[['arroz', 'ovo'], ['pão']]`: o ovo aparece também em `semana`**. Use `copy.deepcopy(semana)`, depois de `import copy`.

### 2. O tabuleiro
**Enunciado.** Um tabuleiro foi criado com `[[0] * 3] * 3`. Marcar uma casa da primeira linha muda quantas linhas?

**Resolução.** O `* 3` de fora não cria linhas: repete a etiqueta da mesma linha.

**Resposta:** **as três, porque são a mesma linha**. Crie cada linha com `[[0] * 3 for _ in range(3)]`.

### 3. Quem esvazia a lista?
**Enunciado.** As duas funções recebem a lista de compras. Qual delas deixa a lista de quem chamou vazia?

```python
def esvaziar(itens):
    itens = []

def limpar(itens):
    itens.clear()
```

**Resolução.** A primeira só amarra a etiqueta `itens` em outra lista. A segunda altera a própria lista recebida.

**Resposta:** **só `limpar` esvazia a lista de quem chamou**. Se a função muda o que recebe, diga isso no nome.

## Números e verdadeiros

### 4. Divisão com negativo
**Enunciado.** Quanto valem `-7 // 2` e `-7 % 2` em Python?

**Resolução.** O `//` arredonda para baixo: −3,5 vira −4. O resto completa a conta: 2 × (−4) + 1 = −7.

**Resposta:** **`-4` e `1`**. Como o arredondamento é para baixo, o resto acompanha o sinal do divisor, que aqui é positivo.

### 5. Dez centavos
**Enunciado.** Por que `0.1 + 0.2 == 0.3` dá `False`, e o que fazer com dinheiro?

**Resolução.** 0,1 não tem forma exata em base 2, como 1/3 não tem em base 10. A soma sai com um resto minúsculo.

**Resposta:** **a conta é aproximada; guarde dinheiro em centavos, com inteiros**. `10 + 20 == 30` dá `True`.

### 6. Quantidade zero
**Enunciado.** Um programa usa `if quantidade:` para saber se a pessoa informou a quantidade. Ela digitou 0, o programa converteu com `int`, e a resposta foi “não informado”. Por quê?

**Resolução.** Zero, texto vazio, lista vazia e `None` contam como falso.

**Resposta:** **o zero conta como falso; troque por `if quantidade is not None:`**.

## Onde o nome vale

### 7. Um nome já usado
**Enunciado.** O que acontece aqui?

```python
list = [1, 2]
print(list('ab'))
```

**Resolução.** O Python acha `list` no arquivo e para de procurar. Ali, `list` é uma lista, e uma lista não pode ser chamada.

**Resposta:** **`TypeError`: o nome do arquivo cobriu o nome pronto**. `del list` traz o original de volta.

### 8. Para que serve nonlocal?
**Enunciado.** Dentro de `contador`, a função `somar` faz `total += 1`, e `total` é da função de fora. O que muda com a linha `nonlocal total`?

**Resolução.** Sem ela, a atribuição criaria um nome novo dentro de `somar`, lido antes de ter valor.

**Resposta:** **`somar` passa a mudar o `total` da função de fora**. Sem a linha, daria `UnboundLocalError`.

### 9. is ou ==
**Enunciado.** Para saber se duas listas têm os mesmos itens, use `is` ou `==`?

**Resolução.** O `==` compara os valores. O `is` pergunta se é o mesmo objeto.

**Resposta:** **use `==` para comparar os itens das listas**. Guarde o `is` para `None`, ou para investigar um apelido. Para verdadeiro ou falso, escreva só `if pronto:`.
