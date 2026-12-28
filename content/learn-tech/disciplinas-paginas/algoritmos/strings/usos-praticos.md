# Strings: usos práticos

As fontes foram lidas em 24/12/2026.

## 1. A função que saiu da linguagem
`gets` lê uma linha e não pergunta o tamanho do vetor. Não há como usá-la com segurança: quem digita é que decide quantas letras chegam, e as que não cabem são gravadas depois do fim.

O manual do Linux é direto: nunca use essa função. Conta que ela já serviu para quebrar a segurança de computadores, e manda usar `fgets`. A linguagem C a retirou no padrão de 2011.

É a diferença entre `gets(s)` e `fgets(s, 7, stdin)`: um número.

**Fonte:** [manual do Linux, gets(3)](https://man7.org/linux/man-pages/man3/gets.3.html)

## 2. "😄" tem tamanho 2
No JavaScript, `"😄".length` responde 2. O `length` conta as unidades que guardam o texto, e não o que a pessoa vê. Contando por caracteres, o resultado é 1.

É a mesma surpresa do `strlen("pé")`. Antes de limitar um campo a 20 "letras", pergunte: letras na tela ou caixas na memória?

A comparação com o C é nossa.

**Fonte:** [MDN, String: length](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/length)

## 3. O nome das pessoas não cabe na sua regra
O W3C, que cuida dos padrões da web, tem um guia sobre nomes. Entre os conselhos:
- fazer campos compridos o bastante;
- aceitar hífen e apóstrofo;
- perguntar se é mesmo preciso separar nome e sobrenome.

O programa `usuario.c` faz o contrário: pede um nome e um sobrenome, sem acento, com até 20 letras cada. Serve para treinar `strcat`. Num cadastro de verdade, deixaria gente de fora.

**Fonte:** [W3C, Personal names around the world](https://www.w3.org/International/questions/qa-personal-names)
