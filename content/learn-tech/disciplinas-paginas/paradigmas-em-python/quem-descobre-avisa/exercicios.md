# Quem descobre avisa: exercícios resolvidos

Quem descobre o problema avisa. Quem sabe o que fazer trata.

## A ordem das partes

### 1. Quatro letras
**Enunciado.** O `try` escreve A, o `except` escreve B, o `else` escreve C e o `finally` escreve D. Que letras aparecem quando nada falha? E quando falha depois do A?

**Resolução.** O `else` só roda no acerto, e o `except`, só no erro. O `finally` roda sempre.

**Resposta:** **sem falha, A, C e D; com falha, A, B e D**.

### 2. A culpa da pessoa
**Enunciado.** A pessoa digitou certo, e leu “Digite um número válido”. Onde está o defeito?

```python
try:
    total = int(input('Número: ')) + 10
    print(totl)
except:
    print('Digite um número válido')
```

**Resolução.** O nome `totl` está errado, e dá `NameError`. O `except` sem tipo pega qualquer erro, até esse.

**Resposta:** **no nosso código: `totl` no lugar de `total`**. Com `except ValueError`, o defeito apareceria.

### 3. O arquivo aberto
**Enunciado.** Um erro acontece no meio da leitura de um arquivo aberto com `with open(...)`. O arquivo fica aberto?

**Resolução.** O `with` fecha na saída do bloco, por qualquer caminho.

**Resposta:** **não: ele é fechado mesmo com o erro**. Sem o `with`, você teria de escrever o `finally`.

## O tipo certo

### 4. Que erro é este?
**Enunciado.** Que tipo de erro dão `int('x')`, `[1][5]` e `{}['a']`?

**Resolução.** No primeiro, o valor não serve. No segundo, a posição não existe. No terceiro, a chave não existe.

**Resposta:** **`ValueError`, `IndexError` e `KeyError`**, nessa ordem.

### 5. Perguntar ou tentar
**Enunciado.** Antes de abrir um arquivo, você pergunta se ele existe ou tenta abrir e trata o erro?

**Resolução.** Entre a pergunta e a abertura, alguém pode apagar o arquivo. A resposta envelhece.

**Resposta:** **tente abrir e trate o erro que vier**. Para uma conta com o valor na mão, como `divisor != 0`, pergunte antes.

### 6. O menos um
**Enunciado.** Uma função devolve −1 quando não acha o cliente na lista. Qual é o risco em Python?

**Resolução.** `lista[-1]` não dá erro: é o último item da lista.

**Resposta:** **o programa segue com o cliente errado, sem avisar**. Devolva `None` ou levante um erro.

## Tratar bem

### 7. Três tentativas
**Enunciado.** Um programa pede um número até vir um válido. Como evitar que ele fique preso para sempre?

**Resolução.** Quem não consegue digitar certo ficaria repetindo sem fim. É preciso um limite e uma saída.

**Resposta:** **tente um número fixo de vezes, como três, e depois devolva `None`**.

### 8. A causa guardada
**Enunciado.** Você troca um `ValueError` por um erro seu, `LinhaInvalida`, mais claro. Como não perder a causa para quem for investigar?

**Resolução.** O `raise` aceita dizer de onde o erro veio.

**Resposta:** **com `raise LinhaInvalida(...) from erro`**. A causa fica guardada em `__cause__`.

### 9. O que anotar
**Enunciado.** O que pôr no registro de erros do programa, e o que nunca pôr?

**Resolução.** Quem investiga precisa saber o que se tentava fazer. O registro costuma ser lido por mais gente do que se pensa.

**Resposta:** **ponha a tarefa, o tipo do erro e o lugar; nunca senha, código de acesso ou documento**.
