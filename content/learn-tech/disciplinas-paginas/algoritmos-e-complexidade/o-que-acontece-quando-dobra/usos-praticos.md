# O que acontece quando dobra: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A busca de texto que trava o site
Uma expressão regular procura um padrão num texto. Algumas, escritas sem cuidado, testam caminhos demais quando o texto quase combina. O número de caminhos pode crescer de forma exponencial, e um texto curto, feito de propósito, basta para parar o programa.

A OWASP, que estuda a segurança de sites, dá nome a esse problema: ReDoS. O guia do Node.js explica como evitar.

**O que fazer:** limite o tamanho do texto que chega de fora e desconfie de repetição dentro de repetição, como em `(a+)+`.

**Fontes:** [OWASP, ReDoS](https://owasp.org/www-community/attacks/Regular_expression_Denial_of_Service_-_ReDoS) e [Node.js, Don't Block the Event Loop](https://nodejs.org/en/learn/asynchronous-work/dont-block-the-event-loop)

## 2. "Os computadores vão melhorar"
A chamada lei de Moore fala do número de transistores num chip, que dobrou mais ou menos a cada dois anos. É uma observação, e não uma lei da natureza.

Suponha que a máquina fique duas vezes mais rápida. No mesmo tempo de antes, quanto a mais você resolve?

| Forma | Antes, cabiam 1.000 | Agora cabem |
|---|---|---|
| n | 1.000 | 2.000 |
| n² | 1.000 | cerca de 1.414 |
| 2ⁿ | 1.000 | 1.001 |

Quem gasta 2ⁿ ganha **um item**. Trocar de método rende mais do que esperar pela máquina.

**Fonte:** [Wikipédia em inglês, Moore's law](https://en.wikipedia.org/wiki/Moore%27s_law)

## 3. O teste com dez clientes
**Exemplo nosso**, com números inventados. Uma tela procurava cadastros repetidos comparando cada cliente com todos os outros. No teste, com 10 clientes, eram 45 pares. Na loja, com 20 mil, eram quase 200 milhões.

Nada estava errado na resposta. Ninguém tinha testado com o tamanho real.

**O que fazer:** teste com 10, 100 e 1.000 itens antes de publicar, e olhe quanto o tempo cresceu de um para o outro.
