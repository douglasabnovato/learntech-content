# O objeto que sabe dizer não: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A promoção mais cara que o preço normal
Uma loja cadastra uma caneca de R$ 30,00 com o preço de promoção de R$ 35,00. A tela tinha a conferência. Quem cadastrou usou uma planilha importada, e não a tela.

O banco de dados também sabe dizer não. A documentação do PostgreSQL traz esse mesmo caso: `CHECK (price > discounted_price)`, uma promessa que envolve duas colunas. Uma linha que quebra a promessa dá erro, venha da tela, da planilha ou de outro programa. A classe avisa cedo, com uma boa mensagem. O banco é a última barreira.

**Fonte:** [PostgreSQL, restrições, em inglês](https://www.postgresql.org/docs/current/ddl-constraints.html)

## 2. O programa herdado com `var` em toda parte
Você recebe um sistema em PHP de quinze anos atrás. As classes usam `var $saldo`, e o saldo muda em lugares que ninguém sabe listar.

O manual do PHP diz que `var` é um jeito antigo, e que um atributo sem indicação é público. Isso dá um plano: escolha uma classe, troque `var` por `private` e rode os testes. Cada erro mostra um lugar que mexia no dado por fora. Troque cada um por uma ação, como `sacar`, e passe para a classe seguinte.

**Fonte:** [Manual do PHP, propriedades, em inglês](https://www.php.net/manual/en/language.oop5.properties.php)

## 3. O elevador de carga
**Exemplo nosso.** O programa de um elevador guarda o peso atual e tem `definirPeso`. Um sensor com defeito manda −40, o programa aceita, e o elevador acha que cabem mais 40 kg.

A classe nova tem `entrar(peso)` e `sair(peso)`. As duas recusam peso que não seja maior que zero. `entrar` recusa o que passa do limite, e `sair` recusa mais do que há lá dentro. O defeito do sensor vira um aviso na hora, e não um elevador com excesso de peso.
