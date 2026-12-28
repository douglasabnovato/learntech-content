# O dado viciado: usos práticos

A fonte foi lida em 26/12/2026.

## 1. O código de confirmação
Um site manda um código de seis números para confirmar a conta. Sortear com `Math.random` parece bastar: todos os códigos saem com a mesma chance.

Só que ser parelho não é o mesmo que ser secreto. A documentação avisa que esses números não são seguros e pede que ninguém os use em nada ligado a segurança. Quem descobre como a sequência anda pode prever o próximo. Para código, senha e sorteio com prêmio, o caminho indicado é `crypto.getRandomValues`.

**Fonte:** [MDN, Math.random, em inglês](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/random)

## 2. As sobras da divisão
**Exemplo nosso.** Três pessoas atendem os chamados. A regra é: pegue o último número do chamado e tire o resto da divisão por 3. Parece justo.

| Resto | Finais | Quantos |
|---|---|---|
| 0 | 0, 3, 6 e 9 | 4 |
| 1 | 1, 4 e 7 | 3 |
| 2 | 2, 5 e 8 | 3 |

A primeira pessoa recebe 40% dos chamados. É o dado viciado, com outro nome. O mesmo vale para dividir visitantes entre duas versões de uma página: se a divisão favorece um lado, a comparação já nasce torta.

## 3. Os dados de teste que dá para repetir
**Exemplo nosso.** Um teste sorteia pedidos e falhou uma vez, de madrugada. Rodou de novo, e passou. Que pedidos eram aqueles?

Com `Math.random`, não há como saber: a documentação diz que não dá para escolher o começo da sequência. Por isso, quem testa guarda os valores sorteados, ou usa um gerador próprio que recebe um número inicial. Com o mesmo número, saem os mesmos pedidos, e o erro volta quando você precisa dele.
