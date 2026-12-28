# Objetos no banco de dados: usos práticos

As fontes foram lidas em 26/12/2026.

## 1. O campo de busca que entregava a tabela
A OWASP, uma fundação que cuida de segurança de programas, mantém um guia só sobre injeção de SQL. O exemplo errado é em Java e é o da nossa cena: o nome do cliente colado no comando. A primeira defesa da lista é a que você viu, a consulta com parâmetros.

O guia lembra outro cuidado: a conta que o programa usa para entrar no banco deve poder só o necessário. Uma tela de consulta não precisa de permissão para apagar.

**Fonte:** OWASP, [SQL Injection Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html)

## 2. O banco que foi aposentado
O Apache Derby é um banco pequeno, escrito em Java, usado em muito curso e em programas que levam o banco dentro. Em 10 de outubro de 2025, quem o mantinha decidiu encerrar o projeto. O site continua no ar, só para leitura, e não haverá versões novas.

Quem tem um sistema com ele vai precisar trocar um dia. Se o SQL está num DAO, a troca passa por três pontos: o driver, o endereço da conexão e os comandos em que os dois bancos diferem. Se está espalhado pelas telas, passa pelo sistema inteiro.

**Fonte:** [Apache Derby](https://db.apache.org/derby/)

## 3. A segunda gravação que não apaga a primeira
O exercício 12 fez à mão o que o JPA traz pronto. Você marca um campo com `@Version`:
```java
@Version
private int versao;
```
A biblioteca soma 1 a cada gravação e confere a versão antes. Se outra pessoa gravou no meio, ela lança `OptimisticLockException`, e a transação não vale. Ninguém fica com a ficha trancada enquanto pensa. Serve bem quando duas pessoas raramente mexem na mesma coisa.

**Fonte:** [Jakarta Persistence 3.2](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2), seções 3.5.1 e 3.5.2
