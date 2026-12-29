# Quem descobre avisa: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O site que não responde
Na biblioteca Requests, uma página não encontrada não vira erro sozinha: para isso existe `raise_for_status()`. E a documentação avisa que, sem o parâmetro `timeout`, o programa pode ficar parado esperando sem fim.

**O que fazer:** em toda chamada a outro site, escreva o `timeout` e chame `raise_for_status()`. Depois decida o que mostrar a quem espera.

**Fonte:** [Requests, primeiros passos (em inglês)](https://requests.readthedocs.io/en/latest/user/quickstart/)
## 2. Uma regra usada em vários formulários
No Django, um validador é algo que se chama com um valor e que levanta `ValidationError` se ele não serve. A mesma regra pode ser usada em campos de tipos diferentes.

**O que fazer:** escreva cada regra numa função pequena, que só descobre e avisa. Deixe para a tela decidir como mostrar o aviso.

**Fonte:** [Django, validadores (em inglês)](https://docs.djangoproject.com/en/stable/ref/validators/)
## 3. Cem inscrições, três erradas
Uma associação recebe uma planilha com cem inscrições. Três têm a data errada, e o programa, que só grava no fim, para na primeira delas. Ninguém é cadastrado.

**O que fazer:** trate o erro linha por linha. No fim, mostre quantas entraram e uma lista com o número e o motivo de cada linha recusada. Corrija e envie só as recusadas, para não cadastrar as outras duas vezes.

**Exemplo nosso, inventado:** a associação e a planilha.
