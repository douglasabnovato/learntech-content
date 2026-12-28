# Foi você mesmo que pediu?: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O carro do vizinho
Entre os exemplos da OWASP, há um fabricante de carros que deixa ligar o motor e abrir as portas pelo telefone. O pedido leva o número do carro. O sistema não confere se o carro é de quem pediu, e outra pessoa pode abri-lo.

**O que fazer:** liste as rotas que recebem um número de carro, de pedido ou de conta. Em cada uma, teste com duas contas suas.

**Fonte:** [OWASP, falta de conferir o dono do objeto](https://owasp.org/API-Security/editions/2023/en/0xa1-broken-object-level-authorization/)
## 2. Quanto sorteio é bastante?
O guia da OWASP sobre sessões pede ao menos 64 bits de sorteio no código. Com isso, mesmo a 10 mil chutes por segundo e com 100 mil sessões abertas, a conta deles dá cerca de 585 anos até acertar uma.

**O que fazer:** use o gerador de sessões pronto da sua ferramenta. Se fez o seu, confira de onde vem o sorteio: tem de ser um feito para segurança.

**Fonte:** [OWASP, gerência de sessões](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
## 3. O bilhete da escola
**Exemplo nosso:** a escola aceita bilhete para o aluno sair mais cedo. A letra é da mãe, e a data é da semana passada. Quem assinou é ela mesma. O pedido de hoje, não.

**O que fazer:** nas ações que não voltam, peça uma confirmação que só valha para aquele pedido e por pouco tempo.
