# O link que apaga: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. Cancelar a inscrição sem ninguém pedir
Uma loja manda ofertas por e-mail. No fim da mensagem há um link: "cancelar inscrição". Um dia, centenas de pessoas saem da lista na mesma hora, e nenhuma delas clicou.

Programas que filtram mensagens indesejadas abrem os endereços do e-mail para conferir se são perigosos. A RFC 8058, um padrão da internet, foi escrita por causa disso. Nela, o programa de e-mail cancela com um `POST`, e abrir o endereço não cancela nada. Na sua página, faça o mesmo: o link abre uma tela, e o botão dela cancela.

**Fonte:** [RFC 8058, cancelar a inscrição com um clique, em inglês](https://www.rfc-editor.org/rfc/rfc8058.html)

## 2. Trocar o `GET` por `POST` não é o fim
Um site muda o e-mail da conta com um formulário `POST`. Parece seguro. Só que outra página, em outro site, pode ter um formulário escondido que envia para o mesmo endereço, e o navegador de quem está com a conta aberta manda a sessão junto.

A documentação do Laravel mostra esse ataque e a defesa: um código secreto por sessão, que vai dentro de cada formulário. O outro site não conhece o código, e o pedido é recusado. Na tela, basta a linha `@csrf`.

**Fonte:** [Laravel, proteção CSRF, em inglês](https://laravel.com/docs/12.x/csrf)

## 3. A reserva que se confirmou sozinha
**Exemplo nosso.** Um salão de festas manda por mensagem o link "confirmar reserva". O aplicativo de mensagens abre o link para montar a prévia, com título e imagem. A reserva fica confirmada antes de a pessoa ler.

O conserto tem duas partes. O link abre uma página que mostra o dia e a hora e não muda nada. Nela, o botão "Confirmar o salão no sábado, 10h" envia um `POST`. E, se a pessoa apertar duas vezes, a segunda encontra a reserva já confirmada e não faz outra.
