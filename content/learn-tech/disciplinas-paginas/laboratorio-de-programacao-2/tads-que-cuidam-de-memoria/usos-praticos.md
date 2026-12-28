# TADs que cuidam de memória: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. As recomendações do próprio C++
As C++ Core Guidelines são um guia de boas práticas da linguagem, mantido de forma aberta. Três regras dele resumem o capítulo:

| Regra | Em uma frase |
|---|---|
| R.1 | peça o recurso no construtor e devolva no destrutor |
| C.20 | se puder, não escreva cópia, atribuição nem destrutor |
| C.21 | se escrever ou proibir um deles, trate de todos |

O recurso não é só memória. Um arquivo aberto e uma trava entre tarefas seguem a mesma ideia: tudo o que se abre precisa ser fechado.

**Fonte:** [C++ Core Guidelines](https://isocpp.github.io/CppCoreGuidelines/CppCoreGuidelines)

## 2. O NumPy divide o bloco de propósito
Na nossa classe, dois objetos com o mesmo bloco são um defeito. No NumPy, a biblioteca de cálculo do Python, isso é um recurso, chamado de **vista**.

Uma fatia como `x[1:3]` não copia nada: ela usa o mesmo bloco, com outra forma de contar as posições. A transposta também é uma vista, sempre que possível. Por isso, ela não precisa mover nenhum valor.

O preço é que mudar a vista **muda o original**. Quem precisa de um bloco separado pede com `copy`.

Funciona porque alguém controla quem ainda usa o bloco. Na nossa `Medidas`, ninguém controla, e cada objeto precisa ter o seu.

**Fontes:** [NumPy, cópias e vistas](https://numpy.org/doc/stable/user/basics.copies.html) e [numpy.transpose](https://numpy.org/doc/stable/reference/generated/numpy.transpose.html)

## 3. Cópia rasa e cópia profunda no Python
O Python tem os dois tipos de cópia com nome próprio, no módulo `copy`:
- a **rasa** cria uma lista nova, com os **mesmos** objetos dentro;
- a **profunda** copia também o que está dentro, e assim por diante.

Numa lista de listas, a cópia rasa deixa as listas de dentro divididas entre as duas: mudar uma aparece na outra. É a cena "Erro: copiar só o endereço", da [demonstração](/laboratorio/tads-que-cuidam-de-memoria), sem a queda do programa.

`lista.copy()` e a fatia `lista[:]` fazem a cópia rasa.

**Fonte:** [Python, módulo copy](https://docs.python.org/3/library/copy.html)
