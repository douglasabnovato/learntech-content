# O mapa do que dá e do que não dá: exercícios resolvidos

A gramática dos parênteses e a tabela CYK são as do resumo.

## Onde fica no mapa

### 1. Quatro linguagens
**Enunciado.** Que máquina basta para placa de carro, e-mail com tamanho máximo, HTML e "há variável sem uso?"?

**Resolução.** Placa e e-mail limitado: finita. HTML: precisa de pilha, e a regra real tem muitos casos. Variável sem uso: programa que percorre a árvore.

## A tabela CYK

### 2. Dois pares lado a lado
**Enunciado.** Preencha a tabela CYK de `()()`. O texto é aceito pela gramática?

**Resolução.** Tamanho 2: `()` no começo e no fim dão S; o meio, `)(`, nada. Tamanho 3: `()(` nada; `)()` nada. Tamanho 4: S com S dá **S**. Aceito.

### 3. Falta fechar
**Enunciado.** Preencha a tabela CYK de `(()`. Em que tamanho ela para?

**Resolução.** Tamanho 2: só o `()` do fim dá S. Tamanho 3: seria preciso A com C, ou S com S, e o trecho do fim é S, não C. Recusado.

### 4. Três partes na regra
**Enunciado.** A regra `S → A S B` tem três partes. Como encaixá-la na tabela CYK?

**Resolução.** Crie um nome para as duas últimas: `S → A C` e `C → S B`. É o que a gramática do exemplo fez.

### 5. Dez vezes maior
**Enunciado.** A tabela CYK levou 1 segundo com 500 letras. Quanto levará com 5.000?

**Resolução.** O custo cresce com o cubo, e 10³ = 1.000. São perto de **1.000** segundos, uns 17 minutos.

## Os limites

### 6. O antivírus perfeito
**Enunciado.** "O nosso antivírus reconhece qualquer programa malicioso." O que há de errado na frase?

**Resolução.** "Qualquer". Decidir o comportamento de todo programa cai no problema da parada. O resultado geral chama-se **teorema de Rice**. O antivírus pode reconhecer muitos, e vai errar em alguns.

### 7. Sem repetição
**Enunciado.** Dá para saber se um programa sem repetição nem recursão termina?

**Resolução.** Sim: sempre termina, porque só anda para a frente. O limite vale para o caso geral. Restringir a linguagem devolve a garantia.

### 8. A mais forte
**Enunciado.** Por que não usar sempre a máquina mais forte, já que ela faz tudo?

**Resolução.** Porque você perde as respostas certas do capítulo 3: se duas versões são iguais, se aceita algo, qual é a menor diferença. A mais fraca que resolve é também a mais fácil de conferir.
