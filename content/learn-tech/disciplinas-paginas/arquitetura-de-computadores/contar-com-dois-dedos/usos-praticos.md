# Contar com dois dedos: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O código de cada versão
O Git dá a cada versão de um projeto um código, que costuma ter 40 algarismos hexadecimais. Como ninguém lê isso em voz alta, ele mostra uns 7. Em projetos grandes, mostra mais, para dois códigos não ficarem iguais.

Cada algarismo hexadecimal vale 4 bits. Os 40 são 160 bits. Os 7 são 28 bits, ou uns 268 milhões de combinações.

**O que fazer:** numa conversa, use o código curto que o Git mostrar. Num documento que vai durar anos, copie o código inteiro.

**Fonte:** [Pro Git, seleção de revisões](https://git-scm.com/book/en/v2/Git-Tools-Revision-Selection)
## 2. A imagem que mora dentro da página
Um endereço que começa com `data:` traz o próprio conteúdo dentro dele. Para uma imagem, o conteúdo vai em Base64: três bytes viram quatro caracteres.

A vantagem é um pedido a menos ao servidor. O preço é um terço a mais no tamanho: uma foto de 300 kB vira 400 kB de texto, e vem junto toda vez que a página vem.

**O que fazer:** use em ícones pequenos. Deixe as fotos em arquivos separados, que o navegador pode guardar.

**Fonte:** [MDN, endereços data:](https://developer.mozilla.org/en-US/docs/Web/URI/Reference/Schemes/data)
## 3. Uma hora e meia não é 1,30
**Exemplo nosso:** uma planilha de horas anotava "1,30" para uma hora e meia e "1,45" para uma hora e 45. A soma deu 2,75, e alguém leu "2 horas e 75 minutos".

O certo é 3 horas e 15 minutos. Os minutos contam de 60 em 60, e a planilha somou de 100 em 100.

**O que fazer:** guarde o tempo numa unidade só, como minutos, e some assim: 90 + 105 = 195. Troque de base só na hora de mostrar.
