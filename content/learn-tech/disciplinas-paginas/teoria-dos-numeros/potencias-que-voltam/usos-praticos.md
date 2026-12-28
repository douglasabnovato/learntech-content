# Potências que voltam: usos práticos

A fonte foi lida em 28/12/2026.

## 1. Provavelmente primo
Como saber se um número de centenas de algarismos é primo? O teste de Miller e Rabin é uma versão mais dura da conta deste capítulo. Sorteia-se uma base e fazem-se potências. Se falhar, o número é **composto**, com certeza.

Se passar, é "provavelmente primo". Um composto engana, no máximo, **uma em cada quatro** bases. Com k sorteios, a chance de ele passar em todos é de no máximo 1 em 4ᵏ. Com 20, é menos de uma em um trilhão.

**Fonte:** [Teste de Miller–Rabin, Wikipédia](https://en.wikipedia.org/wiki/Miller%E2%80%93Rabin_primality_test), em inglês. A conta dos 20 sorteios é nossa.

## 2. O programa que travou no expoente
**Exemplo nosso.** Um exercício pedia o resto de 2¹⁰⁰⁰⁰⁰ por 13. Um programa calculou a potência inteira, com 30.103 algarismos, e só depois dividiu. O outro reduziu a cada passo e fez umas vinte multiplicações pequenas. As respostas foram iguais.

## 3. O embaralhador de fotos
**Exemplo nosso.** Uma tela mostrava sete fotos, saltando de três em três posições, em círculo. Antes de repetir, passava por todas. Com nove fotos, o mesmo salto só mostrava três. O salto e o total precisam ser primos entre si.
