# Letras também são números: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A mensagem que virou duas
Uma mensagem de celular do tipo SMS leva 140 bytes. No alfabeto próprio dela, de 7 bits por letra, cabem 160 caracteres.

O "é" está nesse alfabeto. O "ã" não está. Basta um "ã" para a mensagem inteira passar a 16 bits por letra, e então cabem 70. Um aviso de 100 letras, que ia numa mensagem, passa a precisar de duas.

**O que fazer:** se a empresa paga por mensagem, mostre no formulário quantas serão enviadas, e não só quantas letras foram digitadas.

**Fonte:** [Twilio, o alfabeto GSM-7](https://www.twilio.com/docs/glossary/what-is-gsm-7-character-encoding)
## 2. "Comprei 64 e vieram 59,6"
Quem fabrica pen drives e discos conta o giga como 1 bilhão de bytes. Alguns programas contam como 1.073.741.824 e escrevem o mesmo nome. O pen drive de 64 aparece como 59,6.

Não falta nenhum byte. A página de ajuda da Apple explica as duas contas e avisa que o espaço usado pelo sistema é outra história.

**O que fazer:** antes de reclamar ou de abrir um chamado, converta: multiplique o número do programa por 1,074. Se der o da embalagem, está tudo lá.

**Fonte:** [Apple, como a capacidade é medida](https://support.apple.com/en-us/102119)
## 3. O limite que cada lado conta de um jeito
O `maxlength` de um campo de texto no HTML conta pedaços de 16 bits. Um emoji como o leão conta 2. Já um banco de dados pode contar caracteres ou bytes.

Assim, um nome passa na tela e é recusado, ou cortado, na hora de gravar.

**O que fazer:** escolha uma unidade só, escreva-a ao lado do limite e conte do mesmo jeito na tela e no banco. O `maxlength`, sozinho, não conta caracteres. Teste os dois lados com `ã`, `€` e um emoji.

**Fonte:** [MDN, o atributo maxlength](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/maxlength)
