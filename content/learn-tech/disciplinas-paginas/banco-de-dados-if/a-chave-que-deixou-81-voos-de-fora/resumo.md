# A chave que deixou 81 voos de fora

Num trabalho de aula, carregamos um banco de voos, e **81 voos foram recusados**: a chave era o número e o dia, e o mesmo número voava duas vezes no mesmo dia. Nenhuma linha estava errada; errada estava a promessa da chave.

Neste capítulo, o mesmo erro aparece numa rádio de bairro inventada. O Café da Rua vai ao ar às 7h e volta às 19h. O que torna cada exibição única?

**Antes de começar:** [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql) mostra o que é uma tabela. **Chave** é a coluna, ou o conjunto de colunas, que identifica uma linha. **Chave estrangeira** é a que aponta para uma linha de outra tabela. Para desenhar antes de criar as tabelas, veja [Do pedido ao diagrama](/disciplinas/banco-de-dados-ads/do-pedido-ao-diagrama) e [Do desenho às tabelas](/disciplinas/banco-de-dados-ads/do-desenho-as-tabelas).

## A ideia central: a chave é uma promessa
Escolher `(programa, dia)` como chave é prometer: "o mesmo programa não vai ao ar duas vezes no mesmo dia". O banco acredita e passa a recusar quem descumpre.

Antes de prometer, faça a pergunta em voz alta a quem conhece o assunto: **pode acontecer duas vezes?**

| Coisa | Chave tentadora | Pode repetir? |
|---|---|---|
| exibição | programa | sim: o mesmo programa volta outro dia |
| exibição | programa e dia | sim: de manhã e de novo à noite |
| exibição | programa, dia e hora | não |
| pessoa | nome | sim: homônimos |
| consulta médica | paciente e dia | sim: dois médicos no mesmo dia |

**Longa demais também erra.** Se a chave for `(programa, dia, hora, estudio)`, o banco aceita duas exibições do mesmo programa no mesmo instante, uma gravada na Sede e outra na Escola. A chave certa é a **menor** que nunca repete: tire uma coluna por vez e, quando a promessa quebrar, devolva a última.

## Exemplo completo: a chave cresce
**1. A versão curta.** O Café da Rua é o programa 1, e vai ao ar duas vezes no dia 4 de maio:

```sql
CREATE TABLE exibicao_curta (programa INTEGER, dia TEXT, hora TEXT, estudio TEXT, PRIMARY KEY (programa, dia));
INSERT INTO exibicao_curta VALUES (1, '2026-05-04', '07:00', 'Sede');
INSERT INTO exibicao_curta VALUES (1, '2026-05-04', '19:00', 'Sede');
```
```tela
ERRO: UNIQUE constraint failed: exibicao_curta.programa, exibicao_curta.dia
```

O banco fez o que foi pedido. Se quem carrega não lê a mensagem, a edição das 19h some do cadastro.

**2. A versão certa.** A hora entra na chave, e os dois entram na tabela:

```sql
CREATE TABLE exibicao_certa (programa INTEGER, dia TEXT, hora TEXT, estudio TEXT, PRIMARY KEY (programa, dia, hora));
INSERT INTO exibicao_certa VALUES (1, '2026-05-04', '07:00', 'Sede'), (1, '2026-05-04', '19:00', 'Sede');
SELECT COUNT(*) FROM exibicao_certa;
```
```tela
2
```

