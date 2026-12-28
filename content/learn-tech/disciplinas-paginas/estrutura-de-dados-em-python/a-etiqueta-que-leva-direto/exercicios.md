# A etiqueta que leva direto: exercícios resolvidos

O dicionário lê, na própria chave, onde procurar.

## Usar sem susto

### 1. Colchete ou get?
**Enunciado.** `d = {'a': 1}`. O que acontece com `d['b']`? E com `d.get('b', 0)`?

**Resolução.** A chave `'b'` não existe. Um reclama, e o outro usa o valor que você deu.

**Resposta:** **o primeiro dá `KeyError`; o segundo devolve 0**, sem guardar nada.

### 2. Chaves vazias
**Enunciado.** Você escreveu `{}` esperando um conjunto vazio. O que recebeu, e como criar o conjunto?

**Resolução.** As chaves vazias já eram do dicionário.

**Resposta:** **um dicionário vazio**. O conjunto vazio é `set()`.

### 3. Dois nomes iguais
**Enunciado.** Num guarda-volumes, o dicionário usa o nome do dono como chave. Chegam duas pessoas chamadas Ana. O que acontece?

**Resolução.** Uma chave não se repete.

**Resposta:** **a segunda apaga a primeira, sem aviso**. Use o número da etiqueta como chave.

## Contar as olhadas

### 4. Mil sem repetir
**Enunciado.** Mil itens chegam, e cada um é comparado com todos os anteriores, numa lista. Nenhum se repete. Quantas comparações? E com um `set`?

**Resolução.** Na lista: 0 + 1 + … + 999.

**Resposta:** **499.500 na lista; cerca de mil consultas no conjunto**.

### 5. De Ana a Beto
**Enunciado.** Um dicionário leva do nome do dono à mala. Você precisa de todos os nomes entre “Ana” e “Beto”, em ordem alfabética. O dicionário ajuda?

**Resolução.** Ele sabe onde está cada nome, e não quem vem antes ou depois. E não dá para testar todos os nomes possíveis.

**Resposta:** **não: seria preciso olhar todos**. Para faixas, use uma lista em ordem.

### 6. Só conjunto?
**Enunciado.** Se o conjunto acha mais depressa, por que não trocar toda lista por ele?

**Resolução.** Pense no que a lista guarda além dos itens.

**Resposta:** **o conjunto perde a ordem, as repetições e a posição**. Se alguma delas importa, fique com a lista.

## Quando dá errado

### 7. Apagar no caminho
**Enunciado.** O programa apaga chaves de um dicionário enquanto passa por ele com `for`, e dá erro. Como resolver?

**Resolução.** O Python não deixa mudar o tamanho no meio da volta.

**Resposta:** **percorra uma cópia das chaves: `for c in list(d):`**.

### 8. Igual sem hash
**Enunciado.** Você criou uma classe com `__eq__`, e os objetos dela deixaram de entrar em conjuntos. Por quê?

**Resolução.** Coisas iguais precisam ir ao mesmo gancho. Ao ver o `__eq__` sozinho, o Python tira o `hash` da classe.

**Resposta:** **falta escrever `__hash__` com os mesmos campos**. E não mude esses campos depois de guardar o objeto.

### 9. Um, um ponto zero
**Enunciado.** Quantas chaves ficam em `{1: 'um', 1.0: 'outro', True: 'mais um'}`?

**Resolução.** Para o Python, `1`, `1.0` e `True` são iguais.

**Resposta:** **uma: `{1: 'mais um'}`**. Fica a primeira chave, com o último valor.
