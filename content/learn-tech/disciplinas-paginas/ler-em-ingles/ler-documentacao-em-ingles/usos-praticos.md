# Ler documentação em inglês: usos práticos

As fontes foram lidas em 28/12/2026.

## 1. O aviso que explica o motivo
A documentação do Node.js tem uma página só para o que não se deve mais usar. Lá, a forma antiga `new Buffer()` aparece como [*deprecated*]{en}: ela facilitava erros que podem virar falha de segurança. Logo abaixo, a página diz o que usar no lugar.

**O que fazer:** quando ler [*deprecated*]{en}, procure duas coisas na mesma página: o motivo e o substituto.

**Fonte:** [Node.js, lista do que não é mais recomendado (em inglês)](https://nodejs.org/api/deprecations.html#DEP0005)
## 2. A página que responde ao erro
O MDN, guia de quem faz sites, tem uma página para cada erro comum do JavaScript. Na de [*“is not a function”*]{en}, a parte [*What went wrong?*]{en} traz as suspeitas: o nome da função pode estar errado, ou o valor pode não ter essa função.

**O que fazer:** copie a mensagem em inglês, sem os nomes que são só seus, e busque por ela. Leia primeiro [*What went wrong?*]{en}.

**Fonte:** [MDN, a página do erro “[is not a function]{en}” (em inglês)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Errors/Not_a_function), de Mozilla Contributors, com [licença CC BY-SA](https://developer.mozilla.org/en-US/docs/MDN/Writing_guidelines/Attrib_copyright_license)
## 3. A escolha de cinco minutos
**Exemplo nosso, inventado:** a Iara precisava escolher entre duas bibliotecas de gráficos. Abriu o [*Getting started*]{en} das duas e deu cinco minutos a cada uma. Numa, o primeiro exemplo rodou. Na outra, faltava dizer a versão.

**O que fazer:** antes de escolher uma biblioteca, rode o primeiro exemplo da página. Anote onde você travou.
