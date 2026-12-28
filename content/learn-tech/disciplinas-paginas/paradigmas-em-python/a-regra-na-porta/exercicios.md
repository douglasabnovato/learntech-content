# A regra na porta: exercícios resolvidos

Uma classe vale a pena quando há uma regra que não pode ser quebrada.

## Objetos iguais e diferentes

### 1. Dois pontos iguais
**Enunciado.** A classe `Ponto` só guarda x e y no `__init__`. `Ponto(1, 2) == Ponto(1, 2)` dá verdadeiro?

**Resolução.** Sem outra instrução, o `==` entre objetos de uma classe sua pergunta se são o mesmo objeto.

**Resposta:** **não, dá `False`: são dois objetos**. Defina `__eq__` ou use uma `dataclass`.

### 2. O ponto que não muda
**Enunciado.** O que acontece na última linha?

```python
from dataclasses import dataclass

@dataclass(frozen=True)
class Ponto:
    x: int
    y: int

p = Ponto(1, 2)
p.x = 9
```

**Resolução.** O `frozen=True` pede um objeto que não muda depois de criado.

**Resposta:** **`FrozenInstanceError`: a mudança é recusada**. Para ter outro valor, crie outro ponto.

### 3. A aluna na turma errada
**Enunciado.** Ana entrou só na turma `a`. O que mostra a última linha?

```python
class Turma:
    alunos = []
    def entrar(self, nome):
        self.alunos.append(nome)

a, b = Turma(), Turma()
a.entrar('Ana')
print(b.alunos)
```

**Resolução.** `alunos` foi escrito na classe. É uma lista só, e as duas turmas a usam.

**Resposta:** **`['Ana']`: ela aparece também na turma `b`**. Crie a lista no `__init__`, com `self.alunos = []`.

## De quem é o dado

### 4. Quantas senhas?
**Enunciado.** Uma classe `Senha` numera as senhas da fila e precisa saber quantas já saíram. Esse total é de cada senha ou da classe?

**Resolução.** Cada senha tem o seu número. O total é um só, para todas.

**Resposta:** **da classe: some em `Senha._emitidas`**. Um `@classmethod`, como `def emitidas(cls): return cls._emitidas`, recebe a classe em `cls` e lê o total sem precisar de um objeto.

### 5. Dois sublinhados
**Enunciado.** Na classe `Cofre`, alguém guardou uma senha em `self.__segredo`, achando que ninguém chega nela. Está certo?

**Resolução.** O Python só junta o nome da classe na frente: `_Cofre__segredo`. Quem souber disso lê o valor.

**Resposta:** **não está: a troca de nome não esconde nada**. Ela evita choque com classes filhas.

### 6. Caixa(nivel=10)
**Enunciado.** Uma lista de caixas aparece na tela como endereços de memória. O que escrever na classe para aparecer `Caixa(nivel=10)`?

**Resolução.** O Python usa um método especial para mostrar o objeto a quem programa.

**Resposta:** **um `__repr__` que devolva esse texto**. Ajuda muito na hora de investigar.

## Dividir o trabalho

### 7. O histórico
**Enunciado.** A caixa d'água precisa guardar o que aconteceu a cada dia e filtrar por data. Isso fica na mesma classe?

**Resolução.** Filtrar por data é outro assunto, com trabalho próprio.

**Resposta:** **crie uma classe `Historico`, e a caixa tem um histórico**. Isso se chama composição.

### 8. Emprestar a lista
**Enunciado.** A propriedade `itens` do histórico devolve `tuple(self._itens)`, e não a própria lista. Por quê?

**Resolução.** Quem recebe a própria lista pode acrescentar ou apagar por fora, sem passar pela regra.

**Resposta:** **para ninguém mudar o histórico por fora**. A tupla é uma cópia que não muda.

### 9. Cem litros no caminho
**Enunciado.** Você vai passar 100 litros de uma caixa para outra. Qual é o cuidado?

**Resolução.** Se tirar 100 da primeira e na segunda só couberem 60, `encher` devolve 40. Se ninguém olhar essa resposta, os 40 litros somem do programa.

**Resposta:** **confira antes se a primeira tem 100 e se a segunda tem 100 livres, e só então mexa**. Em banco de dados, a transação garante que as duas mudanças valem juntas, ou nenhuma.
