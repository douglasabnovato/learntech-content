# Uma caixa dentro da outra

Uma função dá nome a um pedaço do trabalho. O nome certo permite ler o programa sem abrir cada parte.

## A ideia central: a função é um contrato

| Parte | Pergunta | No Python |
|---|---|---|
| nome | O que ela faz? | um verbo: `calcular_multa` |
| parâmetros | Do que precisa? | na ordem, pelo nome, com valor padrão |
| retorno | O que devolve? | `return`; sem ele, devolve `None` |
| efeito | Muda algo fora dela? | de preferência, não |

`print` **mostra** na tela. `return` **entrega** a quem chamou. Quem só mostra não deixa ninguém usar o resultado.

## Exemplo completo: a multa da biblioteca
Quem devolve um livro atrasado paga por dia e por livro. Os dois primeiros dias são de graça, e a multa tem um teto. Tudo em centavos.

```python
def calcular_multa(dias, livros, *, por_dia=50, tolerancia=2, maximo=2000):
    if dias < 0:
        raise ValueError('O atraso não pode ser negativo')
    if dias <= tolerancia:
        return 0
    return min((dias - tolerancia) * por_dia * livros, maximo)

print(calcular_multa(6, 2))
print(calcular_multa(2, 2))
print(calcular_multa(6, 2, por_dia=100))
print(calcular_multa(40, 2))
```
```tela
400
0
800
2000
```

Com 6 dias, são 4 dias cobrados × 50 × 2 livros = 400. Com 40, a conta daria 3.800, e o teto segura em 2.000.

O `*` obriga a escrever o nome dos parâmetros seguintes. `calcular_multa(6, 2, 50, 2)` seria um enigma, e o Python recusa.

**Quando a função chama a si mesma.** Uma caixa tem peso próprio e pode ter outras caixas dentro. Quanto pesa tudo?

```python
def peso_total(caixa):
    total = caixa['peso']
    for dentro in caixa['caixas']:
        total += peso_total(dentro)
    return total

mudanca = {'peso': 2, 'caixas': [
    {'peso': 3, 'caixas': [{'peso': 1, 'caixas': []}]},
    {'peso': 4, 'caixas': []},
]}
print(peso_total(mudanca))
```
```tela
10
```

Toda recursão que termina tem duas coisas: um **caso que responde sem chamar de novo**, aqui a caixa sem caixas dentro, e chamadas que **andam na direção dele**. Ela combina com dados que têm a mesma forma por dentro: pastas, comentários com respostas, menus. A recursão em C, com o desenho das chamadas, está em [Recursividade](/disciplinas/estrutura-de-dados-1/recursividade), de Estrutura de Dados I.

## Passo a passo
1. Escreva a chamada que você **gostaria** de fazer, antes da função.
2. Liste o que ela precisa. O que muda raramente vira parâmetro com valor padrão.
3. Decida o que devolve em todos os caminhos, inclusive no caso vazio.
4. Se for recursiva, escreva primeiro o caso que responde sem chamar.
5. Teste com o menor caso, um caso comum e um inválido.
6. Se a descrição tem "e" no meio, talvez sejam duas funções.

## Para fazer hoje
- [ ] Achei uma função minha que só usa `print` e fiz com que ela devolva o resultado.
