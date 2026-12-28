# Um cadeado aberto na praça: usos práticos

A fonte foi lida em 28/12/2026.

## 1. As chaves que dividiam um primo
Pesquisadores juntaram chaves públicas usadas de verdade na internet e fizeram a conta deste curso: o **mdc** entre elas. Conseguiram a chave privada de **0,50%** dos servidores que usam TLS, o do cadeado do navegador, só com isso.

O RSA não falhou. Faltou **sorteio**: aparelhos que geravam a chave quase sem acaso acabavam com o mesmo primo. É o caso de 247 e 299, no capítulo. A lição é de uma linha: quem sorteia a chave importa tanto quanto a conta.

**Fonte:** [Factorable, estudo sobre chaves fracas](https://factorable.net/), em inglês. A página fala em fatores em comum. Dizer que é o mdc, e a explicação com 247 e 299, é nosso.

## 2. O "sim" que se adivinhava
**Exemplo nosso.** Uma turma fez uma votação com o RSA de livro. Cada voto, "1" ou "2", ia cifrado com a chave pública. Uma pessoa cifrou os dois números em casa e comparou. Leu todos os votos sem chave nenhuma. Por isso os programas de verdade misturam um sorteio.

## 3. A chave no quadro
**Exemplo nosso.** Numa oficina, cada dupla escreveu no quadro a sua chave pública, com primos até 30. Todo mundo mandou recados. Dez minutos depois, uma dupla lia os de todos: quebrar 437 em 19 × 23 leva um minuto. Era a aula seguinte.
