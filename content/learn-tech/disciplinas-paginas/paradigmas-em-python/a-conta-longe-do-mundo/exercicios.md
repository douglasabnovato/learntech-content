# A conta longe do mundo: exercícios resolvidos

Função pura: a mesma entrada, sempre a mesma saída, e nada mudou em volta.

## Pura ou não

### 1. Quais são puras?
**Enunciado.** Entre `len`, `print`, `random.random`, `sorted` e `lista.sort`, quais são funções puras?

**Resolução.** `print` escreve na tela, `random.random` muda a cada chamada, e `sort` altera a própria lista.

**Resposta:** **só `len` e `sorted` são puras**. `sorted` devolve outra lista e não mexe na original.

### 2. Bom dia testado
**Enunciado.** A função `saudacao` lê o relógio e responde bom dia, boa tarde ou boa noite. Como testar às três da tarde se ela diz bom dia de manhã?

**Resolução.** Enquanto ela ler o relógio, a resposta depende da hora do teste. Tire a leitura de dentro.

**Resposta:** **faça com que ela receba a hora: `saudacao(11)`**. Quem chama passa a hora de agora.

### 3. A ficha nova
**Enunciado.** O que mostra a última linha?

```python
ficha = {'nome': 'Ana', 'idade': 30}
nova = {**ficha, 'idade': 31}
print(ficha['idade'], nova['idade'])
```

**Resolução.** As chaves duplas criam outro dicionário, com os dados da ficha e a idade trocada.

**Resposta:** **`30 31`: a ficha original não mudou**. Vale para um nível: uma lista dentro dela seria a mesma nas duas.

## Funções que recebem e fabricam

### 4. Preço e depois nome
**Enunciado.** Uma lista tem pares de nome e preço. Como ordenar pelo preço e, no empate, pelo nome?

**Resolução.** O `sorted` compara o que a função `key` devolver. Uma tupla é comparada da esquerda para a direita.

**Resposta:** **com `key=lambda item: (item[1], item[0])`**: primeiro o preço, depois o nome.

### 5. Os três dizem 2
**Enunciado.** Os botões foram criados com `[lambda: n for n in range(3)]`. Por que os três respondem 2?

**Resolução.** Cada função guarda o nome `n`, e não o valor da hora. Quando é chamada, o laço já acabou.

**Resposta:** **todas olham o mesmo `n`, que terminou em 2**. Com `lambda n=n: n`, cada uma guarda o seu.

### 6. Meia para estudante
**Enunciado.** `desconto(50)` devolve uma função que cobra a metade. Como essa função sabe do 50 depois que `desconto` terminou?

**Resolução.** A função de dentro leva consigo os nomes de fora de que precisa. Cada chamada de `desconto` cria um nome novo, e por isso aqui não acontece a surpresa do exercício anterior.

**Resposta:** **ela continua ligada ao nome de fora, que ainda vale 50**. Isso se chama fechamento; 1.990 centavos viram 995.

## Só quando pedem

### 7. Lista sem fim
**Enunciado.** Você quer os cinco primeiros quadrados que terminam em 6, sem saber até onde procurar. Dá para começar de uma lista que não tem fim?

**Resolução.** O gerador calcula um valor por vez, quando pedem. Basta parar de pedir no quinto.

**Resposta:** **dá, com `count(1)` e `islice`, do módulo `itertools`: 16, 36, 196, 256 e 576**.

### 8. O lote esquecido
**Enunciado.** Uma função entrega sete fichas em lotes de três. O programa mostra só dois lotes. O que faltou?

**Resolução.** 3 + 3 = 6. A sétima ficha ficou num lote que nunca encheu.

**Resposta:** **entregar o último lote, mesmo incompleto, depois do laço**.

### 9. Quando o reduce atrapalha
**Enunciado.** Alguém somou uma lista com `reduce(lambda a, b: a + b, lista)`. O que você sugere?

**Resolução.** Já existe um nome para essa conta, e quem lê entende na hora.

**Resposta:** **use `sum(lista)`: o nome diz o que faz**. O mesmo vale para `max`, `any` e `''.join`.
