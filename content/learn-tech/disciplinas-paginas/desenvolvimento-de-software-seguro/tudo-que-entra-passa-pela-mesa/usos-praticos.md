# Tudo que entra passa pela mesa: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. O apóstrofo não é o culpado
O guia da OWASP dá o exemplo: bloquear apóstrofo recusa nomes legítimos e não deixa a consulta ao banco segura. O conselho é descrever o que cada campo aceita, e não caçar todo texto ruim.

**O que fazer:** procure no seu código listas de sinais proibidos. Para cada uma, escreva no lugar o que o campo aceita, e cuide da consulta à parte.

**Fonte:** [OWASP, validação de entrada](https://cheatsheetseries.owasp.org/cheatsheets/Input_Validation_Cheat_Sheet.html)
## 2. De uma vez para o mundo todo
Na queda de 2019, a Cloudflare contou que os programas dela eram publicados por etapas: primeiro para os funcionários, depois para poucos clientes. As regras de proteção eram exceção, e podiam ir de uma vez para o mundo todo. Foi assim que uma regra com uma expressão lenta, que gastava todo o processador, chegou a todas as máquinas.

**O que fazer:** trate a mudança de regra ou de configuração como mudança de programa: primeiro para poucos, com um jeito rápido de voltar.

**Fonte:** [Cloudflare, a queda de 2 de julho de 2019](https://blog.cloudflare.com/details-of-the-cloudflare-outage-on-july-2-2019/)
## 3. A ficha da excursão
**Exemplo nosso:** a escola pede “telefone” na ficha da excursão. Voltam “o de sempre”, “igual ao ano passado” e um número sem DDD. No ano seguinte, a ficha traz os quadrinhos e um exemplo.

**O que fazer:** ao lado de cada campo, mostre um exemplo do que serve. Muitos erros nem acontecem, e o servidor confere o resto.
