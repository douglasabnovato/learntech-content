# Quem guarda este nome?: exercícios resolvidos

Desenhe o anel. O dono é o primeiro computador da casa em diante, e depois da 63 vem a 0.

## O anel

### 1. Casas 25 e 60
**Enunciado.** No anel do exemplo, quem guarda a casa 25? E a 60?

**Resolução.** A casa 25 é do **30**. A 60 dá a volta e é do **3**.

### 2. O 41 procura a 25
**Enunciado.** No mesmo anel, o 41 procura a casa 25. Por onde ele passa?

**Resolução.** 41, 15, 22, **30**. O atalho de 32 cai na casa 9, que é do 15.

### 3. Entra o 48
**Enunciado.** Entra um computador na casa 48. O que muda de lugar?

**Resolução.** As casas 42 a 48, que eram do 52. "Capitães da Areia", na 45, vai junto.

### 4. Quantos atalhos
**Enunciado.** Quantos atalhos cada um guarda num anel com 65.536 casas?

**Resolução.** Dezesseis: dobrando 16 vezes a partir de 1, `2**16` dá **65.536**.

## Nomes e bilhetes

### 5. CENTRO-2014-07
**Enunciado.** O código do exemplar é CENTRO-2014-07. Ache dois problemas.

**Resolução.** O livro mudou para o Norte, e o código **mente**. E o Centro pode ter dois "07" se alguém contar errado.

### 6. Quatro bilhetes
**Enunciado.** O exemplar passou por quatro bibliotecas, com bilhetes. A segunda fechou. Dá para achá-lo a partir da primeira?

**Resolução.** **Não.** O caminho quebrou. Com casa fixa ou bilhetes encurtados, daria.

## Filtro e procura

### 7. Romance em dois bairros
**Enunciado.** Escreva o filtro que acha os romances, no Centro ou no Norte.

**Resolução.** `(&(tipo=romance)(|(bairro=Centro)(bairro=Norte)))`. Acha Iracema e Contos.

### 8. O livro mais procurado
**Enunciado.** "Vidas Secas" é procurado mil vezes mais que os outros. O anel ajuda?

**Resolução.** Não: todas as buscas caem no 59. Espalhar **nomes** não espalha **procura**. Guarde cópias no caminho.