**3. Quem aponta para a exibição leva a chave inteira.** Uma pessoa participa de uma exibição, e a participação precisa das três colunas. No SQLite, a primeira linha abaixo liga a conferência das chaves estrangeiras, que costuma vir desligada:

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE participacao_certa (
  pessoa INTEGER, programa INTEGER, dia TEXT, hora TEXT,
  PRIMARY KEY (pessoa, programa, dia, hora),
  FOREIGN KEY (programa, dia, hora) REFERENCES exibicao_certa (programa, dia, hora)
);
INSERT INTO participacao_certa VALUES (1, 1, '2026-05-04', '07:00');
INSERT INTO participacao_certa VALUES (2, 1, '2026-05-04', '08:00');
```
```tela
ERRO: FOREIGN KEY constraint failed
```

Não há exibição às 8h, e a participação foi recusada. É isso que uma chave estrangeira faz por você.

## Como um erro desses nasce
No Oracle, uma coluna `DATE` guarda dia **e hora**. Lá, a chave `(programa, data)` já traz a hora dentro, e está certa.

No MySQL, `DATE` guarda só o dia. Quem leva a tabela de um para o outro cria uma coluna para a hora, o que também está certo, mas pode esquecer de **aumentar a chave**. O nome da coluna fica igual, o conteúdo encolhe, e a promessa muda sem ninguém notar.

> **Não executado.** É assim que explicamos os 81 voos. O que cada tipo guarda vem da documentação do [Oracle 19c](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html) e do [MySQL 8.0](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/datetime.html), em inglês. Não rodamos Oracle nem MySQL.

> Ao trocar de banco, confira o que cada tipo guarda. O mesmo nome não garante o mesmo conteúdo.

## Chave longa ou número inventado?
Três colunas em cada participação cansam. O outro caminho é dar um número a cada exibição e **guardar a promessa ao lado**:

```sql
CREATE TABLE exibicao_com_id (id INTEGER PRIMARY KEY, programa INTEGER NOT NULL, dia TEXT NOT NULL, hora TEXT NOT NULL, UNIQUE (programa, dia, hora));
INSERT INTO exibicao_com_id (programa, dia, hora) VALUES (1, '2026-05-04', '07:00');
INSERT INTO exibicao_com_id (programa, dia, hora) VALUES (1, '2026-05-04', '07:00');
```
```tela
ERRO: UNIQUE constraint failed: exibicao_com_id.programa, exibicao_com_id.dia, exibicao_com_id.hora
```

| \ | Chave longa | Número inventado e `UNIQUE` |
|---|---|---|
| a participação guarda | três colunas | uma |
| ver o dia da participação | já está nela | precisa juntar com a exibição |
| mudar a hora da exibição | muda em todas as participações | muda num lugar só |
| esquecer o `UNIQUE` | não se aplica | aceita a mesma exibição duas vezes |

O segundo caminho é o mais comum hoje. O erro mais comum nele é a última linha.

## Quando a ligação vira coisa
Pessoa e exibição são **muitos para muitos**: cada uma tem várias da outra. A tabela do meio, a participação, junta as duas. Ela tem uma linha para cada par.

Às vezes, só uma parte das linhas tem certos dados. Na nossa rádio, só as exibições gravadas na rua têm autorização da prefeitura. Elas ganham uma tabela própria, que aponta para a de exibições. Os livros chamam isso de **especialização**.

Aqui entra um passo a mais. E se algo se ligar **à ligação**? O recado que um participante deixa no ar não é só da pessoa, nem só da exibição. É daquela pessoa **naquela** exibição. Os livros chamam a participação, nesse papel, de **entidade associativa**. Aí o número inventado ajuda muito:

```sql
CREATE TABLE participacao_viva (id INTEGER PRIMARY KEY, pessoa INTEGER NOT NULL, exibicao INTEGER NOT NULL REFERENCES exibicao_com_id (id), UNIQUE (pessoa, exibicao));
CREATE TABLE recado (numero INTEGER PRIMARY KEY, participacao INTEGER NOT NULL REFERENCES participacao_viva (id), segundos INTEGER NOT NULL);
INSERT INTO participacao_viva (pessoa, exibicao) VALUES (1, 1), (2, 1);
INSERT INTO recado VALUES (1, 1, 20), (2, 1, 45), (3, 2, 30);
SELECT p.pessoa, COUNT(*), SUM(r.segundos) FROM participacao_viva p JOIN recado r ON r.participacao = p.id GROUP BY p.id;
INSERT INTO recado VALUES (4, 9, 15);
```
```tela
1 | 2 | 65
2 | 1 | 30
ERRO: FOREIGN KEY constraint failed
```

Não há recado sem participação. Se o recado apontasse para a pessoa e para a exibição, em separado, o banco aceitaria o recado de alguém que não participou daquela exibição.

## Passo a passo: receber um banco que não é seu
1. **Conte o que veio.** Linhas no arquivo e linhas na tabela têm de ser o mesmo número.
2. **Leia cada recusa.** Pode ser dado errado, chave errada ou ordem errada: a linha chegou antes daquela para a qual aponta.
3. **Procure órfãos:** linhas que apontam para algo que não existe.
4. **Teste a chave** antes de criá-la. Se a consulta abaixo devolver linhas, olhe cada uma: ou a chave é curta demais, ou a mesma linha veio repetida.

```sql
SELECT programa, dia, COUNT(*) FROM exibicao_certa GROUP BY programa, dia HAVING COUNT(*) > 1;
```
```tela
1 | 2026-05-04 | 2
```

5. **Entenda os nomes.** Bancos antigos costumam abreviar: `DT_EXIB` pode ser a data da exibição, e `NM_PROG`, o nome do programa. Faça a lista antes da primeira consulta.

## Para fazer hoje
Escolha uma tabela sua, ou uma planilha. Escreva a promessa da chave numa frase, com "nunca". Depois procure uma linha que a desmente.
