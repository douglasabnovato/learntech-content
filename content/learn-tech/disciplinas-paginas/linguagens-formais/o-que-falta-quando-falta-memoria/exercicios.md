# O que falta quando falta memória: exercícios resolvidos

A função `fecha` e o jogo do bombeamento são os do resumo.

## A função e a pilha

### 1. Fechou na ordem errada
**Enunciado.** O que a função `fecha` responde para o texto `([)]`, e por quê?

**Resolução.** Erro na posição 2. O topo é `[`, e veio `)`. As quantidades batem, e a ordem não.

### 2. Dois abertos
**Enunciado.** O que a função `fecha` responde para `{[`, em que nada foi fechado?

**Resolução.** Ela responde "ficou aberto na posição 1", porque aponta o último aberto. Se preferir o primeiro, mostre o fundo da pilha.

## Precisa mesmo de pilha?

### 3. Até três níveis
**Enunciado.** Conferir parênteses com no máximo 3 níveis, um dentro do outro, precisa de pilha?

**Resolução.** Não. Quatro estados, um por nível, e mais um de erro. O limite torna tudo finito.

### 4. Só um contador
**Enunciado.** Some 1 ao abrir e tire 1 ao fechar. Esse contador basta para conferir?

**Resolução.** Para um tipo só, sim, se o contador nunca ficar negativo e terminar em zero. Com dois tipos, não: `(]` engana.

### 5. Tantos 01 quantos 10
**Enunciado.** Aceitar os textos de `0` e `1` com a mesma quantidade de `01` e de `10` exige contar?

**Resolução.** Não. Cada troca de `0` para `1` só pode ser seguida por uma de `1` para `0`. As quantidades são iguais quando o texto começa e termina com a mesma letra, ou é vazio. Uma máquina finita basta. **Desconfie da primeira impressão.**

## Além da pilha

### 6. Três quantidades
**Enunciado.** Uma pilha confere se `aaabbbccc` tem a mesma quantidade das três letras?

**Resolução.** Não. Ao conferir os `b`, a pilha se esvazia, e não sobra nada para os `c`. Dois contadores num programa comum resolvem.

### 7. O meio do palíndromo
**Enunciado.** O que é difícil para a pilha ao conferir palíndromos, como `abba`?

**Resolução.** Saber onde está o meio. Com apostas, a máquina tenta todos. Com um sinal no meio, `ab#ba`, não precisa apostar. Diferente das máquinas finitas, **com pilha as apostas dão mais poder**.

### 8. Onde está o laço
**Enunciado.** Uma máquina de 4 estados aceitou um texto de 6 letras. O que se pode garantir?

**Resolução.** Ler 6 letras passa por 7 estados, contando o inicial. Com só 4, algum se repete. O trecho entre as duas visitas pode ser repetido ou tirado, e o texto continua aceito.
