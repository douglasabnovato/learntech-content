# A chave que deixou 81 voos de fora

Nas aulas, usávamos o banco de uma companhia aérea, com mais de 2.300 voos. Ele veio do Oracle e foi adaptado para o MySQL. Carregado hoje com as chaves dessa adaptação, **81 voos são recusados**, e 394 reservas ficam apontando para um horário que não existe. Nenhuma linha do arquivo está errada. O erro está numa decisão de desenho: o que torna um voo único?

**Antes de começar:** [Banco de dados e SQL](/fundamentos-da-web/banco-de-dados-e-sql) mostra o que é uma tabela. **Chave** é a coluna, ou o conjunto de colunas, que identifica uma linha. **Chave estrangeira** é a que aponta para uma linha de outra tabela. Para desenhar antes de criar as tabelas, veja [Do pedido ao diagrama](/disciplinas/banco-de-dados-ads/do-pedido-ao-diagrama) e [Do desenho às tabelas](/disciplinas/banco-de-dados-ads/do-desenho-as-tabelas).

## A ideia central: a chave é uma promessa
Escolher `(numero, dia)` como chave é prometer: "o mesmo número não sai duas vezes no mesmo dia". O banco acredita e passa a recusar quem descumpre.

Antes de prometer, faça a pergunta em voz alta a quem conhece o assunto: **pode acontecer duas vezes?**

| Coisa | Chave tentadora | Pode repetir? |
|---|---|---|
| voo | número | sim: o mesmo número sai todo dia |
| voo | número e dia | sim: de manhã e à noite |
| voo | número, dia e hora | não |
| pessoa | nome | sim: homônimos |
| consulta médica | paciente e dia | sim: dois médicos no mesmo dia |

**Longa demais também erra.** Se a chave for `(numero, dia, hora, destino)`, o banco aceita dois voos 10 no mesmo instante, um para o Rio e outro para Lisboa. A chave certa é a **menor** que nunca repete: tire uma coluna por vez, e pare quando a promessa quebrar.

## Exemplo completo: a chave cresce
**1. A versão curta.** Dois voos 10 no mesmo dia:

```sql
CREATE TABLE voo_curto (numero INTEGER, dia TEXT, hora TEXT, destino TEXT, PRIMARY KEY (numero, dia));
INSERT INTO voo_curto VALUES (10, '2026-03-01', '08:00', 'Rio de Janeiro');
INSERT INTO voo_curto VALUES (10, '2026-03-01', '18:00', 'Rio de Janeiro');
```
```tela
ERRO: UNIQUE constraint failed: voo_curto.numero, voo_curto.dia
```

O banco fez o que foi pedido. Se quem carrega não lê a mensagem, o voo das 18h simplesmente não existe.

**2. A versão certa.** A hora entra na chave, e os dois entram na tabela:

```sql
CREATE TABLE voo_certo (numero INTEGER, dia TEXT, hora TEXT, destino TEXT, PRIMARY KEY (numero, dia, hora));
INSERT INTO voo_certo VALUES (10, '2026-03-01', '08:00', 'Rio de Janeiro'), (10, '2026-03-01', '18:00', 'Rio de Janeiro');
SELECT COUNT(*) FROM voo_certo;
```
```tela
2
```

**3. Quem aponta para o voo leva a chave inteira.** A reserva precisa das três colunas:

```sql
PRAGMA foreign_keys = ON;
CREATE TABLE reserva_certa (
  passageiro INTEGER, numero INTEGER, dia TEXT, hora TEXT,
  PRIMARY KEY (passageiro, numero, dia, hora),
  FOREIGN KEY (numero, dia, hora) REFERENCES voo_certo (numero, dia, hora)
);
INSERT INTO reserva_certa VALUES (1, 10, '2026-03-01', '18:00');
INSERT INTO reserva_certa VALUES (2, 10, '2026-03-01', '19:00');
```
```tela
ERRO: FOREIGN KEY constraint failed
```

Não há voo às 19h, e a reserva foi recusada. É isso que uma chave estrangeira faz por você.

Fiz o mesmo com o banco da aula. Com a hora na chave, entram **2.312 voos, e nenhum é recusado**. Todas as 4.267 reservas acham o seu voo.

## Como o erro nasceu
No Oracle, uma coluna `DATE` guarda dia **e hora**. Lá, a chave `(número, data)` já trazia a hora dentro, e estava certa.

No MySQL, `DATE` guarda só o dia. Quem adaptou criou uma coluna para a hora, o que também está certo, mas **não aumentou a chave**. O nome da coluna ficou igual, o conteúdo encolheu, e a promessa mudou sem ninguém notar.

