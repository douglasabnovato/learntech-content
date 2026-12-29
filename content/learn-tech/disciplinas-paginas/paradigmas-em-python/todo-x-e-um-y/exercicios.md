# Todo X é um Y?: exercícios resolvidos

Diga em voz alta: “todo X é um Y, em todos os casos”. Se hesitou, não herde.

## O combinado

### 1. Classe incompleta
**Enunciado.** `Forma` é abstrata e exige o método `area`. `Circulo` herda de `Forma`, mas não escreveu `area`. Quando o erro aparece?

**Resolução.** A classe abstrata é um molde incompleto. O Python confere se falta alguma parte antes de criar o objeto.

**Resposta:** **ao criar o objeto, com `Circulo()`**: sai um `TypeError`, e não uma surpresa mais tarde.

### 2. O nome que sumiu
**Enunciado.** Por que a última linha dá erro?

```python
class Pessoa:
    def __init__(self, nome):
        self.nome = nome

class Monitora(Pessoa):
    def __init__(self, nome, turma):
        self.turma = turma

print(Monitora('Ana', 'B').nome)
```

**Resolução.** A filha refez o `__init__`, e o da mãe, que guardava o nome, não rodou.

**Resposta:** **falta chamar `super().__init__(nome)`** na filha. Sem isso, sai um `AttributeError`.

### 3. Rádio e lâmpada
**Enunciado.** `Radio` e `Lampada` têm o método `ligar`, mas nenhuma mãe em comum. Dá para ligar as duas no mesmo laço?

**Resolução.** O Python só procura o método no objeto, na hora da chamada.

**Resposta:** **dá: basta que o método exista nas duas**. A classe abstrata serve para dizer o combinado e avisar cedo quem não cumpre.

## Quando não é um caso

### 4. O quadrado
**Enunciado.** Uma função dobra a largura de uma forma e espera que a área dobre. Com um quadrado de lado 3 que herda de retângulo, a área fica quantas vezes maior?

**Resolução.** Para continuar quadrado, ele muda também a altura. A área vai de 9 para 36.

**Resposta:** **quatro vezes, e não duas**. Use classes separadas, cada uma com a sua `area`.

### 5. O pinguim
**Enunciado.** A classe `Ave` tem o método `voar`. `Pinguim` herda e levanta “não suportado”. Isso é sinal de quê?

**Resolução.** Quem usa uma ave espera poder chamar `voar`. O pinguim quebra a espera.

**Resposta:** **de que ele não é um caso dessa mãe**. Separe a capacidade de voar da ideia de ave.

### 6. O carrinho que herda de lista
**Enunciado.** Uma loja fez `Carrinho` herdar de `list` só para ganhar o `append`. O que vem junto?

**Resolução.** Vêm todos os métodos da lista. Ninguém confere o preço, e o carrinho pode ser virado de trás para a frente.

**Resposta:** **um `append` sem a regra do preço, e métodos sem sentido, como `reverse`**. Guarde uma lista dentro do carrinho.

## Quem responde

### 7. Perguntar o tipo
**Enunciado.** Para saber se um ingresso é uma meia, `isinstance(x, Meia)` ou `type(x) == Meia`?

**Resolução.** O `isinstance` aceita também as filhas de `Meia`. O `type` só aceita a classe exata.

**Resposta:** **`isinstance`, se precisar mesmo perguntar**. Se a resposta decide o que fazer, talvez falte um método em cada classe.

### 8. A fila do super
**Enunciado.** `D` herda de `B` e `C`, e as duas herdam de `A`. Em `A`, o método `ola` responde `'A'`. Em `B` e em `C`, ele põe a sua letra na frente da resposta do `super()`, como em `return 'B' + super().ola()`. `D` não tem o método. O que sai em `D().ola()`?

**Resolução.** A fila é D, B, C, A. Em `B`, o `super()` chama `C`, o próximo da fila, e não `A`.

**Resposta:** **`BCA`: o `super()` quer dizer “o próximo da fila”**.

### 9. A cortesia
**Enunciado.** O cineclube criou o ingresso de cortesia, que custa 0. Quantas funções que já existem precisam mudar?

**Resolução.** `fechar_caixa` só pede o preço a cada ingresso, sem perguntar o tipo.

**Resposta:** **nenhuma: basta a classe nova, com `preco` devolvendo 0**.
