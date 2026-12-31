# Três pistas, um número: usos práticos

A fonte foi lida em 28/12/2026.

## 1. A chave que anda em dois pedaços
O documento que define o RSA aceita guardar a chave privada de **dois jeitos**. No simples, o número n e o expoente d. No outro, cinco números: os dois primos, um expoente para cada um e um valor para juntar.

Com o segundo jeito, a conta se faz **duas vezes, com números menores**, uma para cada primo, e o resto chinês junta as metades. O documento usa uma receita de Garner para isso. Contas com a metade dos algarismos são bem mais rápidas.

**Fonte:** [RFC 8017, seção 3.2 e notação](https://www.rfc-editor.org/rfc/rfc8017.html), em inglês. O motivo da rapidez é explicação nossa.

## 2. Contar cadeiras de longe
**Exemplo nosso.** Num salão, em filas de 8 sobravam 3 cadeiras. Refizeram em filas de 9, e sobraram 5. Eram menos de 72. Só um número serve: **59**. Ninguém contou uma por uma.

## 3. Feira e mutirão
**Exemplo nosso.** Uma praça tem feira a cada 3 semanas e mutirão a cada 4. Caíram juntos num sábado de chuva. Quando de novo? Os dois ciclos não têm divisor comum: só daqui a 12 semanas. Marcaram com antecedência e pediram uma tenda.
