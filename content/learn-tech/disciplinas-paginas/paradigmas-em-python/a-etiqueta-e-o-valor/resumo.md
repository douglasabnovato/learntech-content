# A etiqueta e o valor

Em Python, um nome não é uma caixa que guarda um valor. É uma **etiqueta** amarrada a um valor. Quase toda surpresa deste capítulo vem daí.

## A ideia central: três perguntas sobre um nome

| Pergunta | Assunto | Exemplo de surpresa |
|---|---|---|
| Que tipo de valor está amarrado aqui? | tipos | `'10' + 5` não soma |
| Há outra etiqueta no mesmo valor? | cópia e apelido | mudei uma lista e a outra mudou |
| Onde este nome vale? | escopo | a função não enxerga o que eu esperava |

O tipo pertence ao **valor**, e não ao nome. O mesmo nome pode ser amarrado a um número agora e a um texto depois. O Python não transforma texto em número por conta própria:

```python
idade = '10'
print(type(idade).__name__, int(idade) + 5)
print(idade + 5)
```
```tela
str 15
TypeError: can only concatenate str (not "int") to str
```

## Exemplo completo: a lista de compras que mudou sozinha
Duas pessoas partem da mesma lista. Uma acrescenta um item:

```python
casa = ['arroz', 'feijão']
trabalho = casa
trabalho.append('café')
print(casa)
print(trabalho is casa)
```
```tela
['arroz', 'feijão', 'café']
True
```

`trabalho = casa` não copiou nada: pôs uma segunda etiqueta na mesma lista. Para ter outra lista, peça a cópia:

```python
casa = ['arroz', 'feijão']
trabalho = casa.copy()
trabalho.append('café')
print(casa, trabalho)
```
```tela
['arroz', 'feijão'] ['arroz', 'feijão', 'café']
```

Com número e texto isso não aparece, porque eles são **imutáveis**: não existe comando que altere o 5 por dentro. Listas, dicionários e conjuntos são **mutáveis**. Tuplas não mudam, mas podem carregar uma lista que muda.

**Onde o nome vale.** O Python procura um nome nesta ordem: dentro da função; nas funções que a envolvem; no arquivo; e, por fim, nos nomes que já vêm prontos, como `print`. O que decide é **onde a função foi escrita**, e não quem a chamou:

```python
cidade = 'a do arquivo'

def mostrar():
    print(cidade)

def chamar():
    cidade = 'a de quem chamou'
    mostrar()

chamar()
```
```tela
a do arquivo
```

## Cuidado com o que se lê por aí
Há apostila que diz que o escopo do Python é dinâmico, decidido pela sequência de chamadas. O programa acima mostra que não. A [documentação](https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces) explica: o escopo é determinado pelo texto do programa, e a procura do nome é que acontece durante a execução.

## Passo a passo: "meu valor mudou sozinho"
1. Descubra se o valor é mutável: é lista, dicionário, conjunto ou objeto seu?
2. Procure onde ele ganhou outro nome: um `=`, um parâmetro de função, um item de outra lista.
3. Confirme com `is`: se `a is b` der `True`, é o mesmo valor.
4. Decida: deveriam ser o mesmo? Se não, copie **no momento em que se separam**.
5. Há listas dentro da lista? Use `copy.deepcopy`, do módulo `copy`, ou monte os itens de novo.

## Para fazer hoje
- [ ] Achei no meu código uma lista que recebe outro nome e decidi se ela precisa de cópia.
