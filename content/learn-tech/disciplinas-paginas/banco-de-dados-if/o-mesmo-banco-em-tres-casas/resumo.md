# O mesmo banco em três casas

O banco da aula vinha em duas versões, uma para o Oracle e outra para o MySQL, e um arquivo de importação. Mudar um banco de casa parece copiar e colar. Este capítulo mostra o que muda no caminho e como provar que chegou inteiro.

**Antes de começar:** o [capítulo 1](/disciplinas/banco-de-dados-if/a-chave-que-deixou-81-voos-de-fora), para as chaves, e o banco de estudo, no fim do [capítulo 2](/disciplinas/banco-de-dados-if/juntar-pela-chave-inteira). Para ver um desses bancos por dentro, há [O PostgreSQL de perto](/disciplinas/banco-de-dados-ads/o-postgresql-de-perto) e [Dois usuários ao mesmo tempo](/disciplinas/banco-de-dados-ads/dois-usuarios-ao-mesmo-tempo).

> **O que foi testado.** Os blocos com a tela embaixo rodaram no SQLite. O que é do Oracle e do MySQL vem da documentação, em inglês: [vazios](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Nulls.html) e [junções](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Joins.html) no Oracle 19c, [operadores](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/logical-operators.html) e [MyISAM](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/myisam-storage-engine.html) no MySQL 8.0. Isso **não foi executado por nós**.

O programa que faz tudo isso, e que recebe os comandos de várias pessoas ao mesmo tempo, chama-se **SGBD**, sistema gerenciador de banco de dados. Oracle, MySQL, PostgreSQL e SQLite são SGBDs. O [SQLite é um caso à parte](https://www.sqlite.org/whentouse.html): não é um servidor, mora **dentro** do seu programa, e deixa só um escrever de cada vez. O banco são os dados. O SGBD cuida deles de um jeito que uma planilha não cuida: recusa o que quebra uma promessa, como a chave repetida, e põe ordem quando duas pessoas mexem na mesma linha.

## A ideia central: o mesmo texto pode mudar de sentido
Um comando que dá erro é o melhor caso: você vê. O perigo é o que roda e responde outra coisa.

*Oracle e MySQL nesta tabela: pela documentação do 19c e do 8.0, não executado.*

| Escrito | Num lugar | Em outro |
|---|---|---|
| tipo `DATE` | Oracle: dia e hora | MySQL: só o dia |
| texto vazio `''` | Oracle: é tratado como `NULL` | MySQL, PostgreSQL e SQLite: é um texto, só que vazio |
| `a \|\| b` | Oracle, PostgreSQL e SQLite: junta textos | MySQL: "ou", se a opção de juntar não estiver ligada. Esse uso está obsoleto desde a 8.0.17: escreva `OR` |
| chave estrangeira | na maioria: recusa quem aponta para o nada | MySQL com tabelas MyISAM: não protege |

A última linha explica os arquivos da aula. As tabelas estavam em arquivos `.MYD` e `.MYI`, que são do MyISAM. As chaves estrangeiras estavam escritas na criação e **não protegiam nada**.

No SQLite há um cuidado parecido. As chaves estrangeiras vêm desligadas, e cada conexão precisa ligá-las:

```sql
PRAGMA foreign_keys = OFF;
CREATE TABLE teste (rota INTEGER REFERENCES rota (id));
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
teste | 1 | rota | 0
```

## Ler o que a época escrevia
*Oracle nesta tabela: pela documentação do 19c, não executado.*

| No material da época | O que faz | Hoje, em qualquer banco |
|---|---|---|
| `FROM a, b WHERE a.x = b.x` | junta | `FROM a JOIN b ON a.x = b.x` |
| `WHERE b.x (+) = a.x` | mantém todos de `a`, só no Oracle | `FROM a LEFT JOIN b ON b.x = a.x` |
| `SELECT 1 + 1 FROM DUAL` | conta sem tabela, no Oracle | nos outros, `SELECT 1 + 1` |
| `/` numa linha sozinha | manda o SQL*Plus executar | `;` |

O jeito antigo de juntar ainda funciona. O risco é esquecer a condição: a vírgula sozinha combina **tudo com tudo**, sem erro.

```sql
SELECT COUNT(*) FROM passageiro, reserva;
SELECT COUNT(*) FROM passageiro p JOIN reserva r ON r.passageiro = p.id;
```
```tela
70
10
```

## Ler o registro da importação
O arquivo da aula terminava com "importação encerrada com êxito, **com advertências**". Dentro dele, 40 linhas de `GRANT` recusadas com o erro ORA-01917: o usuário ou papel não existe.

`GRANT` é o comando que dá permissão. O banco de origem tinha um papel chamado `R_ITR`, e no de destino ninguém o criou. As tabelas entraram, e as permissões, não.

| Pergunta | Onde olhar no registro |
|---|---|
| Entrou tudo? | o número de linhas de cada tabela, comparado com a origem |
| O que foi recusado? | cada erro **diferente**, e não a quantidade |
| Isso importa? | depende: numa sala de aula, não. Num sistema, ninguém conseguiria entrar |

"Êxito com advertências" é uma pergunta a responder.

## Exemplo completo: levar a tabela de aeroportos em CSV
CSV é texto com vírgulas, e todo banco lê. Mas ele não sabe a diferença entre "vazio" e "não sei". O PostgreSQL resolve com uma regra: **nada entre as vírgulas é `NULL`, e duas aspas são um texto vazio**.

Cinco casos, seguindo essa regra:

| Valor | No arquivo |
|---|---|
| `Juiz de Fora` | `Juiz de Fora` |
| `São Paulo, centro` | `"São Paulo, centro"` |
| `Bar do "Zé"` | `"Bar do ""Zé"""` |
| vazio (`NULL`) | *(nada)* |
| texto vazio | `""` |

**Como provar que chegou inteiro:**
1. Conte as linhas na origem e no destino.
2. Some uma coluna de números nos dois lados.
3. Conte os vazios de cada coluna nos dois lados. É aqui que o CSV costuma falhar.
4. Compare algumas linhas difíceis: acento, aspas, vírgula, quebra de linha.

```sql
SELECT COUNT(*), COUNT(uf), COUNT(*) - COUNT(uf) FROM aeroporto;
SELECT COUNT(*), SUM(preco), COUNT(*) - COUNT(preco) FROM rota;
```
```tela
7 | 5 | 2
6 | 4520 | 1
```

Se os números baterem dos dois lados, a chance de perda é pequena. Se o último mudar para 0, os vazios viraram texto.

**Os acentos.** Os arquivos de 2017 estavam em Latin-1, e hoje quase tudo é UTF-8. Aberto no formato errado, "não" vira "n�o". Converta uma vez, na entrada, e guarde o original.

## Passo a passo: mudar de casa
1. Liste os tipos de cada coluna e procure o que muda de sentido. Comece pelas datas.
2. Crie as tabelas no destino, com as chaves **conferidas**, e não só copiadas.
3. Carregue na ordem: primeiro quem é apontado, depois quem aponta.
4. Leia cada recusa.
5. Compare os números dos dois lados.
6. Crie as permissões.
7. Só então desligue o antigo. E guarde uma cópia.

## Para fazer hoje
Exporte uma planilha para CSV, abra num editor de texto e procure três coisas: um acento, uma vírgula dentro de um campo e uma célula vazia.
