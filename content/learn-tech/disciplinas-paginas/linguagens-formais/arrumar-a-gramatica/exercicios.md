# Arrumar a gramática sem mudar a linguagem: exercícios resolvidos

As convenções são as do resumo: maiúscula é nome, minúscula é letra e `ε` é nada.

## Vazias, inúteis e cadeias

### 1. Três que podem sumir
**Enunciado.** Em `S → A B C`, cada um dos três pode sumir. Com quantas regras fica o `S` sem as vazias?

**Resolução.** Cada um está ou não está: 2³ = 8. Menos a que ficou vazia: **7**. Com dez nomes, seriam 1.023. Por isso convém quebrar em pares **antes** de tirar as vazias: cada par vira no máximo três regras.

### 2. Quem não termina
**Enunciado.** Tire os inúteis desta gramática: `S → A B | a`, `A → a`, `B → b B`.

**Resolução.** `B` nunca termina: sai, e leva `S → A B`. Agora ninguém alcança `A`. Sobra `S → a`. Na ordem inversa, o `A` ficaria esquecido.

### 3. Só repassam
**Enunciado.** Tire as cadeias desta gramática: `A → B`, `B → C`, `C → c | d`.

**Resolução.** Os três ficam com as mesmas regras: `A → c | d`, `B → c | d` e `C → c | d`. Se o começo é `A`, os outros dois viram inúteis.

## Recursão à esquerda

### 4. Uma lista
**Enunciado.** A regra `L → L , n | n` descreve uma lista. Tire dela a recursão à esquerda.

**Resolução.** `L → n L'` e `L' → , n L' | ε`. Sem usar a vazia: `L → n | n L'` e `L' → , n | , n L'`.

### 5. O laço em dois passos
**Enunciado.** Em `S → A a | b` e `A → S c | d` há um laço escondido. Ache-o e tire-o.

**Resolução.** No `A`, troque o `S` pelo que ele gera: `A → A a c | b c | d`. Agora o laço é direto: `A → b c A' | d A'` e `A' → a c A' | ε`.

## Contas e provas

### 6. Trocas de Chomsky
**Enunciado.** Na forma normal de Chomsky, quantas trocas geram um texto de 5 letras?

**Resolução.** São 2 × 5 − 1 = **9** trocas: quatro que abrem em dois e cinco que viram letra.

### 7. Guardar o texto vazio
**Enunciado.** Tire as vazias de `S → a S b | ε`, sem perder o texto vazio.

**Resolução.** `S → a S b | a b`, e um começo novo com as mesmas regras, mais a vazia: `I → a S b | a b | ε`.

### 8. Iguais até sete
**Enunciado.** Duas gramáticas geraram os mesmos textos até 7 letras. Isso prova que são equivalentes?

**Resolução.** Não prova: a diferença pode estar na oitava letra. Aqui, a garantia vem de cada etapa. O teste procura erro de quem programou.
