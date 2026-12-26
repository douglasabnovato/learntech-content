# Introdução à Programação com Python, de Nilo Ney Coutinho Menezes: o primeiro livro

**O que é.** Um livro brasileiro para quem nunca programou. Vai de variáveis a banco de dados, em doze capítulos.

**Para quem.** Iniciantes. É escrito direto em português, com exemplos daqui.

**O que foi lido para esta página.** A segunda edição: partes dos capítulos 2 e 3 (variáveis, tipos, rastreamento e entrada de dados), o 4 (condições), o começo do 5 (repetições), a maior parte do 6 (listas, dicionários e tuplas) e o começo do 8 (funções). Os outros não foram lidos, entre eles os de textos, arquivos, objetos e banco de dados, e não são avaliados aqui.

## A ideia central: programa se acompanha com lápis
Um texto se lê. Um programa se **rastreia**: uma coluna por variável, uma linha por passo, riscando o valor antigo quando chega o novo. O livro insiste nisso, e com razão. Quem rastreia para de adivinhar.

Exemplo nosso:

```python
saldo = 50
compra = 20
saldo = saldo - compra
compra = 15
saldo = saldo - compra
```

| Depois da linha | saldo | compra |
|---|---|---|
| 1 | 50 | |
| 2 | 50 | 20 |
| 3 | 30 | 20 |
| 4 | 30 | 15 |
| 5 | 15 | 15 |

As linhas 3 e 5 são idênticas e fazem coisas diferentes, porque os valores mudaram no caminho. O sinal `=` não é igualdade: é "recebe".

## Qual estrutura usar

| Preciso de | Uso | Exemplo |
|---|---|---|
| itens em ordem, que mudam | lista | `[3, 1, 2]` |
| achar pelo nome | dicionário | `{"arroz": 6}` |
| um grupo fixo, que não muda | tupla | `("Ana", 9000)` |
| repetir para cada item | `for` | percorrer uma lista |
| repetir até algo acontecer | `while` | ler até a pessoa digitar 0 |

**Um ponto que envelheceu.** O livro avisa que o dicionário perde a ordem. Desde o Python 3.7, ele guarda a ordem em que as chaves entraram.

## Exemplo completo: quem deve a quem na viagem
Três amigos viajaram. Ana pagou R$ 90 e depois R$ 15, Beto pagou R$ 30, e Caio não pagou nada. Como acertar?

**Primeira decisão:** contar em **centavos inteiros**. No Python, `3 * 0.1` dá `0.30000000000000004`, porque 0,1 não tem forma exata em binário.

**Segunda decisão:** uma função para somar e outra para acertar. Se você precisa de "e" para dizer o que a função faz, talvez sejam duas.

```python
def somar_por_pessoa(gastos):
    totais = {}
    for nome, valor in gastos:
        if nome not in totais:
            totais[nome] = 0
        totais[nome] = totais[nome] + valor
    return totais

def saldos(gastos):
    totais = somar_por_pessoa(gastos)
    pessoas = len(totais)
    if pessoas == 0:
        return {}
    total = 0
    for nome in totais:
        total = total + totais[nome]
    parte = total // pessoas
    sobra = total % pessoas
    resposta = {}
    for nome in totais:
        devida = parte
        if sobra > 0:
            devida = devida + 1
            sobra = sobra - 1
        resposta[nome] = totais[nome] - devida
    return resposta
```

Para `[("Ana", 9000), ("Beto", 3000), ("Ana", 1500), ("Caio", 0)]`:

- total: 13.500 centavos, ou 4.500 para cada um;
- Ana pagou 10.500 e **recebe 6.000**;
- Beto pagou 3.000 e **paga 1.500**;
- Caio pagou 0 e **paga 4.500**.

**A conferência:** 6.000 − 1.500 − 4.500 = 0. A soma dos saldos dá sempre zero, e esse é o teste que vale para qualquer viagem. Quando a divisão não é exata, os centavos que sobram vão um para cada pessoa, a partir da primeira que entrou no dicionário.

Repare que Caio só aparece porque foi escrito com 0. Quem não está na lista não entra na conta.

## Como estudar, passo a passo
1. **Digite** o exemplo. Copiar e colar não ensina.
2. **Preveja** a saída no papel, antes de executar.
3. **Execute** e compare. Se errou, rastreie até achar a linha.
4. **Mude** uma coisa e preveja de novo.
5. **Quebre** de propósito: lista vazia, zero, negativo, letra no lugar de número.
6. **Faça os exercícios** antes de seguir.

Um capítulo por semana é um bom ritmo. O 6 e o 8 pedem duas.

## Exercícios resolvidos
### 1. Rastreie
`x = 10`, `y = x`, `x = x + 5`. Quanto vale `y`?

<details>
<summary>Resposta do exercício 1</summary>

**10.** `y` recebeu o valor que `x` tinha naquela hora, e não fica ligado a ele.

