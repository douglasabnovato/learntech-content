# O que sai também conta: usos práticos

As fontes foram lidas em 27/12/2026.

## 1. A brincadeira que virou processo
O programa de 2005 que se espalhou pelo MySpace só escrevia uma frase no perfil das pessoas e mandava um pedido de amizade ao autor. Ele respondeu por crime e recebeu três anos de liberdade vigiada, serviço comunitário e uma conta a pagar.

**O que fazer:** achou uma falha assim num site dos outros? Não demonstre em cima de usuários. Pare, anote o que viu e avise quem cuida.

**Fonte:** [Wikipédia em inglês, *Samy*](https://en.wikipedia.org/wiki/Samy_%28computer_worm%29)
## 2. O que não vai para o registro
O guia da OWASP sobre registros lista o que deixar de fora: senhas, códigos de sessão, chaves, textos de conexão com o banco, que costumam levar a senha, e dados de cartão. Também pede cuidado com quebras de linha no texto que chega.

**O que fazer:** abra um dia de registro do seu sistema e procure por “senha”, “token” e “cookie”. O que achar, troque, e tire do registro.

**Fonte:** [OWASP, guia de registros](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
## 3. O cartaz do salão
**Exemplo nosso:** o salão escreve num cartaz os horários do dia, com nome, telefone e serviço. As clientes só precisavam saber a hora. O telefone de todas ficou na parede.

**O que fazer:** para cada tela, resposta e cartaz, risque o que quem lê não precisa. O que sobrar é o que deve sair.
