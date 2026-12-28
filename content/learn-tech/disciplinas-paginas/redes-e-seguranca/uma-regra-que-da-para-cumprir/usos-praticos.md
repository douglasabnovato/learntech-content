# Uma regra que dá para cumprir: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. A regra que se cumpre sozinha
"Senha e chave não ficam no código" é uma boa regra. Numa sexta à noite, alguém esquece. O código com a chave vai para um projeto público.

O GitHub tem uma proteção que procura chaves conhecidas na hora do envio e barra. Para projetos públicos, ela já vem ligada na conta de cada pessoa. Dá para passar por cima, e aí entra o "como se vê". Quando o projeto também tem a proteção ligada, é preciso dizer o motivo. Ele fica num alerta, na aba de segurança do projeto. É uma regra com exceção prevista, como a do capítulo.

**Fonte:** [GitHub, proteção no envio, em inglês](https://docs.github.com/en/code-security/secret-scanning/introduction/about-push-protection)

## 2. O registro que guardava demais
Para achar um erro, alguém manda registrar tudo o que chega ao servidor. O erro foi achado. Seis meses depois, há seis meses de senhas e cartões num arquivo de texto.

A OWASP, que reúne boas práticas de segurança, lista o que não deve ir direto para o registro: senhas, chaves, dados de cartão, dados pessoais sensíveis e o código que identifica a sessão. Se um deles fizer falta, esconda uma parte ou troque por um resumo. Vale fazer um teste: enviar um formulário com uma senha inventada e procurar por ela no registro.

**Fonte:** [OWASP, o que registrar, em inglês](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)

## 3. A chave do depósito
**Exemplo nosso.** O cartaz dizia: "Mantenha o depósito trancado". Toda semana, a porta amanhecia aberta.

A regra nova: "Quem fecha a loja tranca o depósito e pendura a chave no gancho 4. Quem abre confere o gancho e anota a hora". Agora há quem, o quê e quando, e o gancho mostra se foi feito. Na primeira semana, a chave faltou duas vezes. Descobriram que o entregador chegava depois do fechamento. A regra ganhou uma exceção, e não um culpado.
