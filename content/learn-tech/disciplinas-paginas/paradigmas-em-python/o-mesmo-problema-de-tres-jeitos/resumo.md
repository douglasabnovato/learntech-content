# O mesmo problema de três jeitos

**O que é.** Uma visita guiada aos estilos de programar: estruturado, orientado a objetos e funcional. A linguagem é uma só, o Python, que aceita os três.
**Para quem.** Quem já escreve `for` e `def`, e ouviu que "agora tem de ser orientado a objetos".
**O que foi lido para esta página.** O plano de ensino da disciplina e partes de três temas: Python estruturado, orientado a objetos e em outros paradigmas. O exemplo e os exercícios são nossos.

## A ideia central: o que cada estilo protege
Paradigma é um jeito de organizar o programa. A escolha fica mais fácil quando você pergunta **o que costuma dar errado** no seu problema.

| Estilo | Organiza por | Protege de | Cuidado |
|---|---|---|---|
| estruturado | passos e funções | código que ninguém consegue seguir | dado solto que qualquer um muda |
| orientado a objetos | dados com as regras deles | estado inválido | classe demais para pouco problema |
| funcional | funções que só dependem da entrada | efeito colateral, a mudança escondida | cópia demais, linha esperta demais |

Há ainda o **lógico**, em que se declaram fatos e regras e o sistema procura a resposta, como no Prolog. Ele não aparece no exemplo.

## Exemplo completo: a caderneta da cantina
A cantina anota fiado em centavos. Compra é positiva, pagamento é negativo. A pergunta: **quem deve mais que o limite?**

```python
movimentos = [('Ana', 1200), ('Beto', 800), ('Ana', 900), ('Beto', -800), ('Caio', 2500)]
```

**Jeito 1: estruturado.** Passo a passo, de cima para baixo.

```python
def devedores(movimentos, limite):
    saldos = {}
    for nome, valor in movimentos:
        saldos[nome] = saldos.get(nome, 0) + valor
    nomes = []
    for nome in saldos:
        if saldos[nome] > limite:
            nomes.append(nome)
    return sorted(nomes)
```

**Jeito 2: orientado a objetos.** O saldo mora junto das regras. Ninguém paga mais do que deve.

```python
class Caderneta:
    def __init__(self, limite):
        self._limite = limite
        self._saldos = {}

    def saldo(self, nome):
        return self._saldos.get(nome, 0)

    def comprar(self, nome, valor):
        if valor <= 0:
            raise ValueError('A compra precisa ser maior que zero')
        self._saldos[nome] = self.saldo(nome) + valor

    def pagar(self, nome, valor):
        if not 0 < valor <= self.saldo(nome):
            raise ValueError('O pagamento precisa caber na dívida')
        self._saldos[nome] = self.saldo(nome) - valor

    def devedores(self):
        return sorted(nome for nome, saldo in self._saldos.items() if saldo > self._limite)
```

**Jeito 3: funcional.** Nada muda de valor. Cada passo devolve uma caderneta nova.

```python
from functools import reduce

def anotar(saldos, movimento):
    nome, valor = movimento
    return {**saldos, nome: saldos.get(nome, 0) + valor}

def devedores_puro(movimentos, limite):
    saldos = reduce(anotar, movimentos, {})
    return sorted(nome for nome, saldo in saldos.items() if saldo > limite)
```

Com limite de 2.000, os três respondem `['Ana', 'Caio']`: Ana deve 2.100, Caio 2.500, e Beto quitou.

**Qual usar aqui?** Para um relatório lido uma vez, o primeiro. Para o sistema da cantina, em que gente erra ao digitar, o segundo. Para guardar cada versão da caderneta e comparar, o terceiro: nenhuma muda. Em testes, o primeiro também serve, porque só depende do que recebe. Um programa de verdade costuma misturar: classe por fora, funções puras por dentro.

## Passo a passo
1. Escreva a pergunta e um caso com a resposta feita à mão.
2. Resolva do jeito estruturado, numa função que **recebe** tudo e **devolve** a resposta.
3. Separe o cálculo da conversa: `input` e `print` ficam fora da função.
4. Pergunte: existe um dado que não pode ficar inválido? Só então crie a classe.
5. Há uma função que muda algo fora dela? Faça com que devolva o valor novo.
6. Rode o caso do passo 1 nas versões que fez. As respostas têm de bater.

## Continue por aqui
O próximo capítulo é [A etiqueta e o valor](/disciplinas/paradigmas-em-python/a-etiqueta-e-o-valor). Classes com mais calma estão em [Orientação a Objetos](/disciplinas/orientacao-a-objetos/classes-e-objetos).

**Referência.** Conteúdo criado a partir do estudo da disciplina de Paradigmas de Linguagens de Programação em Python do curso de Análise e Desenvolvimento de Sistemas do Tecnólogo da Estácio em 2023.

**Para ler mais.** O plano de ensino indica Ljubomir Perkovic, *Introdução à Computação Usando Python*, 1ª ed., LTC, 2016; Robert W. Sebesta, *Conceitos de Linguagens de Programação*, 11ª ed., Bookman, 2018; e Allen Tucker e Robert Noonan, *Linguagens de Programação: Princípios e Paradigmas*, 2ª ed., AMGH, 2014. Esses livros não foram lidos para esta página.

## Para fazer hoje
- [ ] Peguei um programa meu e separei o cálculo do `input` e do `print`.
