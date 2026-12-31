# Todo X é um Y?

Herdar é dizer "isto **é um** daquilo". Quando a frase não é verdadeira em todos os casos, a herança vira problema.

## A ideia central: quem usa não precisa saber qual é

| Palavra | O que quer dizer |
|---|---|
| herança | a classe filha recebe o que a mãe tem |
| sobrescrever | a filha refaz um método do seu jeito |
| `super()` | chama a versão do próximo da fila: com uma mãe só, é a da mãe |
| polimorfismo | a mesma chamada, um comportamento por classe |
| classe abstrata | um molde incompleto, que obriga as filhas a completar |

O ganho não é escrever menos. É acrescentar um caso novo **sem mexer** em quem usa.

## Exemplo completo: os ingressos do cineclube
O preço inteiro é 2.000 centavos. A meia paga metade. O grupo paga por pessoa, com 10% de desconto a partir de dez.

```python
from abc import ABC, abstractmethod

class Ingresso(ABC):
    INTEIRO = 2000

    @abstractmethod
    def preco(self):
        ...

    def etiqueta(self):
        return f'{type(self).__name__}: {self.preco()}'

class Inteira(Ingresso):
    def preco(self):
        return self.INTEIRO

class Meia(Ingresso):
    def preco(self):
        return self.INTEIRO // 2

class Grupo(Ingresso):
    def __init__(self, pessoas):
        self.pessoas = pessoas

    def preco(self):
        total = self.INTEIRO * self.pessoas
        return total * 90 // 100 if self.pessoas >= 10 else total

def fechar_caixa(ingressos):
    return sum(i.preco() for i in ingressos)

vendidos = [Inteira(), Meia(), Grupo(10)]
print([i.etiqueta() for i in vendidos])
print(fechar_caixa(vendidos))
```
```tela
['Inteira: 2000', 'Meia: 1000', 'Grupo: 18000']
21000
```

`fechar_caixa` não pergunta o tipo de ninguém. Amanhã surge a cortesia: uma classe nova, com `preco` devolvendo 0, e nada mais muda. Compare com uma corrente de `if tipo == 'meia'` espalhada por cinco funções.

## Passo a passo
1. Diga em voz alta: "todo X é um Y, em todos os casos". Hesitou? Use composição.
2. Escreva primeiro quem **usa**: que métodos ele chama?
3. Só esses métodos vão para a classe mãe.
4. Na filha, ao refazer o `__init__`, chame `super().__init__(...)`.
5. Teste cada filha com o mesmo teste da mãe. Se uma precisa de exceção, ela não é uma filha.
6. Mais de dois níveis de herança: pare e reveja.

## Para fazer hoje
- [ ] Peguei uma herança minha e testei a frase "todo X é um Y, em todos os casos".
