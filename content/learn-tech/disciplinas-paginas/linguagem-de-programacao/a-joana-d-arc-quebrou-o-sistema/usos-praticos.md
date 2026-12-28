# A Joana D'Arc quebrou o sistema: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A tabela que se ordena ao clicar no título
Um relatório tem colunas clicáveis. O endereço fica `?ordem=nome&sentido=desc`, e o programa cola os dois valores na consulta, porque o `?` não funciona ali.

A OWASP, que reúne boas práticas de segurança, explica o motivo: o `?` marca um valor, e nunca um nome de coluna ou uma palavra como `DESC`. A saída é uma lista sua. O texto da pessoa só escolhe um item dela, e o que não estiver na lista é recusado. Vale para a coluna e para o sentido.

**Fonte:** [OWASP, prevenir injeção de SQL, em inglês](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)

## 2. Sair do SHA-1 sem saber a senha de ninguém
Um site antigo guarda as senhas em SHA-1. O dono quer trocar, mas não tem como refazer os resumos: ele não conhece as senhas.

A OWASP descreve um caminho. Primeiro, passe cada resumo antigo por um método lento, como o bcrypt. Assim, o que está no banco melhora hoje, sem esperar ninguém. Depois, quando a pessoa entrar, o sistema tem a senha digitada na mão por um instante. Nessa hora, ele guarda um resumo novo, feito direto da senha.

**Fonte:** [OWASP, guardar senhas, em inglês](https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html)

## 3. A busca da biblioteca
**Exemplo nosso.** A busca de uma biblioteca falha com `Copo d'água` e funciona com `Copo de água`. Quem atende ensina os leitores a tirar o apóstrofo.

O aviso no balcão resolve um dia e esconde uma porta aberta. A consulta era `like '%` + texto + `%'`. A troca foi por `like ?`, com o valor `%Copo d'água%`. Depois, a equipe procurou no código todo por outras consultas montadas com `+`. Havia sete.
