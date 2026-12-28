# A página montada no servidor: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Quem dá manutenção encontra
O W3Techs acompanha a linguagem dos servidores. Em 27/12/2026, o PHP aparecia em 67,3% dos sites em que ela é conhecida. Desses, 72% usavam a versão 8.

**O que fazer:** ao receber um site antigo, descubra a versão do PHP antes de mexer. O que mudou da 5 para a 8 quebra muita coisa.

**Fonte:** [W3Techs, uso do PHP](https://w3techs.com/technologies/details/pl-php)
## 2. Trocar o switch pelo match
O manual do PHP lista as diferenças: o `match` compara com `===`, devolve um valor e não passa para o caso seguinte. Se nenhum caso servir, ele lança um erro.

**O que fazer:** quando um `switch` só escolhe um texto, troque por `match`, com um `default` que diga o que fazer com o inesperado.

**Fonte:** [Manual do PHP, match](https://www.php.net/manual/en/control-structures.match.php)
## 3. Quinze páginas, um preço
**Exemplo nosso:** o site da loja do bairro tem dez anos, e o preço está escrito à mão em quinze páginas. Em toda promoção, uma delas fica para trás.

**O que fazer:** ponha os preços num arquivo só e faça as páginas lerem dele, com um `foreach`.
