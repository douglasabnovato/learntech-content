# A chave que deixou 81 voos de fora: usos práticos

A fonte foi lida em 26/12/2026.

## 1. A carga que parou no meio, e a que não parou
Uma loja passa o cadastro de produtos para o PostgreSQL com o comando `COPY`. Numa linha, o preço está escrito "a combinar".

O manual descreve duas atitudes. Por padrão, a carga inteira falha. Com a opção `ON_ERROR ignore`, a linha ruim é descartada, a carga segue, e um aviso no fim traz a contagem das ignoradas.

A opção existe desde a versão 17 e vale para valor que não cabe no tipo da coluna, como este. Uma chave repetida continua parando a carga.

A segunda atitude parece mais prática, e é a que pede mais cuidado. "Entraram 980 de 1.000" só aparece naquele aviso. Guarde o número, ache as 20 linhas e decida cada uma: dado errado ou desenho errado?

**Fonte:** [PostgreSQL, COPY, em inglês](https://www.postgresql.org/docs/current/sql-copy.html)

## 2. A agenda da clínica
**Exemplo nosso.** A chave da consulta é (paciente, dia). Funciona por meses, até o dia em que dona Cida marca o cardiologista de manhã e o exame à tarde. O sistema recusa, e a recepção anota o segundo horário num papel.

A pergunta "pode acontecer duas vezes?" teria achado o caso. A promessa certa inclui a hora. E, como cada médico também só atende uma pessoa por vez, falta outra: médico, dia e hora nunca repetem. Uma tabela pode guardar mais de uma promessa.

## 3. O número da nota fiscal
**Exemplo nosso.** O controle de compras usa o número da nota como chave. A papelaria manda a nota 152, e a gráfica também manda a nota 152. A segunda é recusada como "repetida", e quem confere paga só uma.

O número não repete **para cada fornecedor**. A promessa é fornecedor, série e número. Antes de usar como chave um número que vem de fora, pergunte quem o cria e onde ele recomeça.
