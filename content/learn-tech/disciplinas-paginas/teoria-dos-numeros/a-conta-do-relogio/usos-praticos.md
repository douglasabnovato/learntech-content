# A conta do relógio: usos práticos

A fonte foi lida em 28/12/2026.

## 1. A conta que se confere sozinha
Em muitos países, uma conta de banco tem um código comprido, o IBAN, com dois algarismos de conferência. Para testar, mudam-se quatro casas de lugar, trocam-se letras por números, e se olha o resto por **97**. Tem de dar **1**.

A conta percebe **todo** erro de um só caractere e quase toda troca de vizinhos. O número tem dezenas de algarismos, e não cabe numa variável comum. Não precisa: reduz-se o resto a cada pedaço, como neste capítulo.

**Fonte:** [IBAN, Wikipédia](https://en.wikipedia.org/wiki/International_Bank_Account_Number), em inglês. O último passo é explicação nossa.

## 2. Noventa dias de garantia
**Exemplo nosso.** Uma loja vendeu numa quarta e deu 90 dias de garantia. Cai em que dia da semana? 90 deixa resto 6 por 7. Seis dias depois de quarta, ou um antes: **terça**. A loja abre às terças, e ninguém precisou do calendário.

## 3. O contador que deu a volta
**Exemplo nosso.** Um jogo guardava as moedas num espaço que ia até 65.535. Com 65.530, a pessoa ganhou 10 e ficou com 4. O contador anda em círculo, módulo 65.536. Trocaram o espaço por um maior e puseram um limite na tela.