> **Não executado.** Esta causa é a nossa explicação, a partir das duas versões da tabela e da documentação do [Oracle 19c](https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Data-Types.html) e do [MySQL 8.0](https://docs.oracle.com/cd/E17952_01/mysql-8.0-en/datetime.html), em inglês. Não rodamos Oracle nem MySQL. Os 81 voos recusados foram medidos no SQLite.

> Ao trocar de banco, confira o que cada tipo guarda. O mesmo nome não garante o mesmo conteúdo.

## Chave longa ou número inventado?
Três colunas em cada reserva cansam. O outro caminho é dar um número a cada voo e **guardar a promessa ao lado**:

```sql
CREATE TABLE voo_com_id (id INTEGER PRIMARY KEY, numero INTEGER NOT NULL, dia TEXT NOT NULL, hora TEXT NOT NULL, UNIQUE (numero, dia, hora));
INSERT INTO voo_com_id (numero, dia, hora) VALUES (10, '2026-03-01', '08:00');
INSERT INTO voo_com_id (numero, dia, hora) VALUES (10, '2026-03-01', '08:00');
```
```tela
ERRO: UNIQUE constraint failed: voo_com_id.numero, voo_com_id.dia, voo_com_id.hora
```

| \ | Chave longa | Número inventado e `UNIQUE` |
|---|---|---|
| a reserva guarda | três colunas | uma |
| ver o dia da reserva | já está nela | precisa juntar com o voo |
| mudar a hora do voo | muda em todas as reservas | muda num lugar só |
| esquecer o `UNIQUE` | não se aplica | aceita o mesmo voo duas vezes |

O segundo caminho é o mais comum hoje. O erro mais comum nele é a última linha.

## Quando a ligação vira coisa
Passageiro e voo são **muitos para muitos**: cada um tem vários do outro. A tabela do meio, a reserva, junta os dois. Ela tem uma linha para cada par.

Às vezes, só uma parte das pessoas tem certos dados, como o número do cartão de milhas. Ela ganha uma tabela própria, que aponta para a de passageiros. Os livros chamam isso de **especialização**.

Aqui entra um passo a mais. E se algo se ligar **à ligação**? A mala não é da pessoa, nem do voo. É daquela pessoa **naquele** voo. Os livros chamam a reserva, nesse papel, de **entidade associativa**. Aí o número inventado ajuda muito:

```sql
CREATE TABLE reserva_viva (id INTEGER PRIMARY KEY, passageiro INTEGER NOT NULL, voo INTEGER NOT NULL REFERENCES voo_com_id (id), UNIQUE (passageiro, voo));
CREATE TABLE mala (etiqueta TEXT PRIMARY KEY, reserva INTEGER NOT NULL REFERENCES reserva_viva (id), quilos INTEGER NOT NULL);
INSERT INTO reserva_viva (passageiro, voo) VALUES (1, 1), (2, 1);
INSERT INTO mala VALUES ('A1', 1, 20), ('A2', 1, 8), ('B1', 2, 15);
SELECT r.passageiro, COUNT(*), SUM(m.quilos) FROM reserva_viva r JOIN mala m ON m.reserva = r.id GROUP BY r.id;
INSERT INTO mala VALUES ('C1', 9, 10);
```
```tela
1 | 2 | 28
2 | 1 | 15
ERRO: FOREIGN KEY constraint failed
```

Não há mala sem reserva. Se a mala apontasse para a pessoa e para o voo, em separado, o banco aceitaria a mala de alguém que não vai naquele voo.

## Passo a passo: receber um banco que não é seu
1. **Conte o que veio.** Linhas no arquivo e linhas na tabela têm de ser o mesmo número.
2. **Leia cada recusa.** Uma recusa ou é dado errado, ou é chave errada.
3. **Procure órfãos:** linhas que apontam para algo que não existe.
4. **Teste a chave** antes de criá-la. Se a consulta abaixo devolver linhas, a chave é curta demais.

```sql
SELECT numero, dia, COUNT(*) FROM voo_certo GROUP BY numero, dia HAVING COUNT(*) > 1;
```
```tela
10 | 2026-03-01 | 2
```

5. **Entenda os nomes.** No banco da aula, `NM_PSGR` era nome de passageiro, e `DT_`, data. Faça a lista antes da primeira consulta.

## Para fazer hoje
Escolha uma tabela sua, ou uma planilha. Escreva a promessa da chave numa frase, com "nunca". Depois procure uma linha que a desmente.