</details>

### 2. O limite
O cartaz diz "frete grátis **acima de** R$ 100". O programa usa `if compra >= 100`. Onde está o erro?

<details>
<summary>Resposta do exercício 2</summary>

Em exatamente 100: o programa dá o frete, e o cartaz não. Ou muda o sinal para `>`, ou muda o cartaz para "a partir de". Teste sempre o valor abaixo, o igual e o acima.

</details>

### 3. Conta por faixas
Os 10 primeiros metros cúbicos de água custam R$ 4 cada um. Os seguintes, R$ 7. Quanto custam 15?

<details>
<summary>Resposta do exercício 3</summary>

```python
def conta_de_agua(metros):
    if metros <= 10:
        return metros * 4
    return 10 * 4 + (metros - 10) * 7
```

10 × 4 + 5 × 7 = **R$ 75**. O erro comum é cobrar tudo pela faixa maior: 15 × 7 = 105.

</details>

### 4. Maior e menor
Leia números até aparecer 0 e diga o maior e o menor.

<details>
<summary>Resposta do exercício 4</summary>

Começar com `maior = 0` falha com −5 e −2: responde 0, que nem faz parte dos dados.

```python
def extremos(numeros):
    maior = None
    menor = None
    for n in numeros:
        if n == 0:
            break
        if maior is None or n > maior:
            maior = n
        if menor is None or n < menor:
            menor = n
    return maior, menor
```

`extremos([-5, -2, 0])` devolve `(-2, -5)`. E `extremos([0])` devolve `(None, None)`: quem chama decide o que dizer.

</details>

### 5. A lista que mudou sozinha
`a = [1, 2]`, `b = a`, `b.append(3)`. Quanto vale `a`?

<details>
<summary>Resposta do exercício 5</summary>

**`[1, 2, 3]`.** `b = a` dá um segundo nome à **mesma** lista. Para copiar, use `b = a[:]` ou `b = a.copy()`.

</details>

### 6. A cópia rasa
`a = [[1], [2]]`, `b = a[:]`, `b[0].append(9)`, `b.append([3])`. E agora, quanto vale `a`?

<details>
<summary>Resposta do exercício 6</summary>

**`[[1, 9], [2]]`.** A lista de fora foi copiada, por isso o `[3]` não apareceu. As de dentro continuam compartilhadas, por isso o 9 apareceu.

</details>

### 7. Conte as letras de "banana".

<details>
<summary>Resposta do exercício 7</summary>

```python
def contar_letras(texto):
    contagem = {}
    for letra in texto:
        if letra not in contagem:
            contagem[letra] = 0
        contagem[letra] = contagem[letra] + 1
    return contagem
```

`{"b": 1, "a": 3, "n": 2}`. **Conferência:** 1 + 3 + 2 = 6, o tamanho da palavra.

</details>

### 8. Parênteses
`(())` está certo. E `())(`?

<details>
<summary>Resposta do exercício 8</summary>

Contar abertos e fechados não basta: aqui há dois de cada, e está errado. Guarde os abertos e recuse quando fechar sem ter aberto.

```python
def parenteses_certos(texto):
    abertos = []
    for c in texto:
        if c == "(":
            abertos.append(c)
        elif c == ")":
            if len(abertos) == 0:
                return False
            abertos.pop()
    return len(abertos) == 0
```

</details>

### 9. A função que se chama
Qual o maior divisor comum de 48 e 18?

<details>
<summary>Resposta do exercício 9</summary>

```python
def mdc(a, b):
    if b == 0:
        return a
    return mdc(b, a % b)
```

mdc(48, 18) → mdc(18, 12) → mdc(12, 6) → mdc(6, 0) → **6**. Toda função assim precisa de uma saída, e a daqui é `b == 0`.

</details>

### 10. Média de nada
Por que `soma / len(lista)` pode derrubar o programa?

<details>
<summary>Resposta do exercício 10</summary>

Com a lista vazia, divide por zero.

```python
def media(lista):
    if len(lista) == 0:
        return None
    total = 0
    for n in lista:
        total = total + n
    return total / len(lista)
```

`media([7, 8, 9])` é 8, e `media([])` é `None`. Devolver 0 seria mentir: zero é uma média possível.

</details>

## Depois dele
Automatize uma tarefa sua: somar gastos, renomear fotos. Um projeto pequeno que você usa vale mais que outro curso. E procure a edição mais nova do livro: a lógica muda pouco, a linguagem muda.

## Onde encontrar
Nilo Ney Coutinho Menezes, editora Novatec. Lemos a 2ª edição; a atual é a 4ª, na [página da Novatec](https://novatec.com.br/livros/introducao-python-4ed/). O autor mantém o [site do livro](https://python.nilo.pro.br/).

## Para fazer hoje
- [ ] Rastreei `saldos` no papel, com quatro pessoas e uma conta que não divide certo.
