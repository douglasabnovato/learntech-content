# Entrar e sair: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Uma frase no lugar da senha
O guia da OWASP, que segue o instituto americano NIST, considera fraca a senha com menos de 15 caracteres quando não há segunda confirmação. E pede que o limite máximo seja de pelo menos 64, para caberem frases.

**O que fazer:** no cadastro, sugira uma frase. Confira se o seu sistema aceita uma de 64 letras, com espaços.

**Fonte:** [OWASP, autenticação](https://cheatsheetseries.owasp.org/cheatsheets/Authentication_Cheat_Sheet.html)
## 2. Crachá novo na entrada
O guia de sessões da OWASP diz que o número da sessão tem de ser trocado sempre que muda o que a pessoa pode fazer. A entrada é o caso mais comum.

**O que fazer:** anote o cookie de sessão antes de entrar e compare depois. Se for o mesmo, falta a troca.

**Fonte:** [OWASP, sessões](https://cheatsheetseries.owasp.org/cheatsheets/Session_Management_Cheat_Sheet.html)
## 3. A voluntária que saiu
**Exemplo nosso:** todos usavam a mesma conta, “mural”. Quando uma voluntária saiu, ninguém trocou a senha. Meses depois, um aviso foi apagado, e não dava para saber por quem.

**O que fazer:** crie uma conta por pessoa. Assim dá para fechar só uma e saber quem aprovou o quê. E confira no banco, em cada pedido, se a conta ainda existe: apagar a conta não derruba quem já entrou.
