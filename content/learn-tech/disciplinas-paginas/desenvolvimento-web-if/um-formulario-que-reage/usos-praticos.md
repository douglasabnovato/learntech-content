# Um formulário que reage: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O total que chega vazio
Num sistema de pedidos, a página soma os itens e mostra o total num campo desligado, para ninguém digitar por cima. No servidor, o total chega vazio.

O campo com `disabled` não vai no envio. Se a pessoa não pode mudar o valor, mas ele precisa ir, use `readonly`: o campo aparece, recebe o foco e é enviado. E o servidor refaz a soma de todo jeito, porque o que vem da página pode ter sido trocado.

**Fonte:** [MDN, o atributo disabled, em inglês](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Attributes/disabled)

## 2. "Data inválida" não ajuda ninguém
Uma escola recebe ligações todo começo de ano, porque a matrícula mostra "Data inválida" e nada mais. A pessoa escreveu 5/3, sem o ano.

O tutorial de formulários do W3C pede mensagens curtas, fáceis de entender e que digam como consertar. "Escreva dia, mês e ano, como 05/03/2012" resolve sem telefonema. Se houver vários erros, ele sugere uma lista no alto da página, com um link para cada campo.

**Fonte:** [W3C, avisos em formulários, em inglês](https://www.w3.org/WAI/tutorials/forms/notifications/)

## 3. Entrega ou retirada
**Exemplo nosso.** Uma padaria aceita encomendas pela página. Quem escolhe "entrega" vê os campos de rua e número; quem escolhe "retirar na loja" vê o horário.

Uma pessoa começa pela entrega, escreve o endereço e muda para retirada. Se o endereço só ficar escondido, ele vai junto, e o motoboy sai com o bolo de quem vem buscar. Esconda e desligue. E teste a ida e a volta: escolher, preencher, mudar de ideia e enviar.
