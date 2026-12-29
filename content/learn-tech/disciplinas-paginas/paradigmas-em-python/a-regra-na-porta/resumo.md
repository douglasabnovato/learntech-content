# A regra na porta

Uma classe vale a pena quando existe uma **regra** que não pode ser quebrada, e mais de um lugar do programa mexe nos dados.

## A ideia central: o que é da classe e o que é de cada objeto

| Palavra | O que é | Na caixa d'água |
|---|---|---|
| classe | o molde | `CaixaDagua` |
| objeto | um caso concreto | a caixa da escola |
| atributo | um dado do objeto | capacidade, nível |
| método | o que ele sabe fazer | encher, usar |
| estado | os valores de agora | 300 de 500 litros |
| `self` | o objeto que recebeu a chamada | `escola` em `escola.usar(50)` |

**Encapsular** é deixar uma porta só para mudar o estado, com a regra na porta.

## Exemplo completo: a caixa d'água da escola
A regra: o nível nunca é negativo nem passa da capacidade.

```python
class CaixaDagua:
    def __init__(self, capacidade):
        if capacidade <= 0:
            raise ValueError('A capacidade precisa ser maior que zero')
        self._capacidade = capacidade
        self._nivel = 0

    @property
    def nivel(self):
        return self._nivel

    @property
    def livre(self):
        return self._capacidade - self._nivel

    def encher(self, litros):
        self._conferir(litros)
        entrou = min(litros, self.livre)
        self._nivel += entrou
        return litros - entrou

    def usar(self, litros):
        self._conferir(litros)
        if litros > self._nivel:
            raise ValueError(f'Só há {self._nivel} litros')
        self._nivel -= litros

    @staticmethod
    def _conferir(litros):
        if litros <= 0:
            raise ValueError('Os litros precisam ser mais que zero')

escola = CaixaDagua(500)
print(escola.encher(300), escola.nivel, escola.livre)
print(escola.encher(300), escola.nivel)
escola.usar(120)
print(escola.nivel)
escola.nivel = 9999
```
```tela
0 300 200
100 500
380
AttributeError: property 'nivel' of 'CaixaDagua' object has no setter
```

O que observar:
- `encher` devolve o que transbordou. Quem chama decide o que fazer.
- `nivel` parece um atributo, mas é só de leitura. `livre` é **calculado**: guardar os dois abriria a chance de um contradizer o outro.
- O `_` na frente diz "é assunto interno". O Python não impede; é um combinado entre pessoas.
- `_conferir` não usa `self`, e por isso é um método estático.

## Cuidado com o que se lê por aí
Há apostila que chama o `@classmethod` de estático. Ele não é: recebe a classe sozinho, no primeiro parâmetro, como mostra o exercício 4. O `@staticmethod` não recebe nem o objeto nem a classe, só o que você passar.

## Passo a passo
1. Escreva a regra numa frase: "o nível nunca passa da capacidade".
2. Ponha a regra no `__init__`: um objeto não deve nem nascer errado.
3. Dê aos métodos nomes do assunto: `usar`, e não `set_nivel`.
4. Comece com o atributo aberto. Passe a `@property` quando houver regra ou conta.
5. Não guarde o que dá para calcular.
6. Teste a regra tentando quebrá-la: zero, negativo, demais.

Se não aparecer regra no passo 1, talvez uma função e um dicionário bastem.

## Para fazer hoje
- [ ] Escrevi em uma frase a regra que uma classe minha protege, e tentei quebrá-la.
