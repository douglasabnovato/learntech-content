# A porta, o crachá e a senha: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. Um conselho de 1975
Saltzer e Schroeder listaram oito princípios para proteger sistemas. Um manda decidir pelo que é permitido, e não pelo que é proibido. Outro lembra que a proteção precisa ser fácil de usar.

**O que fazer:** quando a equipe contornar uma regra, pergunte o que ela atrapalha. Conserte a regra antes de cobrar as pessoas.

**Fonte:** [Saltzer e Schroeder, princípios de proteção (em inglês)](https://web.mit.edu/Saltzer/www/publications/protection/Basic.html)
## 2. Conferir a cada pedido
O guia da OWASP, projeto aberto de segurança, pede duas coisas: negar por padrão e conferir a permissão em todo pedido. Esconder o botão não protege, porque o pedido pode ser feito sem ele.

**O que fazer:** num sistema que você desenvolve, no ambiente de teste e com autorização, entre com uma conta simples. Abra direto o endereço de uma tela de administrador: ela tem de recusar.

**Fonte:** [OWASP, guia de autorização (em inglês)](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html)
## 3. A conta de todos
A recepção usa uma conta só, com a senha num papel. Um dia, um preço apareceu trocado. O registro diz “recepção”, e são quatro pessoas.

**O que fazer:** crie uma conta por pessoa, todas com o mesmo papel. Troque a senha antiga e jogue o papel fora, picado.

**Exemplo nosso, inventado:** a conta compartilhada da recepção.
