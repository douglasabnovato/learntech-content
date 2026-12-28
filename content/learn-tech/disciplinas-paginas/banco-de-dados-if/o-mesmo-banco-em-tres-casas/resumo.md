# O mesmo banco em três casas

Um banco criado no Oracle precisa ir para o MySQL, e uma cópia vai para o SQLite, num celular. Mudar um banco de casa parece copiar e colar. Este capítulo mostra o que muda no caminho e como provar que chegou inteiro.

**Antes de começar:** o [capítulo 1](/disciplinas/banco-de-dados-if/a-chave-que-deixou-81-voos-de-fora), para as chaves, e o banco de estudo, no fim do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira). Para ver um desses bancos por dentro, há [O PostgreSQL de perto](/disciplinas/banco-de-dados-ads/o-postgresql-de-perto) e [Dois usuários ao mesmo tempo](/disciplinas/banco-de-dados-ads/dois-usuarios-ao-mesmo-tempo).

> **O que foi testado.** Os blocos com a tela embaixo rodaram no SQLite. O que é do Oracle, do MySQL e do PostgreSQL vem da documentação, em inglês: [vazios](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html) e [junções](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html) no Oracle 19c, [operadores](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/logical-operators.html) e [MyISAM](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/myisam-storage-engine.html) no MySQL 8.0, e [COPY](https://www.postgresql.org/docs/current/sql-copy.html) no PostgreSQL. Isso **não foi executado por nós**.

O programa que guarda os dados e recebe os comandos, muitas vezes de várias pessoas ao mesmo tempo, chama-se **SGBD**, sistema gerenciador de banco de dados. Oracle, MySQL, PostgreSQL e SQLite são SGBDs. O [SQLite é um caso à parte](https://www.sqlite.org/whentouse.html): não é um servidor, mora **dentro** do seu programa, e deixa só um escrever de cada vez. O banco são os dados. O SGBD cuida deles de um jeito que uma planilha não cuida: recusa o que quebra uma promessa, como a chave repetida, e põe ordem quando duas pessoas mexem na mesma linha.

## A ideia central: o mesmo texto pode mudar de sentido
Um comando que dá erro é o melhor caso: você vê. O perigo é o que roda e responde outra coisa.

*Oracle e MySQL nesta tabela: pela documentação do 19c e do 8.0, não executado.*

| Escrito | Num lugar | Em outro |
|---|---|---|
| tipo `DATE` | Oracle: dia e hora | MySQL: só o dia |
| texto vazio `''` | Oracle: é tratado como `NULL` | MySQL, PostgreSQL e SQLite: é um texto, só que vazio |
| `a \|\| b` | Oracle, PostgreSQL e SQLite: junta textos | MySQL: "ou", se a opção de juntar não estiver ligada. Esse uso está obsoleto desde a 8.0.17: escreva `OR` |
| chave estrangeira | na maioria: recusa quem aponta para o nada | MySQL com tabelas MyISAM: não protege |

A última linha tem um sinal que se vê de fora. Arquivos `.MYD` e `.MYI` são de tabelas MyISAM. Nelas, a chave estrangeira pode estar escrita na criação e **não proteger nada**.

No SQLite há um cuidado parecido. As chaves estrangeiras vêm desligadas, e cada conexão precisa ligá-las:

```sql
PRAGMA foreign_keys = OFF;
CREATE TABLE teste (programa INTEGER REFERENCES programa (id));
INSERT INTO teste VALUES (999);
SELECT COUNT(*) FROM teste;
PRAGMA foreign_keys = ON;
INSERT INTO teste VALUES (999);
```
```tela
1
ERRO: FOREIGN KEY constraint failed
```

A mesma linha entrou e, em seguida, foi recusada. A que entrou continua lá: ligar a proteção não confere o passado. Para isso, peça:

```sql
PRAGMA foreign_key_check;
```
```tela
teste | 1 | programa | 0
```

A tela diz, na ordem: a tabela, o número da linha, a tabela apontada e o número da chave estrangeira.

## Ler comandos antigos
*Oracle nesta tabela: pela documentação do 19c, não executado.*

| Em material antigo | O que faz | Hoje, em qualquer banco |
|---|---|---|
| `FROM a, b WHERE a.x = b.x` | junta | `FROM a JOIN b ON a.x = b.x` |
| `WHERE b.x (+) = a.x` | mantém todos de `a`, só no Oracle | `FROM a LEFT JOIN b ON b.x = a.x` |
| `SELECT 1 + 1 FROM DUAL` | conta sem tabela, no Oracle | nos outros, `SELECT 1 + 1` |
| `/` numa linha sozinha | manda o SQL*Plus executar | `;` |

O jeito antigo de juntar ainda funciona. O risco é esquecer a condição: a vírgula sozinha combina **tudo com tudo**, sem erro.

```sql
SELECT COUNT(*) FROM pessoa, participacao;
SELECT COUNT(*) FROM pessoa p JOIN participacao a ON a.pessoa = p.id;
```
```tela
66
11
```

## Ler o registro da importação
Uma importação no Oracle pode terminar com êxito, **mas com advertências**. Um caso comum são linhas de `GRANT` recusadas com o erro ORA-01917: o usuário ou papel não existe.

`GRANT` é o comando que dá permissão. Se o banco de origem tinha um papel, e no de destino ninguém o criou, as tabelas entram, e as permissões, não.

| Pergunta | Onde olhar no registro |
|---|---|
| Entrou tudo? | o número de linhas de cada tabela, comparado com a origem |
| O que foi recusado? | cada erro **diferente**, e não a quantidade |
| Isso importa? | depende: numa sala de aula, não. Num sistema, as pessoas poderiam entrar e não ver as tabelas |

"Êxito com advertências" é uma pergunta a responder.

## Exemplo completo: levar a tabela de exibições em CSV
CSV é texto com um separador, em geral a vírgula. Planilhas em português costumam usar ponto e vírgula. O formato não tem um jeito padrão de separar o `NULL`, que é "não sei", do texto vazio. O PostgreSQL resolve com uma regra: **nada entre as vírgulas é `NULL`, e duas aspas são um texto vazio**.

Cinco casos que podem aparecer em qualquer tabela, seguindo essa regra:

| Valor | No arquivo |
|---|---|
| `Morro da Antena` | `Morro da Antena` |
| `Praça da Feira, coreto` | `"Praça da Feira, coreto"` |
| `Bar do "Zé"` | `"Bar do ""Zé"""` |
| vazio (`NULL`) | *(nada)* |
| texto vazio | `""` |

**Como provar que chegou inteiro:**
1. Conte as linhas na origem e no destino.
2. Some uma coluna de números nos dois lados.
3. Conte os vazios de cada coluna nos dois lados. É aqui que o CSV costuma falhar.
4. Compare algumas linhas difíceis: acento, aspas, vírgula, quebra de linha.

```sql
SELECT COUNT(*), SUM(ouvintes), COUNT(*) - COUNT(ouvintes) FROM exibicao;
SELECT COUNT(*) - COUNT(transmitido) FROM exibicao;
```
```tela
9 | 700 | 2
1
```

São 9 exibições, 700 ouvintes somados e 2 sem medição; e 1 sem lugar de transmissão. Se os números baterem dos dois lados, a chance de perda é pequena. Se os vazios de uma coluna caírem para 0, viraram outra coisa: texto vazio ou zero.

**Os acentos.** Muitos arquivos antigos estão em Latin-1, e hoje quase tudo é UTF-8. Aberto no formato errado, "não" vira "n�o". Converta uma vez, na entrada, e guarde o original.

## Passo a passo: mudar de casa
1. Liste os tipos de cada coluna e procure o que muda de sentido. Comece pelas datas.
2. Crie as tabelas no destino, com as chaves **conferidas**, e não só copiadas.
3. Carregue na ordem: primeiro quem é apontado, depois quem aponta.
4. Leia cada recusa.
5. Compare os números dos dois lados.
6. Crie as permissões.
7. Só então desligue o antigo. E guarde uma cópia.

## Para fazer hoje
Exporte uma planilha para CSV, abra num editor de texto e procure três coisas: um acento, o separador dentro de um campo e uma célula vazia.
