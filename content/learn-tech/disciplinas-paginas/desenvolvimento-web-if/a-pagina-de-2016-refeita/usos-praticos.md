# A página de 2016, refeita: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Em que modo está este painel?
Você entra numa empresa que usa um painel interno antigo, com 40 telas. Antes de pôr o doctype em todas, descubra quais estão no modo de compatibilidade.

Abra a tela, aperte F12 e escreva `document.compatMode` no console. A resposta `BackCompat` quer dizer modo de compatibilidade; `CSS1Compat`, o modo comum. Anote numa planilha, mude uma tela por vez e compare as capturas de antes e depois.

**Fonte:** [MDN, os modos do navegador, em inglês](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Quirks_mode_and_standards_mode)

## 2. O convite por e-mail que desmontou
O convite da formatura foi feito com grid e ficou ótimo no celular de quem montou. No Outlook do computador da secretaria, as três colunas viraram uma pilha.

O site Can I email mostra o que cada programa de e-mail entende. O grid não funciona no Outlook para Windows, de 2007 a 2019, num teste feito em 2019. Para e-mail, faça uma coluna só ou use tabela, e mande um teste para mais de um programa antes de enviar para todos.

**Fonte:** [Can I email, display:grid, em inglês](https://www.caniemail.com/features/css-display-grid/)

## 3. O orçamento que se explica
**Exemplo nosso.** Uma pousada pede para "dar um jeito no site". Quem cobra só diz "vou modernizar", e a conversa vira gosto: a cor, a letra, a foto.

Leve uma tabela com quatro medidas, como a do capítulo: quanto sobra para o lado em 320 px, se o título aparece, se a foto cabe, se dá para chegar ao "Reservar" só com o teclado. A pousada vê o problema, sabe o que está pagando, e no fim as mesmas quatro medidas mostram se o trabalho ficou pronto.
